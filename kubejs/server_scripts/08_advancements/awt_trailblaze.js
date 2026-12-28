// AWT - 开拓 (awt:trailblaze) 章节的脚本成就
// 本版 KubeJS 无 ServerEvents.advancement，成就一律用 minecraft:impossible 定义，
// 达成条件由本脚本检测后用命令授予；每玩家只授予一次。
// 注：abundance_potion（药王慈怀）与 will_of_hunt（巡猎之志）是原生 trigger，不在此脚本内。

const TB = 'awt:trailblaze/'

// ---- 摧枯拉朽其一 / 其二 / 其三：单次攻击造成 50 / 100 / 500 点以上伤害 ----
// afterHurt 的 damage 是最终结算伤害；source.player 只在伤害由玩家造成时非空。
EntityEvents.afterHurt(event => {
    const player = event.source.player
    if (!player) return
    const dmg = event.damage
    if (dmg >= 50) awtGrantAdvancement(player, TB + 'purveyor_of_punishment_1')
    if (dmg >= 100) awtGrantAdvancement(player, TB + 'purveyor_of_punishment_2')
    if (dmg >= 500) awtGrantAdvancement(player, TB + 'purveyor_of_punishment_3')
})

// ---- 以存护之名其一 / 其二 / 其三：盾牌单次格挡 20 / 40 / 100 点以上 ----
// KubeJS 没有内置格挡事件，用 NativeEvents 监听 NeoForge 的 LivingShieldBlockEvent，
// 取其 blockedDamage（本次被盾牌挡下的伤害量）。
// 坑：该事件由 CommonHooks.onDamageBlock 在「每一次伤害」时都 post，不只是格挡；
// 没格挡时 blocked=false，但 blockedDamage 仍初始化为本次原始伤害（实测 21.1.248）。
// 所以 /kill 的 Float.MAX_VALUE 会直接满足三级阈值 —— 必须先看 blocked。
// 用 try/catch 包住：即使该原生事件注册失败，上面的摧枯拉朽三连也不受影响。
// 类名直接内联传入，不在块内用 const 绑定：Rhino 的块级 const 走 setConst，
// /reload 复用同一作用域时会抛 "redeclaration of var"。
try {
    NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingShieldBlockEvent'), event => {
        if (!event.blocked) return
        var entity = event.entity
        if (!entity || entity.type !== 'minecraft:player') return
        var blocked = event.blockedDamage
        if (blocked >= 20) awtGrantAdvancement(entity, TB + 'in_name_of_preservation_1')
        if (blocked >= 40) awtGrantAdvancement(entity, TB + 'in_name_of_preservation_2')
        if (blocked >= 100) awtGrantAdvancement(entity, TB + 'in_name_of_preservation_3')
    })
} catch (err) {
    console.error('[AWT] 盾牌格挡事件注册失败，以存护之名系列将不会自动授予: ' + err)
}

// ---- 生生不息 / 银河生物学家：生物辞典已发现生物数 ----
// 模组没有 count API，用 ServerDiscoveryApi 过滤全量辞典条目后取 size；每 100 tick 查一次。
const BD_TIERS = [
    [20, 'biodiscoveries_1'], [40, 'biodiscoveries_2'], [100, 'biodiscoveries_3'],
    [200, 'trailbiologist_1'], [300, 'trailbiologist_2'], [600, 'trailbiologist_3']
]

if (Platform.isLoaded('biologydictionary')) {
    // 块内用 var：Rhino 缓存块作用域，const 第二次执行就抛 redeclaration。
    var BD_API = Java.loadClass('io.github.xienaoban.biologydictionary.api.ServerDiscoveryApi')
    var BD_INFO = Java.loadClass('io.github.xienaoban.biologydictionary.api.EntityInfoApi')
    var bdWarned = false

    PlayerEvents.tick(event => {
        const player = event.player
        const data = player.persistentData
        const n = data.getInt('awt_bd_tick') + 1
        if (n < 100) { data.putInt('awt_bd_tick', n); return }
        data.putInt('awt_bd_tick', 0)
        if (data.getBoolean('awt_granted_' + TB + 'trailbiologist_3')
            && data.getBoolean('awt_granted_' + TB + 'happy_ghast')) return
        try {
            // try 块内一律 var：Rhino 缓存 try 的词法作用域，const 第二次执行就抛 redeclaration。
            var total = BD_INFO.getTotalEntities()
            if (total.isEmpty()) return
            if (!data.getBoolean('awt_bd_total_logged')) {
                data.putBoolean('awt_bd_total_logged', true)
                console.log('[AWT] 生物辞典总条目: ' + total.size())
            }
            var list = BD_API.getDiscoveredEntities(player, total)
            var count = list.size()
            BD_TIERS.forEach(t => { if (count >= t[0]) awtGrantAdvancement(player, TB + t[1]) })
            // 又是类魂...？：辞典里出现快乐恶魂即算「发现」（成长没有可监听的事件）
            if (!data.getBoolean('awt_granted_' + TB + 'happy_ghast')) {
                for (var i = 0; i < count; i++) {
                    if (list.get(i).getId().toString() === 'happy_ghast_legacy:happy_ghast') {
                        awtGrantAdvancement(player, TB + 'happy_ghast')
                        break
                    }
                }
            }
        } catch (e) {
            if (!bdWarned) { console.warn('[AWT] 生物辞典数量读取失败: ' + e); bdWarned = true }
        }
    })
}

