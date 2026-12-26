
// Migrated from data/mekanism/recipe/compresser/aluminum.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/aluminum' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:not",
                "value": {
                    "type": "neoforge:tag_empty",
                    "tag": "c:ingots/aluminum"
                }
            }
        ],
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/aluminum",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:aluminum"
            }
        }
    }).id('mekanism:compresser/aluminum')
})

// Migrated from data/mekanism/recipe/compresser/amethyst_shard.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/amethyst_shard' })
    event.custom({
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:gems/amethyst",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:amethyst_shard"
            }
        }
    }).id('mekanism:compresser/amethyst_shard')
})

// Migrated from data/mekanism/recipe/compresser/blue_ice.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/blue_ice' })
    event.custom({
        "type": "avaritia_integration:compressor",
        "input": {
            "item": "minecraft:blue_ice",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:blue_ice"
            }
        }
    }).id('mekanism:compresser/blue_ice')
})

// Migrated from data/mekanism/recipe/compresser/bronze.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/bronze' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:not",
                "value": {
                    "type": "neoforge:tag_empty",
                    "tag": "c:ingots/bronze"
                }
            }
        ],
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/bronze",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:bronze"
            }
        }
    }).id('mekanism:compresser/bronze')
})

// Migrated from data/mekanism/recipe/compresser/coal.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/coal' })
    event.custom({
        "type": "avaritia_integration:compressor",
        "input": {
            "item": "minecraft:coal",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:coal"
            }
        }
    }).id('mekanism:compresser/coal')
})

// Migrated from data/mekanism/recipe/compresser/copper.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/copper' })
    event.custom({
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/copper",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:copper"
            }
        }
    }).id('mekanism:compresser/copper')
})

// Migrated from data/mekanism/recipe/compresser/diamond.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/diamond' })
    event.custom({
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:gems/diamond",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:diamond"
            }
        }
    }).id('mekanism:compresser/diamond')
})

// Migrated from data/mekanism/recipe/compresser/electrum.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/electrum' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:not",
                "value": {
                    "type": "neoforge:tag_empty",
                    "tag": "c:ingots/electrum"
                }
            }
        ],
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/electrum",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:electrum"
            }
        }
    }).id('mekanism:compresser/electrum')
})

// Migrated from data/mekanism/recipe/compresser/emerald.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/emerald' })
    event.custom({
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:gems/emerald",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:emerald"
            }
        }
    }).id('mekanism:compresser/emerald')
})

// Migrated from data/mekanism/recipe/compresser/glowstone.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/glowstone' })
    event.custom({
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:dusts/glowstone",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:glowstone"
            }
        }
    }).id('mekanism:compresser/glowstone')
})

// Migrated from data/mekanism/recipe/compresser/gold.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/gold' })
    event.custom({
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/gold",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:gold"
            }
        }
    }).id('mekanism:compresser/gold')
})

// Migrated from data/mekanism/recipe/compresser/invar.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/invar' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:not",
                "value": {
                    "type": "neoforge:tag_empty",
                    "tag": "c:ingots/invar"
                }
            }
        ],
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/invar",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:invar"
            }
        }
    }).id('mekanism:compresser/invar')
})

// Migrated from data/mekanism/recipe/compresser/iron.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/iron' })
    event.custom({
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/iron",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:iron"
            }
        }
    }).id('mekanism:compresser/iron')
})

// Migrated from data/mekanism/recipe/compresser/lapis_lazuli.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/lapis_lazuli' })
    event.custom({
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:gems/lapis",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:lapis_lazuli"
            }
        }
    }).id('mekanism:compresser/lapis_lazuli')
})

// Migrated from data/mekanism/recipe/compresser/lead.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/lead' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:not",
                "value": {
                    "type": "neoforge:tag_empty",
                    "tag": "c:ingots/lead"
                }
            }
        ],
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/lead",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:lead"
            }
        }
    }).id('mekanism:compresser/lead')
})

// Migrated from data/mekanism/recipe/compresser/netherite.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/netherite' })
    event.custom({
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/netherite",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:netherite"
            }
        }
    }).id('mekanism:compresser/netherite')
})

// Migrated from data/mekanism/recipe/compresser/nickel.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/nickel' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:not",
                "value": {
                    "type": "neoforge:tag_empty",
                    "tag": "c:ingots/nickel"
                }
            }
        ],
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/nickel",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:nickel"
            }
        }
    }).id('mekanism:compresser/nickel')
})

// Migrated from data/mekanism/recipe/compresser/obsidian.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/obsidian' })
    event.custom({
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:obsidians/normal",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:obsidian"
            }
        }
    }).id('mekanism:compresser/obsidian')
})

// Migrated from data/mekanism/recipe/compresser/osmium.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/osmium' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:not",
                "value": {
                    "type": "neoforge:tag_empty",
                    "tag": "c:ingots/osmium"
                }
            }
        ],
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/osmium",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:osmium"
            }
        }
    }).id('mekanism:compresser/osmium')
})

// Migrated from data/mekanism/recipe/compresser/platinum.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/platinum' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:not",
                "value": {
                    "type": "neoforge:tag_empty",
                    "tag": "c:ingots/platinum"
                }
            }
        ],
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/platinum",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:platinum"
            }
        }
    }).id('mekanism:compresser/platinum')
})

// Migrated from data/mekanism/recipe/compresser/quartz.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/quartz' })
    event.custom({
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:gems/quartz",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:quartz"
            }
        }
    }).id('mekanism:compresser/quartz')
})

// Migrated from data/mekanism/recipe/compresser/redstone.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/redstone' })
    event.custom({
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:dusts/redstone",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:redstone"
            }
        }
    }).id('mekanism:compresser/redstone')
})

// Migrated from data/mekanism/recipe/compresser/refined_obsidian.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/refined_obsidian' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:not",
                "value": {
                    "type": "neoforge:tag_empty",
                    "tag": "c:ingots/refined_obsidian"
                }
            }
        ],
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/refined_obsidian",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:refined_obsidian"
            }
        }
    }).id('mekanism:compresser/refined_obsidian')
})

// Migrated from data/mekanism/recipe/compresser/silver.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/silver' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:not",
                "value": {
                    "type": "neoforge:tag_empty",
                    "tag": "c:ingots/silver"
                }
            }
        ],
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/silver",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:silver"
            }
        }
    }).id('mekanism:compresser/silver')
})

// Migrated from data/mekanism/recipe/compresser/steel.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/steel' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:not",
                "value": {
                    "type": "neoforge:tag_empty",
                    "tag": "c:ingots/steel"
                }
            }
        ],
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/steel",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:steel"
            }
        }
    }).id('mekanism:compresser/steel')
})

// Migrated from data/mekanism/recipe/compresser/tin.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/tin' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:not",
                "value": {
                    "type": "neoforge:tag_empty",
                    "tag": "c:ingots/tin"
                }
            }
        ],
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/tin",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:tin"
            }
        }
    }).id('mekanism:compresser/tin')
})

// Migrated from data/mekanism/recipe/compresser/uranium.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:compresser/uranium' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:not",
                "value": {
                    "type": "neoforge:tag_empty",
                    "tag": "c:ingots/uranium"
                }
            }
        ],
        "type": "avaritia_integration:compressor",
        "input": {
            "tag": "c:ingots/uranium",
            "count": 1000
        },
        "output": {
            "id": "avaritia:singularity",
            "components": {
                "avaritia:singularity_id": "avaritia:uranium"
            }
        }
    }).id('mekanism:compresser/uranium')
})
