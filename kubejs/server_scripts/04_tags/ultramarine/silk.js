// Both silk items should feed the same recipes: register them under one shared
// tag, and extend the mod's own tag so nothing still pointing at it breaks.
ServerEvents.tags('item', event => {
    event.add('c:silk', [
        'ultramarine:silk',
        'flavor_immersed_daily_argo:silk'
    ])
    event.add('ultramarine:silk', 'flavor_immersed_daily_argo:silk')
})
