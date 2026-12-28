// Mekanism thermal evaporation recipes.
// welt_tech chemicals come from startup_scripts/brine_line.js; registrations require a full restart.
ServerEvents.recipes(event => {
    // Vanilla lithium evaporation is replaced by the brine route below.
    event.remove({ id: 'mekanism:evaporating/lithium' })

    // Thermal Evaporation Plant: 10 mB #c:brine -> molten sodium chloride.
    event.custom({
        type: 'mekanism:evaporating',
        input: { amount: 10, tag: 'c:brine' },
        output: { amount: 1, id: 'welt_tech:molten_sodium_chloride' }
    }).id('brineline:lithium_evaporation')
})
