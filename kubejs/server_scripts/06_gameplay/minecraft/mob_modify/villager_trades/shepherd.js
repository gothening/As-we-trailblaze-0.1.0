// 牧羊人 (minecraft:shepherd)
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
    // 牧羊人 (minecraft:shepherd)
    sell('minecraft:shepherd', 1, 3, 'kaleidoscope_cookery:straw_hat', 1)  // 3绿宝石 -> 草帽 x1
    sell('minecraft:shepherd', 1, 2, 'quark:rope', 4)  // 2绿宝石 -> 绳卷 x4
    buy('minecraft:shepherd', 1, 'flavor_immersed_daily_argo:line_cotton', 8, 1)  // 棉线 x8 -> 1绿宝石
    sell('minecraft:shepherd', 2, 4, 'flavor_immersed_daily_argo:silk', 2)  // 4绿宝石 -> 丝绸 x2
    sell('minecraft:shepherd', 2, 6, 'kaleidoscope_cookery:straw_hat_flower', 1)  // 6绿宝石 -> 缀花草帽 x1
    sell('minecraft:shepherd', 2, 5, 'amendments:dye_bottle', 2)  // 5绿宝石 -> 染料瓶 x2
    sell('minecraft:shepherd', 3, 8, 'flavor_immersed_daily_argo:blank_silk_hat', 1)  // 8绿宝石 -> 空白丝绸帽子 x1
    sell('minecraft:shepherd', 3, 8, 'flavor_immersed_daily_argo:blank_silk_boots', 1)  // 8绿宝石 -> 空白丝绸鞋子 x1
    transform('minecraft:shepherd', 3, 'flavor_immersed_daily_argo:line_cotton', 4, 2, 'flavor_immersed_daily_argo:blank_silk_leggings', 1)  // 棉线 x4 + 2绿宝石 -> 空白丝绸下装 x1
    sell('minecraft:shepherd', 4, 12, 'flavor_immersed_daily_argo:blank_silk_tunic', 1)  // 12绿宝石 -> 空白丝绸上衣 x1
    sell('minecraft:shepherd', 4, 14, 'artifacts:cowboy_hat', 1)  // 14绿宝石 -> 牛仔帽 x1
    sell('minecraft:shepherd', 4, 12, 'artifacts:villager_hat', 1)  // 12绿宝石 -> 村民草帽 x1
    sell('minecraft:shepherd', 5, 24, 'artifacts:lucky_scarf', 1)  // 24绿宝石 -> 幸运围巾 x1
    sell('minecraft:shepherd', 5, 20, 'artifacts:superstitious_hat', 1)  // 20绿宝石 -> 迷信之帽 x1
    buy('minecraft:shepherd', 5, 'flavor_immersed_daily_argo:silk', 4, 3)  // 丝绸 x4 -> 3绿宝石
})
