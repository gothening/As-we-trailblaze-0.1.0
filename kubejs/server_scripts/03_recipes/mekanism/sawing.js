
// 海带在精密锯木机中有 30% 概率产出粘液球；无主产物，仅副产物。
ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:sawing",
        "input": {
            "item": "minecraft:kelp",
            "count": 1
        },
        "secondary_output": {
            "id": "minecraft:slime_ball",
            "count": 1
        },
        "secondary_chance": 0.3
    }).id('kubejs:sawing/kelp_to_slime_ball')
})
