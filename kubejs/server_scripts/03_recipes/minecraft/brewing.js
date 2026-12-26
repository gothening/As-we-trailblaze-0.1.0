// Coffee brewing rework. The four old crafting recipes are removed here (remove -> add).
ServerEvents.recipes(event => {
    event.remove({
        id: 'flavor_immersed_daily:cafe_americano'
    })
    event.remove({
        id: 'flavor_immersed_daily:cafelatte'
    })
    event.remove({
        id: 'flavor_immersed_daily:mochacafe'
    })
    event.remove({
        id: 'flavor_immersed_daily:cappuccino'
    })
})


MoreJS.registerPotionBrewing(event => {
    // 浓稠药水 + 烤咖啡豆 → 咖啡
    event.addCustomBrewing(
        'flavor_immersed_daily:drycoffeebean',
        'minecraft:potion[potion_contents={potion:"minecraft:thick"}]',
        'flavor_immersed_daily:cafe_americano'
    )
    event.addCustomBrewing(
        'flavor_immersed_daily:milkbottle',
        'flavor_immersed_daily:cafe_americano',
        'flavor_immersed_daily:cafelatte'
    )
    event.addCustomBrewing(
        'flavor_immersed_daily:cocoapowder',
        'flavor_immersed_daily:cafe_americano',
        'flavor_immersed_daily:mochacafe'
    )
    event.addCustomBrewing(
        'flavor_immersed_daily:cream',
        'flavor_immersed_daily:cafe_americano',
        'flavor_immersed_daily:cappuccino'
    )



})

// 漂白剂：任意药水 + 瓶子草 → 漂白剂（移植自 bleach 1.0.0 的 IBrewingRecipe，isInput=药水、isIngredient=瓶子草）
MoreJS.registerPotionBrewing(event => {
    event.addCustomBrewing('minecraft:pitcher_plant', 'minecraft:potion', 'welt_tech:bleach')
})
