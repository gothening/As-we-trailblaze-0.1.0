// Mekanism chemical oxidizer recipes.
ServerEvents.recipes(event => {
    // Chemical Oxidizer: 1x oritech plutonium dust -> 100 mB plutonium.
    event.custom({
        type: 'mekanism:oxidizing',
        input: {
            count: 1,
            item: 'oritech:plutonium_dust'
        },
        output: {
            amount: 100,
            id: 'mekanism:plutonium'
        }
    }).id('kubejs:plutonium_from_oritech_plutonium_dust')


    event.custom({
        type: 'mekanism:oxidizing',
        input: {
            count: 1,
            item: 'avaritia:infinity_ingot'
        },
        output: {
            amount: 10,
            id: 'avaritia_integration:infinity'
        }
    }).id('kubejs:infinity_chemical')

    event.custom({
        type: 'mekanism:oxidizing',
        input: {
            count: 1,
            item: 'avaritia:neutron'
        },
        output: {
            amount: 1,
            id: 'avaritia_integration:neutron'
        }
    }).id('kubejs:neutron_chemical')


    // 1 朱砂宝石 → 10 mB 朱砂（化学氧化机，不是冶金灌注机）
    event.custom({
        type: 'mekanism:oxidizing',

        input: {
            count: 1,
            tag: 'c:gems/cinnabar'
        },

        output: {
            id: 'welt_tech:cinnabar',
            amount: 10
        }
    }).id('kubejs:cinnabar_from_cinnabar_gem')

    // 1x #c:fuels/bio -> 50 mB methane.
    event.custom({
        type: 'mekanism:oxidizing',

        input: {
            count: 1,
            tag: 'c:fuels/bio'
        },

        output: {
            amount: 50,
            id: 'mekanismelements:methane'
        }
    }).id('kubejs:methane_from_bio_fuel')

    // Chemical Oxidizer: 1x brineline sodium -> 1000 mB sodium (brine line).
    event.custom({
        type: 'mekanism:oxidizing',
        input: { count: 1, item: 'brineline:sodium' },
        output: { amount: 100, id: 'brineline:sodium_hydroxide' }
    }).id('brineline:sodium_oxidizing')
})
