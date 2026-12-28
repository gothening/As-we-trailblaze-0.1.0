// Mekanism pressurized reaction chamber recipes.
ServerEvents.recipes(event => {
    // Pressurized Reaction Chamber: 1x minecraft:blaze_powder + 16 mB polonium + 100 mB water -> 1x ghast tear.
    // Mekanism PRC recipes support an item output plus a chemical output, not a fluid output.
    // No ghast tear chemical is registered in this pack, so the requested substance is produced as the vanilla item.
    event.custom({
        type: 'mekanism:reaction',
        item_input: {
            count: 1,
            item: 'minecraft:blaze_powder'
        },
        fluid_input: {
            amount: 100,
            tag: 'minecraft:water'
        },
        chemical_input: {
            amount: 16,
            chemical: 'mekanism:polonium'
        },
        item_output: {
            count: 1,
            id: 'minecraft:ghast_tear'
        },
        duration: 100
    }).id('kubejs:ghast_tear_from_blaze_powder')



    event.custom({
    type: 'mekanism:reaction',

    item_input: {
        count: 1,
        item: 'projecte:dark_matter'
    },

    fluid_input: {
        amount: 2500,
        fluid: 'mekanism:hydrogen'
    },

    chemical_input: {
        amount: 7500,
        chemical: 'mekanismelements:superheated_helium'
    },

    item_output: {
        count: 1,
        id: 'projecte:red_matter'
    },

    duration: 100
    }).id('kubejs:redmatter')


    // Pressurized Reaction Chamber: 1x sculk + 100 mB water + 100 mB ethene -> 100 mB bioethanol chemical.
    event.custom({
        type: 'mekanism:reaction',
        item_input: {
            count: 1,
            item: 'minecraft:sculk'
        },
        fluid_input: {
            amount: 100,
            tag: 'minecraft:water'
        },
        chemical_input: {
            amount: 100,
            chemical: 'mekanism:ethene'
        },
        chemical_output: {
            amount: 100,
            id: 'mekanismgenerators:bioethanol'
        },
        duration: 100
    }).id('kubejs:bioethanol_from_ethene_water_and_sculk')


    // Pressurized Reaction Chamber: 1x copper ingot + 100 mB yttrium + 100 mB oxygen -> 1x oritech superconductor.
    event.custom({
        type: 'mekanism:reaction',
        item_input: {
            count: 1,
            item: 'minecraft:copper_ingot'
        },
        fluid_input: {
            amount: 100,
            fluid: 'mekanismelements:yttrium'
        },
        chemical_input: {
            amount: 100,
            chemical: 'mekanism:oxygen'
        },
        item_output: {
            count: 1,
            id: 'oritech:superconductor'
        },
        duration: 100
    }).id('kubejs:superconductor_from_yttrium_and_oxygen')
})

