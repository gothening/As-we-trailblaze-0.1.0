// 每日风味冰箱冷冻 fridge_freezing：从原 fridge.js 拆出（一文件一类型）。
ServerEvents.recipes(event => {
    event.remove({ id: 'kaleidoscope_chinesefood:freezer/freezing/packed_ice' })
    event.remove({ id: 'kaleidoscope_chinesefood:freezer/freezing/blue_ice' })
    const add = (input, output, id) => event.custom({
        type: 'flavor_immersed_daily:fridge_freezing',
        ingredient: { item: input },
        result: { id: output, count: 1 },
        cookingTime: 80
    }).id(id)

    // 原 base_time 是整栈 90s，冰箱按件处理，这里沿用模组自身的 80 tick 基线。
    add('minecraft:ice', 'minecraft:packed_ice', 'kubejs:fridge_packed_ice')
    add('minecraft:packed_ice', 'minecraft:blue_ice', 'kubejs:fridge_blue_ice')
})
