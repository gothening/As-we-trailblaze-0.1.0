// NOTE (audit): mekanismsun:processing/electrum/ingot/alloying is removed and no
// replacement recipe exists anywhere in the pack. Kept as an anomaly, not re-created.

ServerEvents.recipes(event => {
    const removedIds = [
    'mekanismsun:crafting/chemical_tank/supernova',
    'mekanismsun:crafting/fluid_tank/supernova',
    'mekanismsun:crafting/energy_cube/supernova',
    'mekanismsun:crafting/bin/supernova',
    'mekanismsun:assemble/supernova_universal_cable',
    'mekanismsun:assemble/supernova_mechanical_pipe',
    'mekanismsun:assemble/supernova_pressurized_tube',
    'mekanismsun:assemble/supernova_logistical_transporter',
    'mekanismsun:assemble/supernova_thermodynamic_conductor',
    'mekanismsun:processing/electrum/ingot/alloying',
    ]
    for (const id of removedIds) {
        event.remove({ id: id })
    }

    const removedOutputs = [
    'mekanismsun:supernova_chemical_tank',
    'mekanismsun:supernova_fluid_tank',
    'mekanismsun:supernova_energy_cube',
    'mekanismsun:supernova_bin',
    'mekanismsun:supernova_universal_cable',
    'mekanismsun:supernova_mechanical_pipe',
    'mekanismsun:supernova_pressurized_tube',
    'mekanismsun:supernova_logistical_transporter',
    'mekanismsun:supernova_thermodynamic_conductor',
    ]
    for (const output of removedOutputs) {
        event.remove({ output: output })
    }
})
