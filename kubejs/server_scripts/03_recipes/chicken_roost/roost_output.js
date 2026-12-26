// Chicken Roost output recipes (remove -> add).
ServerEvents.recipes(event => {
    const chickens = [
        { id: 'c_nickel', remove: 'chicken_roost:roost/tier2/roostv2_nickel', tier: 2, output: 'oritech:nickel_ore' },
        { id: 'c_iron', remove: 'chicken_roost:roost/tier2/roostv2_iron', tier: 2, output: 'minecraft:iron_ore' },
        { id: 'c_copper', remove: 'chicken_roost:roost/tier3/roostv3_copper', tier: 3, output: 'minecraft:copper_ore' },
        { id: 'c_gold', remove: 'chicken_roost:roost/tier3/roostv3_gold', tier: 3, output: 'minecraft:gold_ore' },
        { id: 'c_lead', remove: 'chicken_roost:roost/tier3/roostv3_lead', tier: 3, output: 'mekanism:lead_ore' },
        { id: 'c_silver', remove: 'chicken_roost:roost/tier3/roostv3_silver', tier: 3, output: 'enderio_evolution:silver_ore' },
        { id: 'c_aluminium', remove: 'chicken_roost:roost/tier3/roostv3_aluminium', tier: 3, output: 'elementarium:bauxite_ore' },
        { id: 'c_osmium', remove: 'chicken_roost:roost/tier3/roostv3_osmium', tier: 3, output: 'mekanism:osmium_ore' },
        { id: 'c_zinc', remove: 'chicken_roost:roost/tier4/roostv4_zinc', tier: 4, output: 'create:zinc_ore' },
        { id: 'c_tin', remove: 'chicken_roost:roost/tier4/roostv4_tin', tier: 4, output: 'mekanism:tin_ore' },
        { id: 'c_platinum', remove: 'chicken_roost:roost/tier4/roostv4_platinum', tier: 4, output: 'oritech:deepslate_platinum_ore' },
        { id: 'c_tungsten', remove: 'chicken_roost:roost/tier6/roostv6_tungsten', tier: 6, output: 'chemlib:tungsten_ingot' },
        { id: 'c_uranium', remove: 'chicken_roost:roost/tier6/roostv6_uranium', tier: 7, output: 'mekanism:uranium_ore' },
        { id: 'c_cobald', remove: 'chicken_roost:roost/tier7/roostv7_cobald', tier: 7, output: 'ultramarine:nether_cobalt_ore' },
        { id: 'c_netherite', remove: 'chicken_roost:roost/tier7/roostv7_netherite', tier: 7, output: 'minecraft:ancient_debris' },
        { id: 'c_allthemodium', remove: 'chicken_roost:roost/tier7/roostv7_allthemodium', tier: 7, output: 'allthemodium:allthemodium_ore' },
        { id: 'c_vibranium', remove: 'chicken_roost:roost/tier8/roostv8_vibranium', tier: 8, output: 'allthemodium:vibranium_ore' },
        { id: 'c_unobtainium', remove: 'chicken_roost:roost/tier9/roostv9_unobtainium', tier: 9, output: 'allthemodium:unobtainium_ore' },
        { id: 'c_draconium', remove: 'chicken_roost:roost/tier8/roostv8_draconium', tier: 8, output: 'draconicevolution:overworld_draconium_ore' }
    ]

    for (const chicken of chickens) {
        event.remove({ id: chicken.remove })
        event.custom({
            type: 'chicken_roost:roost_output',
            food: {
                tag: 'c:seeds/tier' + chicken.tier + 'orup'
            },
            chicken: {
                item: 'chicken_roost:' + chicken.id
            },
            time: 20,
            output: {
                item: chicken.output
            }
        }).id('kubejs:roost/ore/' + chicken.id)
    }


    for (const chicken of global.GOTHENING_ROOST_TIER_CHICKENS) {
        const foodTag = 'c:seeds/tier' + chicken.tier + 'orup'
        event.remove({ id: chicken.roost })
        event.custom({
            type: 'chicken_roost:roost_output',
            food: { tag: foodTag },
            chicken: { item: 'chicken_roost:' + chicken.id },
            time: 20,
            output: { item: chicken.output }
        }).id('kubejs:roost/output/' + chicken.id)
    }
})

// Migrated from data/chicken_roost/recipe/roost/tier4/roostv4_energeticalloy.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'chicken_roost:roost/tier4/roostv4_energeticalloy' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:mod_loaded",
                "modid": "enderio"
            }
        ],
        "type": "chicken_roost:roost_output",
        "food": {
            "tag": "c:seeds/tier3orup"
        },
        "chicken": {
            "item": "chicken_roost:c_energeticalloy"
        },
        "time": 20,
        "output": {
            "item": "enderio:energetic_alloy_ingot"
        }
    }).id('chicken_roost:roost/tier4/roostv4_energeticalloy')
})

// Migrated from data/chicken_roost/recipe/roost/tier4/roostv4_rotten.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'chicken_roost:roost/tier4/roostv4_rotten' })
    event.custom({
        "type": "chicken_roost:roost_output",
        "food": {
            "tag": "c:seeds/tier2orup"
        },
        "chicken": {
            "item": "chicken_roost:c_rotten"
        },
        "time": 20,
        "output": {
            "item": "minecraft:rotten_flesh"
        }
    }).id('chicken_roost:roost/tier4/roostv4_rotten')
})

// Migrated from data/chicken_roost/recipe/roost/tier4/roostv4_soularium.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'chicken_roost:roost/tier4/roostv4_soularium' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:mod_loaded",
                "modid": "enderio"
            }
        ],
        "type": "chicken_roost:roost_output",
        "food": {
            "tag": "c:seeds/tier3orup"
        },
        "chicken": {
            "item": "chicken_roost:c_soularium"
        },
        "time": 20,
        "output": {
            "item": "enderio:soularium_ingot"
        }
    }).id('chicken_roost:roost/tier4/roostv4_soularium')
})
