ServerEvents.recipes(event => {
    const removedIds = [
    'avaritia:infinity_catalyst_eternal',
    'avaritia:dense_neutron_compressor',
    'avaritia:denser_neutron_compressor',
    'avaritia:densest_neutron_compressor',
    'avaritia:dense_neutron_collector',
    'avaritia:denser_neutron_collector',
    'avaritia:densest_neutron_collector',
    'avaritia:crystal_sword',

    // Creative items.
    'avaritia:mek_creative_bin',
    'avaritia:mek_creative_fluid_tank',
    'avaritia:mek_creative_energy_cube',
    'avaritia:mek_creative_chemical_tank',
    'avaritia:eio_creative_power',
    'avaritia:de_creative_op_capacitor',
    'avaritia:de_creative_capacitor',
    'avaritia:ae2_creative_energy_cell'
    ]
    for (const id of removedIds) {
        event.remove({ id: id })
    }

    const removedOutputs = [
    'avaritia:dense_neutron_compressor',
    'avaritia:denser_neutron_compressor',
    'avaritia:densest_neutron_compressor',
    'avaritia:dense_neutron_collector',
    'avaritia:denser_neutron_collector',
    'avaritia:densest_neutron_collector',
    // jar 内配方 id 为 minecraft:star_fuel（1 star_fuel_block -> 9 star_fuel），按产物移除。
    'avaritia:star_fuel',
    ]
    for (const output of removedOutputs) {
        event.remove({ output: output })
    }
})
