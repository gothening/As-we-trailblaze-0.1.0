// Mekanism energy conversion recipes (output is J; FE shown = J / feConversionRate, default 2.5).
ServerEvents.recipes(event => {
    // 1x enriched redstone -> 100000 J (= 40000 FE), exactly 10x redstone (10000 J = 4000 FE).
    event.custom({
        type: 'mekanism:energy_conversion',
        input: {
            count: 1,
            item: 'mekanism:enriched_redstone'
        },
        output: 100000
    }).id('kubejs:enriched_redstone_to_energy')
})
