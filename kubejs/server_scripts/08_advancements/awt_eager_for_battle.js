// AWT - 战意奔涌 (awt:eager_for_battle) 脚本成就
// 原生 trigger：root / weakness_break / wind_sniper；其余为 minecraft:impossible，由本脚本授予。
// IIFE：/reload 时每次新建作用域，避免块级 const/let 触发 redeclaration。
(function () {
    var P = 'awt:eager_for_battle/'

    function countEffects(entity, beneficial) {
        if (!entity || !entity.getActiveEffectsMap) return 0
        var map = entity.getActiveEffectsMap()
        if (!map) return 0
        var n = 0
        map.values().forEach(function (inst) {
            var eff = inst.getEffect().value()
            if (eff.isBeneficial() === beneficial) n++
        })
        return n
    }

    // 自维护 tick 计数，不读 Level.gameTime：避免 Java 字段/方法同名遮蔽。
    function tickOf(player) {
        var d = player.persistentData
        var t = d.getInt('awt_eb_tick') + 1
        d.putInt('awt_eb_tick', t)
        return t
    }

    var MONSTER = null
    try {
        MONSTER = Java.loadClass('net.minecraft.world.entity.monster.Monster')
    } catch (e) {
        console.warn('[AWT] 战意奔涌：敌对生物类不可用，半条命将不校验敌对性: ' + e)
    }

    PlayerEvents.tick(function (event) {
        var player = event.player
        var d = player.persistentData
        var t = tickOf(player)

        // path_of_harmony：同时 5 种及以上正面效果
        if (t % 20 === 0 && !d.getBoolean('awt_granted_' + P + 'path_of_harmony')) {
            try {
                if (countEffects(player, true) >= 5) awtGrantAdvancement(player, P + 'path_of_harmony')
            } catch (e) { /* 效果对象偶发不可读，下轮重试 */ }
        }

        // path_of_nihility：附近任一生物同时 5 种及以上减益
        if (t % 20 === 0 && !d.getBoolean('awt_granted_' + P + 'path_of_nihility')) {
            try {
                var box = player.boundingBox.inflate(16)
                var hit = false
                player.level.getEntities(player, box).forEach(function (e) {
                    if (countEffects(e, false) >= 5) hit = true
                })
                if (hit) awtGrantAdvancement(player, P + 'path_of_nihility')
            } catch (e) { /* 扫描异常，下轮重试 */ }
        }
    })

    // close_call：生命 1 点及以下时击杀敌对生物
    EntityEvents.death(function (event) {
        var victim = event.entity
        var player = event.source.player
        if (!player || !victim || victim.type === 'minecraft:player') return
        if (player.health > 1) return
        try {
            if (MONSTER && !MONSTER.isInstance(victim)) return
        } catch (e) { /* 类型判定不可用时退化为任意生物 */ }
        awtGrantAdvancement(player, P + 'close_call')
    })

    // both_death：同一 tick 内「玩家击杀生物」与「玩家死亡」
    EntityEvents.death(function (event) {
        var victim = event.entity
        if (victim && victim.type === 'minecraft:player') {
            var d = victim.persistentData
            if (d.getInt('awt_eb_tick') - d.getInt('awt_last_kill_t') <= 1) awtGrantAdvancement(victim, P + 'both_death')
            return
        }
        var player = event.source.player
        if (!player) return
        player.persistentData.putInt('awt_last_kill_t', player.persistentData.getInt('awt_eb_tick'))
    })

    // triple_combo：同一 tick 内同源箭命中 3 个不同目标
    // shortcut: 未校验弩的多重射击附魔，穿透箭一穿三也会计数；需严格判定时再读附魔组件。
    EntityEvents.beforeHurt(function (event) {
        var direct = event.source.directEntity
        if (!direct || direct.type !== 'minecraft:arrow') return
        var owner = null
        try { owner = direct.getOwner() } catch (e) { owner = direct.owner }
        if (!owner || owner.type !== 'minecraft:player') return
        var d = owner.persistentData
        var t = d.getInt('awt_eb_tick')
        if (d.getInt('awt_combo_t') !== t) {
            d.putInt('awt_combo_t', t)
            d.putString('awt_combo_hits', '')
        }
        var uid = String(event.entity.uuid)
        var hits = d.getString('awt_combo_hits')
        if (hits.indexOf(uid) !== -1) return
        hits += uid + ','
        d.putString('awt_combo_hits', hits)
        if (hits.split(',').length - 1 >= 3) awtGrantAdvancement(owner, P + 'triple_combo')
    })

    // skeleton_disc：骷髅射杀苦力怕时给附近玩家打标记，拾取唱片时校验标记。
    EntityEvents.death(function (event) {
        var victim = event.entity
        if (!victim || victim.type !== 'minecraft:creeper') return
        var src = event.source
        var direct = src.directEntity
        var shooter = src.entity
        if (!direct || direct.type !== 'minecraft:arrow') return
        if (!shooter || shooter.type !== 'minecraft:skeleton') return
        try {
            var dim = String(victim.level.dimension)
            var box = victim.boundingBox.inflate(32)
            victim.level.getEntities(victim, box).forEach(function (e) {
                if (e.type !== 'minecraft:player') return
                var d = e.persistentData
                d.putInt('awt_disc_t', d.getInt('awt_eb_tick'))
                d.putInt('awt_disc_x', Math.floor(victim.x))
                d.putInt('awt_disc_z', Math.floor(victim.z))
                d.putString('awt_disc_dim', dim)
            })
        } catch (e) { /* 位置扫描失败，本次不标记 */ }
    })

    ItemEvents.pickedUp(function (event) {
        var player = event.entity || event.player
        var item = event.item
        if (!player || !item || String(item.id).indexOf('minecraft:music_disc_') !== 0) return
        var d = player.persistentData
        var age = d.getInt('awt_eb_tick') - d.getInt('awt_disc_t')
        if (age < 0 || age > 200) return
        if (String(player.level.dimension) !== d.getString('awt_disc_dim')) return
        if (Math.abs(player.x - d.getInt('awt_disc_x')) > 32) return
        if (Math.abs(player.z - d.getInt('awt_disc_z')) > 32) return
        awtGrantAdvancement(player, P + 'skeleton_disc')
    })
})()
