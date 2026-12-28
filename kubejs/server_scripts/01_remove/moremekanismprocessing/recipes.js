// 龙粒 moremekanismprocessing:draconium_nugget 已进 item_obliterator 黑名单，
// c:nuggets/draconium 成员也全被禁用，该配方中心物品永远无法取得。
ServerEvents.recipes(event => {
    event.remove({ id: 'moremekanismprocessing:processing/draconium/ingot/from_nugget' })
    event.remove({ id: 'moremekanismprocessing:processing/lithium/dust/from_ore' })
    event.remove({ id: 'moremekanismprocessing:processing/lithium/dust/from_raw_ore' })
    // 钛矿物必须经过矿物溶解线
    for (const output of ['shard', 'clump', 'dust']) {
        for (const input of ['ore', 'raw_ore', 'raw_storage_blocks']) {
            event.remove({ id: `moremekanismprocessing:processing/titanium/${output}/from_${input}` })
        }
    }
})
