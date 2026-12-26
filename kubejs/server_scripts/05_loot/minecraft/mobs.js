LootJS.lootTables(event => {
    // 流浪商人：玩家击杀固定掉落 1 个绿宝石
    event.getEntityTable('minecraft:wandering_trader')
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of('minecraft:emerald')
                    .killedByPlayer()
                    .setCount([1, 1])
            )
        })
// 末影瞒掉落0-1个末影珍珠
    event.getEntityTable('minecraft:endermite')
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of('minecraft:ender_pearl')
                    .killedByPlayer()
                    .setCount([0, 1])
            )
        })

    // 海龟：玩家击杀固定掉落 1 个海龟鳞甲
    event.getEntityTable('minecraft:turtle')
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of('minecraft:turtle_scute')
                    .killedByPlayer()
                    .setCount([1, 1])
            )
        })

    // 监守者：玩家击杀固定掉落 2-4 个回响碎片
    event.getEntityTable('minecraft:warden')
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of('minecraft:echo_shard')
                    .killedByPlayer()
                    .setCount([2, 4])
            )
        })

    // 末影人：删除末影珍珠，玩家击杀固定掉落 2 个末影之眼
    event.getEntityTable('minecraft:enderman')
    .removeItem('minecraft:ender_pearl')
    event.getEntityTable('minecraft:enderman')
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of('minecraft:ender_eye')
                    .killedByPlayer()
                    .setCount([2, 2])
            )
        })
})

// 末影人：删除末影珍珠，玩家击杀固定掉落 2 个末影之眼
