// Alchemistry dissolver recipes.
ServerEvents.recipes(event => {
    // 1x ultramarine:cobalt_dust -> 1x chemlib:cobalt
    event.custom({
        type: 'alchemistry:dissolver',
        group: 'alchemistry:dissolver',
        input: {
            ingredient: {
                item: 'ultramarine:cobalt_dust'
            }
        },
        output: {
            groups: [
                {
                    probability: 100.0,
                    results: [
                        {
                            item: 'chemlib:cobalt'
                        }
                    ]
                }
            ],
            rolls: 1,
            weighted: false
        }
    }).id('kubejs:cobalt_from_cobalt_dust_dissolving')

    event.custom({
        type: 'alchemistry:dissolver',
        group: 'alchemistry:dissolver',
        input: {
            ingredient: {
                item: 'minecraft:ochre_froglight'
            }
        },
        output: {
            groups: [
                {
                    probability: 100.0,
                    results: [
                        {
                            item: 'chemlib:neon'
                        }
                    ]
                }
            ],
            rolls: 1,
            weighted: false
        }
    }).id('kubejs:neon_from_dissolving')

    event.custom({
        type: 'alchemistry:dissolver',
        group: 'alchemistry:dissolver',
        input: {
            ingredient: {
                item: 'mekanism:fluorite_ore'
            }
        },
        output: {
            groups: [
                {
                    probability: 100.0,
                    results: [
                        {
                            item: 'chemlib:fluorine'
                        }
                    ]
                },
                {
                    probability: 10.0,
                    results: [
                        {
                            item: 'chemlib:lanthanum'
                        },
                        {
                            item: 'chemlib:praseodymium'
                        }
                    ]
                }
            ],
            rolls: 1,
            weighted: false
        }
    }).id('kubejs:fluorine_lanthanum_praseodymium_from_fluorite_ore')

    // 1x elementarium:chromium_ingot -> 16x chemlib:chromium
    event.custom({
        type: 'alchemistry:dissolver',
        group: 'alchemistry:dissolver',
        input: {
            ingredient: {
                item: 'elementarium:chromium_ingot'
            }
        },
        output: {
            groups: [
                {
                    probability: 100.0,
                    results: [
                        {
                            count: 16,
                            item: 'chemlib:chromium'
                        }
                    ]
                }
            ],
            rolls: 1,
            weighted: false
        }
    }).id('kubejs:chromium_from_chromium_ingot_dissolving')
})
