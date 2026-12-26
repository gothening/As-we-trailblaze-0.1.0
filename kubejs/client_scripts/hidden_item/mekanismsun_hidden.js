// Hide removed MekanismSun supernova tier items from JEI/EMI.
RecipeViewerEvents.removeEntriesCompletely('item', event => {
    const removedItems = [
        'mekanismsun:supernova_chemical_tank',
        'mekanismsun:supernova_fluid_tank',
        'mekanismsun:supernova_energy_cube',
        'mekanismsun:supernova_bin',
        'mekanismsun:supernova_universal_cable',
        'mekanismsun:supernova_mechanical_pipe',
        'mekanismsun:supernova_pressurized_tube',
        'mekanismsun:supernova_logistical_transporter',
        'mekanismsun:supernova_thermodynamic_conductor'
    ]

    for (const id of removedItems) {
        event.remove(id)
    }
})
