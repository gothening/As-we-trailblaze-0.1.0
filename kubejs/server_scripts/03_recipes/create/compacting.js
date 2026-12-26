// Create 压铸 Compacting：从原 crushing.js 拆出（一文件一类型）。
ServerEvents.recipes(event => {
    // ============================================================
    // 1. 压铸 Compacting：4 个
    // ============================================================

    // 闪长岩 + 石英 + 100 mB 熔岩 -> 方解石
    event.custom({
        type: 'create:compacting',
        ingredients: [
            { item: 'minecraft:diorite' },
            { item: 'minecraft:quartz' },
            {
                type: 'neoforge:single',
                amount: 100,
                fluid: 'minecraft:lava'
            }
        ],
        results: [
            { id: 'minecraft:calcite' }
        ]
    }).id('kubejs:essential_calcite');


    // 4 木炭 -> 1 煤炭
    event.custom({
        type: 'create:compacting',
        ingredients: [
            { item: 'minecraft:charcoal' },
            { item: 'minecraft:charcoal' },
            { item: 'minecraft:charcoal' },
            { item: 'minecraft:charcoal' }
        ],
        results: [
            { id: 'minecraft:coal' }
        ]
    }).id('kubejs:essential_coal');


    // 4 燧石 -> 1 泥土
    event.custom({
        type: 'create:compacting',
        ingredients: [
            { item: 'minecraft:flint' },
            { item: 'minecraft:flint' },
            { item: 'minecraft:flint' },
            { item: 'minecraft:flint' }
        ],
        results: [
            { id: 'minecraft:dirt' }
        ]
    }).id('kubejs:essential_dirt');


    // 沙砾 + 圆石 + 100 mB 熔岩 -> 下界岩
    event.custom({
        type: 'create:compacting',
        ingredients: [
            { item: 'minecraft:gravel' },
            { item: 'minecraft:cobblestone' },
            {
                type: 'neoforge:single',
                amount: 100,
                fluid: 'minecraft:lava'
            }
        ],
        results: [
            { id: 'minecraft:netherrack' }
        ]
    }).id('kubejs:essential_netherrack');
})
