ServerEvents.recipes(event => {
    const removedIds = [
    'kaleidoscope_nether:pot/gilded_barbaric_roast',
    ]
    for (const id of removedIds) {
        event.remove({ id: id })
    }
})
