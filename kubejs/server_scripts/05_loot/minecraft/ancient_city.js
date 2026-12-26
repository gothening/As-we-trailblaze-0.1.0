// 远古城市箱子：统一追加远古残骸，权重 5
// LootJS 3.7.0 / NeoForge 1.21.1
//
// 覆盖原版 2 张 + 结构变体 6 张。
// 结构变体 nether 表原有 ancient_debris w1，先 removeItem 再加，避免叠成 w6。
// 只加条目、不新建池，与 template_chest_loot.js 的全局星琼池共存。

const ANCIENT_CITY_LOOT_TABLES = [
    'minecraft:chests/ancient_city',
    'minecraft:chests/ancient_city_ice_box',
    'repurposed_structures:chests/ancient_cities/end',
    'repurposed_structures:chests/ancient_cities/end_spawner_box',
    'repurposed_structures:chests/ancient_cities/nether',
    'repurposed_structures:chests/ancient_cities/nether_magma_box',
    'repurposed_structures:chests/ancient_cities/ocean',
    'repurposed_structures:chests/ancient_cities/ocean_ice_box',
]

LootJS.lootTables(event => {
    ANCIENT_CITY_LOOT_TABLES.forEach(id => {
        const table = event.getLootTable(id)
        table.removeItem('minecraft:ancient_debris')
        table.firstPool(pool => {
            pool.addEntry(LootEntry.of('minecraft:ancient_debris').withWeight(5))
        })
    })
})
