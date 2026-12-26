// Create 水洗（Bulk Splashing）。原 addon 的 sifting 概率表也在这里，
// TOTAL = 每次水洗的期望粉数，改这一个数即可整体缩放。
// shortcut: Create 的 chance 是各项独立判定，不是原 addon 的互斥抽 1；TOTAL=0.12 时约 88% 空手。
const TOTAL = 0.12
const NORMAL = [
  ['mekanism:dust_iron', 0.27],
  ['mekanism:dust_copper', 0.22],
  ['mekanism:dust_tin', 0.16],
  ['mekanism:dust_lead', 0.11],
  ['mekanism:dust_gold', 0.09],
  ['mekanism:dust_lapis_lazuli', 0.08],
  ['mekanism:dust_uranium', 0.02]
]
const DEEP = [
  ['mekanism:dust_osmium', 0.11],
  ['minecraft:redstone', 0.09],
  ['mekanism:dust_diamond', 0.04]
]

function scaled(table) {
  let sum = 0
  for (let i = 0; i < table.length; i++) sum += table[i][1]
  return table.map(row => ({
    id: row[0],
    chance: Math.round(row[1] / sum * TOTAL * 10000) / 10000
  }))
}

ServerEvents.recipes(event => {
    // 渣岩 -> 10% 获得粉碎铜原矿
    event.custom({
        type: 'create:splashing',
        ingredients: [
            { item: 'create:scoria' }
        ],
        results: [
            {
                chance: 0.10,
                id: 'create:crushed_raw_copper'
            }
        ]
    }).id('kubejs:essential_copper_from_scoria');


    // 石灰岩 -> 10% 获得粉碎锌原矿
    event.custom({
        type: 'create:splashing',
        ingredients: [
            { item: 'create:limestone' }
        ],
        results: [
            {
                chance: 0.10,
                id: 'create:crushed_raw_zinc'
            }
        ]
    }).id('kubejs:essential_zinc_from_limestone');


    // --- 矿砂链（原 mekanism_crusher addon 迁移）：按概率洗出原 addon 的粉 ---

    // 矿砂 -> 7 种粉（铁 / 铜 / 锡 / 铅 / 金 / 青金石 / 铀）
    event.custom({
        type: 'create:splashing',
        ingredients: [
            { item: 'welt_tech:mineral_sand' }
        ],
        results: scaled(NORMAL)
    }).id('kubejs:lazy_sift_normal');


    // 粉碎深板岩 -> 锇 / 红石 / 钻石
    event.custom({
        type: 'create:splashing',
        ingredients: [
            { item: 'welt_tech:crushed_deepslate' }
        ],
        results: scaled(DEEP).map(row => ({ id: row.id, chance: Math.round(row.chance * 8000) / 10000 }))
    }).id('kubejs:lazy_sift_deepslate');
})

// 2026-12-08 修复：neoforge:compound 被 Create 当成流体 ingredient，按原 ID 重建
ServerEvents.recipes(event => {
    event.custom({
        type: 'create:splashing',
        ingredients: [{ item: 'quark:iron_plate' }],
        results: [{ id: 'quark:rusty_iron_plate' }]
    }).id('create:splashing/quark/rusty_iron_plate')
})
