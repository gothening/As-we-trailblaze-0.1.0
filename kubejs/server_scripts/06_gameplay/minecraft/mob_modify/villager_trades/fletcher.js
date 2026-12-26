// 制箭师 (minecraft:fletcher)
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
    // 制箭师 (minecraft:fletcher)
    sell('minecraft:fletcher', 1, 2, 'l2archery:starter_arrow', 16)  // 2绿宝石 -> 基础箭 x16
    sell('minecraft:fletcher', 1, 2, 'l2archery:iron_arrow', 12)  // 2绿宝石 -> 铁头箭 x12
    buy('minecraft:fletcher', 1, 'twilightforest:raven_feather', 6, 1)  // 渡鸦羽毛 x6 -> 1绿宝石
    sell('minecraft:fletcher', 2, 3, 'l2archery:copper_arrow', 12)  // 3绿宝石 -> 铜头箭 x12
    sell('minecraft:fletcher', 2, 4, 'l2archery:gold_arrow', 8)  // 4绿宝石 -> 黄金箭 x8
    transform('minecraft:fletcher', 2, 'l2archery:starter_arrow', 8, 1, 'l2archery:quartz_arrow', 8)  // 基础箭 x8 + 1绿宝石 -> 石英箭 x8
    sell('minecraft:fletcher', 3, 6, 'l2archery:fire_arrow_lv1', 4)  // 6绿宝石 -> 魂火箭 x4
    sell('minecraft:fletcher', 3, 6, 'l2archery:starter_bow', 1)  // 6绿宝石 -> 基础弓 x1
    sell('minecraft:fletcher', 3, 6, 'l2archery:glow_aim_bow', 1)  // 6绿宝石 -> 荧光弓 x1
    sell('minecraft:fletcher', 4, 10, 'l2archery:frozen_arrow', 6)  // 10绿宝石 -> 寒冰箭 x6
    sell('minecraft:fletcher', 4, 12, 'l2archery:iron_bow', 1)  // 12绿宝石 -> 强弓 x1
    buy('minecraft:fletcher', 4, 'l2archery:upgrade', 1, 8)  // 魔晶 x1 -> 8绿宝石
    sell('minecraft:fletcher', 5, 18, 'l2archery:storm_arrow', 4)  // 18绿宝石 -> 暴风箭 x4
    sell('minecraft:fletcher', 5, 28, 'l2archery:ender_aim_bow', 1)  // 28绿宝石 -> 末影弓 x1
    sell('minecraft:fletcher', 5, 32, 'l2archery:master_bow', 1)  // 32绿宝石 -> 宗师之弓 x1
})
