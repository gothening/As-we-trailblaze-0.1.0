// Remove ProjectE crafting recipes for transmutation items and the
// diamond/redstone/glowstone Philosopher's Stone recipes.
// The items themselves are untouched and remain obtainable via /give.
ServerEvents.recipes(event => {
// Remove all ProjectE crafting/transmutation recipes.
// The items themselves are untouched and remain obtainable via /give,
// loot, quests, or other modded acquisition methods.
    // =========================
    // Building Blocks
    // =========================
    // =========================
    // Combat
    // =========================
    event.remove({ id: 'projecte:dark_matter' })
    event.remove({ id: 'projecte:red_matter' })
    event.remove({ id: 'projecte:dm_boots' })
    event.remove({ id: 'projecte:dm_chestplate' })
    event.remove({ id: 'projecte:dm_helmet' })
    event.remove({ id: 'projecte:dm_leggings' })
    event.remove({ id: 'projecte:dm_sword' })

    event.remove({ id: 'projecte:full_star_gem_boots' })
    event.remove({ id: 'projecte:full_star_gem_chestplate' })
    event.remove({ id: 'projecte:full_star_gem_helmet' })
    event.remove({ id: 'projecte:full_star_gem_leggings' })

    event.remove({ id: 'projecte:gem_boots' })
    event.remove({ id: 'projecte:gem_chestplate' })
    event.remove({ id: 'projecte:gem_helmet' })
    event.remove({ id: 'projecte:gem_leggings' })

    event.remove({ id: 'projecte:rm_boots' })
    event.remove({ id: 'projecte:rm_chestplate' })
    event.remove({ id: 'projecte:rm_helmet' })
    event.remove({ id: 'projecte:rm_katar' })
    event.remove({ id: 'projecte:rm_leggings' })
    event.remove({ id: 'projecte:rm_sword' })

    // =========================
    // Decorations / Machines
    // =========================
    event.remove({ id: 'projecte:alchemical_chest' })

    event.remove({ id: 'projecte:collector_mk1' })
    event.remove({ id: 'projecte:collector_mk2' })
    event.remove({ id: 'projecte:collector_mk3' })

    event.remove({ id: 'projecte:condenser_mk1' })
    event.remove({ id: 'projecte:condenser_mk2' })
    event.remove({ id: 'projecte:dm_pedestal' })

    event.remove({ id: 'projecte:relay_mk1' })
    event.remove({ id: 'projecte:relay_mk2' })
    event.remove({ id: 'projecte:relay_mk3' })

    event.remove({ id: 'projecte:rm_furnace' })

    event.remove({ id: 'projecte:transmutation_table' })
    event.remove({ id: 'projecte:transmutation_tablet' })

    // =========================
    // Misc / Fuel
    // =========================
    event.remove({ id: 'projecte:aeternalis_fuel' })
    event.remove({ id: 'projecte:alchemical_coal' })
    event.remove({ id: 'projecte:mobius_fuel' })
    event.remove({ id: 'projecte:red_matter_alt' })

    // =========================
    // Nova Catalysts
    // =========================
    event.remove({ id: 'projecte:nova_catalyst' })
    event.remove({ id: 'projecte:nova_cataclysm' })

    // =========================
    // Tools
    // =========================
    event.remove({ id: 'projecte:arcana_ring' })
    event.remove({ id: 'projecte:archangel_smite' })

    event.remove({ id: 'projecte:black_alchemical_bag' })
    event.remove({ id: 'projecte:blue_alchemical_bag' })
    event.remove({ id: 'projecte:brown_alchemical_bag' })
    event.remove({ id: 'projecte:cyan_alchemical_bag' })
    event.remove({ id: 'projecte:gray_alchemical_bag' })
    event.remove({ id: 'projecte:green_alchemical_bag' })
    event.remove({ id: 'projecte:light_blue_alchemical_bag' })
    event.remove({ id: 'projecte:light_gray_alchemical_bag' })
    event.remove({ id: 'projecte:lime_alchemical_bag' })
    event.remove({ id: 'projecte:magenta_alchemical_bag' })
    event.remove({ id: 'projecte:orange_alchemical_bag' })
    event.remove({ id: 'projecte:pink_alchemical_bag' })
    event.remove({ id: 'projecte:purple_alchemical_bag' })
    event.remove({ id: 'projecte:red_alchemical_bag' })
    event.remove({ id: 'projecte:white_alchemical_bag' })
    event.remove({ id: 'projecte:yellow_alchemical_bag' })

    event.remove({ id: 'projecte:body_stone' })
    event.remove({ id: 'projecte:mind_stone' })
    event.remove({ id: 'projecte:soul_stone' })
    event.remove({ id: 'projecte:life_stone' })

    event.remove({ id: 'projecte:black_hole_band' })
    event.remove({ id: 'projecte:iron_band' })
    event.remove({ id: 'projecte:zero_ring' })
    event.remove({ id: 'projecte:void_ring' })
    event.remove({ id: 'projecte:ignition_ring' })



    event.remove({ id: 'projecte:destruction_catalyst' })

    event.remove({ id: 'projecte:divining_rod_1' })
    event.remove({ id: 'projecte:divining_rod_2' })
    event.remove({ id: 'projecte:divining_rod_3' })

    event.remove({ id: 'projecte:dm_axe' })
    event.remove({ id: 'projecte:dm_hammer' })
    event.remove({ id: 'projecte:dm_hoe' })
    event.remove({ id: 'projecte:dm_pick' })
    event.remove({ id: 'projecte:dm_shears' })
    event.remove({ id: 'projecte:dm_shovel' })

    event.remove({ id: 'projecte:dm_morning_star' })

    event.remove({ id: 'projecte:evertide_amulet' })
    event.remove({ id: 'projecte:volcanite_amulet' })

    event.remove({ id: 'projecte:full_star_tome' })
    event.remove({ id: 'projecte:full_star_tome_alt' })

    event.remove({ id: 'projecte:gem_of_eternal_density' })

    event.remove({ id: 'projecte:harvest_goddess_band' })

    event.remove({ id: 'projecte:klein_star_drei' })
    event.remove({ id: 'projecte:klein_star_ein' })
    event.remove({ id: 'projecte:klein_star_omega' })
    event.remove({ id: 'projecte:klein_star_sphere' })
    event.remove({ id: 'projecte:klein_star_vier' })
    event.remove({ id: 'projecte:klein_star_zwei' })

    event.remove({ id: 'projecte:mercurial_eye' })

    event.remove({ id: 'projecte:philosophers_stone' })
    event.remove({ id: 'projecte:philosophers_stone_alt' })

    event.remove({ id: 'projecte:repair_talisman' })
    event.remove({ id: 'projecte:repair_talisman_alt' })

    event.remove({ id: 'projecte:rm_axe' })
    event.remove({ id: 'projecte:rm_hammer' })
    event.remove({ id: 'projecte:rm_hoe' })
    event.remove({ id: 'projecte:rm_morning_star' })
    event.remove({ id: 'projecte:rm_pick' })
    event.remove({ id: 'projecte:rm_shears' })
    event.remove({ id: 'projecte:rm_shovel' })

    event.remove({ id: 'projecte:swiftwolf_rending_gale' })

    event.remove({ id: 'projecte:tome' })
    event.remove({ id: 'projecte:tome_alt' })

    event.remove({ id: 'projecte:watch_of_flowing_time' })
    
    // =========================
    // Philosopher's Stone conversions
    // =========================
    event.remove({ id: 'projecte:conversions/aeternalis_fuel_block_deconstruct' })
    event.remove({ id: 'projecte:conversions/aeternalis_fuel_to_mobius_fuel' })
    event.remove({ id: 'projecte:conversions/alchemical_coal_block_deconstruct' })
    event.remove({ id: 'projecte:conversions/alchemical_coal_to_coal' })
    event.remove({ id: 'projecte:conversions/charcoal_to_coal' })
    event.remove({ id: 'projecte:conversions/coal_to_charcoal' })
    event.remove({ id: 'projecte:conversions/dark_matter_block_deconstruct' })
    event.remove({ id: 'projecte:conversions/diamond_to_emerald' })
    event.remove({ id: 'projecte:conversions/diamond_to_gold_ingot' })
    event.remove({ id: 'projecte:conversions/dirt_to_grass' })
    event.remove({ id: 'projecte:conversions/emerald_to_diamond' })
    event.remove({ id: 'projecte:conversions/gold_ingot_to_diamond' })
    event.remove({ id: 'projecte:conversions/gold_ingot_to_iron_ingot' })
    event.remove({ id: 'projecte:conversions/iron_ingot_to_ender_pearl' })
    event.remove({ id: 'projecte:conversions/iron_ingot_to_gold_ingot' })
    event.remove({ id: 'projecte:conversions/mobius_fuel_block_deconstruct' })
    event.remove({ id: 'projecte:conversions/mobius_fuel_to_alchemical_coal' })
    event.remove({ id: 'projecte:conversions/red_matter_block_deconstruct' })

    // ProjectE items removed from the pack by Item Obliterator.
    const removedProjectEItems = [
        'projecte:tome',
        'projecte:transmutation_tablet',
        'projecte:transmutation_table',
        'projecte:high_covalence_dust',
        'projecte:medium_covalence_dust',
        'projecte:low_covalence_dust',
        'projecte:condenser_mk2',
        'projecte:divining_rod_1',
        'projecte:divining_rod_2',
        'projecte:divining_rod_3',
        'projecte:iron_band'
    ]

    for (const item of removedProjectEItems) {
        event.remove({ output: item })
        event.remove({ id: item })
        event.remove({ input: item })
    }
})
