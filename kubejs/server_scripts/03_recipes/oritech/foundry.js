// Oritech foundry alloys.
ServerEvents.recipes(event => {
    // 1x chemlib tungsten ingot + 1x mekanism steel ingot -> 2x tungstensteel ingot.
    event.custom({
        type: 'oritech:foundry',
        ingredients: [
            {
                item: 'chemlib:tungsten_ingot'
            },
            {
                item: 'mekanism:ingot_steel'
            }
        ],
        results: [
            {
                id: 'chicken_roost:ingot_tungstensteel',
                count: 2
            }
        ],
        time: 80
    }).id('kubejs:tungstensteel_from_tungsten_ingot_and_steel')
})

ServerEvents.recipes(event => {
    for (const fuel of ['carbon', 'coal']) {
        event.custom({
            type: 'oritech:foundry',
            ingredients: [{ item: 'welt_tech:silicon_dioxide_dust' }, { tag: 'c:dusts/' + fuel }],
            results: [{ id: 'ae2:silicon', count: 1 }],
            time: 80
        }).id('kubejs:silicon/reduction_with_' + fuel)
    }
})
