// Hide the removed Alchemistry fission/fusion reactor system from JEI/EMI.
RecipeViewerEvents.removeEntriesCompletely('item', event => {
    const removedItems = [
        'alchemistry:fission_chamber_controller',
        'alchemistry:fission_core',
        'alchemistry:fusion_chamber_controller',
        'alchemistry:fusion_core',
        'alchemistry:reactor_casing',
        'alchemistry:reactor_glass',
        'alchemistry:reactor_energy',
        'alchemistry:reactor_input',
        'alchemistry:reactor_output'
    ]

    for (const id of removedItems) {
        event.remove(id)
    }
})

RecipeViewerEvents.removeCategories(event => {
    event.remove('alchemistry:fission')
    event.remove('alchemistry:fusion')
})
