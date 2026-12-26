// Advanced AE reaction chamber recipes.
// The paired removals for the outputs below live in this same file (remove -> add).
ServerEvents.recipes(event => {
    // Remove old reaction chamber recipes for these outputs.
    event.remove({ type: 'advanced_ae:reaction', output: 'advanced_ae:quantum_alloy' })
    event.remove({ type: 'advanced_ae:reaction', output: 'advanced_ae:quantum_alloy_plate' })
    event.remove({ id: 'advanced_ae:quantum_alloy' })


    // Remove every old bedrockium ingot recipe before adding the new route.
    event.remove({ output: 'excessive_utilities:bedrockium_ingot' })
    event.remove({ id: 'excessive_utilities:bedrockium_ingot' })
    event.remove({ id: 'mek_ex:neutron_activator' })
    event.remove({ id: 'excessive_utilities:bedrockium_ingot_from_block_of_bedrockium' })
    

    const addReaction = (recipeId, outputId, energy, inputItems, options) => {
        options = options || {}
        const fluid = options.fluid || 'advanced_ae:quantum_infusion_source'
        const fluidAmount = options.fluidAmount || 1000
        const outputCount = options.outputCount || 1

        event.custom({
            type: 'advanced_ae:reaction',
            input_energy: energy,
            input_fluid: {
                amount: fluidAmount,
                ingredient: {
                    fluid: fluid
                }
            },
            input_items: inputItems,
            output: {
                '#': outputCount,
                '#t': 'ae2:i',
                id: outputId
            }
        }).id(recipeId)
    }

    // 1x compressed cobblestone 8 + 8x diamond block + 1000 mB quantum source.
    addReaction(
        'kubejs:bedrockium_ingot_from_reaction_chamber',
        'excessive_utilities:bedrockium_ingot',
        100000,
        [
            {
                amount: 1,
                ingredient: {
                    item: 'excessive_utilities:compressed_cobblestone_8'
                }
            },
            {
                amount: 8,
                ingredient: {
                    item: 'minecraft:diamond_block'
                }
            }
        ]
    )

    // 1x bedrockium ingot + 2x singularity + 1000 mB quantum source.
    addReaction(
        'kubejs:quantum_alloy_from_reaction_chamber',
        'advanced_ae:quantum_alloy',
        200000,
        [
            {
                amount: 1,
                ingredient: {
                    item: 'excessive_utilities:bedrockium_ingot'
                }
            },
            {
                amount: 2,
                ingredient: {
                    item: 'ae2:singularity'
                }
            }
        ]
    )

    // 8x quantum alloy + 2x netherite ingot + 1x nether star + 1000 mB quantum source -> 1x quantum alloy plate.
    addReaction(
        'kubejs:quantum_alloy_plate_from_reaction_chamber',
        'advanced_ae:quantum_alloy_plate',
        1000000,
        [
            {
                amount: 8,
                ingredient: {
                    item: 'advanced_ae:quantum_alloy'
                }
            },
            {
                amount: 2,
                ingredient: {
                    item: 'minecraft:netherite_ingot'
                }
            },
            {
                amount: 1,
                ingredient: {
                    item: 'minecraft:nether_star'
                }
            }
        ]
    )

    // 4x AE2 ender dust + 1x ghast tear + 100 mB lava -> 1x draconium dust.
    addReaction(
        'kubejs:draconium_dust_from_ender_dust',
        'draconicevolution:draconium_dust',
        1000000,
        [
            {
                amount: 4,
                ingredient: {
                    item: 'ae2:ender_dust'
                }
            },
            {
                amount: 1,
                ingredient: {
                    item: 'minecraft:ghast_tear'
                }
            }
        ],
        {
            fluid: 'minecraft:lava',
            fluidAmount: 100
        }
    )

//女仆的生成闪电，替代带电雪球

    addReaction(
        'kubejs:lightning',
        'touhou_little_maid:entity_placeholder[touhou_little_maid:recipe_id="spawn_lightning_bolt"]',
        10000,
        [
            {
                amount: 4,
                ingredient: {
                    item: 'minecraft:gunpowder'
                }
            },
            {
                amount: 1,
                ingredient: {
                    item: 'minecraft:blaze_powder'
                }
            }
        ],
        {
            fluid: 'minecraft:lava',
            fluidAmount: 100
        }
    )

    // 4x wither crop block + 4x nether wart + 1x tier 3 chicken food + 1000 mB water -> 1x tier 4 chicken food.
    addReaction(
        'kubejs:chicken_food_tier_4_from_tier_3',
        'chicken_roost:chicken_food_tier_4',
        100000,
        [
            {
                amount: 4,
                ingredient: {
                    item: 'oritech:wither_crop_block'
                }
            },
            {
                amount: 4,
                ingredient: {
                    item: 'minecraft:nether_wart'
                }
            },
            {
                amount: 1,
                ingredient: {
                    item: 'chicken_roost:chicken_food_tier_3'
                }
            }
        ],
        {
            fluid: 'minecraft:water',
            fluidAmount: 1000
        }
    )

    // 4x wither crop block + 4x nether wart + 1x tier 4 chicken food + 1000 mB water -> 4x tier 4 chicken food.
    addReaction(
        'kubejs:chicken_food_tier_4_duplication',
        'chicken_roost:chicken_food_tier_4',
        100000,
        [
            {
                amount: 4,
                ingredient: {
                    item: 'oritech:wither_crop_block'
                }
            },
            {
                amount: 4,
                ingredient: {
                    item: 'minecraft:nether_wart'
                }
            },
            {
                amount: 1,
                ingredient: {
                    item: 'chicken_roost:chicken_food_tier_4'
                }
            }
        ],
        {
            fluid: 'mekanism:ethene',
            fluidAmount: 1000,
            outputCount: 4
        }
    )

    // 100 mB bioethanol + 4x ender crystal powder + 1x tier 4 chicken food -> 1x tier 5 chicken food.
    addReaction(
        'kubejs:chicken_food_tier_5_from_tier_4',
        'chicken_roost:chicken_food_tier_5',
        100000,
        [
            {
                amount: 4,
                ingredient: {
                    item: 'enderio:ender_crystal_powder'
                }
            },
            {
                amount: 1,
                ingredient: {
                    item: 'chicken_roost:chicken_food_tier_4'
                }
            }
        ],
        {
            fluid: 'mekanismgenerators:bioethanol',
            fluidAmount: 100
        }
    )

    // 100 mB bioethanol + 4x ender crystal powder + 1x tier 5 chicken food -> 4x tier 5 chicken food.
    addReaction(
        'kubejs:chicken_food_tier_5_duplication',
        'chicken_roost:chicken_food_tier_5',
        100000,
        [
            {
                amount: 4,
                ingredient: {
                    item: 'enderio:ender_crystal_powder'
                }
            },
            {
                amount: 1,
                ingredient: {
                    item: 'chicken_roost:chicken_food_tier_5'
                }
            }
        ],
        {
            fluid: 'mekanismgenerators:bioethanol',
            fluidAmount: 100,
            outputCount: 4
        }
    )

    // Reaction Chamber: 100 mB californium fluid + solar neutron activator + 2x shining alloy + 1x iridium dust + 2,000,000 FE -> electric neutron activator.
    addReaction(
        'kubejs:electric_neutron_activator_from_reaction_chamber',
        'mek_ex:neutron_activator',
        20000000,
        [
            {
                amount: 1,
                ingredient: {
                    item: 'mekanism:solar_neutron_activator'
                }
            },
            {
                amount: 2,
                ingredient: {
                    item: 'mekanism_extras:alloy_shining'
                }
            },
            {
                amount: 1,
                ingredient: {
                    item: 'chemlib:iridium_dust'
                }
            }
        ],
        {
            fluid: 'mekanismelements:californium',
            fluidAmount: 100
        }
    )

    addReaction(
        'kubejs:stellar_capacitor',
        'enderio_evolution:capacitor_stellar',
        200000,
        [
            {
                amount: 1,
                ingredient: {
                    item: 'enderio:octadic_capacitor'
                }
            },
            {
                amount: 5,
                ingredient: {
                    item: 'oritech:nickel_gem'
                }
            },
            {
                amount: 2,
                ingredient: {
                    item: 'chemlib:manganese_oxide_dust'
                }
            },
            {
                amount: 3,
                ingredient: {
                    item: 'ultramarine:cobalt_dust'
                }
            }
        ],
        {
            fluid: 'mekanism:lithium',
            fluidAmount: 100
        }
    )

    addReaction(
        'kubejs:neutron_collector_duplication',
        'avaritia_integration:neutron_collector',
        20000000,
        [
            {
                amount: 1,
                ingredient: {
                    item: 'avaritia_integration:neutron_collector'
                }
            },
            {
                amount: 2,
                ingredient: {
                    item: 'mekanism_extras:alloy_spectrum'
                }
            },
            {
                amount: 4,
                ingredient: {
                    item: 'avaritia:neutron_gear'
                }
            },
            {
                amount: 1,
                ingredient: {
                    item: 'mekanism:sps_casing'
                }
            }
        ],
        {
            fluid: 'mekanismelements:californium',
            fluidAmount: 1000,
            outputCount: 2
        }
    )
    addReaction(
        'kubejs:wyvern_infuser',
        'draconicevolution:wyvern_crafting_injector',
        2000000,
        [
            {
                amount: 1,
                ingredient: {
                    item: 'draconicevolution:basic_crafting_injector'
                }
            },
            {
                amount: 1,
                ingredient: {
                    item: 'draconicevolution:wyvern_core'
                }
            },
            {
                amount: 2,
                ingredient: {
                    item: 'draconicevolution:draconium_core'
                }
            },
            {
                amount: 1,
                ingredient: {
                    item: 'draconicevolution:draconium_block'
                }
            }
        ],
        {
            fluid: 'advanced_ae:quantum_infusion_source',
            fluidAmount: 4000,
            outputCount: 1
        }
    )

    addReaction(
        'kubejs:awakened_infuser',
        'draconicevolution:awakened_crafting_injector',
        8000000,
        [
            {
                amount: 1,
                ingredient: {
                    item: 'draconicevolution:wyvern_crafting_injector'
                }
            },
            {
                amount: 2,
                ingredient: {
                    item: 'draconicevolution:wyvern_core'
                }
            },
               
            {
                amount: 1,
                ingredient: {
                    item: 'draconicevolution:awakened_draconium_block'
                }
            }
        ],
        {
            fluid: 'advanced_ae:quantum_infusion_source',
            fluidAmount: 8000,
            outputCount: 1
        }
    )

    addReaction(
        'kubejs:chaotic_infuser',
        'draconicevolution:chaotic_crafting_injector',
        8000000,
        [
            {
                amount: 1,
                ingredient: {
                    item: 'draconicevolution:awakened_crafting_injector'
                }
            },
            {
                amount: 4,
                ingredient: {
                    item: 'draconicevolution:large_chaos_frag'
                }
            },
               
            {
                amount: 1,
                ingredient: {
                    item: 'minecraft:dragon_egg'
                }
            }
        ],
        {
            fluid: 'advanced_ae:quantum_infusion_source',
            fluidAmount: 16000,
            outputCount: 1
        }
    )

    addReaction(
        'kubejs:etrium',
        'ad_astra:etrium_ingot',
        33550336,
        [
            {
                amount: 1,
                ingredient: {
                    item: 'enderio:prescient_powder'
                }
            },
            {
                amount: 1,
                ingredient: {
                    item: 'avaritia:crystal_matrix_ingot'
                }
            },
               
            {
                amount: 2,
                ingredient: {
                    item: 'primogemcraft:otherworld_crystal'
                }
            }
        ],
        {
            fluid: 'enderio:fluid_cloud_seed_concentrated_still',
            fluidAmount: 1000,
            outputCount: 1
        }
    )
})
