// 农民 (minecraft:farmer)
MoreJS.villagerTrades(event => {
    event.addTrade(
        'minecraft:farmer',
        3,
        [TradeItem.of('minecraft:emerald', 1)],
        TradeItem.of('flavor_immersed_daily:saltywater', 4)
    ).maxUses(12).villagerExperience(5)

    event.addTrade(
        'minecraft:farmer',
        4,
        [TradeItem.of('minecraft:emerald', 1)],
        TradeItem.of('flavor_immersed_daily:saltywater', 4)
    ).maxUses(12).villagerExperience(5)

    event.addTrade(
        'minecraft:farmer',
        4,
        [TradeItem.of('minecraft:emerald', 1)],
        TradeItem.of('minecraft:honeycomb', 2)
    ).maxUses(6).villagerExperience(5)

    event.addTrade(
        'minecraft:farmer',
        4,
        [TradeItem.of('minecraft:emerald', 1)],
        TradeItem.of('minecraft:honey_bottle', 3)
    ).maxUses(8).villagerExperience(5)

    // 野果作物堆：1 级农民
    ;['temperatewildfruit', 'tropicalwild_fruit', 'wildfruitincoldzone'].forEach(function (name) {
        event.addTrade(
            'minecraft:farmer',
            1,
            [TradeItem.of('minecraft:emerald', 1)],
            TradeItem.of('flavor_immersed_daily:' + name, 6)
        ).maxUses(8).villagerExperience(5)
    })

    var uses = [0, 12, 10, 8, 6, 4]
    var xp = [0, 2, 5, 10, 15, 20]

    function sell(lvl, emeralds, item, count) {
        event.addTrade('minecraft:farmer', lvl, [TradeItem.of('minecraft:emerald', emeralds)], TradeItem.of(item, count))
            .maxUses(uses[lvl]).villagerExperience(xp[lvl])
    }
    function buy(lvl, item, count, emeralds) {
        event.addTrade('minecraft:farmer', lvl, [TradeItem.of(item, count)], TradeItem.of('minecraft:emerald', emeralds))
            .maxUses(uses[lvl]).villagerExperience(xp[lvl])
    }

    // 1 级
    sell(1, 1, 'flavor_immersed_daily:cornseed', 4)                 // 1绿宝石 -> 玉米作物 x4
    sell(1, 1, 'flavor_immersed_daily:tomatoseed', 4)               // 1绿宝石 -> 番茄籽 x4
    sell(1, 1, 'flavor_immersed_daily:cucumberseeds', 4)            // 1绿宝石 -> 黄瓜藤 x4
    sell(1, 1, 'flavor_immersed_daily:chineseleavesseed', 4)        // 1绿宝石 -> 白菜作物 x4
    sell(1, 1, 'flavor_immersed_daily_argo:hop_seed', 4)            // 1绿宝石 -> 啤酒花种子 x4
    buy(1, 'flavor_immersed_daily:strawberry', 8, 1)                // 草莓 x8 -> 1绿宝石

    // 2 级
    sell(2, 2, 'flavor_immersed_daily:radishseed', 4)               // 2绿宝石 -> 白萝卜作物 x4
    sell(2, 2, 'flavor_immersed_daily:onionseed', 4)                // 2绿宝石 -> 洋葱作物 x4
    sell(2, 2, 'flavor_immersed_daily:garlicseed', 4)               // 2绿宝石 -> 大蒜作物 x4
    sell(2, 2, 'flavor_immersed_daily_argo:shepherds_purse_seeds', 4) // 2绿宝石 -> 荠菜种子 x4
    buy(2, 'flavor_immersed_daily:tomato', 6, 1)                    // 番茄 x6 -> 1绿宝石
    buy(2, 'flavor_immersed_daily:cucumber', 6, 1)                  // 黄瓜 x6 -> 1绿宝石

    // 3 级
    sell(3, 3, 'flavor_immersed_daily_argo:organic_fertilizer', 2)  // 3绿宝石 -> 有机肥料 x2
    sell(3, 3, 'flavor_immersed_daily_argo:herbicide', 1)           // 3绿宝石 -> 除草剂 x1
    sell(3, 3, 'flavor_immersed_daily:trellis', 2)                  // 3绿宝石 -> 作物架 x2
    sell(3, 4, 'flavor_immersed_daily_argo:watering_can', 1)        // 4绿宝石 -> 洒水壶 x1
    buy(3, 'flavor_immersed_daily:corn', 4, 1)                      // 玉米 x4 -> 1绿宝石
    buy(3, 'flavor_immersed_daily:sweetpotato', 6, 2)               // 红薯 x6 -> 2绿宝石

    // 4 级
    sell(4, 6, 'flavor_immersed_daily_argo:sickle', 1)              // 6绿宝石 -> 镰刀 x1
    sell(4, 6, 'flavor_immersed_daily_argo:harrow', 1)              // 6绿宝石 -> 耙子 x1
    sell(4, 8, 'flavor_immersed_daily_argo:scarecrow', 1)           // 8绿宝石 -> 稻草人 x1
    sell(4, 8, 'flavor_immersed_daily_argo:septic_tank', 1)         // 8绿宝石 -> 化粪发酵桶 x1
    buy(4, 'flavor_immersed_daily:blueberry', 8, 2)                 // 蓝莓 x8 -> 2绿宝石
    buy(4, 'flavor_immersed_daily:ginger', 6, 2)                    // 生姜 x6 -> 2绿宝石

    // 5 级
    event.addTrade('minecraft:farmer', 5, [TradeItem.of('minecraft:emerald', 10)],
        TradeItem.of('flavor_immersed_daily_argo:jinkela', 1)).maxUses(8).villagerExperience(20)  // 10绿宝石 -> 金坷垃 x1（限购8）
    sell(5, 12, 'flavor_immersed_daily_argo:poultry_catching_net', 1)  // 12绿宝石 -> 编制麻袋 x1
    sell(5, 12, 'flavor_immersed_daily_argo:rod_bamboo', 1)            // 12绿宝石 -> 竹节竿 x1
    sell(5, 8, 'flavor_immersed_daily_argo:feed_seed', 4)              // 8绿宝石 -> 稻谷饲料 x4
    sell(5, 10, 'flavor_immersed_daily:agriculturalappraisalmachine', 1) // 10绿宝石 -> 农产鉴定机 x1
    sell(5, 10, 'flavor_immersed_daily:filtervat', 1)                  // 10绿宝石 -> 净化水桶 x1
})
