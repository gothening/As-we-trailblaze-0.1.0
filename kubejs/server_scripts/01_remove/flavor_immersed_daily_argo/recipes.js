ServerEvents.recipes(event => {
    // shopping_computer 仅一个工作台配方（3 玻璃 + 红石 + 2 铁锭），移除后不可合成。
    event.remove({ output: 'flavor_immersed_daily_argo:shopping_computer' })
    // phone 无序配方（2 铁锭 + 玻璃 + 红石），移除后不可合成。
    event.remove({ output: 'flavor_immersed_daily_argo:phone' })
})