// Migrated from data/mekanism/recipe/reaction/certus_quartz_from_raw_silicon.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:reaction",
        "item_input": {
            "count": 1,
            "item": "oritech:raw_silicon"
        },
        "fluid_input": {
            "amount": 100,
            "fluid": "minecraft:lava"
        },
        "chemical_input": {
            "amount": 100,
            "chemical": "mekanism:oxygen"
        },
        "item_output": {
            "count": 1,
            "id": "ae2:certus_quartz_crystal"
        },
        "duration": 100
    }).id('mekanism:reaction/certus_quartz_from_raw_silicon')
})


ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:reaction",
        "item_input": {
            "count": 1,
            "item": 'ae2:certus_quartz_dust'
        },
        "fluid_input": {
            "amount": 10,
            "fluid": "minecraft:lava"
        },
        "chemical_input": {
            "amount": 30,
            "chemical": "welt_tech:sodium_hydroxide"
        },
        "item_output": {
            "count": 2,
            "id": 'ae2:quartz_glass'
        },
        "duration": 100
    }).id('mekanism:reaction/sohy_in_quartz_glass')
})

ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:reaction",
        "item_input": {
            "count": 1,
            "item": 'minecraft:sand'
        },
        "fluid_input": {
            "amount": 10,
            "fluid": "minecraft:lava"
        },
        "chemical_input": {
            "amount": 30,
            "chemical": "welt_tech:sodium_hydroxide"
        },
        "item_output": {
            "count": 2,
            "id": 'minecraft:glass'
        },
        "duration": 100
    }).id('mekanism:reaction/sohy_in_glass')
})

ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:reaction",
        "item_input": {
            "count": 1,
            "tag": 'minecraft:logs'
        },
        "fluid_input": {
            "amount": 100,
            "fluid": "minecraft:water"
        },
        "chemical_input": {
            "amount": 20,
            "chemical": "welt_tech:sodium_hydroxide"
        },
        "item_output": {
            "count": 4,
            "id": 'minecraft:paper'
        },
        "duration": 100
    }).id('mekanism:reaction/paper_making')
})



ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:reaction",
        "item_input": {
            "count": 1,
            "item": 'minecraft:leather'
        },
        "fluid_input": {
            "amount": 100,
            "fluid": "minecraft:water"
        },
        "chemical_input": {
            "amount": 20,
            "chemical": "welt_tech:sodium_hydroxide"
        },
        "item_output": {
            "count": 4,
            "id": 'minecraft:string'
        },
        "duration": 100
    }).id('mekanism:reaction/fibre_making')
})

ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:reaction",
        "item_input": {
            "count": 1,
            "item": 'naturalist:fat'
        },
        "fluid_input": {
            "amount": 100,
            "fluid": "minecraft:water"
        },
        "chemical_input": {
            "amount": 20,
            "chemical": "welt_tech:sodium_hydroxide"
        },
        "item_output": {
            "count": 1,
            "id": 'welt_tech:bleach'
        },
        "duration": 100
    }).id('mekanism:reaction/bleach_making')
})




ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:reaction",
        "item_input": {
            "count": 1,
            "tag": 'minecraft:meat'
        },
        "fluid_input": {
            "amount": 100,
            "fluid": "minecraft:water"
        },
        "chemical_input": {
            "amount": 100,
            "chemical": "welt_tech:sodium_hydroxide"
        },
        "item_output": {
            "count": 10,
            "id": 'mekanism:bio_fuel'
        },
        "duration": 100
    }).id('mekanism:reaction/bio_fuel_making')
})


// Ethene line: 1x chemlib:aluminum_oxide_dust + 50 mB chemlib:ethanol_fluid + 200 mB water vapor
// -> 1x elementarium:aluminum_dust + 250 mB ethene.
ServerEvents.recipes(event => {
    event.custom({
        type: 'mekanism:reaction',
        item_input: {
            count: 1,
            item: 'chemlib:aluminum_oxide_dust'
        },
        fluid_input: {
            amount: 50,
            fluid: 'chemlib:ethanol_fluid'
        },
        chemical_input: {
            amount: 200,
            chemical: 'mekanism:water_vapor'
        },
        item_output: {
            count: 1,
            id: 'elementarium:aluminum_dust'
        },
        chemical_output: {
            amount: 250,
            id: 'mekanism:ethene'
        },
        duration: 100
    }).id('kubejs:ethene_from_aluminum_oxide')

    // Ethene line: 1x sapling + 100 mB water + 10 mB sulfur dioxide -> 1x create:pulp.
    event.custom({
        type: 'mekanism:reaction',
        item_input: {
            count: 1,
            tag: 'minecraft:saplings'
        },
        fluid_input: {
            amount: 100,
            tag: 'minecraft:water'
        },
        chemical_input: {
            amount: 10,
            chemical: 'mekanism:sulfur_dioxide'
        },
        item_output: {
            count: 1,
            id: 'create:pulp'
        },
        duration: 100
    }).id('kubejs:pulp_from_saplings')
})


