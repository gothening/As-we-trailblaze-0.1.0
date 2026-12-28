
// Migrated from data/mekanism/recipe/enriching/ice_shard_or_to_ice_shards.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:enriching/ice_shard_or_to_ice_shards' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:mod_loaded",
                "modid": "mekanism"
            }
        ],
        "type": "mekanism:enriching",
        "input": {
            "tag": "c:ores/ice_shard",
            "count": 1
        },
        "output": {
            "count": 4,
            "id": "ad_astra:ice_shard"
        }
    }).id('mekanism:enriching/ice_shard_or_to_ice_shards')
})

// Migrated from data/mekanism/recipe/enriching/neutron_ingot.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:enriching/neutron_ingot' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:mod_loaded",
                "modid": "mekanism"
            }
        ],
        "type": "mekanism:enriching",
        "input": {
            "item": "avaritia_integration:neutron_dust",
            "count": 4
        },
        "output": {
            "id": "avaritia:neutron_ingot"
        }
    }).id('mekanism:enriching/neutron_ingot')
})

// Migrated from data/mekanism/recipe/enriching/enriched/neutron.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:enriching/enriched/neutron' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:mod_loaded",
                "modid": "mekanism"
            }
        ],
        "type": "mekanism:enriching",
        "input": {
            "tag": "c:dusts/neutronium",
            "count": 1
        },
        "output": {
            "id": "avaritia_integration:enriched_neutron"
        }
    }).id('mekanism:enriching/enriched/neutron')
})


// Ethene line: 1x create:pulp -> 1x create:cardboard.
ServerEvents.recipes(event => {
    event.custom({
        type: 'mekanism:enriching',
        input: {
            count: 1,
            item: 'create:pulp'
        },
        output: {
            count: 1,
            id: 'create:cardboard'
        }
    }).id('kubejs:cardboard_from_pulp')
})

ServerEvents.recipes(event => {
    event.custom({
        type: 'mekanism:enriching',
        input: {
            count: 1,
            item: 'elementarium:manganese_dust'
        },
        output: {
            count: 2,
            id: 'chemlib:manganese_oxide_dust'
        }
    }).id('kubejs:manganese_oxide_dust_from_manganese_dust_enriching')
})

// 2026-12-08 修复：原配方 input 多包一层 ingredient，按原 ID 重建
ServerEvents.recipes(event => {
    event.custom({
        type: 'mekanism:enriching',
        input: { count: 1, tag: 'c:dusts/infinity' },
        output: { count: 1, id: 'avaritia_integration:enriched_infinity' }
    }).id('mekanism:enriching/enriched/infinity')
})

// 铀黄饼改由富集仓从晶体铀加工，原 processing/uranium/yellow_cake_uranium 已在 01_remove 删除。
ServerEvents.recipes(event => {
    event.custom({
        type: 'mekanism:enriching',
        input: {
            count: 1,
            item: 'mekanism:crystal_uranium'
        },
        output: {
            count: 2,
            id: 'mekanism:yellow_cake_uranium'
        }
    }).id('kubejs:enriching/yellow_cake_uranium_from_crystal_uranium')
})
