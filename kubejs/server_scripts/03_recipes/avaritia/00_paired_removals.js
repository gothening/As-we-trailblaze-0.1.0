// Paired removals for recipes that server_scripts/avaritia_tweak_generated.js re-adds later.
// The generated file is DO NOT EDIT, so the removals live in this 00_-prefixed file and run first.
ServerEvents.recipes(event => {
    const replacedOutputs = [
        'avaritia:infinity_catalyst',
        'avaritia:extreme_crafting_table',
        'avaritia:neutron_collector',
        'avaritia:neutron_compressor',
    ]
    const replacedIds = [
        'avaritia:infinity_catalyst',
        'avaritia:extreme_crafting_table',
        'avaritia:neutron_collector',
        'avaritia:neutron_compressor',
        'avaritia_integration:neutron_control_circuit',
        'avaritia_integration:neutron_collector',
        'avaritia_integration:singularity_compressor',
    ]
    for (const output of replacedOutputs) {
        event.remove({ output: output })
    }
    for (const id of replacedIds) {
        event.remove({ id: id })
    }
})
