ServerEvents.recipes(event => {
    // 如需替换原配方，先删除对应的实际 recipe id。

    event.custom({
        type: 'mekanismelements:chemical_demolition',

        item_input: {
            count: 1,
            item: 'enderio_evolution:capacitor_stellar'
            // 也可以使用：
            // tag: 'c:...'
        },

        chemical_input: {
            amount: 1,
            chemical: 'mekanismelements:aqua_regia'
        },

        main_output: {
            count: 2,
            id: 'enderio_evolution:stellar_alloy_ingot'
        },

        secondary_output: {
            count: 8,
            id: 'enderio_evolution:melodic_alloy_nugget'
        }
    }).id('kubejs:chemical_demolition/stellar')
})

ServerEvents.recipes(event => {
    // 如需替换原配方，先删除对应的实际 recipe id。

    event.custom({
        type: 'mekanismelements:chemical_demolition',

        item_input: {
            count: 1,
            item: 'mekanismsun:advance_induction_casing'
            // 也可以使用：
            // tag: 'c:...'
        },

        chemical_input: {
            amount: 1,
            chemical: 'mekanismelements:aqua_regia'
        },

        main_output: {
            count: 4,
            id: 'chemlib:tungsten_ingot'
        },

        secondary_output: {
            count: 8,
            id: 'chemlib:chromium_nugget'
        }
    }).id('kubejs:chemical_demolition/casing_demo')
})

ServerEvents.recipes(event => {
    // 如需替换原配方，先删除对应的实际 recipe id。

    event.custom({
        type: 'mekanismelements:chemical_demolition',

        item_input: {
            count: 1,
            item: 'mekanism:hdpe_sheet'
            // 也可以使用：
            // tag: 'c:...'
        },

        chemical_input: {
            amount: 1,
            chemical: 'mekanism:hydrogen_chloride'
        },

        main_output: {
            count: 1,
            id: 'chemlib:polyvinyl_chloride_plate'
        },

        secondary_output: {
            count: 1,
            id: 'chemlib:ethylene'
        }
    }).id('kubejs:chemical_demolition/hdpe')
})

ServerEvents.recipes(event => {
    // 如需替换原配方，先删除对应的实际 recipe id。

    event.custom({
        type: 'mekanismelements:chemical_demolition',

        item_input: {
            count: 1,
            item: 'draconicevolution:awakened_draconium_block'
            // 也可以使用：
            // tag: 'c:...'
        },

        chemical_input: {
            amount: 1,
            chemical: 'mekanismelements:netherite_acid'
        },

        main_output: {
            count: 1,
            id: 'draconicevolution:dragon_heart'
        },

        secondary_output: {
            count: 8,
            id: 'draconicevolution:awakened_draconium_dust'
        }
    }).id('kubejs:chemical_demolition/de_heart')
})
