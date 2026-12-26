// Draconic Evolution fusion crafting recipes.
// The paired wyvern pickaxe removal lives in 01_remove/draconic_evolution/recipes.js.
ServerEvents.recipes(event => {
    // 如果需要替换原有配方，先删除实际 recipe id。


    event.custom({
        type: 'draconicevolution:fusion_crafting',

        catalyst: {
            item: 'chicken_roost:chicken_food_tier_7'
            // 也可以使用：
            // tag: 'c:tools/pickaxe'
        },

        ingredients: [
            {
                consume: true,
                ingredient: {
                    item: 'minecraft:dragon_egg'
                }
            },
            {
                consume: true,
                ingredient: {
                    item: 'minecraft:dragon_breath'
                }
            },
            {
                consume: true,
                ingredient: {
                    item: 'l2complements:totemic_gold_ingot'
                }
            },
            {
                consume: true,
                ingredient: {
                    item: 'minecraft:dragon_breath'
                }
            }
        ],

        result: {
            count: 1,
            id: 'chicken_roost:chicken_food_tier_8'
        },

        techLevel: 'draconic',
        totalEnergy: 33550336
    }).id('kubejs:draconicevolution/fusion_crafting/tier8seed'),


    event.custom({
        type: 'draconicevolution:fusion_crafting',

        catalyst: {
            item: 'avaritia_integration:singularity_compressor'
            // 也可以使用：
            // tag: 'c:tools/pickaxe'
        },

        ingredients: [
            {
                consume: true,
                ingredient: {
                    item: 'draconicevolution:reactor_core'
                }
            },
            {
                consume: true,
                ingredient: {
                    item: 'avaritia:star_fuel_block'
                }
            },
            {
                consume: true,
                ingredient: {
                    item: 'avaritia:star_fuel'
                }
            },
            {
                consume: true,
                ingredient: {
                    item: 'avaritia:star_fuel'
                }
            }
        ],

        result: {
            count: 1,
            id: 'projecte:condenser_mk1'
        },

        techLevel: 'chaotic',
        totalEnergy: 33550336
    }).id('kubejs:draconicevolution/fusion_crafting/condenser')
})
