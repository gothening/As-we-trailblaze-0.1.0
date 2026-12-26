ServerEvents.recipes(event => {
    event.recipes.oritech.refinery(
        [
            'twilightforest:fiery_ingot'
        ],
        [
            FluidOutput.of('minecraft:lava', 250)
        ],
        [
            'minecraft:iron_ingot'
        ],
        FluidInput.of('oritech:still_sheol_fire', 500)
    ).time(80)
})