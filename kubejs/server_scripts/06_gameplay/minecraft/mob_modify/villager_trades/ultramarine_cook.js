// 厨师 (ultramarine:cook)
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
    // 厨师 (ultramarine:cook)
    sell('ultramarine:cook', 1, 2, 'ultramarine:baozi', 4)  // 2绿宝石 -> 包子 x4
    sell('ultramarine:cook', 1, 2, 'ultramarine:mung_bean_cake', 4)  // 2绿宝石 -> 绿豆糕 x4
    buy('ultramarine:cook', 1, 'ultramarine:raw_meat', 8, 1)  // 生肉 x8 -> 1绿宝石
    sell('ultramarine:cook', 2, 4, 'ultramarine:xiaolongbao', 4)  // 4绿宝石 -> 小笼包 x4
    sell('ultramarine:cook', 2, 4, 'ultramarine:cooked_meat', 3)  // 4绿宝石 -> 熟肉 x3
    transform('ultramarine:cook', 2, 'ultramarine:raw_meat', 2, 1, 'ultramarine:plated_ham', 1)  // 生肉 x2 + 1绿宝石 -> 盘装大腿肉 x1
    sell('ultramarine:cook', 3, 6, 'ultramarine:mooncake', 2)  // 6绿宝石 -> 月饼 x2
    sell('ultramarine:cook', 3, 6, 'ultramarine:plated_mooncakes', 1)  // 6绿宝石 -> 盘装月饼 x1
    sell('ultramarine:cook', 3, 6, 'ultramarine:chinese_herbs_bag', 2)  // 6绿宝石 -> 中药包 x2
    sell('ultramarine:cook', 4, 10, 'ultramarine:black_porcelain_plate', 2)  // 10绿宝石 -> 黑瓷盘 x2
    sell('ultramarine:cook', 4, 10, 'ultramarine:blue_and_white_porcelain_bowl', 2)  // 10绿宝石 -> 青花瓷碗 x2
    sell('ultramarine:cook', 4, 12, 'ultramarine:porcelain_teapot', 1)  // 12绿宝石 -> 水壶 x1
    transform('ultramarine:cook', 4, 'ultramarine:blue_and_white_porcelain_piece', 4, 3, 'ultramarine:blue_and_white_porcelain_vase', 1)  // 青花瓷片 x4 + 3绿宝石 -> 青花瓷瓶 x1
    sell('ultramarine:cook', 5, 16, 'ultramarine:plated_fish', 1)  // 16绿宝石 -> 盘装鱼 x1
    sell('ultramarine:cook', 5, 16, 'ultramarine:wine_pot', 1)  // 16绿宝石 -> 酒壶 x1
    sell('ultramarine:cook', 5, 24, 'ultramarine:large_blue_and_white_porcelain_vase', 1)  // 24绿宝石 -> 青花瓷大瓶 x1
})
