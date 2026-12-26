ServerEvents.recipes(event => {
    const removedIds = [
    'mekmm:cnc_lathe',
    'mekmm:factory/basic/lathing',
    'mekmm:factory/advanced/lathing',
    'mekmm:factory/elite/lathing',
    'mekmm:factory/ultimate/lathing',
    'mekanism_extras:compat/mekmm/factory/absolute/lathing',
    'mekanism_extras:compat/mekmm/factory/supreme/lathing',
    'mekanism_extras:compat/mekmm/factory/cosmic/lathing',
    'mekanism_extras:compat/mekmm/factory/infinite/lathing',
    'mekmm:cnc_rolling_mill',
    'mekmm:factory/basic/rolling_mill',
    'mekmm:factory/advanced/rolling_mill',
    'mekmm:factory/elite/rolling_mill',
    'mekmm:factory/ultimate/rolling_mill',
    'mekanism_extras:compat/mekmm/factory/absolute/rolling_mill',
    'mekanism_extras:compat/mekmm/factory/supreme/rolling_mill',
    'mekanism_extras:compat/mekmm/factory/cosmic/rolling_mill',
    'mekanism_extras:compat/mekmm/factory/infinite/rolling_mill',
    'mekmm:chemical_replicator',
    'mekmm:compat/evolvedmekanism/factory/creative/replicating',
    'mekmm:compat/evolvedmekanism/factory/dense/replicating',
    'mekmm:compat/evolvedmekanism/factory/multiversal/replicating',
    'mekmm:compat/evolvedmekanism/factory/overclocked/replicating',
    'mekmm:compat/evolvedmekanism/factory/quantum/replicating',
    'mekmm:factory/advanced/replicating',
    'mekmm:factory/basic/replicating',
    'mekmm:factory/elite/replicating',
    'mekmm:factory/ultimate/replicating',
    'mekmm:fluid_replicator',
    'mekmm:replicator',
    'mekmm:large_gas_burning_generator',
    'mekmm:recycler/from_substrate',
    'mekmm:compressing/scrap_box'
    ]
    for (const id of removedIds) {
        event.remove({ id: id })
    }

    const removedOutputs = [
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
    'mekanism_extras:infinite_rolling_mill_factory',
    'mekmm:replicator',
    'mekmm:fluid_replicator',
    'mekmm:chemical_replicator',
    'mekmm:basic_replicating_factory',
    'mekmm:advanced_replicating_factory',
    'mekmm:elite_replicating_factory',
    'mekmm:ultimate_replicating_factory',
    ]
    for (const output of removedOutputs) {
        event.remove({ output: output })
    }

    const removedInputs = [
    'mekmm:replicator',
    'mekmm:fluid_replicator',
    'mekmm:chemical_replicator',
    'mekmm:basic_replicating_factory',
    'mekmm:advanced_replicating_factory',
    'mekmm:elite_replicating_factory',
    'mekmm:ultimate_replicating_factory',
    ]
    for (const input of removedInputs) {
        event.remove({ input: input })
    }

    const removedTypes = [
    'mekmm:lathe',
    'mekmm:rolling_mill',
    ]
    for (const type of removedTypes) {
        event.remove({ type: type })
    }
})
