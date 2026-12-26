// EnderIO fluid tank recipes (remove -> add).
ServerEvents.recipes(event => {
    // Replace the original 1000 mB nutritious stick recipe with a 100 mB one.
    event.remove({ id: 'enderio:tank_fill/nutritious_stick' })
    event.recipes.enderio.tank(
        'enderio:nutritious_stick',
        'minecraft:stick',
        '100x enderio:fluid_nutrient_distillation_still'
    ).id('kubejs:nutritious_stick_from_nutrient_distillation')

    // Fluid Tank: 25 mB nutrient distillation + wheat seeds -> tier 1 chicken food.
    event.recipes.enderio.tank(
        'chicken_roost:chicken_food_tier_1',
        'minecraft:wheat_seeds',
        '25x enderio:fluid_nutrient_distillation_still'
    ).id('kubejs:chicken_food_tier_1_from_nutrient_distillation')

    // Fluid Tank: 1000 mB XP juice + stone -> ziyousongshikuangshi.
    event.recipes.enderio.tank(
        'primogemcraft:vayuda_turquoise_ore',
        'minecraft:stone',
        '1000x enderio:fluid_xp_juice_still'
    ).id('kubejs:ziyousongshikuangshi_from_xp_juice')

    // Fluid Tank: 100 mB Dew of the Void + tier 5 chicken food -> tier 6 chicken food.
    event.recipes.enderio.tank(
        'chicken_roost:chicken_food_tier_6',
        'chicken_roost:chicken_food_tier_5',
        '100x enderio:fluid_dew_of_the_void_still'
    ).id('kubejs:chicken_food_tier_6_from_dew_of_the_void')
})
