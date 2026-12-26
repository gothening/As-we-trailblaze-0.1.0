// Mekanism metallurgic infuser recipes.
ServerEvents.recipes(event => {
    // Remove the old MekanismSun supernova alloy metallurgic infusing recipe.
    event.remove({ output: 'mekanismsun:supernova_alloy' })
    event.remove({ output: 'avaritia_integration:alloy_neutron' })
    event.remove({ id: 'mekanismsun:metallurgic_infusing/alloy/supernova' })
// Paired removal for the old Create polishing route (replacement below uses the infuser).
    event.remove({
        type: 'create:sandpaper_polishing',
        output: 'create:polished_rose_quartz',
        input: 'create:rose_quartz'
    })

    // 1x neutron alloy + 80 mB star fuel -> 1x supernova alloy.
    event.custom({
        type: 'mekanism:metallurgic_infusing',
        output: {
            count: 1,
            id: 'mekanismsun:supernova_alloy'
        },
        item_input: {
            count: 1,
            item: 'avaritia_integration:alloy_neutron'
        },
        chemical_input: {
            amount: 80,
            chemical: 'welt_tech:star_fuel'
        },
        per_tick_usage: false
    }).id('kubejs:supernova_alloy_from_star_fuel')

    event.custom({
        type: 'mekanism:metallurgic_infusing',
        output: {
            count: 1,
            id: 'avaritia_integration:alloy_neutron'
        },
        item_input: {
            count: 1,
            item: 'mekanism_extras:alloy_spectrum'
        },
        chemical_input: {
            amount: 200,
            chemical: 'avaritia_integration:neutron'
        },
        per_tick_usage: false
    }).id('kubejs:alloy_neutron')



    // 1 金粉 + 10 mB 朱砂 → 2 金汞齐
    event.custom({
        type: 'mekanism:metallurgic_infusing',

        item_input: {
            count: 1,
            item: 'mekanism:dust_gold'
        },

        chemical_input: {
            chemical: 'welt_tech:cinnabar',
            amount: 10
        },

        output: {
            id: 'welt_tech:gold_amalgam',
            count: 2
        },

        per_tick_usage: false
    }).id('kubejs:gold_amalgam_from_gold_dust_cinnabar')


    event.custom({
        type: 'mekanism:metallurgic_infusing',

        item_input: {
            count: 1,
            item: 'create:andesite_alloy'
        },

        chemical_input: {
            chemical: 'mekanism:redstone',
            amount: 10
        },

        output: {
            id: 'mekanism:alloy_infused',
            count: 1
        },

        per_tick_usage: false
    }).id('kubejs:andesite_to_infused_alloy_conversion')


    // 1 充能赛特斯石英 + 80 mB 红石化学品 → 1 磨制玫瑰石英
    event.custom({
        type: 'mekanism:metallurgic_infusing',

        item_input: {
            count: 1,
            item: 'ae2:charged_certus_quartz_crystal'
        },

        chemical_input: {
            tag: 'mekanism:redstone',
            amount: 80
        },

        output: {
            id: 'create:polished_rose_quartz',
            count: 1
        },

        per_tick_usage: false
    }).id('kubejs:polished_rose_quartz_from_charged_certus_quartz_crystal')

    event.custom({
        type: 'mekanism:metallurgic_infusing',

        item_input: {
            count: 1,
            item: 'enderio:void_chassis'
        },

        chemical_input: {
            tag: 'mekanism:carbon',
            amount: 80
        },

        output: {
            id: 'mekanism:steel_casing',
            count: 1
        },

        per_tick_usage: false
    }).id('kubejs:enderio_to_mek_casing_conversion')
})

// Migrated from data/mekanism/recipe/metallurgic_infusing/alloy/infinity.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:metallurgic_infusing/alloy/infinity' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:mod_loaded",
                "modid": "mekanism"
            }
        ],
        "type": "mekanism:metallurgic_infusing",
        "output": {
            "id": "avaritia_integration:alloy_infinity"
        },
        "chemical_input": {
            "amount": 40,
            "tag": "mekanism:infinity"
        },
        "item_input": {
            "count": 1,
            "tag": "mekanism:alloys/neutron"
        },
        "per_tick_usage": false
    }).id('mekanism:metallurgic_infusing/alloy/infinity')
})

