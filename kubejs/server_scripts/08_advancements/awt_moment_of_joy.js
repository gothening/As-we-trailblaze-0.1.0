// AWT - 瞬息欢愉 (awt:moment_of_joy)
// 本版 KubeJS 无 ServerEvents.advancement，四条成就一律用 minecraft:impossible 定义，
// 达成条件全部由本脚本检测后用命令授予；每玩家只授予一次。

const MOJ = 'awt:moment_of_joy/'
const THREE_DAYS_TICKS = 72000 // 3 * 24000 tick

// root：进入世界即完成
PlayerEvents.loggedIn(event => {
    awtGrantAdvancement(event.player, MOJ + 'root')
})

// sparkle_gift：右键花火玩偶方块。
// primogemcraft:unidentified_doll 是方块（含 BlockEntity），故监听方块右键而非手持物品使用。
BlockEvents.rightClicked('primogemcraft:unidentified_doll', event => {
    awtGrantAdvancement(event.player, MOJ + 'sparkle_gift')
})

// trash_can：跳进垃圾桶。垃圾桶「进入」机制是玩家右键时骑乘一个 SitEntity
// （实体 ID kaleidoscope_cookery:sit），故检测玩家骑乘该实体。
PlayerEvents.tick(event => {
    const player = event.player
    const v = player.vehicle
    if (v && v.type === 'kaleidoscope_cookery:sit') {
        awtGrantAdvancement(player, MOJ + 'trash_can')
    }
})

const ICE_BLOCKS = ['minecraft:ice', 'minecraft:packed_ice', 'minecraft:blue_ice']

PlayerEvents.tick(event => {
    const player = event.player
    const data = player.persistentData

    // white_night：连续 3 个游戏日不睡觉，睡觉即清零
    if (player.isSleeping()) {
        data.putInt('awt_awake_ticks', 0)
    } else {
        const awake = data.getInt('awt_awake_ticks') + 1
        data.putInt('awt_awake_ticks', awake)
        if (awake >= THREE_DAYS_TICKS) awtGrantAdvancement(player, MOJ + 'white_night')
    }

    // sliiide：在冰 / 浮冰 / 蓝冰上行进累计 100 格
    if (data.getBoolean('awt_granted_' + MOJ + 'sliiide')) return
    const x = player.x
    const z = player.z
    if (!data.getBoolean('awt_slide_init')) {
        data.putBoolean('awt_slide_init', true)
        data.putDouble('awt_slide_x', x)
        data.putDouble('awt_slide_z', z)
        return
    }
    const dx = x - data.getDouble('awt_slide_x')
    const dz = z - data.getDouble('awt_slide_z')
    data.putDouble('awt_slide_x', x)
    data.putDouble('awt_slide_z', z)
    const moved = Math.sqrt(dx * dx + dz * dz)
    if (moved <= 0) return
    const block = player.level.getBlock(Math.floor(x), Math.floor(player.y) - 1, Math.floor(z))
    if (ICE_BLOCKS.indexOf(block.id) !== -1) {
        const total = data.getDouble('awt_slide_dist') + moved
        data.putDouble('awt_slide_dist', total)
        if (total >= 100) awtGrantAdvancement(player, MOJ + 'sliiide')
    }
})

// harmonious_unison：播放唱片机，使 3 只及以上鹦鹉随音乐跳舞。
// 鹦鹉的跳舞状态是服务端私有字段，脚本读不到；改为在「往唱片机里插唱片」时
// 统计玩家 16 格内的鹦鹉数量作为判定。
BlockEvents.rightClicked('minecraft:jukebox', event => {
    const player = event.player
    const itemId = event.item ? event.item.id : ''
    if (itemId.indexOf('music_disc') === -1) return
    const box = player.boundingBox.inflate(16)
    var parrots = 0
    player.level.getEntities(player, box).forEach(e => {
        if (e.type === 'minecraft:parrot') parrots++
    })
    if (parrots >= 3) awtGrantAdvancement(player, MOJ + 'harmonious_unison')
})

