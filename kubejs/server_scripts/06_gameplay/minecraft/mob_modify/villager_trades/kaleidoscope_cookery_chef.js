// 烹饪师 (kaleidoscope_cookery:chef)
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
    // 烹饪师 (kaleidoscope_cookery:chef)
    sell('kaleidoscope_cookery:chef', 1, 2, 'kaleidoscope_cookery:baozi', 4)  // 2绿宝石 -> 包子 x4
    sell('kaleidoscope_cookery:chef', 1, 2, 'kaleidoscope_cookery:mantou', 6)  // 2绿宝石 -> 馒头 x6
    buy('kaleidoscope_cookery:chef', 1, 'kaleidoscope_cookery:rice', 8, 1)  // 稻米 x8 -> 1绿宝石
    sell('kaleidoscope_cookery:chef', 2, 4, 'kaleidoscope_cookery:qingtuan', 4)  // 4绿宝石 -> 青团 x4
    sell('kaleidoscope_cookery:chef', 2, 4, 'kaleidoscope_cookery:egg_fried_rice', 2)  // 4绿宝石 -> 蛋炒饭 x2
    transform('kaleidoscope_cookery:chef', 2, 'kaleidoscope_cookery:raw_dough', 2, 1, 'kaleidoscope_cookery:shengjian_mantou', 4)  // 生面团 x2 + 1绿宝石 -> 水煎包 x4
    sell('kaleidoscope_cookery:chef', 3, 6, 'kaleidoscope_cookery:beef_noodle', 2)  // 6绿宝石 -> 牛肉面 x2
    sell('kaleidoscope_cookery:chef', 3, 6, 'kaleidoscope_cookery:hot_dry_noodles', 2)  // 6绿宝石 -> 热干面 x2
    sell('kaleidoscope_cookery:chef', 3, 5, 'kaleidoscope_cookery:flower_tea', 2)  // 5绿宝石 -> 花茶 x2
    sell('kaleidoscope_cookery:chef', 4, 10, 'kaleidoscope_cookery:braised_pork_ribs', 2)  // 10绿宝石 -> 红烧排骨 x2
    sell('kaleidoscope_cookery:chef', 4, 10, 'kaleidoscope_cookery:stuffed_dough_food', 3)  // 10绿宝石 -> 裹馅面食 x3
    buy('kaleidoscope_cookery:chef', 4, 'kaleidoscope_cookery:tomato', 8, 2)  // 番茄 x8 -> 2绿宝石
    sell('kaleidoscope_cookery:chef', 5, 24, 'kaleidoscope_cookery:buddha_jumps_over_the_wall', 1)  // 24绿宝石 -> 佛跳墙 x1
    sell('kaleidoscope_cookery:chef', 5, 18, 'kaleidoscope_cookery:spicy_blood_stew', 2)  // 18绿宝石 -> 毛血旺 x2
    sell('kaleidoscope_cookery:chef', 5, 20, 'kaleidoscope_cookery:stargazy_pie', 1)  // 20绿宝石 -> 仰望星空派 x1
    transform('kaleidoscope_cookery:chef', 5, 'kaleidoscope_cookery:raw_zongzi', 2, 2, 'kaleidoscope_cookery:zongzi', 2)  // 生粽子 x2 + 2绿宝石 -> 熟粽子 x2
})
