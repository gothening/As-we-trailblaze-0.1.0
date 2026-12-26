// waystones:waystone 的硬度与爆炸抗性对齐 minecraft:bedrock（-1 / 3600000）
BlockEvents.modification(event => {
    event.modify('waystones:waystone', block => {
        block.setDestroySpeed(-1)
        block.setExplosionResistance(3600000)
    })
})
