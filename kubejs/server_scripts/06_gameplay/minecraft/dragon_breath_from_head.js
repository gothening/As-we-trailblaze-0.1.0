// 玻璃瓶右键末影龙首，获得龙息
// 支持放置的龙首和墙上的龙首

const DRAGON_HEADS = [
  'minecraft:dragon_head',
  'minecraft:dragon_wall_head'
]

DRAGON_HEADS.forEach(id => {
  BlockEvents.rightClicked(id, event => {
    // 只处理主手，防止主副手重复触发
    if (event.hand == 'OFF_HAND') return

    const item = event.item
    const player = event.player

    // 必须手持玻璃瓶
    if (item.id != 'minecraft:glass_bottle') return

    // giveInHand 优先塞回选中槽，满背包时落到地面；随后扣一个玻璃瓶
    player.giveInHand('minecraft:dragon_breath')
    item.count--

    // 结束本次交互
    event.cancel()
  })
})