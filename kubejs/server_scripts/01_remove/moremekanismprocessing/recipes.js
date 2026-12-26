// 龙粒 moremekanismprocessing:draconium_nugget 已进 item_obliterator 黑名单，
// c:nuggets/draconium 成员也全被禁用，该配方中心物品永远无法取得。
ServerEvents.recipes(event => {
    event.remove({ id: 'moremekanismprocessing:processing/draconium/ingot/from_nugget' })
    event.remove({ id: 'moremekanismprocessing:processing/lithium/dust/from_ore' })
    event.remove({ id: 'moremekanismprocessing:processing/lithium/dust/from_raw_ore' })
})
