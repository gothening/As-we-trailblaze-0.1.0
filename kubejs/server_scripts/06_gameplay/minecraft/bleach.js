/*
 * Gothening Bleach — welt_tech:bleach right-click bleaching
 *
 * 1) 四类原版方块走单独映射，变回"无色"：<color>_stained_glass / tinted_glass -> glass，
 *    <color>_stained_glass_pane -> glass_pane，<color>_terracotta -> terracotta，
 *    <color>_shulker_box -> shulker_box。
 * 2) 其余方块按"白色染料"处理：查 universal_dye.js 发布的 family 表（GotheningDyeLookup）。
 *    因而继承该脚本的安全类别限制：床（D 类多方块）与带 BlockEntity 的方块（旗帜等）不处理。
 * 3) 潜影盒换方块会丢盒内物品，非空时拒绝并提示，空盒才换。
 *
 * 事件与替换方式与 universal_dye.js 一致：BlockEvents.rightClicked -> LevelBlock.set(block, properties, 3)。
 * 已验证（kubejs 2101.7.2 字节码）：LevelBlock.getEntity/getContainerSize/getItem/set/getProperties、
 * Container.getContainerSize/getItem、EntityKJS.kjs$tell(Component)。
 */
;(function () {

var LOG_PREFIX = '[Gothening][Bleach]'
var BLEACH_ID = 'welt_tech:bleach'

var $BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
var $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

var COLORS = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray',
    'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black']

var COLORLESS = new Map()   // 源方块 id -> { id, block }
var BRIDGE_WARNED = false

function resolveBlock(id) {
    try {
        var block = $BuiltInRegistries.BLOCK.get($ResourceLocation.parse(id))
        if (!block) return null
        // 未注册的 id 会落到默认方块，必须比对真实 id 才认。
        if (String($BuiltInRegistries.BLOCK.getKey(block)) !== id) return null
        return block
    } catch (e) {
        return null
    }
}

function addColorless(sourceId, targetId) {
    var block = resolveBlock(targetId)
    if (!block) {
        console.warn(LOG_PREFIX + ' target block missing, mapping dropped: ' + sourceId + ' -> ' + targetId)
        return
    }
    COLORLESS.set(sourceId, { id: targetId, block: block })
}

for (var i = 0; i < COLORS.length; i++) {
    var c = COLORS[i]
    addColorless('minecraft:' + c + '_stained_glass', 'minecraft:glass')
    addColorless('minecraft:' + c + '_stained_glass_pane', 'minecraft:glass_pane')
    addColorless('minecraft:' + c + '_terracotta', 'minecraft:terracotta')
    addColorless('minecraft:' + c + '_shulker_box', 'minecraft:shulker_box')
}
addColorless('minecraft:tinted_glass', 'minecraft:glass')

// 盒子非空判定：读不到就当非空，宁可不漂白也不丢物品。
function containerHasItems(lb) {
    try {
        var be = lb.getEntity()
        if (!be) return false
        var size = be.getContainerSize()
        for (var s = 0; s < size; s++) {
            var stack = be.getItem(s)
            if (stack && !stack.isEmpty()) return true
        }
        return false
    } catch (e) {
        return true
    }
}

function whiteTarget(sourceId) {
    if (typeof GotheningDyeLookup === 'undefined' || !GotheningDyeLookup) {
        if (!BRIDGE_WARNED) {
            BRIDGE_WARNED = true
            console.warn(LOG_PREFIX + ' GotheningDyeLookup missing: white-dye equivalence disabled')
        }
        return null
    }
    try {
        return GotheningDyeLookup.whiteTargetFor(sourceId)
    } catch (e) {
        return null
    }
}

BlockEvents.rightClicked(event => {
    if (event.block.level.isClientSide()) return

    var item = event.item
    var player = event.player
    if (!item || item.isEmpty() || !player || player.isSpectator()) return
    if (String(item.id) !== BLEACH_ID) return

    var sourceId = String(event.block.id)
    var target = COLORLESS.get(sourceId) || whiteTarget(sourceId)
    if (!target || target.id === sourceId) return   // 不可漂白或已是无色：保留原交互

    if (target.id === 'minecraft:shulker_box' && containerHasItems(event.block)) {
        player.tell('潜影盒里还有东西，先清空再漂白')
        return
    }

    var replaced = false
    try {
        event.block.set(target.block, event.block.properties, 3)
        replaced = String(event.block.id) === target.id
    } catch (error) {
        try {
            replaced = String(event.block.id) === target.id
        } catch (e) {}
    }
    if (!replaced) {
        console.warn(LOG_PREFIX + ' replace failed: ' + sourceId + ' -> ' + target.id)
        return
    }

    if (!player.isCreative()) item.shrink(1)
    event.cancel()
})

console.info(LOG_PREFIX + ' loaded: colorless=' + COLORLESS.size)

})()
