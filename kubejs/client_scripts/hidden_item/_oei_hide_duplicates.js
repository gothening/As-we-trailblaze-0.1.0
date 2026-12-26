// JEI/EMI 重复图标隐藏（阶段三产物，已启用；逐条移除，坏 ID 只跳过自身）
// 依据：外部审计 awt_0.0.5/audits/oei_unification_audit/_raw/stage3/jei_final.json
// 只放「AU 隐藏机制覆盖不到」的那些；AU 已统一的标签不用重复写。
// chemlib 的形制品属 Alchemistry 化学链，故意不隐藏；待删的 chemlib/roost 物品也不在此列。
RecipeViewerEvents.removeEntriesCompletely('item', event => {
    const removedItems = [
        'enderio_evolution:deepslate_silver_ore',
        'enderio_evolution:silver_ore',
        // 本整合包未注册这两个矿（client.log 已确认 Item ID does not exist），保留会让整批解析失败
        // 'mekanism:deepslate_silver_ore',
        // 'mekanism:silver_ore',
        'mekanismsun:deepslate_silver_ore',
        'mekanismsun:silver_ore',
        'mekmm:crystal_silver',
        'mekmm:deepslate_silver_ore',
        'mekmm:dirty_dust_silver',
        'mekmm:shard_silver',
        'mekmm:silver_ore',
        'moremekanismprocessing:iridium_ingot',
        'moremekanismprocessing:nickel_ingot',
        'moremekanismprocessing:nickel_nugget',
        'moremekanismprocessing:silver_ingot',
        'moremekanismprocessing:silver_nugget',
        'oritech:uranium_crystal',
        'quark:iron_plate',
        'quark:iron_rod',
        'thetitansneo:magnesium_ingot',
        'thetitansneo:nether_gold_ore',
        'ultramarine:bronze_block',
        'ultramarine:bronze_dust',
    ]
    // 逐条调用：批量传入时整组一起解析，任一 ID 不存在就全组失败
    for (const id of removedItems) {
        try {
            event.remove(id)
        } catch (e) {
            console.warn('[OEI hide duplicates] skipped unregistered item: ' + id)
        }
    }
})
