ServerEvents.recipes(event => {
    const removedIds = [
    'supplementaries:soap/cave_paintings',
    ]
    for (const id of removedIds) {
        event.remove({ id: id })
    }
})
