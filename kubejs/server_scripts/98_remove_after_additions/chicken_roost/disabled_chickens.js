// Remove the disabled Chicken Roost chickens and every recipe that produces,
// consumes, breeds, copies, eggs, trains, or extracts souls from them.
// The zz_ prefix keeps this file after the other Roost scripts in the load
// order so their recipes are swept as well.
ServerEvents.recipes(event => {
    const removedChickens = [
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
        'chicken_roost:c_invar',
        'chicken_roost:c_signalum',
        'chicken_roost:c_lumium',
        'chicken_roost:c_enderium',
        'chicken_roost:c_saltpeter',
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
        'chicken_roost:xmashat'
    ]

    for (const chicken of removedChickens) {
        event.remove({ output: chicken })
        event.remove({ input: chicken })
    }

    // Roost recipes keep their item references in custom fields, so the
    // output/input filters above cannot see every one of them. Sweep the raw
    // JSON of every Roost recipe type for the disabled chicken IDs instead.
    const roostRecipeTypes = [
        'chicken_roost:basic_breeding',
        'chicken_roost:roost_output',
        'chicken_roost:throwegg',
        'chicken_roost:trainer_output',
        'chicken_roost:soul_extraction'
    ]
    const quotedChickenIds = removedChickens.map(id => '"' + id + '"')
    let sweptRecipes = 0

    for (const type of roostRecipeTypes) {
        event.findRecipes({ type: type }).forEach(recipe => {
            if (recipe.removed || !recipe.json) {
                return
            }
            const raw = recipe.json.toString()
            if (quotedChickenIds.some(quoted => raw.includes(quoted))) {
                recipe.remove()
                sweptRecipes++
            }
        })
    }

    console.info('[Gothening] Enforced ' + removedChickens.length + ' disabled Chicken Roost item removals; removed ' + sweptRecipes + ' Chicken Roost recipes through the raw JSON sweep.')
})
