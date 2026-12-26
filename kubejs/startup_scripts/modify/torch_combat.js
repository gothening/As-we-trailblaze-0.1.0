// minecraft:torch：攻击伤害 4（玩家基础 1 + 3）
ItemEvents.modification(event => {
    event.modify('minecraft:torch', item => {
        item.attackDamage = 3
    })
})

console.info('[As We Trailblaze] torch attack damage script loaded.')
