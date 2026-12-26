// #c:mushrooms 补 nomansland:shelf_mushroom：该物品只在 nomansland 自己的
// edible_mushrooms 标签里，未进 c 通用标签。
ServerEvents.tags('item', event => {
    event.add('c:mushrooms', 'nomansland:shelf_mushroom')
})
