ServerEvents.recipes(event => {
    const removedIds = [
    'oneiricconcept:oaklog_1',
    'oneiricconcept:iron_1',
    'oneiricconcept:gold_1',
    'oneiricconcept:leather_1',
    'oneiricconcept:gunpowder_1',
    'oneiricconcept:diamond_1',
    // s_2 sausage chain: 5 recipes producing them, 2 converting tuffing into
    // bone meal, and the JEED effect-provider recipe (custom provider list, so
    // the input filter below does not reliably match it).
    'oneiricconcept:s_2tuffing_1',
    'oneiricconcept:s_2ausage_recipes_1',
    'oneiricconcept:s_2ausage_recipes_2',
    'oneiricconcept:s_2moke_sausage_1',
    'oneiricconcept:s_2moke_sausage_2',
    'oneiricconcept:bone_meal_1',
    'oneiricconcept:bonemeeal',
    'oneiricconcept:b_2effect_1',
    'oneiricconcept:oneiricshard_3',
    ]
    for (const id of removedIds) {
        event.remove({ id: id })
    }

    const disabledFoods = [
    'oneiricconcept:s_2tuffing',
    'oneiricconcept:s_2ausage',
    'oneiricconcept:s_2moke_sausage',
    ]
    for (const id of disabledFoods) {
        event.remove({ output: id })
        event.remove({ input: id })
    }
})
