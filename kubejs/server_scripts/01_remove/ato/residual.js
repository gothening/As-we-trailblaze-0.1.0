// AllTheOres / AlltheCompatibility 移除后，其他模组配方中指向 alltheores:* 的残留条目。
// 依据：迁移后配方快照全量扫描（34365 条）命中 46 条残留；此处只删，需要保留功能的在 03_recipes/* 重写。
// 分类：产物指向已移除的 ATO 方块 / 输入为 ATO 矿石或宝石 / 材料已淘汰（宝石、无等价方块）。
ServerEvents.recipes(event => {
    const removedIds = [
        // 产物是已移除的 ATO 方块，且无对应等价物
        'elementarium:sulfur_block_from_dust',
        'enderio_evolution:building/raw_silver_block',
        'mekmm:processing/silver/raw_storage_blocks/from_raw',
        // 产物是已移除的 ATO 方块，改由 kubejs 版本重写（见 crafting_shaped.js / crafting_shapeless.js）
        'elementarium:aluminum_block_from_ingot',
        'elementarium:silver_block_from_ingot',
        'elementarium:iridium_block_from_ingot',
        'elementarium:aluminum_ingot_from_block',
        'enderio_evolution:building/silver_block',
        'ad_astra:iron_rod',
        'ad_astra:steel_rod',
        'alchemistry:combiner/mercury_sulfide_dust',
        'alchemistry:compactor/mercury_sulfide_dust',
        // Allthemodium 粉碎系列：第二格是已消失的 alltheores:ore_hammers 标签，由 kubejs 版改用 c:tools/hammer
        'allthemodium:allthemodium_dust_from_ore_crushing',
        'allthemodium:vibranium_dust_from_ore_crushing',
        'allthemodium:unobtainium_dust_from_ore_crushing',
        'allthemodium:ancient_cracked_stone_bricks_from_crushing',
        'allthemodium:ancient_chiseled_stone_bricks_from_crushing',
        // 与重写配方重复（铱块改由 kubejs:iridium_metal_block_from_ingot 提供）
        'chemlib:iridium_ingot_to_block',
        // 银矿石加工：输入为 ATO 银矿，改由 elementarium 深板岩银矿承担
        'enderio_evolution:blasting/silver_ingot_from_deepslate_ore',
        'enderio_evolution:blasting/silver_ingot_from_ore',
        'enderio_evolution:smelting/silver_ingot_from_deepslate_ore',
        'enderio_evolution:smelting/silver_ingot_from_ore',
        'mekmm:processing/silver/ingot/from_ore_blasting',
        'mekmm:processing/silver/ingot/from_ore_smelting',
        'mekmm:processing/silver/ore/deepslate_from_raw',
        'mekmm:processing/silver/ore/from_raw',
        // 铁杆：ad_astra 自家配方已能产出，quark 这条是 ATO 杆的重复产物
        'quark:automation/crafting/iron_rod',
        // 四种宝石已淘汰：MMP 宝石↔粉互转整链无消费者（c:gems/{ruby,peridot,sapphire,cinnabar} 引用数 0）
        'moremekanismprocessing:processing/ruby/dust/from_dirty_dust',
        'moremekanismprocessing:processing/ruby/dust/from_gem',
        'moremekanismprocessing:processing/ruby/gem/from_dust',
        'moremekanismprocessing:processing/ruby/gem/from_ore',
        'moremekanismprocessing:processing/peridot/dust/from_dirty_dust',
        'moremekanismprocessing:processing/peridot/dust/from_gem',
        'moremekanismprocessing:processing/peridot/gem/from_dust',
        'moremekanismprocessing:processing/peridot/gem/from_ore',
        'moremekanismprocessing:processing/sapphire/dust/from_dirty_dust',
        'moremekanismprocessing:processing/sapphire/dust/from_gem',
        'moremekanismprocessing:processing/sapphire/gem/from_dust',
        'moremekanismprocessing:processing/sapphire/gem/from_ore',
        'moremekanismprocessing:processing/cinnabar/dust/from_dirty_dust',
        'moremekanismprocessing:processing/cinnabar/dust/from_gem',
        'moremekanismprocessing:processing/cinnabar/gem/from_dust',
        'moremekanismprocessing:processing/cinnabar/gem/from_ore',
        // Elementarium 自家冶炼配方产物是已移除的 alltheores:*_ingot，改由 kubejs 版本重写
        'elementarium:raw_bauxite_smelting',
        'elementarium:raw_bauxite_blasting',
        'elementarium:raw_native_silver_smelting',
        'elementarium:raw_native_silver_blasting',
        'elementarium:raw_iridosmine_smelting',
        'elementarium:raw_iridosmine_blasting'
    ]

    for (const id of removedIds) {
        event.remove({ id: id })
    }
})
