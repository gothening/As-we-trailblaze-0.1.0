// Mekanism chemical crystallizer recipes.
ServerEvents.recipes(event => {
    // Chemical Crystallizer: 1000 mB curium -> 1x chemlib curium.
    event.custom({
        type: 'mekanism:crystallizing',
        input: {
            amount: 1000,
            chemical: 'mekanismelements:curium'
        },
        output: {
            count: 1,
            id: 'chemlib:curium'
        }
    }).id('kubejs:curium_from_mekanismelements_curium')

    // Chemical Crystallizer: 1000 mB californium -> 1x chemlib californium.
    event.custom({
        type: 'mekanism:crystallizing',
        input: {
            amount: 1000,
            chemical: 'mekanismelements:californium'
        },
        output: {
            count: 1,
            id: 'chemlib:californium'
        }
    }).id('kubejs:californium_from_mekanismelements_californium')

    // Chemical Crystallizer: 1000 mB ethene -> 1x hdpe pellet.
    event.custom({
        type: 'mekanism:crystallizing',
        input: {
            amount: 100,
            chemical: 'mekanism:ethene'
        },
        output: {
            count: 1,
            id: 'mekanism:hdpe_pellet'
        }
    }).id('kubejs:hdpe_pellet_from_ethene')

    // Vanilla salt crystallizing is replaced by the welt_tech recipe below.
    event.remove({ id: 'mekanism:crystallizing/salt' })

    // Chemical Crystallizer: 1000 mB sodium -> 1x welt_tech sodium.
    event.custom({
        type: 'mekanism:crystallizing',
        input: { amount: 100, chemical: 'mekanism:sodium' },
        output: { count: 1, id: 'welt_tech:sodium' }
    }).id('brineline:sodium_item')

    // Chemical Crystallizer: 15 mB brine -> 1x salt.
    event.custom({
        type: 'mekanism:crystallizing',
        input: { amount: 15, chemical: 'mekanism:brine' },
        output: { count: 1, id: 'mekanism:salt' }
    }).id('brineline:salt')
})
