// OEI 统一后产生的重复配方清理（阶段二干烧产物，已启用）
// 依据：_oei_unification_audit/_raw/recipe_dups.json（同机器/同输入/同输出/同参数）
ServerEvents.recipes(event => {
    event.remove({ id: 'ad_astra:steel_ingot_from_steel_block' })
    event.remove({ id: 'ad_astra:steel_nugget' })
    event.remove({ id: 'mekmm:processing/silver/dust/from_ingot' })
    event.remove({ id: 'mekmm:processing/silver/dust/from_ore' })
    event.remove({ id: 'mekmm:processing/silver/ingot/from_block' })
    event.remove({ id: 'mekmm:processing/silver/nugget/from_ingot' })
    event.remove({ id: 'mekmm:processing/silver/raw/from_raw_block' })
    event.remove({ id: 'twilightforest:copper_ingot_to_nuggets' })
    event.remove({ id: 'ultramarine:bronze_ingot' })
})
