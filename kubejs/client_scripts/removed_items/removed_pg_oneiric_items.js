// Hide the disabled PrimogemCraft / Oneiricconcept items and the star-rail pass from JEI/EMI.
RecipeViewerEvents.removeEntriesCompletely('item', event => {
    const removedItems = [
        'oneiricconcept:primogemstormglass',
        'primogemcraft:firearm_fragment',
        'oneiricconcept:primogemcraftwiki',
        'primogemcraft:star_rail_special_pass',
        'oneiricconcept:boom_blossoms_cryo',
        'oneiricconcept:boom_blossoms_dendro',
        'oneiricconcept:boom_blossoms_electro',
        'oneiricconcept:boom_blossoms_hydro',
        'oneiricconcept:hydro_metal',
        'oneiricconcept:anemo_metal',
        'oneiricconcept:cryo_metal',
        'oneiricconcept:geo_metal',
        'oneiricconcept:trashmetal',
        'primogemcraft:unfettered_metal_block',
        'primogemcraft:sturdy_metal_block',
        'primogemcraft:eternal_metal_block',
        'primogemcraft:dendro_core_planks',
        'oneiricconcept:pyro_boomyam',
        'oneiricconcept:cryo_boomyam',
        'oneiricconcept:dendro_boomyam',
        'oneiricconcept:electro_boomyam',
        'oneiricconcept:hydro_boomyam',
        'primogemcraft:wisdom_metal_block',
        'primogemcraft:justice_metal_block',
        'primogemcraft:burning_wish_metal_block',
        'primogemcraft:dendro_core_planks_slab',
        'primogemcraft:dendro_core_planks_fence_gate',
        'primogemcraft:dendro_core_planks_pressure_plate',
        'primogemcraft:dendro_core_planks_button',
        'primogemcraft:otherworld_log_slab',
        'primogemcraft:compassion_metal_block',
        'oneiricconcept:boom_blossoms_pyro',
        'allthemodium:unobtainium_vibranium_alloy_dust',
        'allthemodium:vibranium_allthemodium_alloy_dust',
        'allthemodium:unobtainium_allthemodium_alloy_dust',
        'allthemodium:unobtainium_allthemodium_alloy_ingot',
        'allthemodium:unobtainium_vibranium_alloy_ingot',
        'allthemodium:vibranium_allthemodium_alloy_ingot',
        'thetitansneo:chromium_ore',
        'thetitansneo:chromium_ingot'
    ]

    for (const id of removedItems) {
        event.remove(id)
    }
})
