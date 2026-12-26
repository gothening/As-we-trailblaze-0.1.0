ServerEvents.recipes(event => {
    const blocked = [
        'elementarium:iridosmine_ore_smelting',
        'elementarium:iridosmine_ore_blasting',
        'moremekanismprocessing:processing/cinnabar/clump/from_ore',
        'moremekanismprocessing:processing/cinnabar/shard/from_ore',
        'moremekanismprocessing:processing/cinnabar/slurry/dirty/ore',
    ]
    blocked.forEach(id => event.remove({ id: id }))
})
