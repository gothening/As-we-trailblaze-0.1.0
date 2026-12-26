// MekMM planting station recipes (remove -> add).
ServerEvents.recipes(event => {
    // Planting Station: 1x mushroom + 200 mB nutritional paste -> 6x same mushroom.
    // The station uses the chemical form (mekmm:nutritional_paste); the Mekanism
    // fluid (mekanism:nutritional_paste) converts to it 1:1 in the Rotary Condensentrator.
    event.remove({ id: 'mekmm:planting/brown_mushroom' })
    event.remove({ id: 'mekmm:planting/red_mushroom' })

    event.custom({
        type: 'mekmm:planting',
        item_input: {
            count: 1,
            item: 'minecraft:brown_mushroom'
        },
        chemical_input: {
            amount: 200,
            chemical: 'mekmm:nutritional_paste'
        },
        main_output: {
            count: 6,
            id: 'minecraft:brown_mushroom'
        },
        per_tick_usage: false
    }).id('kubejs:brown_mushroom_from_nutritional_paste')

    event.custom({
        type: 'mekmm:planting',
        item_input: {
            count: 1,
            item: 'minecraft:red_mushroom'
        },
        chemical_input: {
            amount: 200,
            chemical: 'mekmm:nutritional_paste'
        },
        main_output: {
            count: 6,
            id: 'minecraft:red_mushroom'
        },
        per_tick_usage: false
    }).id('kubejs:red_mushroom_from_nutritional_paste')
})

// Migrated from data/mekmm/recipe/planting/chicken_food_tier_2_copy.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.custom({
        "type": "mekmm:planting",
        "item_input": {
            "count": 1,
            "item": "chicken_roost:chicken_food_tier_2"
        },
        "chemical_input": {
            "amount": 200,
            "chemical": "mekmm:nutrient_solution"
        },
        "main_output": {
            "count": 3,
            "id": "chicken_roost:chicken_food_tier_2"
        },
        "secondary_output": {
            "count": 1,
            "id": "chicken_roost:chicken_essence_tier_2"
        },
        "secondary_chance": 0.05,
        "per_tick_usage": false
    }).id('mekmm:planting/chicken_food_tier_2_copy')
})

// Migrated from data/mekmm/recipe/planting/chicken_food_tier_3_copy.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.custom({
        "type": "mekmm:planting",
        "item_input": {
            "count": 1,
            "item": "chicken_roost:chicken_food_tier_3"
        },
        "chemical_input": {
            "amount": 300,
            "chemical": "mekmm:nutrient_solution"
        },
        "main_output": {
            "count": 3,
            "id": "chicken_roost:chicken_food_tier_3"
        },
        "secondary_output": {
            "count": 1,
            "id": "chicken_roost:chicken_essence_tier_3"
        },
        "secondary_chance": 0.05,
        "per_tick_usage": false
    }).id('mekmm:planting/chicken_food_tier_3_copy')
})

// Migrated from data/mekmm/recipe/planting/short_grass.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.custom({
        "type": "mekmm:planting",
        "item_input": {
            "count": 1,
            "item": "minecraft:short_grass"
        },
        "chemical_input": {
            "amount": 200,
            "chemical": "mekmm:nutrient_solution"
        },
        "main_output": {
            "count": 4,
            "id": "minecraft:short_grass"
        },
        "per_tick_usage": false
    }).id('mekmm:planting/short_grass')
})

// Flavor Immersed Daily: all 66 crops from the mod's own botanypots compat
// recipes. 1 seed -> 3 crops. No seed return: mekmm rejects a secondary chance
// of 1.0, and the mod's own "crop -> 2 seeds" recipes keep the loop supplied.
ServerEvents.recipes(event => {
    var fidCrops = [
        ['aniseed_0', 'aniseed_0'],
        ['aubergineseedblock', 'aubergine'],
        ['blackfungsseed', 'blackfungus'],
        ['blueberryseed', 'blueberry'],
        ['broccoilseed', 'broccoil'],
        ['buckwheatseed', 'buckwheat'],
        ['cabbageseed', 'cabbage'],
        ['cassavaseeds', 'cassava'],
        ['cauliflower_seed', 'cauliflower'],
        ['celeryseed', 'celery'],
        ['chinesechivesseed', 'chinesechives'],
        ['chineseleavesseed', 'chineseleaves'],
        ['chineseyamseed', 'chineseyam'],
        ['coffeebeanseed', 'coffeebeanseed'],
        ['cornseed', 'corn'],
        ['cowpeabeanseed', 'cowpea'],
        ['cucumberseeds', 'cucumber'],
        ['cuminseed', 'cumin'],
        ['dragonfruitseed', 'dragonfruit'],
        ['enokimushroomseed', 'enokimushroom'],
        ['fennelseedstates', 'fennel'],
        ['fragrantseed', 'fragrantmushroom'],
        ['garlicseed', 'garlic'],
        ['ginger_seed', 'ginger'],
        ['glutinousseeds', 'polishedglutinousrice_2'],
        ['grapeseed', 'grape'],
        ['greengrapeseed', 'greengrape'],
        ['greenpepperseeds', 'greenpepper'],
        ['greentealeavesseed', 'greentealeaves'],
        ['gumboseed', 'gumbo'],
        ['hamimelonseed', 'hamimelon'],
        ['kao_liang_seed', 'kaolianggrain'],
        ['kidneybeanseed', 'kidneybean'],
        ['lilac_seed', 'lilac_seed'],
        ['loofahseed', 'loofah'],
        ['lotusrootseed', 'lotusroot'],
        ['millet', 'millet_grain'],
        ['mungbeanplant', 'mungbean'],
        ['mustrad_seed', 'mustard'],
        ['nutmegseed', 'nutmegseed'],
        ['oatseed', 'oat'],
        ['oilrapeseed', 'oilseedrape'],
        ['onionseed', 'onion'],
        ['paddyseeds', 'paddygrain'],
        ['pea_nut_seed', 'peanut'],
        ['peaseed', 'pea'],
        ['pineappleseed', 'pineapple'],
        ['pleurotusseed', 'pleurotuseryngii'],
        ['puplesweetpotatoseed', 'purplesweetpotato'],
        ['radishseed', 'radish'],
        ['red_bean_block', 'red_bean_block'],
        ['red_pepper_seed', 'redrepper'],
        ['red_tea_seed', 'redtealeaves'],
        ['scallion_seed', 'sacllion'],
        ['sesameseed', 'sesame'],
        ['si_chuan_pepper_seed', 'si_chuan_pepper_seed'],
        ['soy_bean_seed', 'soybean'],
        ['spinach_seed', 'spinach'],
        ['strawberryseed', 'strawberry'],
        ['sweet_potato_seed', 'sweetpotato'],
        ['sweetgreenpepperseed', 'sweetgreenpepper'],
        ['tomatoseed', 'tomato'],
        ['tremellaseed', 'tremella'],
        ['wax_gourd_seed_block', 'waxgourd'],
        ['white_mushroom_seed', 'whitemushroom'],
        ['zucchiniseed', 'zucchini'],
    ]

    fidCrops.forEach(function (pair) {
        event.custom({
            type: 'mekmm:planting',
            item_input: { count: 1, item: 'flavor_immersed_daily:' + pair[0] },
            chemical_input: { amount: 1, chemical: 'mekmm:nutrient_solution' },
            main_output: { count: 3, id: 'flavor_immersed_daily:' + pair[1] },
            per_tick_usage: true
        }).id('kubejs:fid_planting/' + pair[0])
    })
})
