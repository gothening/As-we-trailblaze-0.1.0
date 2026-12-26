// 每日风味冰箱回温 fridge_tempering：从原 fridge.js 拆出（一文件一类型）。
ServerEvents.recipes(event => {
    event.remove({ id: 'kaleidoscope_chinesefood:freezer/refrigerating/frozen_bun' })
    event.remove({ id: 'kaleidoscope_chinesefood:freezer/refrigerating/powder_snow_bucket' })
    event.custom({
        type: 'flavor_immersed_daily:fridge_tempering',
        ingredient: { item: 'kaleidoscope_cookery:mantou' },
        result: { id: 'kaleidoscope_twilight:frozen_bun', count: 1 },
        cookingTime: 80
    }).id('kubejs:fridge_frozen_bun')
})