// trailblazing_gift / trashblazer：打开 primogemcraft:trash_can 累计 10 / 50 次。
BlockEvents.rightClicked('primogemcraft:trash_can', event => {
    const player = event.player
    const data = player.persistentData
    const n = data.getInt('awt_trash_opened') + 1
    data.putInt('awt_trash_opened', n)
    if (n >= 10) awtGrantAdvancement(player, MOJ + 'trailblazing_gift')
    if (n >= 50) awtGrantAdvancement(player, MOJ + 'trashblazer')
})

// aha_aha：四个条件任选其一即可。
// 条件 1（受到 minecraft:llama_spit 伤害）与条件 4（苦力怕贴近玩家爆炸）都在受伤事件里判定；
// 用 beforeHurt 而不是 afterHurt，避免玩家被炸死时漏检。
EntityEvents.beforeHurt(event => {
    const entity = event.entity
    if (!entity || entity.type !== 'minecraft:player') return
    const src = event.source
    const direct = src.directEntity
    if (direct && direct.type === 'minecraft:llama_spit') {
        awtGrantAdvancement(entity, MOJ + 'aha_aha')
        return
    }
    const attacker = src.entity || direct
    if (attacker && attacker.type === 'minecraft:creeper') {
        awtGrantAdvancement(entity, MOJ + 'aha_aha')
    }
})

// 条件 2：通过配方制作 minecraft:jukebox
ItemEvents.crafted('minecraft:jukebox', event => {
    awtGrantAdvancement(event.player, MOJ + 'aha_aha')
})

// 条件 3：完成 FTB 任务 5BA541DB8FCC93A9（任务标题「自杀标记」）。
// FTB Quests 的完成事件挂在 Architectury 总线上（ObjectCompletedEvent 不继承
// net.neoforged.bus.api.Event），NeoForge 总线里没有对应事件，NativeEvents 挂不上，
// 只能轮询 TeamData.isCompleted（每玩家每 20 tick 一次）。codeString 字符串比对避开 long 精度。
// 回调里一律 var：Rhino 缓存 try 块作用域，const 第二次执行会抛 redeclaration。
// 任务/队伍数据异步就绪：查不到或异常都只跳过本轮，不永久停用全服条件 3。
if (Platform.isLoaded('ftbquests')) {
    var AWT_FTB_FILE = Java.loadClass('dev.ftb.mods.ftbquests.quest.ServerQuestFile')
    var awtAhaQuest = null
    var ftbWarned = false

    PlayerEvents.tick(event => {
        var player = event.player
        var data = player.persistentData
        if (data.getBoolean('awt_granted_' + MOJ + 'aha_aha')) return
        var t = data.getInt('awt_ftb_tick') + 1
        if (t < 20) { data.putInt('awt_ftb_tick', t); return }
        data.putInt('awt_ftb_tick', 0)
        try {
            var file = AWT_FTB_FILE.INSTANCE
            if (!file) return
            if (awtAhaQuest === null) {
                var objs = file.getAllObjects()
                if (objs.isEmpty()) return
                var it = objs.iterator()
                while (it.hasNext()) {
                    var o = it.next()
                    if (o.getCodeString() === '5BA541DB8FCC93A9') { awtAhaQuest = o; break }
                }
                if (awtAhaQuest === null) return // 任务表可能还没加载全，下轮再查
            }
            // TeamData.get(Player) 内部 orElseThrow，玩家队伍数据没就绪时会抛异常；走 Optional 版本。
            var team = file.getTeamData(player)
            if (team.isPresent() && team.get().isCompleted(awtAhaQuest)) {
                awtGrantAdvancement(player, MOJ + 'aha_aha')
            }
        } catch (e) {
            if (!ftbWarned) { console.warn('[AWT] FTB 任务完成检测失败（下轮重试）: ' + e); ftbWarned = true }
        }
    })
}

