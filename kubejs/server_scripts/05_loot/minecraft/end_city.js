// 末地城奖励池修改 —— enderscape:end_city/chest（Enderscape 末地城箱子）
// LootJS 3.7.0 / NeoForge 1.21.1
//
// 背景：Enderscape 用自带结构 enderscape:end_city 替换了原版末地城，
//       实际生成的末地城箱子引用本表，而非 minecraft:chests/end_city_treasure
//       （原表已成死表）。故将改动目标迁移至此表。
//
// 改动：
//   1) 铁质装备(剑/镐/斧/锄/头盔/胸甲/护腿/靴子) → 下界合金对应装备
//      （保留原 weight 3 + 随机附魔 20~30，与原铁装一致）
//   2) 追加潜影壳，权重与钻石一致(4)，数量 1
//   3) 追加末地钢粒，权重 1，数量 1~6
//
// 说明：
//   - enderscape 原表无马铠 / 甜菜种子，无需删除。
//   - enderscape 原表金锭权重已为 4（很低），原「金锭 15→12」不适用，已跳过。
//   - 原铁装带 set_damage 0.65~0.8 耐久损耗，此处未复刻（下界合金装为满耐久）。
//   - template_chest_loot.js 已全局给本表追加星琼池（本表路径以 /chest 结尾命中判定）。

const END_CITY_TABLE = 'enderscape:end_city/chest'

// 铁质 → 下界合金 替换（保持原 weight 3 + 附魔 20~30，与原铁装一致）
const END_CITY_IRON_TO_NETHERITE = [
    'minecraft:iron_sword',
    'minecraft:iron_pickaxe',
    'minecraft:iron_axe',
    'minecraft:iron_hoe',
    'minecraft:iron_helmet',
    'minecraft:iron_chestplate',
    'minecraft:iron_leggings',
    'minecraft:iron_boots',
]

LootJS.lootTables(event => {
    const table = event.getLootTable(END_CITY_TABLE)

    // 1) 铁装 → 下界合金装（附魔 20~30 级，与原铁装一致）
    END_CITY_IRON_TO_NETHERITE.forEach(iron => {
        const netherite = iron.replace('minecraft:iron_', 'minecraft:netherite_')
        table.removeItem(iron)
        table.firstPool(pool => {
            pool.addEntry(
                LootEntry.of(netherite)
                    .withWeight(3)
                    .enchantWithLevels([20, 30])
            )
        })
    })

    // 2) 追加潜影壳（权重同钻石 = 4）
    table.firstPool(pool => {
        pool.addEntry(LootEntry.of('minecraft:shulker_shell').withWeight(4))
    })

    // 3) 追加末地钢粒（权重 1，数量 1~6）
    table.firstPool(pool => {
        pool.addEntry(
            LootEntry.of('enderio:end_steel_nugget')
                .withWeight(1)
                .setCount([1, 6])
        )
    })
})
