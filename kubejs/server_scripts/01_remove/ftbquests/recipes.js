ServerEvents.recipes(event => {
    const removedIds = [
    'ftbquests:screen_1',
    'ftbquests:screen_3',
    'ftbquests:screen_5',
    'ftbquests:screen_7',
    ]
    for (const id of removedIds) {
        event.remove({ id: id })
    }

    const removedOutputs = [
    'ftbquests:screen_1',
    'ftbquests:screen_3',
    'ftbquests:screen_5',
    'ftbquests:screen_7',
    ]
    for (const output of removedOutputs) {
        event.remove({ output: output })
    }
})
