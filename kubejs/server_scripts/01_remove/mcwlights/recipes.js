ServerEvents.recipes(event => {
    // 金吊灯 / 金小吊灯改为网购获得，移除工作台配方（jar 内 mcwlights:recipe/golden*_chandelier）。
    event.remove({ output: 'mcwlights:golden_chandelier' })
    event.remove({ output: 'mcwlights:golden_small_chandelier' })
})
