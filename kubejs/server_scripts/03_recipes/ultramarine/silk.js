// Every recipe that takes silk as an input now takes the shared #c:silk tag:
// 11 ultramarine recipes used #ultramarine:silk, 4 Argo garments used the item.
ServerEvents.recipes(event => {
    event.replaceInput({}, '#ultramarine:silk', '#c:silk')
    event.replaceInput({}, 'flavor_immersed_daily_argo:silk', '#c:silk')
})
