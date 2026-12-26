// 原石学家 (primogemcraft:primogem_scholar)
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
    // 原石学家 (primogemcraft:primogem_scholar)
    sell('primogemcraft:primogem_scholar', 1, 2, 'primogemcraft:primogem_shard', 4)  // 2绿宝石 -> 原石碎片 x4
    sell('primogemcraft:primogem_scholar', 1, 2, 'primogemcraft:primogem_dust', 4)  // 2绿宝石 -> 原石粉尘 x4
    sell('primogemcraft:primogem_scholar', 1, 2, 'primogemcraft:mora', 16)  // 2绿宝石 -> 摩拉 x16
    sell('primogemcraft:primogem_scholar', 2, 5, 'primogemcraft:refined_mora', 4)  // 5绿宝石 -> 精致摩拉 x4
    sell('primogemcraft:primogem_scholar', 2, 4, 'primogemcraft:masterless_stardust', 2)  // 4绿宝石 -> §b无主的星尘 x2
    transform('primogemcraft:primogem_scholar', 2, 'primogemcraft:primogem_dust', 3, 1, 'primogemcraft:primogem_billet', 1)  // 原石粉尘 x3 + 1绿宝石 -> §b原石原胚 x1
    sell('primogemcraft:primogem_scholar', 3, 6, 'primogemcraft:elemental_crystal_dust', 4)  // 6绿宝石 -> 元素晶石粉尘 x4
    sell('primogemcraft:primogem_scholar', 3, 8, 'primogemcraft:mora_compass', 1)  // 8绿宝石 -> 摩拉罗盘 x1
    sell('primogemcraft:primogem_scholar', 3, 8, 'primogemcraft:masterless_starglitter', 2)  // 8绿宝石 -> §e无主的星辉 x2
    transform('primogemcraft:primogem_scholar', 3, 'primogemcraft:primogem_billet', 1, 2, 'primogemcraft:primogem_casket', 1)  // §b原石原胚 x1 + 2绿宝石 -> §b原石匣 x1
    sell('primogemcraft:primogem_scholar', 4, 12, 'primogemcraft:elemental_crystal', 1)  // 12绿宝石 -> §d§kaha§f元素晶体§d§kaha x1
    sell('primogemcraft:primogem_scholar', 4, 14, 'primogemcraft:acquaint_fate', 2)  // 14绿宝石 -> 相遇之缘 x2
    sell('primogemcraft:primogem_scholar', 4, 16, 'primogemcraft:complete_mora_compass', 1)  // 16绿宝石 -> 完整的摩拉罗盘 x1
    sell('primogemcraft:primogem_scholar', 5, 24, 'primogemcraft:intertwined_fate', 2)  // 24绿宝石 -> 纠缠之缘 x2
    sell('primogemcraft:primogem_scholar', 5, 24, 'primogemcraft:heros_wit', 3)  // 24绿宝石 -> 大英雄的经验书 x3
    sell('primogemcraft:primogem_scholar', 5, 20, 'primogemcraft:mora_casket', 1)  // 20绿宝石 -> 摩拉匣 x1
})
