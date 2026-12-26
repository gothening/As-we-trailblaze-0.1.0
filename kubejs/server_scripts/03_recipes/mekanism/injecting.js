
// Migrated from data/mekanism/recipe/injecting/amethyst_shard_from_fluix_crystal.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:injecting",
        "chemical_input": {
            "amount": 200,
            "chemical": "mekanism:hydrogen_chloride"
        },
        "item_input": {
            "count": 1,
            "item": "ae2:fluix_crystal"
        },
        "output": {
            "count": 1,
            "id": "minecraft:amethyst_shard"
        },
        "per_tick_usage": false
    }).id('mekanism:injecting/amethyst_shard_from_fluix_crystal')
})

// Migrated from data/mekanism/recipe/injecting/fluorite_from_ore.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:injecting",
        "chemical_input": {
            "amount": 200,
            "chemical": "mekanism:hydrogen_chloride"
        },
        "item_input": {
            "count": 1,
            "tag": "c:ores/fluorite"
        },
        "output": {
            "count": 4,
            "id": "mekanism:fluorite_gem"
        },
        "per_tick_usage": false
    }).id('mekanism:injecting/fluorite_from_ore')
})

// 精炼黑曜石粉改走化学注入室，替代已删除的冶金灌注配方 processing/refined_obsidian/dust/from_obsidian_dust。
ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:injecting",
        "chemical_input": {
            "amount": 40,
            "chemical": "mekanism:sodium"
        },
        "item_input": {
            "count": 1,
            "item": "mekanism:dust_obsidian"
        },
        "output": {
            "count": 1,
            "id": "mekanism:dust_refined_obsidian"
        },
        "per_tick_usage": false
    }).id('kubejs:injecting/refined_obsidian_dust_from_obsidian_dust')
})

ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:injecting",
        "chemical_input": {
            "amount": 200,
            "chemical": "mekanismelements:compressed_air"
        },
        "item_input": {
            "count": 1,
            "item": "minecraft:wind_charge"
        },
        "output": {
            "count": 4,
            "id": "minecraft:wind_charge"
        },
        "per_tick_usage": false
    }).id('kubejs:injecting/wind_charge_from_compressed_air')
})

ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:injecting",
        "chemical_input": {
            "amount": 10,
            "chemical": "mekanismelements:californium"
        },
        "item_input": {
            "count": 1,
            "item": "mekanism:hdpe_pellet"
        },
        "output": {
            "count": 1,
            "id": 'mekanismelements:pellet_neutron_source'
        },
        "per_tick_usage": false
    }).id('kubejs:injecting/pellet_neutron_source')
})