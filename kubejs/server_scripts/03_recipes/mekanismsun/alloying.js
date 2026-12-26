// MekanismSun alloyer recipes.
ServerEvents.recipes(event => {
    // MekanismSun Alloyer uses two item inputs and one chemical input.
    event.custom({
        type: 'mekanismsun:alloying',
        main_input: {
            item: 'chemlib:vanadium_dust'
        },
        extra_input: {
            item: 'chemlib:titanium_dust'
        },
        chemical_input: {
            amount: 100,
            chemical: 'moremekanismprocessing:clean_aluminum'
        },
        output: {
            count: 1,
            id: 'moremekanismprocessing:dust_desh'
        }
    }).id('kubejs:alloying/desh_from_vanadium_titanium_and_clean_aluminum')

    event.custom({
        type: 'mekanismsun:alloying',
        main_input: {
            item: 'ad_astra:desh_ingot'
        },
        extra_input: {
            item:  'projecte:red_matter'
        },
        chemical_input: {
            amount: 100,
            chemical: 'moremekanismprocessing:clean_iridium'
        },
        output: {
            count: 1,
            id: 'ad_astra:calorite_ingot'
        }
    }).id('kubejs:alloying/calorite')

    event.custom({
        type: 'mekanismsun:alloying',
        main_input: {
            item: 'allthemodium:vibranium_crystal'
        },
        extra_input: {
            item:  'minecraft:budding_amethyst'
        },
        chemical_input: {
            amount: 100,
            chemical: 'mekanism:purple'
        },
        output: {
            count: 1,
            id: 'moremekanismprocessing:crystal_ostrum'
        }
    }).id('kubejs:alloying/ostrum')

    event.custom({
        type: 'mekanismsun:alloying',
        main_input: {
            item: 'primogemcraft:vajrada_amethyst_fragment'
        },
        extra_input: {
            item:  'minecraft:budding_amethyst'
        },
        chemical_input: {
            amount: 100,
            chemical: 'allthemodium:clean_vibranium'
        },
        output: {
            count: 1,
            id: 'moremekanismprocessing:crystal_ostrum'
        }
    }).id('kubejs:alloying/ostrum1')

    event.custom({
        type: 'mekanismsun:alloying',
        main_input: {
            item: 'minecraft:coal'
        },
        extra_input: {
            item: 'chemlib:manganese_dust'
        },
        chemical_input: {
            amount: 400,
            chemical: 'mekanism:dirty_iron'
        },
        output: {
            count: 8,
            id: 'mekanism:ingot_steel'
        }
    }).id('kubejs:alloying/steel')

    event.custom({
        type: 'mekanismsun:alloying',
        main_input: {
            item: 'mekanism_extras:enriched_shining'
        },
        extra_input: {
            item: 'mekanismelements:pellet_neutron_source'
        },
        chemical_input: {
            amount: 50,
            chemical: 'mekmm:uu_matter'
        },
        output: {
            count: 1,
            id: 'mekanism_extras:enriched_spectrum'
        }
    }).id('kubejs:alloying/spectrum')

    // PVC: 1x limestone + 1x refined coal + 100 mB hydrogen chloride -> 16x polyvinyl chloride.
    event.custom({
        type: 'mekanismsun:alloying',
        main_input: {
            item: 'create:limestone'
        },
        extra_input: {
            item: 'avaritia:refined_coal'
        },
        chemical_input: {
            amount: 100,
            chemical: 'mekanism:hydrogen_chloride'
        },
        output: {
            count: 16,
            id: 'chemlib:polyvinyl_chloride'
        }
    }).id('kubejs:alloying/polyvinyl_chloride')

    event.custom({
        type: 'mekanismsun:alloying',
        main_input: {
            item: 'oritech:energite_dust'
        },
        extra_input: {
            item: 'minecraft:glowstone_dust'
        },
        chemical_input: {
            amount: 100,
            chemical: 'mekanism:uranium_oxide'
        },
        output: {
            count: 2,
            id: 'mekanism_extras:dust_radiance'
        }
    }).id('kubejs:alloying/radiance_dust')
})
    
