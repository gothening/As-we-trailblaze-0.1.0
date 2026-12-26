// 冶金灌注机配方的组合机（Combiner）等额替代：只新增，不删除原灌注配方。
// 例外：mekanism:metallurgic_infusing/alloy/infused 已按要求删除（见 01_remove/mekanism/recipes.js），对应组合配方也不再加。
// 换算口径直接取 mekanism:chemical_conversion 的既有汇率（粉 10 / 富集 80 / 生物质 5 / 朱砂 10 / 星燃料 80），
// 有富集形态的一律按 8 倍批量写（1 富集 = 8 粉的化学品量），没有富集形态的按粉/原料的最小整数比写。
// 每行：[配方 ID, 主输入个数, 主输入, 副输入个数, 副输入, 产物, 产物个数]；'#' 前缀表示物品标签。
// 真菌类三分支（#c:mushrooms / 诡异菌 / 绯红菌）各写一条，避免 compound 输入在 flat_sized_ingredient 上解析不了。
// 未收录 mekanism:metallurgic_infusing/alloy/infinity：富集无限在本包无产出路径（见审计 §5.1）。
ServerEvents.recipes(event => {
    const stack = (s, n) => s.charAt(0) === '#' ? { count: n, tag: s.slice(1) } : { count: n, item: s }
    const PLAN = [
        ['kubejs:combining/kubejs_alloy_neutron', 2, 'mekanism_extras:alloy_spectrum', 5, '#mekanism:enriched/neutron', 'avaritia_integration:alloy_neutron', 2],
        ['kubejs:combining/kubejs_andesite_to_infused_alloy_conversion', 8, 'create:andesite_alloy', 1, '#mekanism:enriched/redstone', 'mekanism:alloy_infused', 8],
        ['kubejs:combining/kubejs_enderio_to_mek_casing_conversion', 1, 'enderio:void_chassis', 1, '#mekanism:enriched/carbon', 'mekanism:steel_casing', 1],
        ['kubejs:combining/kubejs_gold_amalgam_from_gold_dust_cinnabar', 1, 'mekanism:dust_gold', 1, '#c:dusts/cinnabar', 'welt_tech:gold_amalgam', 2],
        ['kubejs:combining/kubejs_polished_rose_quartz_from_charged_certus_quartz_crystal', 1, 'ae2:charged_certus_quartz_crystal', 1, '#mekanism:enriched/redstone', 'create:polished_rose_quartz', 1],
        ['kubejs:combining/kubejs_supernova_alloy_from_star_fuel', 1, 'avaritia_integration:alloy_neutron', 1, 'avaritia:star_fuel', 'mekanismsun:supernova_alloy', 1],
        ['kubejs:combining/mekanism_control_circuit_basic', 4, '#c:ingots/osmium', 1, '#mekanism:enriched/redstone', 'mekanism:basic_control_circuit', 4],
        ['kubejs:combining/mekanism_control_circuit_infused_advanced', 4, '#c:circuits/basic', 3, '#mekanism:enriched/redstone', 'mekanism:advanced_control_circuit', 4],
        ['kubejs:combining/mekanism_control_circuit_infused_elite', 2, '#c:circuits/advanced', 3, '#mekanism:enriched/diamond', 'mekanism:elite_control_circuit', 2],
        ['kubejs:combining/mekanism_control_circuit_infused_ultimate', 1, '#c:circuits/elite', 3, '#mekanism:enriched/obsidian', 'mekanism:ultimate_control_circuit', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_alloy_atomic', 2, '#mekanism:alloys/reinforced', 1, '#mekanism:enriched/obsidian', 'mekanism:alloy_atomic', 2],
        ['kubejs:combining/mekanism_metallurgic_infusing_alloy_reinforced', 4, '#mekanism:alloys/infused', 1, '#mekanism:enriched/diamond', 'mekanism:alloy_reinforced', 4],
        ['kubejs:combining/mekanism_metallurgic_infusing_blackstone_to_gilded_blackstone', 4, 'minecraft:blackstone', 5, '#mekanism:enriched/gold', 'minecraft:gilded_blackstone', 4],
        ['kubejs:combining/mekanism_metallurgic_infusing_clay_to_slime_ball', 1, 'minecraft:clay_ball', 2, '#c:fuels/bio', 'minecraft:slime_ball', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_clay_to_slime_block', 1, 'minecraft:clay', 8, '#c:fuels/bio', 'minecraft:slime_ball', 4],
        ['kubejs:combining/mekanism_metallurgic_infusing_crimson_nylium_to_warped_nylium_mushrooms', 1, 'minecraft:crimson_nylium', 1, '#c:mushrooms', 'minecraft:warped_nylium', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_crimson_nylium_to_warped_nylium_crimson', 1, 'minecraft:crimson_nylium', 1, 'minecraft:crimson_fungus', 'minecraft:warped_nylium', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_crimson_nylium_to_warped_nylium_warped', 1, 'minecraft:crimson_nylium', 1, 'minecraft:warped_fungus', 'minecraft:warped_nylium', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_dirt_to_mycelium_mushrooms', 1, 'minecraft:dirt', 1, '#c:mushrooms', 'minecraft:mycelium', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_dirt_to_mycelium_crimson', 1, 'minecraft:dirt', 1, 'minecraft:crimson_fungus', 'minecraft:mycelium', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_dirt_to_mycelium_warped', 1, 'minecraft:dirt', 1, 'minecraft:warped_fungus', 'minecraft:mycelium', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_dirt_to_podzol', 1, 'minecraft:dirt', 2, '#c:fuels/bio', 'minecraft:podzol', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_mossy_cobblestone', 1, 'minecraft:cobblestone', 2, '#c:fuels/bio', 'minecraft:mossy_cobblestone', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_mossy_cobblestone_slab', 1, 'minecraft:cobblestone_slab', 2, '#c:fuels/bio', 'minecraft:mossy_cobblestone_slab', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_mossy_cobblestone_stairs', 1, 'minecraft:cobblestone_stairs', 2, '#c:fuels/bio', 'minecraft:mossy_cobblestone_stairs', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_mossy_cobblestone_wall', 1, 'minecraft:cobblestone_wall', 2, '#c:fuels/bio', 'minecraft:mossy_cobblestone_wall', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_mossy_stone_brick', 1, 'minecraft:stone_bricks', 2, '#c:fuels/bio', 'minecraft:mossy_stone_bricks', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_mossy_stone_brick_slab', 1, 'minecraft:stone_brick_slab', 2, '#c:fuels/bio', 'minecraft:mossy_stone_brick_slab', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_mossy_stone_brick_stairs', 1, 'minecraft:stone_brick_stairs', 2, '#c:fuels/bio', 'minecraft:mossy_stone_brick_stairs', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_mossy_stone_brick_wall', 1, 'minecraft:stone_brick_wall', 2, '#c:fuels/bio', 'minecraft:mossy_stone_brick_wall', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_netherrack_to_crimson_nylium_mushrooms', 1, 'minecraft:netherrack', 1, '#c:mushrooms', 'minecraft:crimson_nylium', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_netherrack_to_crimson_nylium_crimson', 1, 'minecraft:netherrack', 1, 'minecraft:crimson_fungus', 'minecraft:crimson_nylium', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_netherrack_to_crimson_nylium_warped', 1, 'minecraft:netherrack', 1, 'minecraft:warped_fungus', 'minecraft:crimson_nylium', 1],
        ['kubejs:combining/mekanism_metallurgic_infusing_sand_to_dirt', 1, '#c:sands', 2, '#c:fuels/bio', 'minecraft:dirt', 1],
        ['kubejs:combining/mekanism_processing_bronze_dust_from_infusing', 24, '#c:dusts/copper', 1, '#mekanism:enriched/tin', 'mekanism:dust_bronze', 32],
        ['kubejs:combining/mekanism_processing_bronze_ingot_from_infusing', 24, '#c:ingots/copper', 1, '#mekanism:enriched/tin', 'mekanism:ingot_bronze', 32],
        ['kubejs:combining/mekanism_processing_iron_enriched', 8, '#c:ingots/iron', 1, '#mekanism:enriched/carbon', 'mekanism:enriched_iron', 8],
        ['kubejs:combining/mekanism_processing_iron_enriched_dust', 8, '#c:dusts/iron', 1, '#mekanism:enriched/carbon', 'mekanism:enriched_iron', 8],
        ['kubejs:combining/mekanism_processing_netherite_scrap_to_dust', 8, 'minecraft:netherite_scrap', 1, '#mekanism:enriched/gold', 'mekanism:dust_netherite', 2],
        ['kubejs:combining/mekanism_processing_steel_enriched_iron_to_dust', 8, 'mekanism:enriched_iron', 1, '#mekanism:enriched/carbon', 'mekanism:dust_steel', 8],
        ['kubejs:combining/mekanism_extras_control_circuit_infused_absolute', 1, '#c:circuits/ultimate', 3, '#mekanism_extras:enriched/radiance', 'mekanism_extras:absolute_control_circuit', 1],
        ['kubejs:combining/mekanism_extras_control_circuit_infused_cosmic', 1, '#c:circuits/supreme', 28, '#mekanism_extras:enriched/shining', 'mekanism_extras:cosmic_control_circuit', 1],
        ['kubejs:combining/mekanism_extras_control_circuit_infused_infinite', 1, '#c:circuits/cosmic', 28, '#mekanism_extras:enriched/spectrum', 'mekanism_extras:infinite_control_circuit', 1],
        ['kubejs:combining/mekanism_extras_control_circuit_infused_supreme', 1, '#c:circuits/absolute', 18, '#mekanism_extras:enriched/thermonuclear', 'mekanism_extras:supreme_control_circuit', 1],
        ['kubejs:combining/mekanism_extras_lead_coated_laser_focus_matrix', 2, 'mekanismgenerators:laser_focus_matrix', 1, '#mekanism_extras:enriched/lead', 'mekanism_extras:lead_coated_laser_focus_matrix', 2],
        ['kubejs:combining/mekanism_extras_metallurgic_infusing_alloy_radiance', 2, '#mekanism:alloys/atomic', 1, '#mekanism_extras:enriched/radiance', 'mekanism_extras:alloy_radiance', 2],
        ['kubejs:combining/mekanism_extras_metallurgic_infusing_alloy_shining', 1, '#mekanism_extras:alloys/thermonuclear', 4, '#mekanism_extras:enriched/shining', 'mekanism_extras:alloy_shining', 1],
        ['kubejs:combining/mekanism_extras_metallurgic_infusing_alloy_spectrum', 1, '#mekanism_extras:alloys/shining', 4, '#mekanism_extras:enriched/spectrum', 'mekanism_extras:alloy_spectrum', 1],
        ['kubejs:combining/mekanism_extras_metallurgic_infusing_alloy_thermonuclear', 1, '#mekanism_extras:alloys/radiance', 3, '#mekanism_extras:enriched/thermonuclear', 'mekanism_extras:alloy_thermonuclear', 1],
        ['kubejs:combining/mekanism_extras_naquadah_hohlraum', 1, '#c:dusts/naquadah', 1, '#c:dusts/lead', 'mekanism_extras:naquadah_hohlraum', 1],
        ['kubejs:combining/mekanismgenerators_hohlraum', 4, '#c:dusts/gold', 1, '#c:dusts/coal', 'mekanismgenerators:hohlraum', 1],
        ['kubejs:combining/oritech_compat_mekanism_infusing_adamant_dust', 8, '#c:ingots/nickel', 1, '#mekanism:enriched/diamond', 'oritech:adamant_dust', 8],
        ['kubejs:combining/oritech_compat_mekanism_infusing_biosteel_dust', 1, '#c:ingots/iron', 2, '#c:fuels/bio', 'oritech:biosteel_dust', 1],
        ['kubejs:combining/oritech_compat_mekanism_infusing_electrum_dust', 8, '#c:ingots/gold', 1, '#mekanism:enriched/redstone', 'oritech:electrum_dust', 8],
    ]

    for (const [id, mc, main, ec, extra, out, oc] of PLAN) {
        event.custom({
            type: 'mekanism:combining',
            main_input: stack(main, mc),
            extra_input: stack(extra, ec),
            output: { id: out, count: oc }
        }).id(id)
    }

    // 银矿石回收：mekmm 原配方产物是已移除的 alltheores:silver_ore / deepslate_silver_ore。
    // 银矿实际存在形态是 elementarium:deepslate_native_silver_ore，只保留这一条。
    event.custom({
        type: 'mekanism:combining',
        main_input: { count: 8, tag: 'c:raw_materials/silver' },
        extra_input: { count: 1, tag: 'c:cobblestones/deepslate' },
        output: { id: 'elementarium:deepslate_native_silver_ore', count: 1 }
    }).id('kubejs:silver_ore_from_raw')
})