// ---- MC冒险家 / 这才叫开拓：已走过的结构类型数 ----
const STRUCT_TIERS = [
    [10, 'adventurer_1'], [20, 'adventurer_2'], [50, 'adventurer_3'], [100, 'trailblazer_for_real']
]
// 惰性读取：静态字段取值放在文件顶层，一旦失败会中断脚本、丢掉后续所有事件注册。
var STRUCT_KEY = null
var structWarned = false

var awtStructPosition = {}
function awtForgetPosition(event) {
    delete awtStructPosition[String(event.player.uuid)]
}
PlayerEvents.loggedIn(awtForgetPosition)
PlayerEvents.loggedOut(awtForgetPosition)
PlayerEvents.respawned(awtForgetPosition)

PlayerEvents.tick(event => {
    const player = event.player
    const data = player.persistentData
    // 例外：blockPosition 的 private 字段未暴露，属性访问拿到的是 Function，必须调用方法
    const pos = player.blockPosition()
    const uuid = String(player.uuid)
    const position = [String(player.level.dimension), pos.getX(), pos.getY(), pos.getZ()].join('|')
    if (awtStructPosition[uuid] === position) return
    delete awtStructPosition[uuid]
    try {
        var level = player.server.getLevel(player.level.dimension)
        if (!level || !level.isLoaded(pos)) return
        var count = data.getInt('awt_st_n')
        STRUCT_TIERS.forEach(t => {
            if (count >= t[0] && !data.getBoolean('awt_granted_' + TB + t[1]))
                awtGrantAdvancement(player, TB + t[1])
        })
        if (count >= 100) {
            awtStructPosition[uuid] = position
            return
        }
        // Rhino 里 dimension / structureManager 按属性取；registryAccess 实测取到的是方法对象，
        // 按属性用时 registryOrThrow 报 "Cannot find function"，必须调用；blockPosition 也必须调用。
        if (!STRUCT_KEY) STRUCT_KEY = Java.loadClass('net.minecraft.core.registries.Registries').STRUCTURE
        var sm = level.structureManager
        var reg = level.registryAccess().registryOrThrow(STRUCT_KEY)
        var it = sm.getAllStructuresAt(pos).keySet().iterator()
        while (it.hasNext()) {
            var s = it.next()
            if (!sm.getStructureWithPieceAt(pos, s).isValid()) continue
            var key = 'awt_st_' + reg.getKey(s)
            if (data.getBoolean(key)) continue
            data.putBoolean(key, true)
            var cnt = data.getInt('awt_st_n') + 1
            data.putInt('awt_st_n', cnt)
            STRUCT_TIERS.forEach(t => { if (cnt >= t[0]) awtGrantAdvancement(player, TB + t[1]) })
        }
        awtStructPosition[uuid] = position
    } catch (e) {
        if (!structWarned) { console.warn('[AWT] 结构探测失败: ' + e); structWarned = true }
    }
});
// AWT - 开拓章节新增成就脚本
// 原生 trigger：path_of_erudition（附魔书 V 级）；其余为 minecraft:impossible。
// IIFE：/reload 时每次新建作用域，避免块级 const/let 触发 redeclaration。
(function () {
    var T = 'awt:trailblaze/'

    var MAP_ID_TYPE = null
    var mapWarned = false
    try {
        MAP_ID_TYPE = Java.loadClass('net.minecraft.core.component.DataComponents').MAP_ID
    } catch (e) {
        console.warn('[AWT] 麦块图志：map_id 组件类不可用: ' + e)
    }

    // shortcut: 用「右键插入唱片后 3 分钟」近似唱片机正在播放，不读 JukeboxSongPlayer.isPlaying()；
    // 需要精确到实际播放状态时改为 BlockEvents.blockEntityTick + getSongPlayer().isPlaying()。
    var juke = []
    BlockEvents.rightClicked('minecraft:jukebox', function (event) {
        var player = event.player || event.entity
        if (!player) return
        var item = event.item
        if (!item || String(item.id).indexOf('music_disc') === -1) return
        var pos = event.block.pos
        juke.push({ x: pos.x, y: pos.y, z: pos.z, dim: String(player.level.dimension), t: Date.now() })
        if (juke.length > 16) juke.shift()
    })

    // shortcut: 右键 waystone 即视为激活，未读取 Waystones 的「已发现/激活」标志。
    BlockEvents.rightClicked('waystones:waystone', function (event) {
        var player = event.player || event.entity
        if (player) awtGrantAdvancement(player, T + 'activate_waystone')
    })

    PlayerEvents.tick(function (event) {
        var player = event.player
        var d = player.persistentData
        var t = d.getInt('awt_tb_tick') + 1
        d.putInt('awt_tb_tick', t)

        // xp_80：1.21.1 无等级类触发器，按原版经验等级判定
        if (player.experienceLevel >= 80) awtGrantAdvancement(player, T + 'xp_80')

        // ad_astra_abyssoque：按原条件，Y>=1000 或 Y<=-100（两个数值都在世界构建高度之外）
        if (player.y >= 1000 || player.y <= -100) awtGrantAdvancement(player, T + 'ad_astra_abyssoque')

        // xianzhou_ender：末地外岛从水平坐标约 1000 格开始
        if (String(player.level.dimension) === 'minecraft:the_end' &&
            (Math.abs(player.x) >= 1000 || Math.abs(player.z) >= 1000)) {
            awtGrantAdvancement(player, T + 'xianzhou_ender')
        }

        // star_rail_departure：乘矿车累计行进 50 格
        var v = player.vehicle
        if (v && v.type === 'minecraft:minecart') {
            var dx = player.x - d.getDouble('awt_cart_x')
            var dz = player.z - d.getDouble('awt_cart_z')
            d.putDouble('awt_cart_x', player.x)
            d.putDouble('awt_cart_z', player.z)
            if (d.getBoolean('awt_cart_init')) {
                var dist = d.getDouble('awt_cart_dist') + Math.sqrt(dx * dx + dz * dz)
                d.putDouble('awt_cart_dist', dist)
                if (dist >= 50) awtGrantAdvancement(player, T + 'star_rail_departure')
            } else {
                d.putBoolean('awt_cart_init', true)
            }
        } else {
            d.putBoolean('awt_cart_init', false)
        }

        if (t % 20 !== 0) return

        // penacony_dream：附近唱片机播放时上床睡觉
        if (player.isSleeping()) {
            var dim = String(player.level.dimension)
            for (var i = 0; i < juke.length; i++) {
                var j = juke[i]
                if (Date.now() - j.t > 180000 || j.dim !== dim) continue
                if (Math.abs(player.x - j.x) <= 16 && Math.abs(player.y - j.y) <= 8 && Math.abs(player.z - j.z) <= 16) {
                    awtGrantAdvancement(player, T + 'penacony_dream')
                    break
                }
            }
        }

        // snowfield_companion：记住一只雪傀儡的起点，带它走出 50 格且仍跟着玩家
        try {
            var box = player.boundingBox.inflate(16)
            var golems = []
            player.level.getEntities(player, box).forEach(function (e) {
                if (e.type === 'minecraft:snow_golem') golems.push(e)
            })
            var uid = d.getString('awt_golem_uuid')
            if (!uid && golems.length > 0) {
                d.putString('awt_golem_uuid', String(golems[0].uuid))
                d.putDouble('awt_golem_x', golems[0].x)
                d.putDouble('awt_golem_z', golems[0].z)
            } else if (uid) {
                for (var k = 0; k < golems.length; k++) {
                    var g = golems[k]
                    if (String(g.uuid) !== uid) continue
                    var walked = Math.sqrt(Math.pow(g.x - d.getDouble('awt_golem_x'), 2) + Math.pow(g.z - d.getDouble('awt_golem_z'), 2))
                    var near = Math.sqrt(Math.pow(g.x - player.x, 2) + Math.pow(g.z - player.z, 2))
                    if (walked >= 50 && near <= 16) awtGrantAdvancement(player, T + 'snowfield_companion')
                    break
                }
            }
        } catch (e) { /* 扫描异常，下轮重试 */ }
    })

    // galaxy_atlas：1.21.1 没有地图缩放等级的物品谓词，缩放值存在 MapItemSavedData.scale。
    PlayerEvents.inventoryChanged('minecraft:filled_map', function (event) {
        var player = event.entity || event.player
        var item = event.item
        if (!player || !item || !MAP_ID_TYPE) return
        try {
            var mapId = item.get(MAP_ID_TYPE)
            if (!mapId) return
            var data = player.level.getMapData(mapId)
            if (data && data.scale >= 4) awtGrantAdvancement(player, T + 'galaxy_atlas')
        } catch (e) {
            if (!mapWarned) { console.warn('[AWT] 麦块图志：地图缩放读取失败: ' + e); mapWarned = true }
        }
    })

    // mystery_gift_box：累计打开 20 个神秘礼盒
    ItemEvents.rightClicked('primogemcraft:enigmata_gift_box', function (event) {
        var player = event.entity || event.player
        if (!player) return
        var d = player.persistentData
        var n = d.getInt('awt_gift_opened') + 1
        d.putInt('awt_gift_opened', n)
        if (n >= 20) awtGrantAdvancement(player, T + 'mystery_gift_box')
    })
})()
