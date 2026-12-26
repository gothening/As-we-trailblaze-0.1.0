// Oritech particle accelerator (particle collision) recipe template.
// KubeJS Oritech schema order: results, ingredients, time.
// Uncomment one block and replace the placeholder ids with real ones.
ServerEvents.recipes(event => {
    // Fill-in template:
    
    event.recipes.oritech.particle_collision(
        [
            'oritech:black_hole_block'              // results: one or more output items
        ],
        [
            'mekanism:pellet_antimatter',                   // ingredients: the two colliding items
            'draconicevolution:chaotic_core'
        ]
    )
        .time(15000)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/blackhole')

    event.recipes.oritech.particle_collision(
        [
            'projecte:dark_matter'              // results: one or more output items
        ],
        [
            'oritech:black_hole_block',                   // ingredients: the two colliding items
            'oritech:black_hole_block'
        ]
    )
        .time(18000)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/darkmatter')

    event.recipes.oritech.particle_collision(
        [
            'chemlib:americium'              // results: one or more output items
        ],
        [
            'avaritia:neutron_pile',                   // ingredients: the two colliding items
            'oritech:uranium_dust'
        ]
    )
        .time(3000)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/americium')

    event.recipes.oritech.particle_collision(
        [
            'chemlib:rubidium'              // results: one or more output items
        ],
        [
            'avaritia:neutron_pile',                   // ingredients: the two colliding items
            'chemlib:potassium'
        ]
    )
        .time(500)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/rubidium')     

    event.recipes.oritech.particle_collision(
        [
            'chemlib:cesium'              // results: one or more output items
        ],
        [
            'avaritia:neutron_pile',                   // ingredients: the two colliding items
            'chemlib:rubidium'
        ]
    )
        .time(1000)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/cesium')
        
    event.recipes.oritech.particle_collision(
        [
            'chemlib:francium'              // results: one or more output items
        ],
        [
            'avaritia:neutron_pile',                   // ingredients: the two colliding items
            'chemlib:cesium'
        ]
    )
        .time(2000)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/francium')     
        
    event.recipes.oritech.particle_collision(
        [
            'chemlib:hafnium'              // results: one or more output items
        ],
        [
            'avaritia:neutron_pile',                   // ingredients: the two colliding items
            'chemlib:zirconium'
        ]
    )
        .time(1000)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/hafnium')    

     event.recipes.oritech.particle_collision(
        [
            'chemlib:tantalum'              // results: one or more output items
        ],
        [
            'avaritia:neutron_pile',                   // ingredients: the two colliding items
            'chemlib:niobium'
        ]
    )
        .time(1000)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/tantalum')    

    
     event.recipes.oritech.particle_collision(
        [
            'chemlib:molybdenum'              // results: one or more output items
        ],
        [
            'avaritia:neutron_pile',                   // ingredients: the two colliding items
            'chemlib:chromium'
        ]
    )
        .time(500)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/molybdenum')   

    event.recipes.oritech.particle_collision(
        [
            'chemlib:indium'              // results: one or more output items
        ],
        [
            'avaritia:neutron_pile',                   // ingredients: the two colliding items
            'chemlib:gallium'
        ]
    )
        .time(500)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/indium')    

    event.recipes.oritech.particle_collision(
        [
            'chemlib:thallium'              // results: one or more output items
        ],
        [
            'avaritia:neutron_pile',                   // ingredients: the two colliding items
            'chemlib:indium'
        ]
    )
        .time(500)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/thallium') 

    event.recipes.oritech.particle_collision(
        [
            'chemlib:tellurium'              // results: one or more output items
        ],
        [
            'avaritia:neutron_pile',                   // ingredients: the two colliding items
            'chemlib:selenium'
        ]
    )
        .time(500)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/tellurium') 

    event.recipes.oritech.particle_collision(
        [
            'chemlib:bismuth'              // results: one or more output items
        ],
        [
            'avaritia:neutron_pile',                   // ingredients: the two colliding items
            'chemlib:antimony'
        ]
    )
        .time(1000)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/bismuth') 

    event.recipes.oritech.particle_collision(
        [
            'chemlib:antimony'              // results: one or more output items
        ],
        [
            'avaritia:neutron_pile',                   // ingredients: the two colliding items
            'chemlib:arsenic'
        ]
    )
        .time(1000)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/antimony')

    event.recipes.oritech.particle_collision(
        [
            'chemlib:rhenium'              // results: one or more output items
        ],
        [
            'avaritia:neutron_pile',                   // ingredients: the two colliding items
            'chemlib:technetium'
        ]
    )
        .time(1000)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/rhenium')
    event.recipes.oritech.particle_collision(
        [
            'chemlib:astatine'              // results: one or more output items
        ],
        [
            'avaritia:neutron',                   // ingredients: the two colliding items
            'mekanism:fluorite_gem'
        ]
    )
        .time(1000)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/astatine')

    event.recipes.oritech.particle_collision(
        [
            'chemlib:krypton'              // results: one or more output items
        ],
        [
            'avaritia:neutron_pile',                   // ingredients: the two colliding items
            'primogemcraft:mora'
        ]
    )
        .time(1000)                              // required acceleration energy/time; default 60
        .id('kubejs:oritech/particle_accelerator/krypton')

    event.recipes.oritech.particle_collision(['chemlib:cerium'], ['avaritia:neutron_pile', 'chemlib:lanthanum']).time(2000).id('kubejs:oritech/particle_accelerator/from_lanthanum_to_cerium')
    event.recipes.oritech.particle_collision(['chemlib:praseodymium'], ['avaritia:neutron_pile', 'chemlib:cerium']).time(2000).id('kubejs:oritech/particle_accelerator/from_cerium_to_praseodymium')
    event.recipes.oritech.particle_collision(['chemlib:neodymium'], ['avaritia:neutron_pile', 'chemlib:praseodymium']).time(2000).id('kubejs:oritech/particle_accelerator/from_praseodymium_to_neodymium')
    event.recipes.oritech.particle_collision(['chemlib:promethium'], ['avaritia:neutron_pile', 'chemlib:neodymium']).time(2000).id('kubejs:oritech/particle_accelerator/from_neodymium_to_promethium')
    event.recipes.oritech.particle_collision(['chemlib:samarium'], ['avaritia:neutron_pile', 'chemlib:promethium']).time(2000).id('kubejs:oritech/particle_accelerator/from_promethium_to_samarium')
    event.recipes.oritech.particle_collision(['chemlib:europium'], ['avaritia:neutron_pile', 'chemlib:samarium']).time(2000).id('kubejs:oritech/particle_accelerator/from_samarium_to_europium')
    event.recipes.oritech.particle_collision(['chemlib:gadolinium'], ['avaritia:neutron_pile', 'chemlib:europium']).time(2000).id('kubejs:oritech/particle_accelerator/from_europium_to_gadolinium')
    event.recipes.oritech.particle_collision(['chemlib:terbium'], ['avaritia:neutron_pile', 'chemlib:gadolinium']).time(2000).id('kubejs:oritech/particle_accelerator/from_gadolinium_to_terbium')
    event.recipes.oritech.particle_collision(['chemlib:dysprosium'], ['avaritia:neutron_pile', 'chemlib:terbium']).time(2000).id('kubejs:oritech/particle_accelerator/from_terbium_to_dysprosium')
    event.recipes.oritech.particle_collision(['chemlib:holmium'], ['avaritia:neutron_pile', 'chemlib:dysprosium']).time(2000).id('kubejs:oritech/particle_accelerator/from_dysprosium_to_holmium')
    event.recipes.oritech.particle_collision(['chemlib:erbium'], ['avaritia:neutron_pile', 'chemlib:holmium']).time(2000).id('kubejs:oritech/particle_accelerator/from_holmium_to_erbium')
    event.recipes.oritech.particle_collision(['chemlib:thulium'], ['avaritia:neutron_pile', 'chemlib:erbium']).time(2000).id('kubejs:oritech/particle_accelerator/from_erbium_to_thulium')
    event.recipes.oritech.particle_collision(['chemlib:ytterbium'], ['avaritia:neutron_pile', 'chemlib:thulium']).time(2000).id('kubejs:oritech/particle_accelerator/from_thulium_to_ytterbium')
    event.recipes.oritech.particle_collision(['chemlib:lutetium'], ['avaritia:neutron_pile', 'chemlib:ytterbium']).time(2000).id('kubejs:oritech/particle_accelerator/from_ytterbium_to_lutetium')
    event.recipes.oritech.particle_collision(['chemlib:thorium'], ['avaritia:neutron_pile', 'chemlib:actinium']).time(2000).id('kubejs:oritech/particle_accelerator/from_actinium_to_thorium')
    event.recipes.oritech.particle_collision(['chemlib:protactinium'], ['avaritia:neutron_pile', 'chemlib:thorium']).time(2000).id('kubejs:oritech/particle_accelerator/from_thorium_to_protactinium')
    event.recipes.oritech.particle_collision(['chemlib:neptunium'], ['avaritia:neutron_pile', 'chemlib:uranium']).time(2000).id('kubejs:oritech/particle_accelerator/from_uranium_to_neptunium')
    event.recipes.oritech.particle_collision(['chemlib:berkelium'], ['avaritia:neutron_pile', 'chemlib:curium']).time(2000).id('kubejs:oritech/particle_accelerator/from_curium_to_berkelium')
    event.recipes.oritech.particle_collision(['chemlib:einsteinium'], ['avaritia:neutron_pile', 'chemlib:californium']).time(2000).id('kubejs:oritech/particle_accelerator/from_californium_to_einsteinium')
    event.recipes.oritech.particle_collision(['chemlib:fermium'], ['avaritia:neutron_pile', 'chemlib:einsteinium']).time(2000).id('kubejs:oritech/particle_accelerator/from_einsteinium_to_fermium')
    event.recipes.oritech.particle_collision(['chemlib:mendelevium'], ['avaritia:neutron_pile', 'chemlib:fermium']).time(2000).id('kubejs:oritech/particle_accelerator/from_fermium_to_mendelevium')
    event.recipes.oritech.particle_collision(['chemlib:nobelium'], ['avaritia:neutron_pile', 'chemlib:mendelevium']).time(2000).id('kubejs:oritech/particle_accelerator/from_mendelevium_to_nobelium')
    event.recipes.oritech.particle_collision(['chemlib:lawrencium'], ['avaritia:neutron_pile', 'chemlib:nobelium']).time(2000).id('kubejs:oritech/particle_accelerator/from_nobelium_to_lawrencium')

    // Example 1: coal dust + coal dust -> diamond (matches Oritech default, 500)
    // event.remove({ id: 'oritech:particle/diamond' })
    // event.recipes.oritech.particle_collision(
    //     ['minecraft:diamond'],
    //     ['#c:dusts/coal', '#c:dusts/coal']
    // )
    //     .time(500)
    //     .id('kubejs:oritech/particle_accelerator/diamond')

    // Example 2: overcharged crystal + netherite ingot -> nether star (15000)
    // event.remove({ id: 'oritech:particle/nether_star' })
    // event.recipes.oritech.particle_collision(
    //     ['minecraft:nether_star'],
    //     ['oritech:overcharged_crystal', '#c:ingots/netherite']
    // )
    //     .time(15000)
    //     .id('kubejs:oritech/particle_accelerator/nether_star')

    // For output counts use Item.of, for example:
    // ['oritech:overcharged_crystal'], with results [Item.of('minecraft:diamond', 2)]
    //
    // Remove recipes by type or by type + output:
    // event.remove({ type: 'oritech:particle_collision' })
    // event.remove({ type: 'oritech:particle_collision', output: 'minecraft:diamond' })

    // Raw JSON fallback, matching Oritech 1.2.12's own particle recipe files:
    // event.custom({
    //     type: 'oritech:particle_collision',
    //     ingredients: [
    //         { item: 'minecraft:coal' },
    //         { item: 'minecraft:coal' }
    //     ],
    //     results: [
    //         { id: 'minecraft:diamond', count: 1 }
    //     ],
    //     time: 500
    // }).id('kubejs:oritech/particle_accelerator/diamond_raw')
})
