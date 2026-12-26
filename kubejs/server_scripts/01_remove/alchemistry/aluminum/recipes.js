// Aluminum unification cleanup (cross-mod material chain).
ServerEvents.recipes(event => {
    const nonAllTheOresSmeltingIds = [
        'chemlib:aluminum_ingot_from_smelting_aluminum_dust',
        'chemlib:aluminum_ingot_from_blasting_aluminum_dust',
        'create:smelting/ingot_aluminum_compat_immersiveengineering',
        'create:blasting/ingot_aluminum_compat_immersiveengineering'
    ]

    for (const id of nonAllTheOresSmeltingIds) {
        event.remove({ id: id })
    }
})