// Apatite line: 1x apatite dust + 20 mB liquid potassium chloride + 20 mB ammonium nitrate
// -> 8x jinkela. The PRC has one fluid tank and one chemical tank, so KCl is the fluid input
// and ammonium nitrate the chemical input (mekanismelements registers both as fluid and chemical).
ServerEvents.recipes(event => {
    event.custom({
        type: 'mekanism:reaction',
        item_input: {
            count: 1,
            item: 'moremekanismprocessing:dust_apatite'
        },
        fluid_input: {
            amount: 20,
            fluid: 'mekanismelements:potassium_chloride'
        },
        chemical_input: {
            amount: 20,
            chemical: 'mekanismelements:ammonium_nitrate'
        },
        item_output: {
            count: 8,
            id: 'flavor_immersed_daily_argo:jinkela'
        },
        duration: 100
    }).id('kubejs:jinkela_from_apatite')
})


// PRC: 100 mB 硫酸 + 100 mB 乙烯 + 1x 钛粉 -> 1x 速度升级
ServerEvents.recipes(event => {
    event.custom({
        type: 'mekanism:reaction',
        item_input: {
            count: 1,
            tag: 'c:dusts/titanium'
        },
        fluid_input: {
            amount: 100,
            fluid: 'mekanism:ethene'
        },
        chemical_input: {
            amount: 100,
            chemical: 'mekanism:sulfuric_acid'
        },
        item_output: {
            count: 1,
            id: 'mekanism:upgrade_speed'
        },
        duration: 100
    }).id('kubejs:reaction/speed_upgrade_from_sulfuric_acid_ethene_titanium')
})
// mekanism_extras:reaction/molten_thermonuclear_gasification/molten_thermonuclear — lava → sheol fire
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism_extras:reaction/molten_thermonuclear_gasification/molten_thermonuclear' })
    event.custom({
        type: 'mekanism:reaction',
        duration: 900,
        energyRequired: 1000,
        fluid_input: {
            amount: 500,
            fluid: 'oritech:still_sheol_fire'
        },
        chemical_input: {
            amount: 500,
            chemical: 'mekanism:superheated_sodium'
        },
        item_input: {
            count: 1,
            tag: 'c:ingots/netherite'
        },
        chemical_output: {
            amount: 240,
            id: 'mekanism_extras:molten_thermonuclear'
        }
    }).id('mekanism_extras:reaction/molten_thermonuclear_gasification/molten_thermonuclear')
})
const ptStates = ['pt_4', 'pt_3', 'pt_2', 'pt_1', 'pt_spent']
ServerEvents.recipes(event => {
  const pt = i => 'welt_tech:' + ptStates[i]
  function prc(name, input, fluid, mb, chemical, amount, output, count, gas, qty) {
    const data = {
      type: 'mekanism:reaction',
      item_input: { item: input, count: 1 },
      fluid_input: { fluid: fluid, amount: mb },
      chemical_input: { chemical: chemical, amount: amount },
      item_output: { id: output, count: count },
      duration: 100
    }
    if (gas) data.chemical_output = { id: gas, amount: qty }
    event.custom(data).id('welt_tech:reaction/pt_' + name)
  }
  prc('activate', 'oritech:platinum_ingot', 'minecraft:water', 100,
    'mekanismelements:aqua_regia', 25, pt(0), 1)
  for (let i = 0; i < 4; i++) {
    prc('acid_' + (4 - i), pt(i), 'mekanismelements:nitrogen_dioxide', 600,
      'mekanism:water_vapor', 200, pt(i + 1), 1, 'mekanismelements:nitric_acid', 625)
  }
  prc('recover', pt(4), 'minecraft:water', 100,
    'mekanismelements:aqua_regia', 25, 'oritech:platinum_nugget', 8,
    'welt_tech:spent_liquor', 100)
})
