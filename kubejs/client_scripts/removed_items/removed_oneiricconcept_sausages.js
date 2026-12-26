// Hide the two removed Oneiricconcept "s_2" sausages from JEI/EMI.
RecipeViewerEvents.removeEntriesCompletely('item', event => {
    const removedItems = [
        'oneiricconcept:s_2tuffing',
        'oneiricconcept:s_2ausage'
    ]

    for (const id of removedItems) {
        event.remove(id)
    }
})
