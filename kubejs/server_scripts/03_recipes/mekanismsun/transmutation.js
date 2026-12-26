// MekanismSun transmutation recipes.
ServerEvents.recipes(event => {
// Paired removal: the old chaos shard transmutation is replaced by the chaotic echo shard route below.
event.remove({ id: 'mekanismsun:transmutation/chaos_shard' })

    const transmutations = [
        { id: 'osmium_to_ruthenium', input: 'chemlib:osmium', output: 'chemlib:ruthenium' },
        { id: 'iridium_to_rhodium', input: 'chemlib:iridium', output: 'chemlib:rhodium' },
        { id: 'platinum_to_palladium', input: 'chemlib:platinum', output: 'chemlib:palladium' },
        { id: 'xenon_to_krypton', input: 'chemlib:xenon', output: 'chemlib:krypton' },
        { id: 'krypton_to_argon', input: 'chemlib:krypton', output: 'chemlib:argon' },
        { id: 'windstick', input: 'enderio:nutritious_stick', output: 'minecraft:breeze_rod' },
        { id: 'uumatter', input: 'mekanism:pellet_antimatter', output: 'mekmm:uu_matter' },
        { id: 'fengraoniewu', input: 'minecraft:zombie_spawn_egg', output: 'primogemcraft:abundance_blight_zombie_spawn_egg' },
        { id: 'chaotic', input: 'minecraft:echo_shard', output: 'draconicevolution:small_chaos_frag' },
        { id: 'ysjsj', input: 'primogemcraft:genesis_crystal', output: 'primogemcraft:otherworld_crystal' }
    ]

    for (const recipe of transmutations) {
        event.custom({
            type: 'mekanismsun:transmutation',
            input: {
                count: 1,
                item: recipe.input
            },
            output: {
                count: 1,
                id: recipe.output
            }
        }).id('kubejs:transmutation/' + recipe.id)
    }
})
