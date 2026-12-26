// Misc common material tags (aluminum unification, sandstone, vanilla copper/gold ores).
ServerEvents.tags('item', event => {
    event.add('c:sandstone/venus_sandstone', [
        'ad_astra:venus_sandstone'
    ])
    event.add('forge:sandstone/venus_sandstone', [
        'ad_astra:venus_sandstone'
    ])
    event.add('forge:ores/ice_shard', [
        'ad_astra:moon_ice_shard_ore',
        'ad_astra:mars_ice_shard_ore',
        'ad_astra:glacio_ice_shard_ore',
        'ad_astra:deepslate_ice_shard_ore'
    ])
    event.add('c:dusts/neutronium', [
        'avaritia_integration:neutron_dust'
    ])
    event.add('c:ingots/aluminum', 'elementarium:aluminum_ingot')
    event.add('forge:ingots/aluminum', 'elementarium:aluminum_ingot')
    event.add('c:sandstone/blocks', ['minecraft:sandstone', 'minecraft:chiseled_sandstone', 'minecraft:cut_sandstone', 'minecraft:smooth_sandstone'])
    event.add('c:ores/copper', ['minecraft:copper_ore', 'minecraft:deepslate_copper_ore'])
    event.add('c:ores/gold', ['minecraft:gold_ore', 'minecraft:deepslate_gold_ore'])
})
