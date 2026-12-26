// EnderIO vat fermenting recipes.
ServerEvents.recipes(event => {
    // Vat: 1000 mB liquid darkness + ender crystal powder + pulsating powder -> 100 mB dew of the void.
    // Vat reagents are item tags, so this uses the common dust tags that contain exactly
    // enderio:ender_crystal_powder (c:dusts/grains_of_the_end) and
    // enderio:pulsating_powder (c:dusts/grains_of_pizeallity). Both are consumed per craft,
    // matching EnderIO's own fermenting recipes.
    event.custom({
        type: 'enderio:vat_fermenting',
        input: {
            amount: 1000,
            fluid: 'enderio:fluid_liquid_darkness_still'
        },
        left_reagent: 'c:dusts/grains_of_the_end',
        right_reagent: 'c:dusts/grains_of_pizeallity',
        output: {
            amount: 100,
            id: 'enderio:fluid_dew_of_the_void_still'
        },
        ticks: 600
    }).id('kubejs:dew_of_the_void_from_liquid_darkness')
})
