// Hide the removed Mekanism More Machines CNC lathe/rolling mill machines and factory tiers from JEI/EMI.
RecipeViewerEvents.removeEntriesCompletely('item', event => {
    const removedItems = [
        'mekmm:basic_lathing_factory',
        'mekmm:advanced_lathing_factory',
        'mekmm:elite_lathing_factory',
        'mekmm:ultimate_lathing_factory',
        'mekmm:cnc_lathe',
        'mekanism_extras:absolute_lathing_factory',
        'mekanism_extras:supreme_lathing_factory',
        'mekanism_extras:cosmic_lathing_factory',
        'mekanism_extras:infinite_lathing_factory',
        'mekmm:basic_rolling_mill_factory',
        'mekmm:advanced_rolling_mill_factory',
        'mekmm:elite_rolling_mill_factory',
        'mekmm:ultimate_rolling_mill_factory',
        'mekmm:cnc_rolling_mill',
        'mekanism_extras:absolute_rolling_mill_factory',
        'mekanism_extras:supreme_rolling_mill_factory',
        'mekanism_extras:cosmic_rolling_mill_factory',
        'mekanism_extras:infinite_rolling_mill_factory'
    ]

    for (const id of removedItems) {
        event.remove(id)
    }
})

RecipeViewerEvents.removeCategories(event => {
    event.remove('mekmm:lathe')
    event.remove('mekmm:rolling_mill')
})
