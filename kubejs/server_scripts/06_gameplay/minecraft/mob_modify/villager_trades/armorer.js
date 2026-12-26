// 盔甲匠 (minecraft:armorer)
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
    // 盔甲匠 (minecraft:armorer)
    sell('minecraft:armorer', 1, 3, 'create:cardboard_helmet', 1)  // 3绿宝石 -> 纸板头盔 x1
    sell('minecraft:armorer', 1, 3, 'create:cardboard_boots', 1)  // 3绿宝石 -> 纸板靴子 x1
    buy('minecraft:armorer', 1, 'twilightforest:armor_shard', 6, 1)  // 装甲碎片 x6 -> 1绿宝石
    sell('minecraft:armorer', 2, 6, 'twilightforest:ironwood_helmet', 1)  // 6绿宝石 -> 铁木头盔 x1
    sell('minecraft:armorer', 2, 6, 'twilightforest:steeleaf_helmet', 1)  // 6绿宝石 -> 钢叶头盔 x1
    transform('minecraft:armorer', 2, 'twilightforest:ironwood_ingot', 4, 2, 'twilightforest:ironwood_chestplate', 1)  // 铁木锭 x4 + 2绿宝石 -> 铁木胸甲 x1
    sell('minecraft:armorer', 3, 10, 'twilightforest:knightmetal_helmet', 1)  // 10绿宝石 -> 骑士头盔 x1
    sell('minecraft:armorer', 3, 10, 'mekanism:hazmat_gown', 1)  // 10绿宝石 -> 防辐射外衣 x1
    transform('minecraft:armorer', 3, 'twilightforest:steeleaf_ingot', 4, 3, 'twilightforest:steeleaf_chestplate', 1)  // 钢叶 x4 + 3绿宝石 -> 钢叶胸甲 x1
    sell('minecraft:armorer', 4, 18, 'twilightforest:yeti_helmet', 1)  // 18绿宝石 -> 雪怪角盔 x1
    sell('minecraft:armorer', 4, 16, 'ad_astra:space_helmet', 1)  // 16绿宝石 -> 航天头盔 x1
    transform('minecraft:armorer', 4, 'twilightforest:arctic_fur', 3, 6, 'twilightforest:arctic_chestplate', 1)  // 极地毛皮 x3 + 6绿宝石 -> 极地皮衣 x1
    sell('minecraft:armorer', 5, 32, 'twilightforest:fiery_chestplate', 1)  // 32绿宝石 -> 炽铁胸甲 x1
    transform('minecraft:armorer', 5, 'twilightforest:knightmetal_ingot', 4, 12, 'twilightforest:knightmetal_chestplate', 1)  // 骑士金属锭 x4 + 12绿宝石 -> 骑士胸甲 x1
})
