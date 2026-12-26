// 除草剪刀破坏树叶时，模组在方块中心额外生成野果（30%，三气候全局随机），无法从 KubeJS 关掉监听器。
// 掉落物与方块破坏在同一事件内派发，监听器顺序不确定，因此延迟 1 tick 按方块中心坐标核对后丢弃。
var AWT_LEAVES_TAG = Java.loadClass('net.minecraft.tags.BlockTags').LEAVES
var awtScissorLeafBreaks = []

BlockEvents.broken(event => {
    if (event.player == null) return
    if (String(event.player.getMainHandItem().id) !== 'flavor_immersed_daily:kitchenscissor') return
    if (!event.block.blockState.is(AWT_LEAVES_TAG)) return

    var now = event.level.gameTime
    awtScissorLeafBreaks = awtScissorLeafBreaks.filter(function (b) { return now - b.tick <= 2 })
    var pos = event.block.pos
    awtScissorLeafBreaks.push({ x: pos.x + 0.5, y: pos.y + 0.5, z: pos.z + 0.5, tick: now })
})

EntityEvents.spawned('minecraft:item', event => {
    var id = String(event.entity.getItem().id)
    if (id !== 'flavor_immersed_daily:temperatewildfruit'
        && id !== 'flavor_immersed_daily:tropicalwild_fruit'
        && id !== 'flavor_immersed_daily:wildfruitincoldzone') return
    if (awtScissorLeafBreaks.length === 0) return

    var entity = event.entity
    entity.server.scheduleInTicks(1, function () {
        var ex = entity.x, ey = entity.y, ez = entity.z
        for (var i = 0; i < awtScissorLeafBreaks.length; i++) {
            var b = awtScissorLeafBreaks[i]
            if (Math.abs(ex - b.x) < 0.1 && Math.abs(ey - b.y) < 0.1 && Math.abs(ez - b.z) < 0.1) {
                awtScissorLeafBreaks.splice(i, 1)
                entity.discard()
                return
            }
        }
    })
})
