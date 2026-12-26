// 皮匠 (minecraft:leatherworker)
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
    // 皮匠 (minecraft:leatherworker)
    sell('minecraft:leatherworker', 1, 3, 'twilightforest:travellers_boots', 1)  // 3绿宝石 -> 旅行者靴子 x1
    sell('minecraft:leatherworker', 1, 3, 'twilightforest:travellers_gloves', 1)  // 3绿宝石 -> 旅行者手套 x1
    buy('minecraft:leatherworker', 1, 'flavor_immersed_daily:rawpigskin', 6, 1)  // 生猪皮 x6 -> 1绿宝石
    sell('minecraft:leatherworker', 2, 5, 'twilightforest:travellers_belt', 1)  // 5绿宝石 -> 旅行者腰带 x1
    sell('minecraft:leatherworker', 2, 6, 'quark:backpack', 1)  // 6绿宝石 -> 背包 x1
    transform('minecraft:leatherworker', 2, 'flavor_immersed_daily:rawpigskin', 2, 1, 'twilightforest:tanned_leather', 1)  // 生猪皮 x2 + 1绿宝石 -> 鞣制皮革 x1
    sell('minecraft:leatherworker', 3, 8, 'twilightforest:travellers_vest', 1)  // 8绿宝石 -> 旅行者马甲 x1
    sell('minecraft:leatherworker', 3, 8, 'twilightforest:travellers_goggles', 1)  // 8绿宝石 -> 旅行者护目镜 x1
    buy('minecraft:leatherworker', 3, 'naturalist:snail_shell', 4, 1)  // 蜗牛壳 x4 -> 1绿宝石
    sell('minecraft:leatherworker', 4, 14, 'twilightforest:travellers_wings', 1)  // 14绿宝石 -> 旅行者之翼 x1
    sell('minecraft:leatherworker', 4, 12, 'quark:bonded_leather', 2)  // 12绿宝石 -> 打包皮革 x2
    buy('minecraft:leatherworker', 4, 'naturalist:antler', 2, 4)  // 鹿角 x2 -> 4绿宝石
    sell('minecraft:leatherworker', 5, 24, 'artifacts:bunny_hoppers', 1)  // 24绿宝石 -> 跃兔鞋 x1
    sell('minecraft:leatherworker', 5, 18, 'twilightforest:alpha_yeti_fur', 1)  // 18绿宝石 -> 雪怪首领毛皮 x1
    buy('minecraft:leatherworker', 5, 'flavor_immersed_daily:bullhorn', 2, 4)  // 牛角 x2 -> 4绿宝石
})
