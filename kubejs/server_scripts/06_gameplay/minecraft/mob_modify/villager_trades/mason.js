// 石匠 (minecraft:mason)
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
        'minecraft:mason',
    5,
    [TradeItem.of('minecraft:emerald', 1)],
    TradeItem.of('minecraft:obsidian', 4)
).maxUses(6).villagerExperience(5)

    event.addTrade(
        'minecraft:mason',
    1,
    [TradeItem.of('minecraft:emerald', 1)],
    TradeItem.of('minecraft:basalt', 8)
).maxUses(8).villagerExperience(5)

    event.addTrade(
        'minecraft:mason',
    1,
    [TradeItem.of('minecraft:emerald', 1)],
    TradeItem.of('minecraft:calcite', 4)
).maxUses(8).villagerExperience(5)

    event.addTrade(
        'minecraft:mason',
    3,
    [TradeItem.of('minecraft:end_stone', 16)],
    TradeItem.of('minecraft:emerald', 1)
).maxUses(8).villagerExperience(5)

    event.addTrade(
        'minecraft:mason',
    2,
    [TradeItem.of('minecraft:netherrack', 16)],
    TradeItem.of('minecraft:emerald', 1)
).maxUses(8).villagerExperience(5)

    // 石匠 (minecraft:mason)
    sell('minecraft:mason', 1, 2, 'quark:limestone', 8)  // 2绿宝石 -> 石灰石 x8
    sell('minecraft:mason', 1, 2, 'create:limestone', 8)  // 2绿宝石 -> 石灰岩 x8
    transform('minecraft:mason', 1, 'quark:limestone', 4, 1, 'quark:limestone_bricks', 4)  // 石灰石 x4 + 1绿宝石 -> 石灰石砖 x4
    sell('minecraft:mason', 2, 4, 'quark:jasper', 4)  // 4绿宝石 -> 碧玉石 x4
    sell('minecraft:mason', 2, 4, 'create:asurine', 4)  // 4绿宝石 -> 皓蓝石 x4
    buy('minecraft:mason', 2, 'ad_astra:conglomerate', 16, 1)  // 砾岩 x16 -> 1绿宝石
    transform('minecraft:mason', 2, 'quark:jasper', 4, 1, 'quark:jasper_bricks', 4)  // 碧玉石 x4 + 1绿宝石 -> 碧玉石砖 x4
    sell('minecraft:mason', 3, 8, 'quark:permafrost', 8)  // 8绿宝石 -> 永冻石 x8
    sell('minecraft:mason', 3, 8, 'ad_astra:moon_stone', 8)  // 8绿宝石 -> 月石 x8
    transform('minecraft:mason', 3, 'quark:shale', 4, 1, 'quark:shale_bricks', 4)  // 页岩 x4 + 1绿宝石 -> 页岩砖 x4
    sell('minecraft:mason', 4, 12, 'twilightforest:mazestone_brick', 6)  // 12绿宝石 -> 迷宫石砖 x6
    sell('minecraft:mason', 4, 12, 'twilightforest:castle_brick', 6)  // 12绿宝石 -> 城堡砖 x6
    sell('minecraft:mason', 4, 12, 'twilightforest:underbrick', 6)  // 12绿宝石 -> 地下砖 x6
    sell('minecraft:mason', 5, 20, 'twilightforest:aurora_block', 2)  // 20绿宝石 -> 极光方块 x2
    sell('minecraft:mason', 5, 20, 'ad_astra:venus_stone', 6)  // 20绿宝石 -> 金星石 x6
    sell('minecraft:mason', 5, 20, 'ad_astra:venus_sandstone', 6)  // 20绿宝石 -> 金星砂岩 x6
})
