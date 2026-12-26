ServerEvents.recipes(event => {
    const removedRecipeIds = [
        'chicken_roost:craftingtable/chicken_food_recipe_tier_21',
        'chicken_roost:craftingtable/chicken_food_recipe_tier_22',
        'chicken_roost:craftingtable/chicken_food_recipe_tier_23',
        'chicken_roost:craftingtable/chicken_food_recipe_tier_24',
        'chicken_roost:craftingtable/chicken_food_recipe_tier_31',
        'chicken_roost:craftingtable/chicken_food_recipe_tier_32',
        'chicken_roost:craftingtable/chicken_food_recipe_tier_41',
        'chicken_roost:craftingtable/chicken_food_recipe_tier_51',
        'chicken_roost:craftingtable/chicken_food_recipe_tier_61',
        'chicken_roost:craftingtable/chicken_food_recipe_tier_71',
        'chicken_roost:craftingtable/chicken_food_recipe_tier_81',
        'chicken_roost:craftingtable/chicken_food_recipe_tier_9'
    ]

    for (const id of removedRecipeIds) {
        event.remove({ id: id })
    }
})
