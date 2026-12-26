ServerEvents.recipes(event => {
    const removedIds = [
    'mekanism_extras:compat/mekmm/factory/absolute/replicating',
    'mekanism_extras:compat/mekmm/factory/cosmic/replicating',
    'mekanism_extras:compat/mekmm/factory/infinite/replicating',
    'mekanism_extras:compat/mekmm/factory/supreme/replicating',
    ]
    for (const id of removedIds) {
        event.remove({ id: id })
    }

    const removedOutputs = [
    'mekanism_extras:absolute_replicating_factory',
    'mekanism_extras:cosmic_replicating_factory',
    'mekanism_extras:infinite_replicating_factory',
    'mekanism_extras:supreme_replicating_factory',
    
    ]
    for (const output of removedOutputs) {
        event.remove({ output: output })
    }

    const removedInputs = [
    'mekanism_extras:absolute_replicating_factory',
    'mekanism_extras:cosmic_replicating_factory',
    'mekanism_extras:infinite_replicating_factory',
    'mekanism_extras:supreme_replicating_factory',
    ]
    for (const input of removedInputs) {
        event.remove({ input: input })
    }
    event.remove({ id: 'mekanism_extras:processing/dust_radiance/from_glowstone' })
    event.remove({ id: 'mekanism_extras:processing/enriched_spectrum/from_enriched_shining' })
})
