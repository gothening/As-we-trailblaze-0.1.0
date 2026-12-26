// Create 砂纸打磨 Sandpaper Polishing：从原 crushing.js 拆出。
ServerEvents.recipes(event => {
    // ============================================================
    // 4. 砂纸打磨 Sandpaper Polishing：1 个
    // ============================================================

    // 滴水石块 -> 尖滴石
    event.custom({
        type: 'create:sandpaper_polishing',
        ingredients: [
            { item: 'minecraft:dripstone_block' }
        ],
        results: [
            { id: 'minecraft:pointed_dripstone' }
        ]
    }).id('kubejs:essential_pointed_dripstone');
})
