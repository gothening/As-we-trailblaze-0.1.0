// Hide removed replication/mining devices and their now-invalid intermediates from JEI/EMI.
RecipeViewerEvents.removeEntriesCompletely('item', event => {
    const removedItems = [
        'mekmm:replicator',
        'mekmm:fluid_replicator',
        'mekmm:chemical_replicator',
        'mekmm:basic_replicating_factory',
        'mekmm:advanced_replicating_factory',
        'mekmm:elite_replicating_factory',
        'mekmm:ultimate_replicating_factory',
        'mekmm:creative_replicating_factory',
        'mekmm:dense_replicating_factory',
        'mekmm:overclocked_replicating_factory',
        'mekmm:quantum_replicating_factory',
        'mekmm:multiversal_replicating_factory',
        'mekanism_extras:absolute_replicating_factory',
        'mekanism_extras:cosmic_replicating_factory',
        'mekanism_extras:infinite_replicating_factory',
        'mekanism_extras:supreme_replicating_factory',
        'emextras:absolute_overclocked_replicating_factory',
        'emextras:cosmic_dense_replicating_factory',
        'emextras:infinite_multiversal_replicating_factory',
        'emextras:supreme_quantum_replicating_factory',
        'modern_industrialization:replicator',
        'modern_industrialization:bronze_drill',
        'modern_industrialization:steel_drill',
        'modern_industrialization:bronze_drill_head',
        'modern_industrialization:steel_drill_head',
        'modern_industrialization:steam_quarry',
        'modern_industrialization:electric_quarry',
    ]

    for (const id of removedItems) {
        // Some IDs come from other pack versions/mods that are not installed here.
        // KubeJS throws on unknown IDs, which would abort the rest of this event,
        // so skip missing items instead of failing the whole script.
        try {
            event.remove(id)
        } catch (ignored) {
            // Item does not exist in the current pack; nothing to hide.
        }
    }
})
