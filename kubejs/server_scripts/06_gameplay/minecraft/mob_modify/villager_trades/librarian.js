// 图书管理员 (minecraft:librarian)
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
    // 图书管理员 (minecraft:librarian)
    sell('minecraft:librarian', 1, 2, 'primogemcraft:adventurers_experience', 3)  // 2绿宝石 -> 冒险家的经验书 x3
    sell('minecraft:librarian', 1, 3, 'flavor_immersed_daily_argo:fishing_handbook', 1)  // 3绿宝石 -> 钓鱼手册 x1
    buy('minecraft:librarian', 1, 'ultramarine:blue_book', 8, 1)  // 蓝色书本 x8 -> 1绿宝石
    sell('minecraft:librarian', 2, 5, 'primogemcraft:wanderers_advice', 2)  // 5绿宝石 -> 流浪者的经验书 x2
    buy('minecraft:librarian', 2, 'ultramarine:book_stack', 4, 2)  // 书堆 x4 -> 2绿宝石
    sell('minecraft:librarian', 3, 8, 'quark:ancient_tome', 1)  // 8绿宝石 -> 古卷 x1
    sell('minecraft:librarian', 3, 8, 'flavor_immersed_daily_argo:guide_book', 1)  // 8绿宝石 -> 南山-教程卷轴 x1
    sell('minecraft:librarian', 4, 20, 'primogemcraft:stack_of_enchanted_books', 1)  // 20绿宝石 -> 一叠附魔书 x1
    sell('minecraft:librarian', 5, 24, 'legendarybosses:legend_codex', 1)  // 24绿宝石 -> 传说图鉴 x1
    sell('minecraft:librarian', 5, 24, 'ae2utility:recipe_finder', 1)  // 24绿宝石 -> 配方查找器 x1
})
