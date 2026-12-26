// Hide the removed high-tier Avaritia neutron machines and Avaritia Integration factories from JEI/EMI.
RecipeViewerEvents.removeEntriesCompletely('item', event => {
    const removedItems = [
        'avaritia:dense_neutron_compressor',
        'avaritia:denser_neutron_compressor',
        'avaritia:densest_neutron_compressor',
        'avaritia:dense_neutron_collector',
        'avaritia:denser_neutron_collector',
        'avaritia:densest_neutron_collector',
        'avaritia_integration:basic_neutron_collecting_factory',
        'avaritia_integration:basic_singularity_compressing_factory',
        'avaritia_integration:advanced_neutron_collecting_factory',
        'avaritia_integration:advanced_singularity_compressing_factory',
        'avaritia_integration:elite_neutron_collecting_factory',
        'avaritia_integration:elite_singularity_compressing_factory',
        'avaritia_integration:ultimate_neutron_collecting_factory',
        'avaritia_integration:ultimate_singularity_compressing_factory'
    ]

    for (const id of removedItems) {
        event.remove(id)
    }
})
