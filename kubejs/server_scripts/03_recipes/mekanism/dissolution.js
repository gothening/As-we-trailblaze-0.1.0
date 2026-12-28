// Mekanism chemical dissolution recipes.
ServerEvents.recipes(event => {
// Paired removal: the old draconium dirty-slurry route is replaced by the dissolution recipes below.
event.remove({ id: 'moremekanismprocessing:processing/draconium/slurry/dirty/ore' })
// Paired removal: apatite gem sources (gem <-> dust, ore -> gem) are replaced by the netherrack dissolution below.
event.remove({ id: 'moremekanismprocessing:processing/apatite/dust/from_gem' })
event.remove({ id: 'moremekanismprocessing:processing/apatite/gem/from_dust' })
event.remove({ id: 'moremekanismprocessing:processing/apatite/gem/from_ore' })

    const acid = {
        amount: 100,
        chemical: 'mekanismelements:potassium_cyanide'
    }
    const netheriteAcid = {
        amount: 100,
        chemical: 'mekanismelements:netherite_acid'
    }

    const sohy = {
        amount: 100,
        chemical: 'welt_tech:sodium_hydroxide'
    }
    const waste = {
        amount: 100,
        chemical: 'welt_tech:spent_liquor'
    }
    const sulfuric = {
        amount: 100,
        chemical: 'mekanism:sulfuric_acid'
    }
    const recipes = [
        { id: 'uranium_from_ore', tag: 'c:ores/uranium', acid: acid, output: { amount: 1200, id: 'mekanism:dirty_uranium' } },
        { id: 'lithium_from_salt_ore', tag: 'c:ores/salt', acid: acid, output: { amount: 1200, id: 'moremekanismprocessing:dirty_lithium' } },
        { id: 'copper_from_ore', tag: 'c:ores/copper', acid: acid, output: { amount: 1200, id: 'mekanism:dirty_copper' } },
        { id: 'zinc_from_ore', tag: 'c:ores/zinc', acid: acid, output: { amount: 1200, id: 'moremekanismprocessing:dirty_zinc' } },
        { id: 'gold_from_ore', tag: 'c:ores/gold', acid: acid, output: { amount: 1600, id: 'mekanism:dirty_gold' } },
        { id: 'aluminum_from_ore', tag: 'c:ores/aluminum', acid: sohy, output: { amount: 1200, id: 'moremekanismprocessing:dirty_aluminum' } },
        { id: 'apatite_from_ore', item: 'minecraft:netherrack', acid: sohy, output: { amount: 1200, id: 'moremekanismprocessing:dirty_apatite' } },
        { id: 'acid_recycle', item: 'mekanism:dust_sulfur', acid: waste, output: { amount: 200, id: 'mekanism:sulfur_dioxide' } },
        { id: 'akanine_recycle', item: 'welt_tech:sodium', acid: waste, output: { amount: 200, id: 'welt_tech:sodium_hydroxide' } },
        { id: 'netherite_recycle', item: 'mekanism:dust_netherite', acid: waste, output: { amount: 200, id: 'mekanismelements:netherite_acid' } },
        { id: 'silver_from_ore', tag: 'c:ores/silver', acid: acid, output: { amount: 1600, id: 'moremekanismprocessing:dirty_silver' } }, 
        { id: 'naquadah_from_ore', tag: 'c:ores/naquadah', acid: acid, output: { amount: 1200, id: 'mekanism_extras:dirty_naquadah' } },
        { id: 'boron_from_sandstone', tag: 'c:sandstone/blocks', acid: acid, output: { amount: 200, id: 'moremekanismprocessing:dirty_boron' } },
        { id: 'boron_from_tuff', item: 'minecraft:tuff', acid: acid, output: { amount: 200, id: 'moremekanismprocessing:dirty_boron' } },
        { id: 'tungsten_from_granite', tag: 'chisel:carving/granite', acid: acid, output: { amount: 200, id: 'moremekanismprocessing:dirty_tungsten' } },
        { id: 'allthemodium_from_ore', tag: 'c:ores/allthemodium', acid: netheriteAcid, output: { amount: 1200, id: 'allthemodium:dirty_allthemodium' } },
        { id: 'vibranium_from_stone', item: 'allthemodium:ancient_stone', acid: netheriteAcid, output: { amount: 10, id: 'allthemodium:dirty_vibranium' } },
        { id: 'vibranium_from_ore', tag: 'c:ores/vibranium', acid: netheriteAcid, output: { amount: 1200, id: 'allthemodium:dirty_vibranium' } },
        { id: 'unobtainium_from_ore', tag: 'c:ores/unobtainium', acid: netheriteAcid, output: { amount: 1200, id: 'allthemodium:dirty_unobtainium' } },
        { id: 'draconium_from_ore', tag: 'c:ores/draconium', acid: netheriteAcid, output: { amount: 1200, id: 'moremekanismprocessing:dirty_draconium' } },
        { id: 'titanium_from_basalt', item: 'minecraft:basalt', acid: netheriteAcid, output: { amount: 50, id: 'moremekanismprocessing:dirty_titanium' } },
        { id: 'cobalt_from_ore', item: 'ultramarine:nether_cobalt_ore', acid: netheriteAcid, output: { amount: 1000, id: 'moremekanismprocessing:dirty_cobalt' } },
        { id: 'hydrofluoric_acid_from_raw_fluorite', item: 'elementarium:raw_fluorite', acid: sulfuric, output: { amount: 200, id: 'mekanism:hydrofluoric_acid' } }

    ]

    for (const recipe of recipes) {
        event.custom({
            type: 'mekanism:dissolution',
            chemical_input: recipe.acid,
            item_input: recipe.tag
                ? { count: 1, tag: recipe.tag }
                : { count: 1, item: recipe.item },
            output: recipe.output,
            per_tick_usage: false
        }).id('kubejs:dissolution/' + recipe.id)
    }
})

// Mekanism chemical dissolution recipes: dyes -> dye chemicals via sodium hydroxide.
ServerEvents.recipes(event => {
    const sohy = {
        amount: 10,
        chemical: 'welt_tech:sodium_hydroxide'
    }

    const colors = [
        'white', 'orange', 'magenta', 'light_blue',
        'yellow', 'lime', 'pink', 'gray',
        'light_gray', 'cyan', 'purple', 'blue',
        'brown', 'green', 'red', 'black'
    ]

    for (const color of colors) {
        event.custom({
            type: 'mekanism:dissolution',
            chemical_input: sohy,
            item_input: { count: 1, tag: 'c:dyes/' + color },
            output: { amount: 512, id: 'mekanism:' + color },
            per_tick_usage: false
        }).id('kubejs:dissolution/dye_' + color)
    }
})