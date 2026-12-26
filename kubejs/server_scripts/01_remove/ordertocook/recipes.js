// 移除摩托车配方（id: ordertocook:motorcycle，crafting_shaped）
ServerEvents.recipes(event => {
    event.remove({ id: 'ordertocook:motorcycle' })
})
