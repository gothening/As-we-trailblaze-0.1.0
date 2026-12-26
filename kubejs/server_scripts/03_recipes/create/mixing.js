// Create 混合釜 Mixing：发光浆果、鸡蛋与加热卤水配方。
ServerEvents.recipes(event => {
    event.custom({
        type: 'create:mixing',
        ingredients: [
            { item: 'minecraft:glow_berries' }
        ],
        results: [
            { id: 'minecraft:glowstone_dust' }
        ]
    }).id('kubejs:mixing_glow_berries_to_glowstone_dust')
    // ============================================================
    // 3. 混合 Mixing：1 个
    // ============================================================

    // 方解石 + Create 经验粒 -> 鸡蛋，需要加热
    event.custom({
        type: 'create:mixing',
        heat_requirement: 'heated',
        ingredients: [
            { item: 'minecraft:calcite' },
            { item: 'create:experience_nugget' }
        ],
        results: [
            { id: 'minecraft:egg' }
        ]
    }).id('kubejs:essential_egg');
    // 1 盐 + 15 mB 水 -> 15 mB 卤水，需要加热
    event.custom({
        type: 'create:mixing',
        heat_requirement: 'heated',
        ingredients: [
            { tag: 'c:dusts/salt' },
            { type: 'neoforge:single', amount: 15, fluid: 'minecraft:water' }
        ],
        results: [
            { id: 'mekanism:brine', amount: 15 }
        ]
    }).id('kubejs:mixing_salt_to_brine')
})
