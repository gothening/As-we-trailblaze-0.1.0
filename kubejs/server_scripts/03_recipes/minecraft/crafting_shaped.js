// Vanilla crafting-table SHAPED recipes.
// Split from workbench.js: one recipe type per file.
ServerEvents.recipes(event => {

    event.remove({ output: 'advanced_ae:reaction_chamber' })

    event.remove({ id: 'advanced_ae:reactionchamber' })

    event.shaped('advanced_ae:reaction_chamber', ['BDB', 'BEB', 'ACA'], {
        A: 'mekanism:hdpe_sheet',
        B: 'mekanism:ultimate_control_circuit',
        C: 'mekanism:ultimate_fluid_tank',
        D: 'ae2:condenser',
        E: 'ae2:vibration_chamber'
    }).id('kubejs:advanced_ae_reaction_chamber')

    event.remove({ id: 'ae2:network/blocks/crystal_processing_charger' })

    event.remove({ id: 'ae2:network/blocks/inscribers' })

    event.shaped('ae2:charger', [
        'ABA',
        'AC ',
        'ABA'
    ], {
        A: 'minecraft:quartz_block',
        B: 'minecraft:amethyst_shard',
        C: 'enderio_evolution:capacitor_energetic_silver'
    }).id('kubejs:ae2_charger')

    event.shaped('ae2:inscriber', [
        'AEA',
        'BCB',
        'AEA'
    ], {
        A: 'minecraft:quartz_block',
        B: 'minecraft:amethyst_shard',
        C: 'enderio_evolution:capacitor_energetic_silver',
        E: 'create:mechanical_press'
    }).id('kubejs:ae2_inscriber')

    event.shaped(
        '6x kubejs:iron_slab',
        [
            'III'
        ],
        {
            I: 'minecraft:iron_block'
        }
    )

    event.shaped('minecraft:obsidian', [
        'NNN',
        'NIN',
        'NNN'
    ], {
        N: 'minecraft:netherrack',
        I: 'minecraft:iron_block'
    })

    event.remove({ output: 'minecraft:hopper' })

    event.shaped('minecraft:hopper', [
        'A A',
        'A A',
        ' A '
    ], {
        A: 'minecraft:iron_nugget'
    }).id('kubejs:hopper')

    event.shaped('mekanismsun:artificial_sun_casing', [
        'NNN',
        'NIN',
        'NNN'
    ], {
        N: 'avaritia:singularity[avaritia:singularity_id="avaritia_tweak:gold"]',
        I: 'mekmm:uu_matter'
    })

    event.shaped('minecraft:string', [
    'NN'
], {
    N: 'minecraft:feather'
})

    event.shaped('minecraft:oak_planks', [
    'NN',
    'NN'
], {
    N: 'minecraft:stick'
})

    event.shaped('chicken_roost:c_oakwood', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'enderio:nutritious_stick',
        B: 'minecraft:oak_log',
        C: 'chicken_roost:c_vanilla'
    }).id('kubejs:c_oakwood')

    event.shaped('chicken_roost:c_rotten', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'minecraft:mycelium',
        B: 'minecraft:rotten_flesh',
        C: 'chicken_roost:c_vanilla'
    }).id('kubejs:c_rotten')

    event.shaped('chicken_roost:c_melon', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'mekanism:reprocessed_fissile_fragment',
        B: 'minecraft:melon',
        C: 'chicken_roost:c_oakwood'
    }).id('kubejs:c_melon')

    event.shaped('chicken_roost:c_sugar', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'minecraft:honey_bottle',
        B: 'minecraft:sugar',
        C: 'chicken_roost:c_vanilla'
    }).id('kubejs:c_sugar')

    event.shaped('chicken_roost:c_certusquartz', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'minecraft:smooth_quartz',
        B: 'ae2:certus_quartz_crystal',
        C: 'chicken_roost:c_quartz'
    }).id('kubejs:c_certusquartz')

    event.shaped('chicken_roost:chicken_food_tier_2', [
        'ABD',
        'BCB',
        'DBA'
    ], {
        A: 'mekanism:block_bio_fuel',
        B: 'chicken_roost:chicken_essence_tier_2',
        C: 'chicken_roost:chicken_food_tier_1',
        D: 'minecraft:fermented_spider_eye'
    }).id('kubejs:chicken_food_tier_2')

    event.shaped('chicken_roost:chicken_food_tier_3', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'minecraft:spore_blossom',
        B: 'oritech:raw_biopolymer',
        C: 'chicken_roost:chicken_food_tier_2'
    }).id('kubejs:chicken_food_tier_3')

    event.remove({ id: 'avaritia:compressed_chest' })

    event.shaped('avaritia:compressed_chest', [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'minecraft:chest',
        B: 'minecraft:ender_chest'
    }).id('kubejs:real_compressed_chest')

    event.remove({ id: 'minecraft:netherite_upgrade_smithing_template' })

    event.shaped(
        '2x minecraft:netherite_upgrade_smithing_template',
        [
            'ABA',
            'ACA',
            'AAA'
        ],
        {
            A: 'minecraft:nether_brick',
            B: 'minecraft:netherite_upgrade_smithing_template',
            C: 'minecraft:diamond'
        }
    ).id('kubejs:netherite_upgrade_smithing_template')

    event.remove({ id: 'waystones:warp_stone' })

    event.shaped(
        'waystones:warp_stone',
        [
            'ABA',
            'BCB',
            'ABA'
        ],
        {
            A: 'minecraft:cobblestone',
            B: 'minecraft:amethyst_shard',
            C: 'minecraft:ender_eye'
        }
    ).id('kubejs:warp_stone')

    event.remove({ id: 'waystones:waystone' })

    event.shaped(
        'waystones:waystone',
        [
            ' B ',
            ' C ',
            ' B '
        ],
        {
            B: 'minecraft:diamond',
            C: 'minecraft:ender_eye'
        }
    ).id('kubejs:waystone')

    event.remove({ output: 'mekanismgenerators:heat_generator' })

    event.shaped('mekanismgenerators:heat_generator', [
        'III',
        'WOW',
        'CFC'
    ], {
        I: '#c:ingots/iron',
        W: '#minecraft:planks',
        O: 'mekanism:basic_control_circuit',
        C: '#c:ingots/copper',
        F: 'minecraft:furnace'
    }).id('kubejs:heat_generator_redstone_block')

    event.shaped(
        'minecraft:music_disc_5',
        [
            'PPP',
            'PPP',
            'PPP'
        ],
        {
            P: 'minecraft:disc_fragment_5',
        }
    ).id('kubejs:disc_5')

    event.remove({ id: 'mekanism:electrolytic_core' })

    event.remove({ output: 'mekanism:electrolytic_core' })

    event.shaped('mekanism:electrolytic_core', ['ABA', 'CDC', 'AEA'], {
        A: 'mekanism:alloy_infused',
        B: '#c:clumps/platinum',
        C: 'mekanism:dust_coal',
        D: 'elementarium:iridium_dust',
        E: 'mekanism:clump_copper'
    }).id('kubejs:electrolytic_core')

