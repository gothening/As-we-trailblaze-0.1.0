
ItemEvents.modifyTooltips(event => {

    // ========================================
    // 1. 单个物品：添加一行描述
    // ========================================
    event.add('minecraft:diamond', [
        Text.gray('珍贵的矿物材料。')
    ])

    // ========================================
    // 2. 单个物品：添加多行描述
    // ========================================
    event.add('minecraft:nether_star', [
        Text.gold('§l特殊材料'),
        Text.gray('蕴含强大的能量。'),
        Text.darkGray('可用于高级合成。')
    ])

    // ========================================
    // 3. 多个物品：共用描述
    // ========================================
    event.add([
        'minecraft:iron_ingot',
        'minecraft:gold_ingot'
    ], [
        Text.gray('基础金属材料。')
    ])

    // ========================================
    // 4. 按住 Shift 显示详细描述
    // ========================================
    event.add('minecraft:recovery_compass',
        { shift: false },
        Text.gray('按住 Shift 查看详细说明')
    )

    event.add('minecraft:recovery_compass',
        { shift: true },
        [
            Text.aqua('用途：定位死亡地点'),
            Text.gray('帮助寻找上次死亡时的位置。')
        ]
    )

})
