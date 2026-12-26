// Single authoritative platinum data set: item tags, block tags and block drops.
// AllTheOres 移除后铂只由 oritech / moremekanismprocessing / chemlib 提供；
// 齿轮与杆形态原本只有 ATO 提供，随其移除一并取消对应标签。
const GOTHENING_PLATINUM_ORES = [
    'oritech:deepslate_platinum_ore',
    'oritech:endstone_platinum_ore',
]

ServerEvents.tags('item', event => {
    event.add('c:ingots/platinum', [
        'oritech:platinum_ingot',
        'moremekanismprocessing:platinum_ingot',
        'chemlib:platinum_ingot',
        'chicken_roost:ingot_platinum'
    ])
    event.add('c:raw_materials/platinum', [
        'oritech:raw_platinum'
    ])
    event.add('c:dusts/platinum', [
        'oritech:platinum_dust',
        'moremekanismprocessing:dust_platinum',
        'chemlib:platinum_dust'
    ])
    event.add('c:clumps/platinum', [
        'oritech:platinum_clump',
        'moremekanismprocessing:clump_platinum',
        'create:crushed_raw_platinum'
    ])
    event.add('c:crystals/platinum', [
        'moremekanismprocessing:crystal_platinum'
    ])
    event.add('c:dirty_dusts/platinum', [
        'moremekanismprocessing:dirty_dust_platinum'
    ])
    event.add('c:plates/platinum', [
        'chemlib:platinum_plate'
    ])
    event.add('c:nuggets/platinum', [
        'oritech:platinum_nugget',
        'moremekanismprocessing:platinum_nugget',
        'chemlib:platinum_nugget'
    ])
    event.add('c:shards/platinum', [
        'moremekanismprocessing:shard_platinum'
    ])
    event.add('c:storage_blocks/platinum', [
        'oritech:platinum_block',
        'chemlib:platinum_metal_block'
    ])
    event.add('c:storage_blocks/raw_platinum', [
        'oritech:raw_platinum_block'
    ])
    event.add('c:ores/platinum', GOTHENING_PLATINUM_ORES)
})

ServerEvents.tags('block', event => {
    event.add('c:ores/platinum', GOTHENING_PLATINUM_ORES)
    event.add('c:storage_blocks/platinum', ['oritech:platinum_block', 'chemlib:platinum_metal_block'])
    event.add('c:storage_blocks/raw_platinum', ['oritech:raw_platinum_block'])
})

for (const ore of GOTHENING_PLATINUM_ORES) {
    BlockEvents.drops(ore, event => {
        event.removeItem(() => true)
        event.addItem(Item.of('oritech:raw_platinum'))
    })
}