const replacedMachineOutputs = [
    'mekanism:robit',
    'mekanism:steel_casing',
    'mekanism:antiprotonic_nucleosynthesizer',
    'mekanism:digital_miner',
    'mekanism:chemical_dissolution_chamber',
    'mekanism:isotopic_centrifuge',
    'oritech:accelerator_controller',
    'alchemistry:dissolver',
    'alchemistry:combiner',
    'alchemistry:atomizer',
    'alchemistry:compactor',
    'alchemistry:liquifier',
    'mekanismsun:advance_induction_casing',
    'mekanismelements:adsorption_separator',
    'mekmm:ambient_gas_collector',
    'mekanismelements:seawater_pump',
    'mekanismelements:infinity_ore_reprocessing',
    'mekmm:recycler',
    'mekanismelements:radiation_irradiator',
    'mekanism:thermal_evaporation_controller',
    'explorerscompass:explorerscompass'
]
for (const output of replacedMachineOutputs) {
    event.remove({ output: output })
}

    event.shaped('mekanism:robit', [
        ' A ',
        'BDB',
        'CCC'
    ], {
        A: 'mekanism:hdpe_sheet',
        B: 'mekanism:energy_tablet',
        C: 'mekanism:ingot_refined_obsidian',
        D: 'mekanism:teleportation_core'
    }).id('kubejs:mekanism_robit')

    event.shaped('4x mekanism:steel_casing', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: '#c:ingots/steel',
        B: 'minecraft:glass',
        C: '#c:ingots/aluminum'
    }).id('kubejs:mekanism_steel_casing')

    event.remove({ id: 'mekanism:thermal_evaporation/block' })

    event.shaped('8x mekanism:thermal_evaporation_block', [
        'CCC',
        'CBC',
        'CCC'
    ], {
        C: '#c:ingots/copper',
        B: '#c:storage_blocks/steel'
    }).id('kubejs:mekanism_thermal_evaporation_block')

    event.shaped('mekanism:thermal_evaporation_controller', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        B: 'mekanism:thermal_evaporation_block',
        A: 'minecraft:glass',
        C: 'create_connected:control_chip'
    }).id('kubejs:mekanism_thermal_evaporation_controller')

    event.shaped('oritech:accelerator_controller', [
        'ACA',
        'ABA',
        'DED'
    ], {
        A: 'oritech:duratium_ingot',
        B: 'create_connected:linked_transmitter',
        C: 'oritech:prometheum_ingot',
        D: 'oritech:flux_gate',
        E: 'oritech:accelerator_motor'
    }).id('kubejs:oritech_accelerator_controller')

    event.shaped('alchemistry:dissolver', [
        'AEA',
        'DBD',
        'ACA'
    ], {
        A: 'mekanism:hdpe_sheet',
        B: 'create_connected:control_chip',
        C: 'create_connected:kinetic_battery',
        D: 'mekanism:basic_chemical_tank',
        E: 'mekanism:chemical_dissolution_chamber'
    }).id('kubejs:alchemistry_dissolver')

    event.shaped('alchemistry:combiner', [
        'AEA',
        'DBD',
        'ACA'
    ], {
        A: 'mekanism:hdpe_sheet',
        B: 'ae2:condenser',
        C: 'create_connected:kinetic_battery',
        D: 'mekanism:basic_chemical_tank',
        E: 'mekanism:chemical_crystallizer'
    }).id('kubejs:alchemistry_combiner')

    event.shaped('alchemistry:atomizer', [
        'AEA',
        'DBD',
        'ACA'
    ], {
        A: 'mekanism:hdpe_sheet',
        B: 'oritech:motor',
        C: 'create_connected:kinetic_battery',
        D: 'mekanism:basic_fluid_tank',
        E: 'mekanism:rotary_condensentrator'
    }).id('kubejs:alchemistry_atomizer')

    event.shaped('alchemistry:compactor', [
        'AEA',
        'DBD',
        'ACA'
    ], {
        A: 'mekanism:hdpe_sheet',
        B: 'oritech:motor',
        C: 'create_connected:kinetic_battery',
        D: 'mekanism:basic_fluid_tank',
        E: 'mekanism:osmium_compressor'
    }).id('kubejs:alchemistry_compactor')

    event.shaped('alchemistry:liquifier', [
        'AEA',
        'DBD',
        'ACA'
    ], {
        A: 'mekanism:hdpe_sheet',
        B: 'oritech:motor',
        C: 'create_connected:kinetic_battery',
        D: 'mekanism:basic_fluid_tank',
        E: 'mekanism:nutritional_liquifier'
    }).id('kubejs:alchemistry_liquifier')

   event.shaped('minecraft:zombie_head', [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'oritech:raw_biopolymer',
        B: 'minecraft:skeleton_skull'
    }).id('kubejs:zombie_head_from_skeleton_skull')

    event.remove({ id: 'draconicevolution:grinder' })

    event.remove({ output: 'draconicevolution:grinder' })

    event.remove({id:'allthemodium:teleport_pad'})

    event.shaped('draconicevolution:grinder', [
        'ADA',
        'CBC',
        'AEA'
    ], {
        A: 'create:sturdy_sheet',
        B: 'draconicevolution:wyvern_energy_core',
        C: 'minecraft:diamond_sword',
        D: 'mekanism:laser',
        E: 'minecraft:skeleton_skull'
    }).id('kubejs:draconic_evolution_grinder')

    event.shaped('allthemodium:teleport_pad', [
        ' B ',
        'BAB',
        ' B '
    ], {
        A: 'minecraft:sculk',
        B: 'allthemodium:allthemodium_nugget'
    }).id('kubejs:teleport_pad')

    event.shaped('ae2:cell_component_1k', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'minecraft:redstone',
        B: '#ae2:all_certus_quartz',
        C: 'oritech:processing_unit'
    }).id('kubejs:ae2_cell_component_1k_from_processing_unit')

    event.shaped('mekanismsun:advance_induction_casing', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'chicken_roost:ingot_tungstensteel',
        B: 'mekanism:steel_casing',
        C: 'mekanism:induction_casing'
    }).id('kubejs:mekanismsun_advance_induction_casing')

    event.shaped('mekanism:antiprotonic_nucleosynthesizer', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'mekanism_extras:alloy_thermonuclear',
        B: 'mekanism_extras:supreme_control_circuit',
        C: 'mekanism:pellet_antimatter',
        D: 'mekanismsun:advance_induction_casing'
    }).id('kubejs:mekanism_antiprotonic_nucleosynthesizer')

    event.shaped('mekanism:digital_miner', [
        'ABA',
        'CDC',
        'ECE'
    ], {
        A: 'mekanism:elite_control_circuit',
        B: 'mekanism:advanced_bin',
        C: 'mekanism:advanced_logistical_transporter',
        D: 'mekanism:steel_casing',
        E: 'minecraft:diamond_pickaxe'
    }).id('kubejs:mekanism_digital_miner')

    event.shaped('mekanism:chemical_dissolution_chamber', [
        'ABA',
        'CDC',
        'ECE'
    ], {
        A: 'mekanism:alloy_reinforced',
        B: 'mekanism:elite_control_circuit',
        C: 'mekanism:nugget_refined_obsidian',
        D: 'mekanism:steel_casing',
        E: 'minecraft:blaze_powder'
    }).id('kubejs:mekanism_chemical_dissolution_chamber')

    event.shaped('mekanism:isotopic_centrifuge', [
        'ADA',
        'BCB',
        'ADA'
    ], {
        A: 'mekanism:hdpe_sheet',
        B: 'mekanism_extras:absolute_control_circuit',
        C: 'oritech:centrifuge_block',
        D: 'mekanism:block_lead'
    }).id('kubejs:mekanism_isotopic_centrifuge')

    event.shaped('mekanismelements:adsorption_separator', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'mekanism_extras:alloy_radiance',
        B: 'mekanism_extras:absolute_control_circuit',
        C: 'enderio:advanced_item_filter',
        D: 'mekanism:electrolytic_separator'
    }).id('kubejs:mekanismelements_adsorption_separator')

    event.shaped('mekmm:ambient_gas_collector', [
        'ABA',
        'CDC',
        'EEE'
    ], {
        A: 'mekanism_extras:alloy_thermonuclear',
        B: 'mekanism_extras:supreme_control_circuit',
        C: 'mekanism_extras:absolute_chemical_tank',
        D: 'mekanismsun:advance_induction_casing',
        E: 'mekanism:block_lead'
    }).id('kubejs:mekmm_ambient_gas_collector')

    event.shaped('mekanismelements:seawater_pump', [
        'ABA',
        'DCD',
        'ABA'
    ], {
        A: 'mekanism_extras:alloy_radiance',
        B: 'mekanism_extras:absolute_control_circuit',
        C: 'mekanism:electric_pump',
        D: 'enderio:big_item_filter'
    }).id('kubejs:mekanismelements_seawater_pump')

    event.shaped('mekanismelements:infinity_ore_reprocessing', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'mekanism_extras:alloy_radiance',
        B: 'mekanism_extras:absolute_control_circuit',
        C: 'mekanismelements:seawater_pump',
        D: 'mekanismelements:adsorption_separator'
    }).id('kubejs:mekanismelements_infinity_ore_reprocessing')

    event.shaped('mekmm:recycler', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'mekanism_extras:alloy_thermonuclear',
        B: 'mekanism_extras:supreme_control_circuit',
        C: 'mekanism_extras:absolute_bin',
        D: 'mekanism:crusher'
    }).id('kubejs:mekmm_recycler')

    event.shaped('mekanismelements:radiation_irradiator', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'chemlib:polyvinyl_chloride_plate',
        B: 'mekanism:laser',
        C: 'mekanism_extras:cosmic_control_circuit',
        D: 'mekanismsun:advance_induction_casing',
        E: 'mekanism:pellet_polonium'
    }).id('kubejs:mekanismelements_radiation_irradiator')

    event.remove({ output: 'mekanismelements:high_performance_adsorbent' })

    event.shaped('mekanismelements:high_performance_adsorbent', [
        'AAA',
        'L L',
        'AAA'
    ], {
        A: 'mekanism:hdpe_sheet',
        L: '#c:ingots/lead'
    }).id('kubejs:mekanismelements_high_performance_adsorbent')

    event.shaped('create:crushing_wheel', [
        'AAA',
        'ACA',
        'AAA'
    ], {
        A: 'create:andesite_alloy',
        C: 'create:large_cogwheel'
    }).id('kubejs:crushing_wheel_from_large_cogwheel')

    event.shaped('excessive_utilities:magnum_torch', [
        ' A ',
        ' C ',
        ' C '
    ], {
        A: 'minecraft:coal_block',
        C: 'excessive_utilities:magical_wood'
    }).id('kubejs:torchmaster')

    event.shaped('minecraft:saddle', [
        'AAA',
        'A A',
    ], {
        A: 'minecraft:leather',
    }).id('kubejs:saddle')

    event.shaped('draconicevolution:draconium_ingot', [
        'AAA',
        'AAA',
    ], {
        A: 'thetitansneo:harcadium_waflet',
    }).id('kubejs:draconium_ingot')

    event.remove({ id: 'mekanism:sps_casing' })

    event.shaped('mekanism:sps_casing', ['PAP', 'A#A', 'PAP'], {
        P: 'mekanism:hdpe_pellet',
        A: '#c:pellets/polonium',
        '#': '#c:pellets/plutonium'
    }).id('kubejs:sps_casing')

    event.remove({ output: 'mekanism:basic_logistical_transporter' })

    event.shaped('8x mekanism:basic_logistical_transporter', ['S#'], {
        S: '#c:ingots/steel',
        '#': '#c:circuits/basic'
    }).id('kubejs:basic_logistical_transporter')

    event.remove({ output: 'mekanism:basic_mechanical_pipe' })

    event.shaped('8x mekanism:basic_mechanical_pipe', ['S#'], {
        S: '#c:ingots/steel',
        '#': 'minecraft:bucket'
    }).id('kubejs:basic_mechanical_pipe')

    event.remove({ output: 'mekanism:basic_pressurized_tube' })

    event.shaped('8x mekanism:basic_pressurized_tube', ['S#'], {
        S: '#c:ingots/steel',
        '#': '#c:glass_blocks/cheap'
    }).id('kubejs:basic_pressurized_tube')

    event.remove({ output: 'mekanism:basic_thermodynamic_conductor' })

    event.shaped('8x mekanism:basic_thermodynamic_conductor', ['S#'], {
        S: '#c:ingots/steel',
        '#': '#c:ingots/copper'
    }).id('kubejs:basic_thermodynamic_conductor')

    event.remove({ output: 'mekanism:basic_universal_cable' })

    event.shaped('8x mekanism:basic_universal_cable', ['S#'], {
        S: '#c:ingots/steel',
        '#': '#c:dusts/redstone'
    }).id('kubejs:basic_universal_cable')

    event.remove({ id: 'cobblegengalore:crafting/block_gen_iron' })

    event.shaped('cobblegengalore:block_gen_iron', ['RRR', 'G G', 'RRR'], {
        R: 'create:andesite_alloy',
        G: 'minecraft:glass'
    }).id('kubejs:cobblegengalore_block_gen_iron')

    event.shaped('4x oritech:magnetic_coil', ['iii', 'ccc', 'iii'], {
        i: '#c:ingots/copper',
        c: '#c:ingots/steel'
    }).id('oritech:crafting/magnet_copper')
})

