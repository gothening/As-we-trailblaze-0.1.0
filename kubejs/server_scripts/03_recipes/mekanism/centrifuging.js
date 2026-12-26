// Mekanism isotopic centrifuge recipes.
ServerEvents.recipes(event => {
    // Isotopic Centrifuge: 1 mB bromine -> 1 mB iodine.
    event.custom({
        type: 'mekanism:centrifuging',
        input: {
            amount: 1,
            chemical: 'mekanismelements:bromine'
        },
        output: {
            amount: 1,
            id: 'mekanismelements:iodine'
        }
    }).id('kubejs:isotopic_centrifuge/bromine_to_iodine')
})
