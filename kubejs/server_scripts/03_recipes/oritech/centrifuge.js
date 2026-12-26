ServerEvents.recipes(event => {
    event.custom({
        type: 'oritech:centrifuge',
        ingredients: [{ item: 'ae2:sky_dust' }],
        results: [{ id: 'welt_tech:silicon_dioxide_dust', count: 1 }],
        time: 100
    }).id('kubejs:silicon/sky_dust_separation')
})
