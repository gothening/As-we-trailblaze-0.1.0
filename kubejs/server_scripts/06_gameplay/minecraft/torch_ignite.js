// 手持 minecraft:torch 近战命中时点燃目标 4 秒（等同火焰附加 I）
EntityEvents.afterHurt(event => {
    const player = event.source.player
    if (!player) return
    // 只认玩家近战（msgId "player"），排除爆炸/弹射物/模组技能等玩家来源伤害
    if (event.source.msgId !== 'player') return
    if (player.getMainHandItem().id !== 'minecraft:torch') return
    if (event.damage <= 0 || event.entity.isOnFire()) return
    event.entity.setRemainingFireTicks(80)
})

console.info('[As We Trailblaze] torch ignite script loaded.')
