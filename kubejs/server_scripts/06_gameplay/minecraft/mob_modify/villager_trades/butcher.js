// 屠夫 (minecraft:butcher)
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
        'minecraft:butcher',
   3,
    [TradeItem.of('minecraft:emerald', 3)],
    TradeItem.of('minecraft:rabbit_foot', 1)
).maxUses(12).villagerExperience(5)

    event.addTrade(
        'minecraft:butcher',
   2,
    [TradeItem.of('minecraft:emerald', 1)],
    TradeItem.of('minecraft:leather', 4)
).maxUses(12).villagerExperience(5)

    event.addTrade(
        'minecraft:butcher',
   4,
    [TradeItem.of('minecraft:emerald', 30)],
    TradeItem.of('flavor_immersed_daily:deadchicken', 1)
).maxUses(4).villagerExperience(10)

    event.addTrade(
        'minecraft:butcher',
   4,
    [TradeItem.of('minecraft:emerald', 45)],
    TradeItem.of('flavor_immersed_daily:deadpig', 1)
).maxUses(2).villagerExperience(10)

    event.addTrade(
        'minecraft:butcher',
   4,
    [TradeItem.of('minecraft:emerald', 40)],
    TradeItem.of('flavor_immersed_daily:deadsheep', 1)
).maxUses(2).villagerExperience(10)

event.addTrade(
        'minecraft:butcher',
   4,
    [TradeItem.of('minecraft:emerald', 40)],
    TradeItem.of('flavor_immersed_daily:deadcattle', 1)
).maxUses(2).villagerExperience(10)

event.addTrade(
        'minecraft:butcher',
   5,
    [TradeItem.of('minecraft:emerald_block', 10)],
    TradeItem.of('artifacts:everlasting_beef', 1)
).maxUses(1).villagerExperience(10)

    // 屠夫 (minecraft:butcher)
    sell('minecraft:butcher', 1, 2, 'flavor_immersed_daily:cookedchickenleg', 4)  // 2绿宝石 -> 烤鸡腿 x4
    sell('minecraft:butcher', 1, 3, 'twilightforest:beef_jerky', 3)  // 3绿宝石 -> 牛肉干 x3
    transform('minecraft:butcher', 1, 'flavor_immersed_daily:rawchickenwing', 2, 1, 'flavor_immersed_daily:cookedchickenwing', 2)  // 生鸡翅 x2 + 1绿宝石 -> 烤鸡翅 x2
    sell('minecraft:butcher', 2, 5, 'flavor_immersed_daily:cookedpigsparerib', 3)  // 5绿宝石 -> 烤猪排骨 x3
    sell('minecraft:butcher', 2, 5, 'twilightforest:cooked_venison', 2)  // 5绿宝石 -> 鹿肉排 x2
    buy('minecraft:butcher', 2, 'flavor_immersed_daily:rawpigstreakypork', 8, 1)  // 生猪五花肉 x8 -> 1绿宝石
    sell('minecraft:butcher', 3, 8, 'flavor_immersed_daily:stewedporkwithbrownsauce', 3)  // 8绿宝石 -> 红烧肉 x3
    sell('minecraft:butcher', 3, 7, 'twilightforest:cooked_meef', 2)  // 7绿宝石 -> 牛头人肉排 x2
    transform('minecraft:butcher', 3, 'flavor_immersed_daily:rawsnowflakebeef', 2, 2, 'flavor_immersed_daily:cookedcattlemarbledbeef', 2)  // 生牛雪花 x2 + 2绿宝石 -> 烤牛雪花 x2
    sell('minecraft:butcher', 4, 12, 'flavor_immersed_daily:saucingbeef', 2)  // 12绿宝石 -> 酱牛肉 x2
    buy('minecraft:butcher', 4, 'flavor_immersed_daily:casing', 8, 1)  // 肠衣 x8 -> 1绿宝石
    sell('minecraft:butcher', 5, 24, 'twilightforest:hydra_chop', 2)  // 24绿宝石 -> 九头蛇肉排 x2
    sell('minecraft:butcher', 5, 20, 'flavor_immersed_daily:curedmeat', 3)  // 20绿宝石 -> 腊肉 x3
    transform('minecraft:butcher', 5, 'flavor_immersed_daily:rawcattleleg', 1, 4, 'flavor_immersed_daily:cookedcattleleg', 1)  // 生牛肘 x1 + 4绿宝石 -> 烤牛肘 x1
})
