// MekMM recycler: 10x c:seeds -> 80% chance of 1x mekanism:bio_fuel.
ServerEvents.recipes(event => {
    event.custom({
        type: 'mekmm:recycler',
        input: { count: 1, tag: 'c:seeds' },
        chance: 0.9,
        output: { count: 1, id: 'mekanism:bio_fuel' }
    }).id('kubejs:recycler/seeds_to_bio_fuel')
})
