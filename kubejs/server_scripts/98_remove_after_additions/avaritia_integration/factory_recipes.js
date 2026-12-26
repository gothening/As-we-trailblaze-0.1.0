// Remove the disabled Avaritia Integration factory recipes.
// This file lives in recipes/ so it runs after avaritia_tweak_generated.js adds its custom recipes.
ServerEvents.recipes(event => {
    const removedFactories = [
        'avaritia_integration:basic_neutron_collecting_factory',
        'avaritia_integration:basic_singularity_compressing_factory',
        'avaritia_integration:advanced_neutron_collecting_factory',
        'avaritia_integration:advanced_singularity_compressing_factory',
        'avaritia_integration:elite_neutron_collecting_factory',
        'avaritia_integration:elite_singularity_compressing_factory',
        'avaritia_integration:ultimate_neutron_collecting_factory',
        'avaritia_integration:ultimate_singularity_compressing_factory'
    ]
    const removedRecipeIds = [
        'avaritia_tweak:neutron_mk2',
        'mekanism:factory/basic/neutron_collecting',
        'mekanism:factory/advanced/neutron_collecting',
        'mekanism:factory/elite/neutron_collecting',
        'mekanism:factory/ultimate/neutron_collecting',
        'mekanism:factory/basic/singularity_compressing',
        'mekanism:factory/advanced/singularity_compressing',
        'mekanism:factory/elite/singularity_compressing',
        'mekanism:factory/ultimate/singularity_compressing'
    ]

    for (const output of removedFactories) {
        event.remove({ output: output })
    }
    for (const id of removedRecipeIds) {
        event.remove({ id: id })
    }
})
