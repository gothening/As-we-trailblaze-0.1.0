// Healing Campfire - 点燃的 minecraft:campfire / minecraft:soul_campfire 提供区域生命恢复 I。
// 纯服务端 KubeJS 实现（KubeJS 2101.7.2 / MC 1.21.1 / NeoForge 21.1.248），不装模组、不改 jar。
// 半径规则：以营火方块中心 (x+0.5, y+0.5, z+0.5) 为球心，与实体脚部坐标做 3D 欧氏距离，
//           dist^2 <= radius^2 即算区域内（边界包含）。扫描立方体只是取候选，不是半径本身。
(function () {
    // ==== 配置区：后续调参只改这里 ====
    const CONFIG = {
        healingRadius: 16,          // 玩家治疗半径（格）
        effectDurationSeconds: 60,  // 每次施加的持续秒数
        healPassiveMobs: true,      // 被动生物半径 = healingRadius / 2
        hideEffectParticles: false  // 只隐藏粒子，HUD 图标仍显示
    }

    const CHECK_INTERVAL = 20       // 每 20 tick（1 秒）检测一次，不是每 tick

    const $CampfireBlock = Java.loadClass('net.minecraft.world.level.block.CampfireBlock')
    const $AABB = Java.loadClass('net.minecraft.world.phys.AABB')
    const $LivingEntity = Java.loadClass('net.minecraft.world.entity.LivingEntity')
    const $Enemy = Java.loadClass('net.minecraft.world.entity.monster.Enemy')
    const $Player = Java.loadClass('net.minecraft.world.entity.player.Player')
    const $AbstractVillager = Java.loadClass('net.minecraft.world.entity.npc.AbstractVillager')
    const $AbstractGolem = Java.loadClass('net.minecraft.world.entity.animal.AbstractGolem')
    const $ArmorStand = Java.loadClass('net.minecraft.world.entity.decoration.ArmorStand')
    const $MobEffectInstance = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
    const $BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
    const $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

    // 1.21.1: Registry#getHolder(ResourceLocation) -> Optional<Holder.Reference<MobEffect>>
    const REGEN = $BuiltInRegistries.MOB_EFFECT
        .getHolder($ResourceLocation.parse('minecraft:regeneration')).get()

    var DURATION = CONFIG.effectDurationSeconds * 20
    var REFRESH_AT = Math.floor(DURATION / 2)  // 剩一半时才续上，既无间断也不每秒重刷
    var PLAYER_R2 = CONFIG.healingRadius * CONFIG.healingRadius
    var MOB_R = CONFIG.healingRadius / 2
    var MOB_R2 = MOB_R * MOB_R
    var SCAN_R = Math.ceil(CONFIG.healingRadius) + 1

    // 只遍历在线玩家附近、已加载区块的方块实体；同一区块本轮只遍历一次。
    function collectLitCampfires(server) {
        var byDim = {}
        var visited = {}
        server.players.forEach(function (player) {
            var level = player.level
            var dim = String(level.dimension)
            var px = Math.floor(player.x)
            var pz = Math.floor(player.z)
            var x0 = Math.floor((px - SCAN_R) / 16)
            var x1 = Math.floor((px + SCAN_R) / 16)
            var z0 = Math.floor((pz - SCAN_R) / 16)
            var z1 = Math.floor((pz + SCAN_R) / 16)
            for (var cx = x0; cx <= x1; cx++) {
                for (var cz = z0; cz <= z1; cz++) {
                    var key = dim + '|' + cx + ',' + cz
                    if (visited[key]) continue
                    visited[key] = true
                    var chunk = level.getChunkSource().getChunkNow(cx, cz)
                    if (!chunk) continue
                    if (!byDim[dim]) byDim[dim] = []
                    chunk.getBlockEntities().values().forEach(function (be) {
                        // isLitCampfire = hasProperty(LIT) && is(#minecraft:campfires) && getValue(LIT)
                        if (!$CampfireBlock.isLitCampfire(be.getBlockState())) return
                        var pos = be.getBlockPos()
                        byDim[dim].push({
                            level: level,
                            x: pos.getX() + 0.5,
                            y: pos.getY() + 0.5,
                            z: pos.getZ() + 0.5
                        })
                    })
                }
            }
        })
        return byDim
    }

    function near(fire, e, r2) {
        var dx = e.x - fire.x
        var dy = e.y - fire.y
        var dz = e.z - fire.z
        return dx * dx + dy * dy + dz * dz <= r2
    }

    function heal(e) {
        var current = e.getEffect(REGEN)
        // 已有更强/更久的效果时不动它，避免 addEffect 生成 hiddenEffect 或降级
        if (current && (current.getDuration() > REFRESH_AT || current.getAmplifier() > 0)) return
        // 6 参构造：ambient=false, showParticles=!hide, showIcon=true（隐藏粒子不影响治疗）
        e.addEffect(new $MobEffectInstance(REGEN, DURATION, 0, false, !CONFIG.hideEffectParticles, true))
    }

    // 用类判定替代 MobCategory：getCategory() 在本实例的 Rhino 里解析不到（#92 报错）。
    // Enemy 覆盖 MONSTER 分类全部（Monster 全系 + 史莱姆/恶魂/潜影贝/幻翼）；
    // MISC 分类里的村民/流浪商人/傀儡/盔甲架/玩家逐个排除，等价原来的 !isFriendly && != misc。
    function isPassiveMob(e) {
        if (!(e instanceof $LivingEntity)) return false
        if (e instanceof $Enemy) return false
        if (e instanceof $Player) return false
        if (e instanceof $AbstractVillager) return false
        if (e instanceof $AbstractGolem) return false
        if (e instanceof $ArmorStand) return false
        return true
    }

    function campfireGroupBox(groups, level, box) {
        for (var i = 0; i < groups.length; i++) {
            var group = groups[i]
            if (group.dim !== String(level.dimension)) continue
            if (!group.bounds.intersects(box)) continue
            for (var j = 0; j < group.boxes.length; j++) {
                if (!group.boxes[j].intersects(box)) continue
                var merged = group.bounds.minmax(box)
                if (merged.getXsize() > box.getXsize() * 2 || merged.getYsize() > box.getYsize() * 2 || merged.getZsize() > box.getZsize() * 2) break
                group.bounds = merged
                group.boxes.push(box)
                return group
            }
        }
        var created = { dim: String(level.dimension), bounds: box, boxes: [box] }
        groups.push(created)
        return created
    }

    ServerEvents.tick(function (event) {
        if (event.server.getTickCount() % CHECK_INTERVAL !== 0) return
        var fires = collectLitCampfires(event.server)

        var buckets = {}
        Object.keys(fires).forEach(function (dim) {
            var byChunk = buckets[dim] = {}
            fires[dim].forEach(function (fire) {
                var key = Math.floor(fire.x / 16) + ',' + Math.floor(fire.z / 16)
                if (!byChunk[key]) byChunk[key] = []
                byChunk[key].push(fire)
            })
        })
        event.server.players.forEach(function (player) {
            var byChunk = buckets[String(player.level.dimension)]
            if (!byChunk) return
            var r = CONFIG.healingRadius
            for (var x = Math.floor((player.x - r) / 16); x <= Math.floor((player.x + r) / 16); x++) {
                for (var z = Math.floor((player.z - r) / 16); z <= Math.floor((player.z + r) / 16); z++) {
                    var list = byChunk[x + ',' + z]
                    if (!list) continue
                    for (var i = 0; i < list.length; i++) {
                        if (near(list[i], player, PLAYER_R2)) {
                            heal(player)
                            return
                        }
                    }
                }
            }
        })

        if (!CONFIG.healPassiveMobs) return
        Object.keys(fires).forEach(function (dim) {
            var list = fires[dim]
            var done = {}, groups = [], queries = []
            for (var i = 0; i < list.length; i++) {
                var f = list[i]
                var box = new $AABB(
                    f.x - MOB_R, f.y - MOB_R, f.z - MOB_R,
                    f.x + MOB_R, f.y + MOB_R, f.z + MOB_R
                )
                queries.push({ fire: f, group: campfireGroupBox(groups, f.level, box), box: box })
            }
            for (var j = 0; j < queries.length; j++) {
                var query = queries[j]
                var f = query.fire
                if (!query.group.all) query.group.all = f.level.getEntities(null, query.group.bounds)
                query.group.all.forEach(function (e) {
                    if (!query.box.intersects(e.getBoundingBox())) return
                    if (e.type === 'minecraft:player' || !isPassiveMob(e)) return
                    if (!near(f, e, MOB_R2)) return
                    var id = String(e.uuid)
                    if (done[id]) return
                    done[id] = true
                    heal(e)
                })
            }
        })
    })
})()
