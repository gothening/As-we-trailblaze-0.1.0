// 2026-12-08 修复：原配方 inputs 写成 {"meat":"true"}，不是合法 ingredient
ServerEvents.recipes(event => {
    event.custom({
        type: 'justenoughbreeding:breeding',
        mod: 'quark',
        input_entity: 'quark:shiba',
        inputs: [{ tag: 'c:foods/raw_meat' }],
        tamed: true
    }).id('justenoughbreeding:breeding/quark/shiba')
})
