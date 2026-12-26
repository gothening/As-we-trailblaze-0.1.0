ServerEvents.recipes(event => {
    const removedIds = [
    'mekanismelements:centrifuging/helium',
    'mekanism:reaction/substrate/water_hydrogen',
    'mekanism:reaction/substrate/water_ethene',
    'mekanism:reaction/substrate/ethene_oxygen',
    'mekanismelements:oxidizing/methane',
    'mekanism:sps_casing',
    'mekanism:metallurgic_infusing/alloy/infused',
    // mekanism:bio is only obtainable through the Rotary Condensentrator from oritech:still_biofuel.
    'mekanism:oxidizing/bio/from_bio_fuel',
    'mekanism:oxidizing/bio/from_bio_fuel_block',
    'mekanism:chemical_conversion/bio/from_bio_fuel',
    'mekanism:chemical_conversion/bio/from_bio_fuel_block',
    // 精炼黑曜石粉改由化学注入室产线（见 03_recipes/mekanism/injecting.js）。
    'mekanism:processing/refined_obsidian/dust/from_obsidian_dust',
    'mekanism:enriching/conversion/quartz/to_item',
    // 铀黄饼改由富集仓从晶体铀加工（见 03_recipes/mekanism/enriching.js）。
    'mekanism:processing/uranium/yellow_cake_uranium',
    ]
    for (const id of removedIds) {
        event.remove({ id: id })
    }
})
