// Tier-correction table comes from startup_scripts/roost_tier_data.js.

ServerEvents.recipes(event => {
    for (const chicken of global.GOTHENING_ROOST_TIER_CHICKENS) {
        const foodTag = 'c:seeds/tier' + chicken.tier + 'orup'
        event.remove({ id: chicken.breeding })
        event.custom({
            type: 'chicken_roost:basic_breeding',
            food: { tag: foodTag },
            'left-chicken': { item: 'chicken_roost:' + chicken.id },
            'right-chicken': { item: 'chicken_roost:' + chicken.id },
            time: 20,
            output: { item: 'chicken_roost:' + chicken.id }
        }).id('kubejs:roost/copying/' + chicken.id + '_tier' + chicken.tier)
    }
})

// Migrated from data/chicken_roost/recipe/basic_breeding/parents/tier4/c_energeticalloy.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'chicken_roost:basic_breeding/parents/tier4/c_energeticalloy' })
    event.custom({
        "type": "chicken_roost:basic_breeding",
        "food": {
            "tag": "c:seeds/tier3orup"
        },
        "left-chicken": {
            "item": "chicken_roost:c_energeticalloy"
        },
        "right-chicken": {
            "item": "chicken_roost:c_energeticalloy"
        },
        "time": 20,
        "output": {
            "item": "chicken_roost:c_energeticalloy"
        }
    }).id('chicken_roost:basic_breeding/parents/tier4/c_energeticalloy')
})

// Migrated from data/chicken_roost/recipe/basic_breeding/parents/tier4/c_rotten.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'chicken_roost:basic_breeding/parents/tier4/c_rotten' })
    event.custom({
        "type": "chicken_roost:basic_breeding",
        "food": {
            "tag": "c:seeds/tier2orup"
        },
        "left-chicken": {
            "item": "chicken_roost:c_rotten"
        },
        "right-chicken": {
            "item": "chicken_roost:c_rotten"
        },
        "time": 20,
        "output": {
            "item": "chicken_roost:c_rotten"
        }
    }).id('chicken_roost:basic_breeding/parents/tier4/c_rotten')
})

// Migrated from data/chicken_roost/recipe/basic_breeding/parents/tier4/c_soularium.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'chicken_roost:basic_breeding/parents/tier4/c_soularium' })
    event.custom({
        "type": "chicken_roost:basic_breeding",
        "food": {
            "tag": "c:seeds/tier3orup"
        },
        "left-chicken": {
            "item": "chicken_roost:c_soularium"
        },
        "right-chicken": {
            "item": "chicken_roost:c_soularium"
        },
        "time": 20,
        "output": {
            "item": "chicken_roost:c_soularium"
        }
    }).id('chicken_roost:basic_breeding/parents/tier4/c_soularium')

    // 从 roost_output.js 拆入：c_uranium tier7 复制配方（basic_breeding）。
    // c_uranium is now tier 7, so its copying recipe must consume tier 7 food.
    event.remove({ id: 'chicken_roost:basic_breeding/parents/tier6/c_uranium' })
    event.custom({
        type: 'chicken_roost:basic_breeding',
        food: {
            tag: 'c:seeds/tier7orup'
        },
        'left-chicken': {
            item: 'chicken_roost:c_uranium'
        },
        'right-chicken': {
            item: 'chicken_roost:c_uranium'
        },
        time: 20,
        output: {
            item: 'chicken_roost:c_uranium'
        }
    }).id('kubejs:roost/copying/c_uranium_tier7')
})
