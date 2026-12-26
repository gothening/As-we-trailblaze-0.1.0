// Hide removed Chicken Roost, ProjectE, and Ad Astra null-fluid bucket items from JEI/EMI.
RecipeViewerEvents.removeEntriesCompletely('item', event => {
    const removedItems = [
        'chicken_roost:c_blood',
        'chicken_roost:c_manasteel',
        'chicken_roost:c_blitz',
        'chicken_roost:c_amethystbronze',
        'chicken_roost:c_hepatizon',
        'chicken_roost:c_rosegold',
        'chicken_roost:c_slimesteel',
        'chicken_roost:c_yellorium',
        'chicken_roost:c_manyullyn',
        'chicken_roost:c_constantan',
        'chicken_roost:c_saltpeter',
        'projecte:tome',
        'projecte:transmutation_tablet',
        'projecte:transmutation_table',
        'ad_astra:cryo_fuel_bucket',
        'chicken_roost:c_richslag',
        'chicken_roost:c_voidcrystal',
        'chicken_roost:c_graphite',
        'chicken_roost:c_rubber',
        'chicken_roost:c_restoniacrystal',
        'chicken_roost:c_paliscrystal',
        'chicken_roost:c_niter',
        'chicken_roost:c_coke',
        'chicken_roost:c_tar',
        'chicken_roost:c_apatite',
        'chicken_roost:c_bitumen',
        'projecte:high_covalence_dust',
        'projecte:medium_covalence_dust',
        'projecte:low_covalence_dust',
        'projecte:condenser_mk2',
        'projecte:divining_rod_1',
        'projecte:divining_rod_2',
        'projecte:divining_rod_3',
        'projecte:iron_band',
        'chicken_roost:c_basalz',
        'chicken_roost:c_manainfused',
        'chicken_roost:c_moonstone',
        'chicken_roost:c_stoneburnt',
        'chicken_roost:c_lunarreactivedust',
        'chicken_roost:c_diamantinecrystal',
        'chicken_roost:c_cyanite',
        'chicken_roost:c_magicalwood',
        'chicken_roost:c_redstonecrystal',
        'chicken_roost:c_blutonium',
        'chicken_roost:c_elementium',
        'chicken_roost:c_knightslime',
        'chicken_roost:c_terrasteel',
        'chicken_roost:c_quartzenrichediron',
        'chicken_roost:c_livingwood',
        'chicken_roost:c_livingrock',
        'chicken_roost:c_nautilusshell',
        'chicken_roost:xmashat',
        'ad_astra:cryo_fuel_bucket'
    ]

    for (const id of removedItems) {
        try {
            event.remove(id)
        } catch (ignored) {
            // Skip IDs that are not registered in this pack.
        }
    }
})
