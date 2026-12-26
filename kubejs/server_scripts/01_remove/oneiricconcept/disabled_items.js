// The two "s_2" sausages are blacklisted in item_obliterator.json5. Obliterator
// clears inventories, item entities, creative tabs, trades and result recipes, but
// it does not rewrite item tags or loot tables, so close those two routes here.

const DISABLED_SAUSAGES = [
    'oneiricconcept:s_2tuffing',
    'oneiricconcept:s_2ausage'
]

ServerEvents.tags('item', event => {
    const tags = [
        'c:foods',
        'minecraft:meat',
        'c:sausage',
        'c:smokesausage',
        'pgc:qyhx_hc'
    ]
    for (const tag of tags) {
        event.remove(tag, DISABLED_SAUSAGES)
    }
})

LootJS.lootTables(event => {
    const tables = [
        'oneiricconcept:r',
        'oneiricconcept:blocks/ambrosial_arbor_leave'
    ]
    for (const id of tables) {
        if (!event.hasLootTable(id)) continue
        const table = event.getLootTable(id)
        for (const item of DISABLED_SAUSAGES) {
            table.removeItem(item)
        }
    }
})
