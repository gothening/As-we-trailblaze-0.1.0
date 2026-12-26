// Hide removed ProjectE and Avaritia Integration materials from JEI/EMI.
RecipeViewerEvents.removeEntriesCompletely('item', event => {
    const removedItems = [
        // ProjectE
        'projecte:rm_sword',
        'projecte:rm_hammer',
        'projecte:catalytic_lens',
        'projecte:hyperkinetic_lens',
        'projecte:nova_cataclysm',

        // Avaritia Integration: blaze cube materials
        'avaritia_integration:blaze_cube_bolt',
        'avaritia_integration:blaze_cube_dense_plate',
        'avaritia_integration:blaze_cube_double_plate',
        'avaritia_integration:blaze_cube_dust',
        'avaritia_integration:blaze_cube_gear',
        'avaritia_integration:blaze_cube_long_rod',
        'avaritia_integration:blaze_cube_nugget',
        'avaritia_integration:blaze_cube_plate',
        'avaritia_integration:blaze_cube_ring',
        'avaritia_integration:blaze_cube_rod',
        'avaritia_integration:blaze_cube_screw',
        'avaritia_integration:blaze_cube_spring',
        'avaritia_integration:blaze_cube_wire',

        // Avaritia Integration: crystal matrix materials
        'avaritia_integration:crystal_matrix_bolt',
        'avaritia_integration:crystal_matrix_dense_plate',
        'avaritia_integration:crystal_matrix_double_plate',
        'avaritia_integration:crystal_matrix_dust',
        'avaritia_integration:crystal_matrix_gear',
        'avaritia_integration:crystal_matrix_long_rod',
        'avaritia_integration:crystal_matrix_nugget',
        'avaritia_integration:crystal_matrix_plate',
        'avaritia_integration:crystal_matrix_rod',
        'avaritia_integration:crystal_matrix_ring',
        'avaritia_integration:crystal_matrix_screw',
        'avaritia_integration:crystal_matrix_spring',
        'avaritia_integration:crystal_matrix_wire',

        // Avaritia Integration: infinity materials
        'avaritia_integration:infinity_bolt',
        'avaritia_integration:infinity_dense_plate',
        'avaritia_integration:infinity_double_plate',
        'avaritia_integration:infinity_dust',
        'avaritia_integration:infinity_long_rod',
        'avaritia_integration:infinity_plate',
        'avaritia_integration:infinity_ring',
        'avaritia_integration:infinity_rod',
        'avaritia_integration:infinity_screw',
        'avaritia_integration:infinity_spring',
        'avaritia_integration:infinity_wire',

        // Avaritia Integration: neutron materials
        'avaritia_integration:neutron_bolt',
        'avaritia_integration:neutron_dense_plate',
        'avaritia_integration:neutron_double_plate',
        'avaritia_integration:neutron_long_rod',
        'avaritia_integration:neutron_plate',
        'avaritia_integration:neutron_ring',
        'avaritia_integration:neutron_rod',
        'avaritia_integration:neutron_screw',
        'avaritia_integration:neutron_spring',
        'avaritia_integration:neutron_wire',

        // Avaritia Integration: misc
        'avaritia_integration:creative_compound',
        'avaritia:record_fragment',

        // Avaritia Integration: molten buckets and Avaritia lattice block
        'avaritia_integration:molten_blaze_bucket',
        'avaritia_integration:molten_crystal_matrix_bucket',
        'avaritia_integration:molten_neutron_bucket',
        'avaritia_integration:molten_star_bucket',
        'avaritia:diamond_lattice_block',

        // Utilitarian utility items
        'utilitarian:slime_bucket',
        'utilitarian:magnet',
        'utilitarian:redstone_clock',
        'utilitarian:sound_muffler',
        'utilitarian:angel_block',

        // sophisticatedbackpacks / sophisticatedstorage 未安装（0.0.7 的 mods/ 里没有），
        // 原先列在这里的 34 个 stack_upgrade 全是死 ID，会让整条隐藏链在第一个 ID 处中断，故整段移除。

        // Waystones decorative waystone variants
        'waystones:mossy_waystone',
        'waystones:sandy_waystone',
        'waystones:deepslate_waystone',
        'waystones:mud_bricks_waystone',
        'waystones:end_stone_waystone',
        'waystones:blackstone_waystone',
        'waystones:red_nether_bricks_waystone',
        'waystones:purpur_waystone',
        'waystones:prismarine_waystone',

        // Excessive Utilities drums and sickles
        'excessive_utilities:stone_drum',
        'excessive_utilities:iron_drum',
        'excessive_utilities:reinforced_large_drum',
        'excessive_utilities:stone_sickle',
        'excessive_utilities:wooden_sickle',

        // Excessive Utilities pipe wrench and tesseract
        'excessive_utilities:pipe_wrench',
        'excessive_utilities:tesseract',

        // More Mekanism Processing ores and processing chain materials
        'moremekanismprocessing:gem_niter',
        'moremekanismprocessing:calorite_ingot',
        'moremekanismprocessing:dust_boron',
        'moremekanismprocessing:ostrum_ingot',
        'moremekanismprocessing:desh_ingot',
        'moremekanismprocessing:tungsten_ingot',
        'moremekanismprocessing:aluminum_ingot',
        'moremekanismprocessing:aluminum_nugget',
        'moremekanismprocessing:shard_bort',
        'moremekanismprocessing:clump_bort',
        'moremekanismprocessing:dirty_dust_bort',
        'moremekanismprocessing:dust_bort',
        'moremekanismprocessing:gem_bort',
        'moremekanismprocessing:dust_peridot',
        'moremekanismprocessing:gem_peridot',
        'moremekanismprocessing:dust_green_sapphire',
        'moremekanismprocessing:gem_green_sapphire',
        'moremekanismprocessing:shard_crimson_iron',
        'moremekanismprocessing:clump_crimson_iron',
        'moremekanismprocessing:dirty_dust_crimson_iron',
        'moremekanismprocessing:dust_crimson_iron',
        'moremekanismprocessing:crimson_iron_ingot',
        'moremekanismprocessing:crimson_iron_nugget',
        'moremekanismprocessing:shard_green_sapphire',
        'moremekanismprocessing:clump_green_sapphire',
        'moremekanismprocessing:dirty_dust_green_sapphire',
        'moremekanismprocessing:gem_dilithium',
        'moremekanismprocessing:shard_sapphire',
        'moremekanismprocessing:clump_sapphire',
        'moremekanismprocessing:dirty_dust_sapphire',
        'moremekanismprocessing:dust_sapphire',
        'moremekanismprocessing:gem_sapphire',
        'moremekanismprocessing:gem_ruby',
        'moremekanismprocessing:gem_apatite',
        'moremekanismprocessing:gem_cinnabar',

        // Command block minecart, high-tier waste barrels and Utility tools
        'minecraft:command_block_minecart',
        'mekanism_extras:absolute_radioactive_waste_barrel',
        'mekanism_extras:supreme_radioactive_waste_barrel',
        'mekanism_extras:cosmic_radioactive_waste_barrel',
        'mekanism_extras:infinite_radioactive_waste_barrel',
        'mekmm:author_doll',
        'mekmm:modeler_doll',
        'oritech:low_yield_nuke',
        'ae2:nether_quartz_hoe',
        'ae2:nether_quartz_pickaxe',
        'ae2:nether_quartz_sword',
        'ae2:nether_quartz_axe',
        'ae2:nether_quartz_shovel',
        'projecte:nova_catalyst',
        'ae2:certus_quartz_hoe',
        'ae2:certus_quartz_pickaxe',
        'ae2:certus_quartz_sword',
        'ae2:certus_quartz_axe',
        'ae2:certus_quartz_shovel',
        'ae2:fluix_upgrade_smithing_template',
        'allthemodium:allthemodium_rod',
        'allthemodium:vibranium_rod',
        'allthemodium:unobtainium_rod',
        'ae2:fluix_hoe',
        'ae2:fluix_pickaxe',
        'ae2:fluix_sword',
        'ae2:fluix_axe',
        'ae2:fluix_shovel',
        'allthemodium:allthemodium_gear',
        'allthemodium:vibranium_gear',
        'allthemodium:unobtainium_gear',

        // Mekanism, AllTheOres, EnderIO and processing-chain nuggets
        'mekanism:nugget_refined_glowstone',
        // nickel and other ATO/mekanism nuggets keep their ids visible: Create
        // washing and Oritech output them, so hiding the entries only confuses players.
        'moremekanismprocessing:platinum_nugget',
        'moremekanismprocessing:bismuth_nugget',
        'moremekanismprocessing:cobalt_nugget',
        'moremekanismprocessing:desh_nugget',
        'moremekanismprocessing:draconium_nugget',
        'moremekanismprocessing:iridium_nugget',
        'moremekanismprocessing:lithium_nugget',
        'moremekanismprocessing:magnesium_nugget',
        'moremekanismprocessing:ostrum_nugget',
        'moremekanismprocessing:calorite_nugget',
        'moremekanismprocessing:titanium_nugget',
        'moremekanismprocessing:tungsten_nugget',
        'moremekanismprocessing:thorium_nugget',
        'moremekanismprocessing:palladium_nugget',
        'enderio:conductive_alloy_nugget',
        'enderio:redstone_alloy_nugget',
        'enderio_evolution:energetic_silver_nugget',
        'enderio_evolution:vivid_alloy_nugget',
        'enderio_evolution:crystalline_alloy_nugget',
        'enderio_evolution:crystalline_pink_slime_nugget',
        'enderio_evolution:stellar_alloy_nugget',

        // Allthemodium alloy tools and remaining ore nuggets
        'allthemodium:alloy_sword',
        'allthemodium:alloy_axe',
        'allthemodium:alloy_pick',
        'allthemodium:alloy_shovel',
        'enderio_evolution:crude_steel_nugget',
        'enderio_evolution:construction_alloy_nugget',
        'mekanismsun:electrum_nugget',
        'mekanismsun:silver_nugget',
        'draconicevolution:draconium_nugget',
        // ATO / MMP duplicate registration ids replaced by Almost Unified
        // (surviving same-material ids are still shown in the recipe viewer)
        'moremekanismprocessing:clump_iridium',
        'moremekanismprocessing:clump_nickel',
        'moremekanismprocessing:clump_platinum',
        'moremekanismprocessing:clump_silver',
        'moremekanismprocessing:clump_zinc',
        'moremekanismprocessing:crystal_iridium',
        'moremekanismprocessing:crystal_nickel',
        'moremekanismprocessing:crystal_platinum',
        'moremekanismprocessing:crystal_silver',
        'moremekanismprocessing:crystal_zinc',
        'moremekanismprocessing:dirty_dust_iridium',
        'moremekanismprocessing:dirty_dust_nickel',
        'moremekanismprocessing:dirty_dust_platinum',
        'moremekanismprocessing:dirty_dust_silver',
        'moremekanismprocessing:dirty_dust_zinc',
        'moremekanismprocessing:dust_bismuth',
        'moremekanismprocessing:dust_cinnabar',
        'moremekanismprocessing:dust_cobalt',
        'moremekanismprocessing:dust_draconium',
        'moremekanismprocessing:dust_iridium',
        'moremekanismprocessing:dust_magnesium',
        'moremekanismprocessing:dust_nickel',
        'moremekanismprocessing:dust_niter',
        'moremekanismprocessing:dust_palladium',
        'moremekanismprocessing:dust_platinum',
        'moremekanismprocessing:dust_ruby',
        'moremekanismprocessing:dust_silver',
        'moremekanismprocessing:dust_thorium',
        'moremekanismprocessing:dust_titanium',
        'moremekanismprocessing:dust_tungsten',
        'moremekanismprocessing:dust_zinc',
        'moremekanismprocessing:shard_iridium',
        'moremekanismprocessing:shard_nickel',
        'moremekanismprocessing:shard_platinum',
        'moremekanismprocessing:shard_silver',
        'moremekanismprocessing:shard_zinc',
        'moremekanismprocessing:zinc_ingot',
        'moremekanismprocessing:zinc_nugget'
    ]

    for (const id of removedItems) {
        // 单个死 ID 会让整条链在此抛错中断，后面全部条目不生效
        try { event.remove(id) } catch (e) { }
    }
})

// Hide the molten fluids whose buckets are removed from JEI/EMI.
RecipeViewerEvents.removeEntriesCompletely('fluid', event => {
    const removedFluids = [
        'avaritia_integration:molten_blaze',
        'avaritia_integration:molten_crystal_matrix',
        'avaritia_integration:molten_neutron',
        'avaritia_integration:molten_star'
    ]

    for (const id of removedFluids) {
        event.remove(id)
    }
})
