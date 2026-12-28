// Elementarium 接管铝/银/铱：把它的锭与原料并入 c: 约定标签。
// 依据：config/elementarium/elements.json 中 aluminum/silver/iridium 的 forms 均含 ingot；
//       elementarium:raw_bauxite / raw_native_silver / raw_iridosmine 存在于运行时 smelting/blasting 配方。
// 锭的最终代表由 config/almostunified/unification/materials.json 的 priority_overrides 指定为 moremekanismprocessing；
// 粉仍由 moremekanismprocessing 提供，不在此处并入，避免出现两套粉。
ServerEvents.tags('item', event => {
    event.add('c:ingots/aluminum', ['elementarium:aluminum_ingot'])
    event.add('c:ingots/silver', ['elementarium:silver_ingot'])
    event.add('c:ingots/iridium', ['elementarium:iridium_ingot'])

    event.add('c:raw_materials/aluminum', ['elementarium:raw_bauxite'])
    event.add('c:raw_materials/silver', ['elementarium:raw_native_silver'])
    event.add('c:raw_materials/iridium', ['elementarium:raw_iridosmine'])

    // 矿石方块：ATO 移除后 c:ores/{aluminum,iridium} 变空，Elementarium 世界生成的矿脉补位。
    // 依据 config/jei_biome/biome_blocks.json（2026-12-07 生成）：bauxite_ore 87 生物群系、
    //   deepslate_native_silver_ore 87、end_iridosmine_ore 12；`ore_*` 只是 placedFeature 名，不是方块。
    event.add('c:ores/aluminum', ['elementarium:bauxite_ore'])
    event.add('c:ores/silver', ['elementarium:deepslate_native_silver_ore'])
    event.add('c:ores/iridium', ['elementarium:end_iridosmine_ore'])

    // 金属块：ATO 移除后铝/银/铱块回到 Elementarium 自家方块（elements.json 的 block 形态均启用）。
    event.add('c:storage_blocks/aluminum', ['elementarium:aluminum_block'])
    event.add('c:storage_blocks/silver', ['elementarium:silver_block'])
    event.add('c:storage_blocks/iridium', ['elementarium:iridium_block'])
})
