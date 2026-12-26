// 猪灵以物易物模板：minecraft:gameplay/piglin_bartering
// weight 为相对权重；min/max 为单次交易产出数量范围。

const PIGLIN_REMOVE_ITEMS = [
    'minecraft:gravel',
]

const PIGLIN_ADD_TRADES = [
    { item: 'minecraft:blaze_rod', weight: 5, min: 2, max: 4 },
]

LootJS.lootTables(event => {
    const table = event.getLootTable('minecraft:gameplay/piglin_bartering')

    PIGLIN_REMOVE_ITEMS.forEach(item => {
        table.removeItem(item)
    })

    PIGLIN_ADD_TRADES.forEach(trade => {
        // 同物品只保留模板中的版本，避免 /reload 后重复叠加。
        table.removeItem(trade.item)
        table.firstPool(pool => {
            const entry = LootEntry.of(trade.item)
            entry.setWeight(trade.weight)
            entry.setCount([trade.min, trade.max])
            pool.addEntry(entry)
        })
    })
})
