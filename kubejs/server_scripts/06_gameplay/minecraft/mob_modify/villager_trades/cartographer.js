// 制图师 (minecraft:cartographer)
MoreJS.villagerTrades(event => {
    var uses = [0, 12, 10, 8, 6, 4]
    var xp = [0, 2, 5, 10, 15, 20]

    function sell(prof, lvl, emeralds, item, count) {
        event.addTrade(prof, lvl, [TradeItem.of('minecraft:emerald', emeralds)], TradeItem.of(item, count))
            .maxUses(uses[lvl]).villagerExperience(xp[lvl])
    }
    function buy(prof, lvl, item, count, emeralds) {
        event.addTrade(prof, lvl, [TradeItem.of(item, count)], TradeItem.of('minecraft:emerald', emeralds))
            .maxUses(uses[lvl]).villagerExperience(xp[lvl])
    }
    function transform(prof, lvl, item, count, emeralds, result, resultCount) {
        event.addTrade(prof, lvl, [TradeItem.of(item, count), TradeItem.of('minecraft:emerald', emeralds)], TradeItem.of(result, resultCount))
            .maxUses(uses[lvl]).villagerExperience(xp[lvl])
    }
    // 制图师 (minecraft:cartographer)
    sell('minecraft:cartographer', 1, 2, 'waystones:return_scroll', 2)  // 2绿宝石 -> 返回卷轴 x2
    sell('minecraft:cartographer', 1, 2, 'waystones:blank_scroll', 4)  // 2绿宝石 -> 空白卷轴 x4
    buy('minecraft:cartographer', 1, 'twilightforest:raven_feather', 6, 1)  // 渡鸦羽毛 x6 -> 1绿宝石
    sell('minecraft:cartographer', 2, 6, 'twilightforest:magic_map', 1)  // 6绿宝石 -> 空白魔法地图 x1
    sell('minecraft:cartographer', 2, 6, 'twilightforest:maze_map', 1)  // 6绿宝石 -> 空白迷宫地图 x1
    transform('minecraft:cartographer', 2, 'waystones:blank_scroll', 1, 2, 'waystones:warp_scroll', 1)  // 空白卷轴 x1 + 2绿宝石 -> 传送卷轴 x1
    sell('minecraft:cartographer', 3, 8, 'twilightforest:ore_map', 1)  // 8绿宝石 -> 空白迷宫/矿石地图 x1
    sell('minecraft:cartographer', 3, 8, 'waystones:bound_scroll', 2)  // 8绿宝石 -> 绑定卷轴 x2
    buy('minecraft:cartographer', 3, 'twilightforest:maze_map_focus', 1, 4)  // 迷宫地图核心 x1 -> 4绿宝石
    sell('minecraft:cartographer', 4, 14, 'primogemcraft:mora_compass', 1)  // 14绿宝石 -> 摩拉罗盘 x1
    sell('minecraft:cartographer', 4, 14, 'ae2:meteorite_compass', 1)  // 14绿宝石 -> 陨石罗盘 x1
    sell('minecraft:cartographer', 4, 16, 'waystones:portal_scroll', 1)  // 16绿宝石 -> 传送门卷轴 x1
    sell('minecraft:cartographer', 5, 24, 'travelerscompass:travelerscompass', 1)  // 24绿宝石 -> 旅行者指南针 x1
    sell('minecraft:cartographer', 5, 32, 'primogemcraft:complete_mora_compass', 1)  // 32绿宝石 -> 完整的摩拉罗盘 x1
})
