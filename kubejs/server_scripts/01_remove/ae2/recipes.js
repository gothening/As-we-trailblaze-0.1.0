ServerEvents.recipes(event => {
    // AE2 entropy heat recipe that outputs minecraft:air.
    event.remove({ id: 'ae2:entropy/heat/water_air' })
})
