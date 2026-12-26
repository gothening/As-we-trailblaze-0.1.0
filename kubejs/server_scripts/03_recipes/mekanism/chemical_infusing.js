// Mekanism chemical infuser recipes (includes the paired EnderIO fermenting removal).
ServerEvents.recipes(event => {
    // Remove the old EnderIO fermentation recipe producing rocket fuel fluid.
    event.remove({
        id: 'enderio:fermenting/fluid_rocket_fuel_still'
    })

    // Produce the rocket fuel chemical in Mekanism's Chemical Infuser.
    event.custom({
        type: 'mekanism:chemical_infusing',
        left_input: {
            amount: 1,
            chemical: 'mekanism_extras:rich_naquadah_fuel'
        },
        right_input: {
            amount: 1,
            chemical: 'mekanismelements:methane'
        },
        output: {
            amount: 1,
            id: 'enderio:fluid_rocket_fuel_still'
        }
    }).id('kubejs:chemical_infusing/rocket_fuel')
})
