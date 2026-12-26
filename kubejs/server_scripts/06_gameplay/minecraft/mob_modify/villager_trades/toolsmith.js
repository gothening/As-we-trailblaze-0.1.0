// 工具匠 (minecraft:toolsmith)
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
event.addTrade(
        'minecraft:toolsmith',
   5,
    [TradeItem.of('minecraft:emerald', 24)],
    TradeItem.of('minecraft:netherite_ingot', 1)
).maxUses(1).villagerExperience(10)

    // 工具匠 (minecraft:toolsmith)
    sell('minecraft:toolsmith', 1, 3, 'create:wrench', 1)  // 3绿宝石 -> 扳手 x1
    sell('minecraft:toolsmith', 1, 3, 'ad_astra:wrench', 1)  // 3绿宝石 -> 扳手 x1
    buy('minecraft:toolsmith', 1, 'create:andesite_alloy', 12, 1)  // 安山合金 x12 -> 1绿宝石
    sell('minecraft:toolsmith', 2, 5, 'oritech:wrench', 1)  // 5绿宝石 -> 管道扳手 x1
    sell('minecraft:toolsmith', 2, 6, 'twilightforest:ironwood_pickaxe', 1)  // 6绿宝石 -> 铁木镐 x1
    sell('minecraft:toolsmith', 2, 6, 'twilightforest:ironwood_axe', 1)  // 6绿宝石 -> 铁木斧 x1
    sell('minecraft:toolsmith', 3, 8, 'oritech:hand_drill', 1)  // 8绿宝石 -> 手钻 x1
    sell('minecraft:toolsmith', 3, 8, 'twilightforest:steeleaf_pickaxe', 1)  // 8绿宝石 -> 钢叶镐 x1
    transform('minecraft:toolsmith', 3, 'minecraft:iron_ingot', 4, 4, 'oritech:chainsaw', 1)  // 铁锭 x4 + 4绿宝石 -> 链锯 x1
    sell('minecraft:toolsmith', 4, 10, 'mekanism:configurator', 1)  // 10绿宝石 -> 配置工具 x1
    sell('minecraft:toolsmith', 4, 12, 'twilightforest:knightmetal_pickaxe', 1)  // 12绿宝石 -> 骑士镐 x1
    buy('minecraft:toolsmith', 4, 'twilightforest:knightmetal_ingot', 4, 6)  // 骑士金属锭 x4 -> 6绿宝石
    sell('minecraft:toolsmith', 5, 24, 'twilightforest:fiery_pickaxe', 1)  // 24绿宝石 -> 炽铁镐 x1
    sell('minecraft:toolsmith', 5, 40, 'twilightforest:giant_pickaxe', 1)  // 40绿宝石 -> 巨人镐 x1
})
