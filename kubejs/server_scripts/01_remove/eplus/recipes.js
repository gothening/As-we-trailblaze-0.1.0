ServerEvents.recipes(event => {
    const removedIds = [
    'eplus:advanced_table',
    'eplus:table_upgrade',
    'eplus:decorative_book',
    'eplus:upgrade_from_table',
    ]
    for (const id of removedIds) {
        event.remove({ id: id })
    }
})
