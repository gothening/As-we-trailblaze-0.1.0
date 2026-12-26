// 矿砂链（原 mekanism_crusher addon 迁移）产物。水洗概率表在 03_recipes/create/splashing.js。
const SAND = 'welt_tech:mineral_sand'
const COBBLED_DEEPSLATE = 'minecraft:cobbled_deepslate'
const CRUSHED_DEEPSLATE = 'welt_tech:crushed_deepslate'
ServerEvents.recipes(event => {
    event.custom({
        type: 'create:crushing',
        ingredients: [
            { item: 'minecraft:magma_cream' }
        ],
        processing_time: 250,
        results: [
            { id: 'minecraft:blaze_powder', count: 1 }
        ]
    }).id('kubejs:crush_magma_cream_to_blaze_powder')
})

ServerEvents.recipes(event => {
    // ============================================================
    // 2. 粉碎 Crushing：7 个
    // ============================================================

    // 渣岩 -> 20% 获得 1 青金石
    //       -> 8% 额外获得 4 青金石
    // 两条概率产物分别判定，不作为互斥选项处理
    event.custom({
        type: 'create:crushing',
        ingredients: [
            { item: 'create:scoria' }
        ],
        processing_time: 250,
        results: [
            {
                chance: 0.20,
                id: 'minecraft:lapis_lazuli'
            },
            {
                chance: 0.08,
                count: 4,
                id: 'minecraft:lapis_lazuli'
            }
        ]
    }).id('kubejs:essential_lapis_from_scoria');


    // 下界砖 -> 0.4% 获得 1 下界合金碎片
    event.custom({
        type: 'create:crushing',
        ingredients: [
            { item: 'minecraft:nether_brick' }
        ],
        processing_time: 250,
        results: [
            {
                chance: 0.004,
                id: 'minecraft:netherite_scrap'
            }
        ]
    }).id('kubejs:essential_netherite_scrap');


    // --- 矿砂链（原 mekanism_crusher addon 迁移） ---

    // 圆石 -> 沙子
    event.custom({
        type: 'create:crushing',
        ingredients: [
            { item: 'minecraft:cobblestone' }
        ],
        processing_time: 200,
        results: [
            { id: 'minecraft:sand' }
        ]
    }).id('kubejs:lazy_stones_to_sand');


    // 沙子 -> 2 矿砂
    event.custom({
        type: 'create:crushing',
        ingredients: [
            { item: 'minecraft:sand' }
        ],
        processing_time: 200,
        results: [
            { id: SAND, count: 2 }
        ]
    }).id('kubejs:lazy_sand_to_mineral_sand');


    // 砂砾 -> 沙子 + 燧石 + 黏土球 + 矿砂。原生 create:crushing/gravel 与它同输入同类型，
    // 只有一条生效，故移除后合并重写，原产物照旧。
    event.remove({ id: 'create:crushing/gravel' });
    event.custom({
        type: 'create:crushing',
        ingredients: [
            { item: 'minecraft:gravel' }
        ],
        processing_time: 250,
        results: [
            { id: 'minecraft:sand' },
            { chance: 0.1, id: 'minecraft:flint' },
            { chance: 0.05, id: 'minecraft:clay_ball' },
            { id: SAND }
        ]
    }).id('kubejs:lazy_gravel_to_mineral_sand');


    // 深板岩圆石 -> 粉碎深板岩。Mekanism 碾碎机同一条在 03_recipes/mekanism/crushing.js
    event.custom({
        type: 'create:crushing',
        ingredients: [
            { item: COBBLED_DEEPSLATE }
        ],
        processing_time: 200,
        results: [
            { id: CRUSHED_DEEPSLATE }
        ]
    }).id('kubejs:lazy_crushed_deepslate');


    // 末影之眼 -> 1 个末影珍珠
    event.custom({
        type: 'create:crushing',
        ingredients: [
            { item: 'minecraft:ender_eye' }
        ],
        processing_time: 250,
        results: [
            { id: 'minecraft:ender_pearl', count: 1 }
        ]
    }).id('kubejs:essential_ender_pearl_from_ender_eye');
})
