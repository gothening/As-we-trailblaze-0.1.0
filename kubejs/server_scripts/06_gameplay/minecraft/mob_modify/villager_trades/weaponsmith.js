// 武器匠 (minecraft:weaponsmith)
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
        'minecraft:weaponsmith',
   5,
    [TradeItem.of('minecraft:emerald', 18)],
    TradeItem.of('minecraft:netherite_ingot', 1)
).maxUses(1).villagerExperience(10)

event.addTrade(
        'minecraft:weaponsmith',
   5,
    [TradeItem.of('minecraft:netherite_ingot', 1)],
    TradeItem.of('minecraft:emerald', 6)
).maxUses(8).villagerExperience(10)

event.addTrade(
        'minecraft:weaponsmith',
   3,
    [TradeItem.of('minecraft:emerald', 8)],
    TradeItem.of('minecraft:grindstone', 1)
).maxUses(1).villagerExperience(10)

    // 武器匠 (minecraft:weaponsmith)
    sell('minecraft:weaponsmith', 1, 3, 'primogemcraft:dull_blade', 1)  // 3绿宝石 -> 无锋剑 x1
    sell('minecraft:weaponsmith', 1, 4, 'primogemcraft:beginners_protector', 1)  // 4绿宝石 -> 新手长枪 x1
    buy('minecraft:weaponsmith', 1, 'twilightforest:wrought_iron_bar', 8, 1)  // 锻铁锭 x8 -> 1绿宝石
    sell('minecraft:weaponsmith', 2, 5, 'primogemcraft:black_tassel', 1)  // 5绿宝石 -> 黑缨枪 x1
    sell('minecraft:weaponsmith', 2, 6, 'twilightforest:ironwood_sword', 1)  // 6绿宝石 -> 铁木剑 x1
    sell('minecraft:weaponsmith', 2, 6, 'primogemcraft:favonius_lance', 1)  // 6绿宝石 -> §b西风长枪 x1
    sell('minecraft:weaponsmith', 3, 10, 'twilightforest:knightmetal_sword', 1)  // 10绿宝石 -> 骑士剑 x1
    sell('minecraft:weaponsmith', 3, 10, 'primogemcraft:harbinger_of_dawn', 1)  // 10绿宝石 -> 黎明神剑 x1
    sell('minecraft:weaponsmith', 3, 12, 'twilightforest:gold_minotaur_axe', 1)  // 12绿宝石 -> 金米诺陶战斧 x1
    sell('minecraft:weaponsmith', 4, 16, 'twilightforest:ice_sword', 1)  // 16绿宝石 -> 寒冰剑 x1
    buy('minecraft:weaponsmith', 4, 'twilightforest:steeleaf_ingot', 4, 2)  // 钢叶 x4 -> 2绿宝石
    sell('minecraft:weaponsmith', 5, 28, 'twilightforest:fiery_sword', 1)  // 28绿宝石 -> 炽铁剑 x1
    sell('minecraft:weaponsmith', 5, 36, 'twilightforest:diamond_minotaur_axe', 1)  // 36绿宝石 -> 钻石米诺陶战斧 x1
})
