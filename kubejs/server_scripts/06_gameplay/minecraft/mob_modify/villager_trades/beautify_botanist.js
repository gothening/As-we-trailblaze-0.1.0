// 植物学家 (beautify:botanist)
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
    // 植物学家(Beautify) (beautify:botanist)
    sell('beautify:botanist', 1, 2, 'beautify:rope', 6)  // 2绿宝石 -> Rope x6
    sell('beautify:botanist', 1, 2, 'beautify:oak_trellis', 2)  // 2绿宝石 -> Oak Lattice x2
    buy('beautify:botanist', 1, 'flavor_immersed_daily:applesapling', 4, 1)  // 苹果树苗 x4 -> 1绿宝石
    transform('beautify:botanist', 2, 'beautify:rope', 2, 1, 'beautify:lamp_jar', 1)  // Rope x2 + 1绿宝石 -> Glowstone Essence Lamp x1
    sell('beautify:botanist', 2, 4, 'beautify:hanging_pot', 1)  // 4绿宝石 -> Hanging Pot x1
    sell('beautify:botanist', 2, 4, 'beautify:oak_blinds', 1)  // 4绿宝石 -> Oak Blinds x1
    sell('beautify:botanist', 3, 6, 'beautify:lamp_light_bulb', 2)  // 6绿宝石 -> Light Bulb x2
    sell('beautify:botanist', 3, 6, 'beautify:oak_picture_frame', 1)  // 6绿宝石 -> Oak Picture Frame x1
    sell('beautify:botanist', 3, 6, 'beautify:birch_trellis', 2)  // 6绿宝石 -> Birch Lattice x2
    buy('beautify:botanist', 3, 'flavor_immersed_daily:cherrysapling', 4, 2)  // 樱桃树苗 x4 -> 2绿宝石
    sell('beautify:botanist', 4, 10, 'beautify:bookstack', 1)  // 10绿宝石 -> Bookstack x1
    sell('beautify:botanist', 4, 12, 'beautify:lamp_candelabra', 1)  // 12绿宝石 -> Candelabra x1
    sell('beautify:botanist', 4, 10, 'beautify:mangrove_blinds', 1)  // 10绿宝石 -> Mangrove Blinds x1
    sell('beautify:botanist', 5, 16, 'beautify:botanist_workbench', 1)  // 16绿宝石 -> Botanist Workbench x1
    sell('beautify:botanist', 5, 14, 'beautify:crimson_trellis', 2)  // 14绿宝石 -> Crimson Lattice x2
    sell('beautify:botanist', 5, 14, 'beautify:warped_trellis', 2)  // 14绿宝石 -> Warped Lattice x2
})
