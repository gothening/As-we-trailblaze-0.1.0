ServerEvents.recipes(event => {
    const removedIds = [
    'farmersdelight:pot/add/cooked_mutton_chops',
    ]
    for (const id of removedIds) {
        event.remove({ id: id })
    }
})