// === 从 workbench/artifacts/shaped.js 合并（同类型 minecraft:crafting_shaped） ===
ServerEvents.recipes(event => {
    event.shaped('artifacts:anglers_hat', [' a ', 'bcd', 'aaa'], { a: 'minecraft:string', b: 'minecraft:pufferfish', c: 'minecraft:fishing_rod', d: '#artifactscrafting:fish' }).id('kubejs:artifacts_anglers_hat')
    event.shaped('artifacts:antidote_vessel', ['aba', 'cdc', 'aaa'], { a: 'minecraft:brick', b: 'minecraft:flower_pot', c: 'minecraft:golden_carrot', d: 'minecraft:golden_apple' }).id('kubejs:artifacts_antidote_vessel')
    event.shaped('artifacts:aqua_dashers', ['a a', 'bcb', 'ddd'], { a: 'minecraft:feather', b: 'minecraft:lapis_lazuli', c: 'minecraft:leather_boots', d: 'minecraft:leather' }).id('kubejs:artifacts_aqua_dashers')
    event.shaped('artifacts:bunny_hoppers', ['aba', 'ccc'], { a: 'minecraft:rabbit_foot', b: 'minecraft:leather_boots', c: 'minecraft:rabbit_hide' }).id('kubejs:artifacts_bunny_hoppers')
    event.shaped('artifacts:charm_of_shrinking', ['aba', 'bcb', 'aca'], { a: 'minecraft:iron_nugget', b: 'minecraft:string', c: 'minecraft:obsidian' }).id('kubejs:artifacts_charm_of_shrinking')
    event.shaped('artifacts:charm_of_sinking', [' a ', 'aba', ' c '], { a: 'minecraft:string', b: 'minecraft:iron_block', c: 'minecraft:lapis_lazuli' }).id('kubejs:artifacts_charm_of_sinking')
    event.shaped('artifacts:chorus_totem', [' a ', 'aba', ' a '], { a: 'minecraft:chorus_fruit', b: 'minecraft:totem_of_undying' }).id('kubejs:artifacts_chorus_totem')
    event.shaped('artifacts:cloud_in_a_bottle', [' a ', 'bcb', 'bbb'], { a: '#minecraft:wooden_slabs', b: '#artifactscrafting:glass_pane', c: 'minecraft:feather' }).id('kubejs:artifacts_cloud_in_a_bottle')
    event.shaped('artifacts:cowboy_hat', [' a ', 'aba', ' c '], { a: 'minecraft:leather', b: 'minecraft:leather_helmet', c: 'minecraft:saddle' }).id('kubejs:artifacts_cowboy_hat')
    event.shaped('artifacts:cross_necklace', [' a ', 'aba', ' c '], { a: 'minecraft:string', b: 'minecraft:totem_of_undying', c: 'minecraft:gold_ingot' }).id('kubejs:artifacts_cross_necklace')
    event.shaped('artifacts:crystal_heart', ['aba', 'cde', 'aba'], { a: 'minecraft:golden_apple', b: 'minecraft:emerald', c: 'minecraft:glistering_melon_slice', d: 'minecraft:diamond', e: 'minecraft:golden_carrot' }).id('kubejs:artifacts_crystal_heart')
    event.shaped('artifacts:digging_claws', [' a ', 'bcd', 'eee'], { a: 'minecraft:string', b: 'minecraft:iron_axe', c: 'minecraft:iron_pickaxe', d: 'minecraft:iron_shovel', e: 'minecraft:lapis_lazuli' }).id('kubejs:artifacts_digging_claws')
    event.shaped('artifacts:feral_claws', [' a ', 'bcb', ' b '], { a: 'minecraft:string', b: 'minecraft:emerald', c: 'minecraft:diamond_sword' }).id('kubejs:artifacts_feral_claws')
    event.shaped('artifacts:fire_gauntlet', [' a ', 'bcb', ' b '], { a: 'minecraft:iron_ingot', b: 'minecraft:magma_cream', c: 'minecraft:enchanted_book[stored_enchantments={levels:{"minecraft:fire_aspect":1}}]' }).id('kubejs:artifacts_fire_gauntlet')
    event.shaped('artifacts:flame_pendant', [' a ', 'aba', ' c '], { a: 'minecraft:string', b: 'minecraft:magma_block', c: 'minecraft:magma_cream' }).id('kubejs:artifacts_flame_pendant')
    event.shaped('artifacts:flippers', ['aba', 'aca'], { a: 'minecraft:lapis_lazuli', b: 'minecraft:leather_boots', c: 'minecraft:water_bucket' }).id('kubejs:artifacts_flippers')
    event.shaped('artifacts:golden_hook', ['  a', 'baa', 'bb '], { a: 'minecraft:gold_block', b: 'minecraft:polished_blackstone' }).id('kubejs:artifacts_golden_hook')
    event.shaped('artifacts:helium_flamingo', ['a  ', 'bcb', 'bbb'], { a: 'minecraft:black_dye', b: 'minecraft:pink_wool', c: 'minecraft:dragon_breath' }).id('kubejs:artifacts_helium_flamingo')
    event.shaped('artifacts:kitty_slippers', ['aba', 'cac'], { a: 'minecraft:string', b: 'minecraft:leather_boots', c: '#artifactscrafting:fish' }).id('kubejs:artifacts_kitty_slippers')
    event.shaped('artifacts:lucky_scarf', [' aa', 'aba', 'aa '], { a: 'minecraft:lime_wool', b: 'minecraft:enchanted_book[stored_enchantments={levels:{"minecraft:fortune":1}}]' }).id('kubejs:artifacts_lucky_scarf')
    event.shaped('artifacts:night_vision_goggles', ['aaa', 'bcb', 'aaa'], { a: 'minecraft:lapis_lazuli', b: 'minecraft:lime_stained_glass', c: 'minecraft:iron_ingot' }).id('kubejs:artifacts_night_vision_goggles')
    event.shaped('artifacts:novelty_drinking_hat', ['a a', 'bcb', 'ded'], { a: 'minecraft:water_bucket', b: 'minecraft:string', c: 'artifacts:plastic_drinking_hat', d: 'minecraft:white_wool', e: 'minecraft:red_wool' }).id('kubejs:artifacts_novelty_drinking_hat')
    event.shaped('artifacts:obsidian_skull', [' a ', 'aba', ' c '], { a: 'minecraft:obsidian', b: 'minecraft:lava_bucket', c: 'minecraft:crying_obsidian' }).id('kubejs:artifacts_obsidian_skull')
    event.shaped('artifacts:onion_ring', ['aba', 'cde', 'afa'], { a: 'minecraft:iron_ingot', b: 'minecraft:diamond_shovel', c: 'minecraft:diamond_axe', d: '#artifactscrafting:food', e: 'minecraft:diamond_pickaxe', f: 'minecraft:diamond_hoe' }).id('kubejs:artifacts_onion_ring')
    event.shaped('artifacts:panic_necklace', [' a ', 'aba', 'cdc'], { a: 'minecraft:string', b: 'minecraft:golden_carrot', c: 'minecraft:redstone', d: 'minecraft:golden_apple' }).id('kubejs:artifacts_panic_necklace')
    event.shaped('artifacts:pickaxe_heater', ['aba', 'cdc', 'eee'], { a: 'minecraft:magma_block', b: 'minecraft:lava_bucket', c: 'minecraft:iron_ingot', d: 'minecraft:diamond_pickaxe', e: 'minecraft:iron_block' }).id('kubejs:artifacts_pickaxe_heater')
    event.shaped('artifacts:plastic_drinking_hat', ['a a', 'bcb', 'ddd'], { a: 'minecraft:water_bucket', b: 'minecraft:string', c: 'minecraft:leather_helmet', d: 'minecraft:orange_wool' }).id('kubejs:artifacts_plastic_drinking_hat')
    event.shaped('artifacts:pocket_piston', ['aba', 'cdc'], { a: 'minecraft:string', b: 'minecraft:piston', c: 'minecraft:redstone', d: 'minecraft:leather' }).id('kubejs:artifacts_pocket_piston')
    event.shaped('artifacts:power_glove', ['aba', 'bcb', ' d '], { a: 'minecraft:gold_ingot', b: 'minecraft:gold_block', c: 'minecraft:potion[potion_contents={potion:"minecraft:strength"}]', d: 'minecraft:leather' }).id('kubejs:artifacts_power_glove')
    event.shaped('artifacts:rooted_boots', ['aba', 'cac'], { a: 'minecraft:moss_block', b: 'minecraft:leather_boots', c: '#artifactscrafting:food' }).id('kubejs:artifacts_rooted_boots')
    event.shaped('artifacts:running_shoes', ['aba', 'ccc'], { a: 'minecraft:red_wool', b: 'minecraft:leather_boots', c: 'minecraft:white_wool' }).id('kubejs:artifacts_running_shoes')
    event.shaped('artifacts:scarf_of_invisibility', [' aa', 'aba', 'aa '], { a: 'minecraft:cyan_wool', b: 'minecraft:potion[potion_contents={potion:"minecraft:invisibility"}]' }).id('kubejs:artifacts_scarf_of_invisibility')
    event.shaped('artifacts:shock_pendant', [' a ', 'aba', 'cdc'], { a: 'minecraft:string', b: 'minecraft:diamond', c: 'minecraft:gold_nugget', d: 'minecraft:gold_ingot' }).id('kubejs:artifacts_shock_pendant')
    event.shaped('artifacts:snowshoes', ['aba', 'c c'], { a: 'minecraft:leather', b: 'minecraft:leather_boots', c: 'minecraft:iron_nugget' }).id('kubejs:artifacts_snowshoes')
    event.shaped('artifacts:snorkel', ['aba', 'cdc'], { a: '#artifactscrafting:glass_pane', b: 'minecraft:leather_helmet', c: 'minecraft:iron_ingot', d: 'minecraft:splash_potion[potion_contents={potion:"minecraft:long_water_breathing"}]' }).id('kubejs:artifacts_snorkel')
    event.shaped('artifacts:steadfast_spikes', ['aba', 'ccc'], { a: 'minecraft:iron_block', b: 'minecraft:leather_boots', c: 'minecraft:iron_nugget' }).id('kubejs:artifacts_steadfast_spikes')
    event.shaped('artifacts:strider_shoes', ['aba', 'cdc'], { a: 'minecraft:iron_ingot', b: 'minecraft:netherite_boots', c: 'minecraft:netherrack', d: 'minecraft:magma_block' }).id('kubejs:artifacts_strider_shoes')
    event.shaped('artifacts:superstitious_hat', ['aba', 'bcb'], { a: 'minecraft:emerald', b: 'minecraft:lime_wool', c: 'minecraft:leather_helmet' }).id('kubejs:artifacts_superstitious_hat')
    event.shaped('artifacts:thorn_pendant', [' a ', 'aba', ' c '], { a: 'minecraft:string', b: 'minecraft:cactus', c: 'minecraft:iron_nugget' }).id('kubejs:artifacts_thorn_pendant')
    event.shaped('artifacts:umbrella', ['aba', 'bcb', 'aba'], { a: 'minecraft:red_wool', b: 'minecraft:white_wool', c: 'minecraft:shield' }).id('kubejs:artifacts_umbrella')
    event.shaped('artifacts:universal_attractor', ['aaa', 'a a', 'b b'], { a: 'minecraft:redstone_block', b: 'minecraft:gold_block' }).id('kubejs:artifacts_universal_attractor')
    event.shaped('artifacts:vampiric_glove', ['aba', ' a '], { a: 'minecraft:leather', b: 'minecraft:redstone_block' }).id('kubejs:artifacts_vampiric_glove')
    event.shaped('artifacts:warp_drive', ['aba', 'bcb', 'aba'], { a: 'minecraft:leather', b: 'mekanism:teleportation_core', c: '#artifactscrafting:food' }).id('kubejs:artifacts_warp_drive')
    event.shaped('artifacts:withered_bracelet', ['aba', 'bcb', 'aba'], { a: 'minecraft:iron_nugget', b: 'minecraft:wither_rose', c: 'minecraft:netherite_sword' }).id('kubejs:artifacts_withered_bracelet')
    event.shaped('artifacts:whoopee_cushion', [' a ', 'aba', ' a '], { a: 'minecraft:pink_wool', b: 'minecraft:leather' }).id('kubejs:artifacts_whoopee_cushion')

    // ATO 方块移除后，铝/银/铱块回到 Elementarium 自家方块（elements.json 中三者的 block 形态均启用）。
    event.shaped('elementarium:aluminum_block', ['III', 'III', 'III'], { I: '#c:ingots/aluminum' }).id('kubejs:aluminum_block_from_ingot')
    event.shaped('elementarium:silver_block', ['III', 'III', 'III'], { I: '#c:ingots/silver' }).id('kubejs:silver_block_from_ingot')
    event.shaped('elementarium:iridium_block', ['III', 'III', 'III'], { I: '#c:ingots/iridium' }).id('kubejs:iridium_block_from_ingot')
    // EnderIO Evolution 的银块配方产物原本指向 ATO 银块，改回自家银块。
    event.shaped('enderio_evolution:silver_block', ['III', 'III', 'III'], { I: '#c:ingots/silver' }).id('kubejs:eeo_silver_block_from_ingot')
    // 杆：ad_astra 原配方产物指向 ATO 铁杆/钢杆，改指自家杆。
    event.shaped('ad_astra:iron_rod', ['P', 'P'], { P: '#ad_astra:iron_plates' }).id('kubejs:ad_astra_iron_rod')
    event.shaped('ad_astra:steel_rod', ['P', 'P'], { P: '#ad_astra:steel_plates' }).id('kubejs:ad_astra_steel_rod')
})
