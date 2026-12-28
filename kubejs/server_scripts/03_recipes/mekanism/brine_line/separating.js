// Mekanism electrolytic separator recipes.
// welt_tech chemicals come from startup_scripts/brine_line.js; registrations require a full restart.
ServerEvents.recipes(event => {
    // Vanilla brine separation is replaced by the two welt_tech routes below.
    event.remove({ id: 'mekanism:separator/brine' })

    // Electrolytic Separator: 10 mB molten sodium chloride -> sodium + chlorine.
    event.custom({
        type: 'mekanism:separating',
        input: { amount: 10, fluid: 'welt_tech:molten_sodium_chloride' },
        left_chemical_output: { amount: 1, id: 'mekanism:sodium' },
        right_chemical_output: { amount: 1, id: 'mekanism:chlorine' }
    }).id('brineline:molten_salt_electrolysis')

    // Electrolytic Separator: 10 mB #c:brine -> sodium hydroxide + chlorine.
    event.custom({
        type: 'mekanism:separating',
        input: { amount: 10, tag: 'c:brine' },
        left_chemical_output: { amount: 1, id: 'welt_tech:sodium_hydroxide' },
        right_chemical_output: { amount: 1, id: 'mekanism:chlorine' }
    }).id('brineline:brine_electrolysis')
})
