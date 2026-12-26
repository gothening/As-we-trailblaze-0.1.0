// 福鲁伊克斯研究员 (ae2:fluix_researcher)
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
    // 福鲁伊克斯研究员 (ae2:fluix_researcher)
    sell('ae2:fluix_researcher', 1, 3, 'ae2:quartz_fiber', 4)  // 3绿宝石 -> 石英纤维 x4
    sell('ae2:fluix_researcher', 1, 2, 'ae2:ender_dust', 4)  // 2绿宝石 -> 末影粉 x4
    sell('ae2:fluix_researcher', 1, 4, 'ae2:certus_quartz_dust', 4)  // 4绿宝石 -> 赛特斯石英粉 x4
    sell('ae2:fluix_researcher', 2, 5, 'ae2:formation_core', 2)  // 5绿宝石 -> 成型核心 x2
    sell('ae2:fluix_researcher', 2, 5, 'ae2:annihilation_core', 2)  // 5绿宝石 -> 破坏核心 x2
    transform('ae2:fluix_researcher', 2, 'ae2:certus_quartz_dust', 4, 2, 'ae2:fluix_dust', 4)  // 赛特斯石英粉 x4 + 2绿宝石 -> 福鲁伊克斯粉 x4
    sell('ae2:fluix_researcher', 3, 8, 'ae2:printed_silicon', 2)  // 8绿宝石 -> 硅板 x2
    sell('ae2:fluix_researcher', 3, 8, 'ae2:printed_logic_processor', 2)  // 8绿宝石 -> 逻辑电路板 x2
    sell('ae2:fluix_researcher', 3, 8, 'ae2:printed_calculation_processor', 2)  // 8绿宝石 -> 运算电路板 x2
    sell('ae2:fluix_researcher', 4, 14, 'ae2:logic_processor', 2)  // 14绿宝石 -> 逻辑处理器 x2
    sell('ae2:fluix_researcher', 4, 14, 'ae2:calculation_processor', 2)  // 14绿宝石 -> 运算处理器 x2
    sell('ae2:fluix_researcher', 4, 14, 'ae2:engineering_processor', 2)  // 14绿宝石 -> 工程处理器 x2
    sell('ae2:fluix_researcher', 5, 20, 'ae2:cell_component_1k', 1)  // 20绿宝石 -> 1k ME存储组件 x1
    sell('ae2:fluix_researcher', 5, 24, 'ae2:fluix_pearl', 1)  // 24绿宝石 -> 福鲁伊克斯珍珠 x1
    sell('ae2:fluix_researcher', 5, 16, 'ae2:blank_pattern', 8)  // 16绿宝石 -> 空白样板 x8
})
