// Mekanism osmium compressor recipes.
ServerEvents.recipes(event => {
    // Osmium Compressor: 1x decuple compressed sand + 100 mB UU matter.
    event.recipes.mekanism.compressing({
        output: {
            count: 1,
            id: 'mekanismsun:artificial_sun_casing'
        },
        item_input: {
            count: 1,
            item: 'excessive_utilities:compressed_sand_10'
        },
        chemical_input: {
            amount: 100,
            chemical: 'mekmm:uu_matter'
        },
        per_tick_usage: false
    }).id('kubejs:artificial_sun_casing_from_compressed_sand_10')


    event.recipes.mekanism.compressing({
        output: {
            count: 1,
            id: 'mekmm:scrap_box'
        },
        item_input: {
            count: 1,
            item: 'mekmm:scrap'
        },
        chemical_input: {
            amount: 1000,
            chemical: 'welt_tech:spent_liquor'
        },
        per_tick_usage: false
    }).id('kubejs:scrap_to_box')

    event.recipes.mekanism.compressing({
        output: {
            count: 1,
            id: 'allthemodium:unobtainium_nugget'
        },
        item_input: {
            count: 1,
            item: 'allthemodium:allthemodium_nugget'
        },
        chemical_input: {
            amount: 100,
            chemical: 'mekmm:uu_matter'
        },
        per_tick_usage: false
    }).id('kubejs:unobtainium')

    // Osmium Compressor: 10x charcoal blocks + 200 mB osmium -> 1x diamond.
    event.recipes.mekanism.compressing({
        output: {
            count: 1,
            id: 'minecraft:diamond'
        },
        item_input: {
            count: 10,
            tag: 'c:storage_blocks/charcoal'
        },
        chemical_input: {
            amount: 1,
            chemical: 'mekanism:osmium'
        },
        per_tick_usage: true
    }).id('kubejs:diamond_from_charcoal_blocks')

})
