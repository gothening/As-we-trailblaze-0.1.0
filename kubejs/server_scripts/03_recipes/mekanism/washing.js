// Mekanism chemical washer recipes.
ServerEvents.recipes(event => {
    // Ethene line: 2 mB naphtha (fluid) + 10 mB water vapor (chemical) -> 1 mB ethene.
    event.custom({
        type: 'mekanism:washing',
        fluid_input: {
            amount: 2,
            fluid: 'oritech:still_naphtha'
        },
        chemical_input: {
            amount: 10,
            chemical: 'mekanism:water_vapor'
        },
        output: {
            amount: 1,
            id: 'mekanism:ethene'
        }
    }).id('kubejs:ethene_from_naphtha')
})
