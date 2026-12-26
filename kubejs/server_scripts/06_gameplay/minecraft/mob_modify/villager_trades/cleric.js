// 牧师 (minecraft:cleric)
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
        'minecraft:cleric',
   3,
    [TradeItem.of('minecraft:emerald', 1)],
    TradeItem.of('minecraft:nether_wart', 3)
).maxUses(12).villagerExperience(5)

    event.addTrade(
        'minecraft:cleric',
   1,
    [TradeItem.of('minecraft:emerald', 1)],
    TradeItem.of('minecraft:glass_bottle', 6)
).maxUses(12).villagerExperience(5)

event.addTrade(
        'minecraft:cleric',
   5,
    [TradeItem.of('minecraft:emerald', 3)],
    TradeItem.of('minecraft:phantom_membrane', 1)
).maxUses(6).villagerExperience(5)

event.addTrade(
        'minecraft:cleric',
   5,
    [TradeItem.of('minecraft:emerald', 6)],
    TradeItem.of('minecraft:blaze_rod', 1)
).maxUses(6).villagerExperience(5)

event.addTrade(
        'minecraft:cleric',
   5,
    [TradeItem.of('minecraft:emerald', 8)],
    TradeItem.of('minecraft:breeze_rod', 1)
).maxUses(4).villagerExperience(5)

event.addTrade(
        'minecraft:cleric',
   5,
    [TradeItem.of('minecraft:emerald', 12)],
    TradeItem.of('minecraft:dragon_breath', 1)
).maxUses(1).villagerExperience(5)

event.addTrade(
        'minecraft:cleric',
   5,
    [TradeItem.of('minecraft:emerald', 8)],
    TradeItem.of('minecraft:ender_eye', 1)
).maxUses(6).villagerExperience(5)

event.addTrade(
        'minecraft:cleric',
   4,
    [TradeItem.of('minecraft:emerald', 4)],
    TradeItem.of('minecraft:ghast_tear', 1)
).maxUses(8).villagerExperience(5)

event.addTrade(
        'minecraft:cleric',
   5,
    [TradeItem.of('minecraft:emerald', 10)],
    TradeItem.of('minecraft:ancient_debris', 1)
).maxUses(2).villagerExperience(5)

    // 牧师 (minecraft:cleric)
    sell('minecraft:cleric', 1, 3, 'flavor_immersed_daily:incense_burner', 1)  // 3绿宝石 -> 香炉 x1
    sell('minecraft:cleric', 1, 3, 'twilightforest:firefly_jar', 1)  // 3绿宝石 -> 萤火虫罐子 x1
    buy('minecraft:cleric', 1, 'twilightforest:torchberries', 8, 1)  // 火炬浆果 x8 -> 1绿宝石
    sell('minecraft:cleric', 2, 5, 'twilightforest:transformation_powder', 2)  // 5绿宝石 -> 转换粉 x2
    transform('minecraft:cleric', 2, 'twilightforest:liveroot', 1, 2, 'twilightforest:magic_beans', 1)  // 活根 x1 + 2绿宝石 -> 魔豆 x1
    sell('minecraft:cleric', 3, 8, 'flavor_immersed_daily:jade_lantern', 1)  // 8绿宝石 -> 青玉灯笼 x1
    sell('minecraft:cleric', 3, 8, 'artifacts:panic_necklace', 1)  // 8绿宝石 -> 恐惧项链 x1
    buy('minecraft:cleric', 3, 'twilightforest:liveroot', 4, 2)  // 活根 x4 -> 2绿宝石
    sell('minecraft:cleric', 4, 14, 'artifacts:cross_necklace', 1)  // 14绿宝石 -> 十字项链 x1
    sell('minecraft:cleric', 4, 16, 'l2complements:life_essence', 1)  // 16绿宝石 -> 生命精华 x1
    buy('minecraft:cleric', 4, 'twilightforest:firefly', 8, 2)  // 萤火虫 x8 -> 2绿宝石
    sell('minecraft:cleric', 5, 24, 'artifacts:antidote_vessel', 1)  // 24绿宝石 -> 解毒容器 x1
    sell('minecraft:cleric', 5, 32, 'l2complements:storm_core', 1)  // 32绿宝石 -> 烈空结晶 x1
    sell('minecraft:cleric', 5, 40, 'l2complements:totem_of_dream', 1)  // 40绿宝石 -> 幻梦图腾 x1
})