// burn_to_death：因火焰伤害而死。
const FIRE_MSG_IDS = ['inFire', 'onFire', 'lava', 'hotFloor', 'fireball', 'unattributedFireball']

EntityEvents.death(event => {
    const entity = event.entity
    if (!entity || entity.type !== 'minecraft:player') return
    if (FIRE_MSG_IDS.indexOf(event.source.msgId) !== -1) {
        awtGrantAdvancement(entity, MOJ + 'burn_to_death')
    }
});

(function () {
    var M = 'awt:moment_of_joy/'

    // wrong_bed：床有 16 种颜色，没有 minecraft:bed 这个方块 ID，逐个注册。
    // 维度 ID 是 minecraft:the_nether / minecraft:the_end。
    var BED_COLORS = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray',
        'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black']
    BED_COLORS.forEach(function (color) {
        BlockEvents.rightClicked('minecraft:' + color + '_bed', function (event) {
            var player = event.player || event.entity
            if (!player) return
            var dim = String(player.level.dimension)
            if (dim === 'minecraft:the_nether' || dim === 'minecraft:the_end') awtGrantAdvancement(player, M + 'wrong_bed')
        })
    })

    // cat_gift 允许的物品来自原版 gameplay/cat_morning_gift 战利品表。
    // shortcut: 礼物掉落物无标记，用「刚睡醒 + 附近有驯服猫 + 捡到表内物品」近似，会误判同源物品。
    var GIFTS = ['minecraft:rabbit_hide', 'minecraft:rabbit_foot', 'minecraft:chicken', 'minecraft:feather',
        'minecraft:rotten_flesh', 'minecraft:string', 'minecraft:phantom_membrane']

    PlayerEvents.tick(function (event) {
        var player = event.player
        var d = player.persistentData
        var t = d.getInt('awt_moj_tick') + 1
        d.putInt('awt_moj_tick', t)

        var sleeping = player.isSleeping()
        if (d.getBoolean('awt_was_sleeping') && !sleeping) d.putInt('awt_woke_t', t)
        d.putBoolean('awt_was_sleeping', sleeping)

        // water_clutch：从至少 30 格坠落，落水且存活
        var fd = player.fallDistance
        if (fd > d.getDouble('awt_fall_peak')) d.putDouble('awt_fall_peak', fd)
        if (player.isInWater() && player.isAlive() && d.getDouble('awt_fall_peak') >= 30) {
            awtGrantAdvancement(player, M + 'water_clutch')
        }
        if (fd === 0 && !player.isInWater()) d.putDouble('awt_fall_peak', 0)

        // panda_sneeze：EntityEvents 没有 tick，只能靠玩家 tick 轮询附近熊猫
        if (t % 20 === 0 && !d.getBoolean('awt_granted_' + M + 'panda_sneeze')) {
            try {
                var box = player.boundingBox.inflate(16)
                var hit = false
                player.level.getEntities(player, box).forEach(function (e) {
                    if (e.type === 'minecraft:panda' && e.isSneezing && e.isSneezing()) hit = true
                })
                if (hit) awtGrantAdvancement(player, M + 'panda_sneeze')
            } catch (e) { /* 下轮重试 */ }
        }
    })

    ItemEvents.pickedUp(function (event) {
        var player = event.entity || event.player
        var item = event.item
        if (!player || !item || GIFTS.indexOf(String(item.id)) === -1) return
        var d = player.persistentData
        if (d.getInt('awt_moj_tick') - d.getInt('awt_woke_t') > 200) return
        try {
            var box = player.boundingBox.inflate(16)
            var ok = false
            player.level.getEntities(player, box).forEach(function (e) {
                if (e.type === 'minecraft:cat' && e.isTame && e.isTame()) ok = true
            })
            if (ok) awtGrantAdvancement(player, M + 'cat_gift')
        } catch (e) { /* 下轮重试 */ }
    })

    // 死亡类成就（trailblazer:death_attack_*，直接挂 awt:moment_of_joy/root）：msgId 与成就后缀一一对应，
    // msgId 全部取自各模组 data/*/damage_type/*.json 的 message_id（已逐个核对）。
    var DEATH_ADV = {
        'anvil': 'anvil',
        'arrow': 'arrow',
        'badRespawnPoint': 'bad_respawn_point',
        'cactus': 'cactus',
        'cramming': 'cramming',
        'drown': 'drown',
        'fall': 'fall',
        'fallingStalactite': 'falling_stalactite',
        'fireworks': 'fireworks',
        'flyIntoWall': 'fly_into_wall',
        'freeze': 'freeze',
        'hotFloor': 'hot_floor',
        'inWall': 'in_wall',
        'lightningBolt': 'lightning_bolt',
        'starve': 'starve',
        'sting': 'sting',
        'sweetBerryBush': 'sweet_berry_bush',
        'thorns': 'thorns',
        'refurbished_furniture.ceiling_fan': 'ceiling_fan',
        'twilightforest.acid_rain': 'twilightforest_acid_rain',
        'twilightforest.failedChallenge': 'twilightforest_failed_challenge',
        'twilightforest.yeeted': 'twilightforest_yeeted',
        'create.cuckoo_surprise': 'create_cuckoo_surprise',
        'create.run_over': 'create_run_over',
        'b_2': 'oneiricconcept_b_2',
        'honkai': 'oneiricconcept_honkai',
        'naturalist.hedgehog_throw': 'naturalist_hedgehog_throw',
        'sea_urchin': 'spawn_sea_urchin',
        'utilitarian.drit': 'utilitarian_drit',
        'utilitarian.grrass': 'utilitarian_grrass'
    }

    EntityEvents.death(function (event) {
        var player = event.entity
        if (!player || player.type !== 'minecraft:player') return
        var suffix = DEATH_ADV[String(event.source.msgId)]
        if (!suffix) return
        awtGrantAdvancement(player, 'trailblazer:death_attack_' + suffix)
    })

    // goat_ram / bee_angry / under_pressure：被对应来源伤害且存活
    EntityEvents.afterHurt(function (event) {
        var player = event.entity
        if (!player || player.type !== 'minecraft:player' || !player.isAlive()) return
        var src = event.source
        var attacker = src.entity
        var msg = String(src.msgId)
        if (attacker && attacker.type === 'minecraft:goat') awtGrantAdvancement(player, M + 'goat_ram')
        if (msg === 'sting' || (attacker && attacker.type === 'minecraft:bee')) awtGrantAdvancement(player, M + 'bee_angry')
        if (msg === 'anvil') awtGrantAdvancement(player, M + 'under_pressure')
    })
})()

// shear_snowman_head：原版 1.21.1 的 SnowGolem.mobInteract 直接返回 PASS，右键剪刀无效
// （只有发射器经 ShearsDispenseItemBehavior 能剪）。这里补上右键剪切并授予。
// 该事件客户端也会收到，只在服务端执行，避免本地南瓜状态与耐久不同步。
NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$EntityInteract'), event => {
    if (event.level.isClientSide) return
    var item = event.itemStack
    if (!item || String(item.id) !== 'minecraft:shears') return
    var target = event.target
    if (!target || target.type !== 'minecraft:snow_golem' || !target.hasPumpkin()) return
    target.shear(Java.loadClass('net.minecraft.sounds.SoundSource').PLAYERS)
    // shortcut: 一律按主手扣 1 点耐久，不区分副手
    item.hurtAndBreak(1, event.entity, Java.loadClass('net.minecraft.world.entity.EquipmentSlot').MAINHAND)
    awtGrantAdvancement(event.entity, MOJ + 'shear_snowman_head')
})
