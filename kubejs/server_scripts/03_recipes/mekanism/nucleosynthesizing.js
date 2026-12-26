
// Migrated from data/mekanism/recipe/nucleosynthesizing/chicken_food_tier_7_from_tier_6.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:nucleosynthesizing",
        "chemical_input": {
            "amount": 1,
            "chemical": "mekanism:antimatter"
        },
        "duration": 200,
        "item_input": {
            "count": 1,
            "item": "chicken_roost:chicken_food_tier_6"
        },
        "output": {
            "count": 1,
            "id": "chicken_roost:chicken_food_tier_7"
        },
        "per_tick_usage": false
    }).id('mekanism:nucleosynthesizing/chicken_food_tier_7_from_tier_6')
})

// Migrated from data/mekanism/recipe/nucleosynthesizing/skeleton_skull_from_bone_block.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:nucleosynthesizing",
        "chemical_input": {
            "amount": 5,
            "chemical": "mekanism:antimatter"
        },
        "duration": 125,
        "item_input": {
            "count": 1,
            "item": "minecraft:bone_block"
        },
        "output": {
            "count": 1,
            "id": "minecraft:skeleton_skull"
        },
        "per_tick_usage": false
    }).id('mekanism:nucleosynthesizing/skeleton_skull_from_bone_block')
})



ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:nucleosynthesizing",
        "chemical_input": {
            "amount": 5,
            "chemical": "mekanism:antimatter"
        },
        "duration": 125,
        "item_input": {
            "count": 1,
            "item": "minecraft:gold_ingot"
        },
        "output": {
            "count": 1,
            "id": "mekanism:ingot_osmium"
        },
        "per_tick_usage": false
    }).id('mekanism:nucleosynthesizing/gold_to_osmium')
})


ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:nucleosynthesizing",
        "chemical_input": {
            "amount": 5,
            "chemical": "mekanism:antimatter"
        },
        "duration": 125,
        "item_input": {
            "count": 1,
            "item": "mekanism:crystal_uranium"
        },
        "output": {
            "count": 1,
            "id": "oritech:uranium_crystal"
        },
        "per_tick_usage": false
    }).id('mekanism:nucleosynthesizing/uranium_crystal')
})

ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:nucleosynthesizing",
        "chemical_input": {
            "amount": 1,
            "chemical": "mekanism:antimatter"
        },
        "duration": 125,
        "item_input": {
            "count": 1,
            "item": "minecraft:stone"
        },
        "output": {
            "count": 1,
            "id": 'allthemodium:ancient_stone'
        },
        "per_tick_usage": false
    }).id('mekanism:nucleosynthesizing/atm_stone')
})
