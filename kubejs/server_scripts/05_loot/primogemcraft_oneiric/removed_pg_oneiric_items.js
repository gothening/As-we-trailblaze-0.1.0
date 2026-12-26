// 已移除/禁用的物品不再从战利品表产出（含祈愿池的枪械碎片）。
LootJS.lootTables(event => {
    const items = [
        'oneiricconcept:primogemstormglass',
        'primogemcraft:firearm_fragment',
        'primogemcraft:star_rail_special_pass',
        'primogemcraft:enhancement_ore'
    ]
    const tables = [
        'oneiricconcept:sr',
        'oneiricconcept:blocks/primogemstormglass',
        'oneiricconcept:chests/big_stone_loot',
        'primogemcraft:blocks/big_jar',
        'primogemcraft:blocks/march_7th_statue',
        'primogemcraft:blocks/mora_casket',
        'primogemcraft:blocks/primogem_casket',
        'primogemcraft:blocks/small_jar',
        'primogemcraft:chests/mora_ruins',
        'primogemcraft:chests/trash_chest',
        'primogemcraft:entities/dendro_core',
        'primogemcraft:injection/chest',
        'primogemcraft:wish/blue',
        'primogemcraft:wish/gold',
        'primogemcraft:wish/purple'
    ]
    for (const id of tables) {
        if (!event.hasLootTable(id)) continue
        const table = event.getLootTable(id)
        for (const item of items) {
            table.removeItem(item)
        }
    }
})
