ServerEvents.recipes(event => {
    // 圆石 -> 深板岩圆石（机械压机）
    event.custom({
        type: 'create:pressing',
        ingredients: [
            { item: 'minecraft:cobblestone' }
        ],
        results: [
            { id: 'minecraft:cobbled_deepslate' }
        ]
    }).id('kubejs:press_cobblestone_to_cobbled_deepslate');

    // 石头 -> 深板岩（机械压机）
    event.custom({
        type: 'create:pressing',
        ingredients: [
            { item: 'minecraft:stone' }
        ],
        results: [
            { id: 'minecraft:deepslate' }
        ]
    }).id('kubejs:press_stone_to_deepslate');
});
