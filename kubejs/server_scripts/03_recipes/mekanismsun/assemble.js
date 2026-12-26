// MekanismSun assembler recipes (remove -> add).
ServerEvents.recipes(event => {
event.remove({ id: 'mekanismsun:assemble/supernova_control_circuit' })
event.remove({ output: 'mekanismsun:supernova_control_circuit' })

    // Assembler: 1x infinite control circuit (c:circuits/infinite) + 4x supernova alloy
    // + 200 mB helium -> 1x supernova control circuit.
    event.custom({
        type: 'mekanismsun:assemble',
        main_input: {
            item: 'avaritia_integration:neutron_control_circuit'
        },
        extra_input: {
            count: 4,
            item: 'mekanismsun:supernova_alloy'
        },
        chemical_input: {
            amount: 2000,
            chemical: 'mekanismelements:helium'
        },
        output: {
            count: 1,
            id: 'mekanismsun:supernova_control_circuit'
        }
    }).id('kubejs:supernova_control_circuit_from_infinite_multiversal_circuit')
})
