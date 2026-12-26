ServerEvents.recipes(event => {
    // Steel casing -> pressurized reaction chamber: 2x infused alloy, 1x dynamic tank, one 3-step sequence.
    event.custom({
        "type": "create:sequenced_assembly",
        "ingredient": {
            "item": "mekanism:steel_casing"
        },
        "transitional_item": {
            "id": "create:precision_mechanism"
        },
        "sequence": [
            {
                "type": "create:deploying",
                "ingredients": [
                    { "item": "create:precision_mechanism" },
                    { "item": "mekanism:alloy_infused" }
                ],
                "results": [ { "id": "create:precision_mechanism" } ]
            },
            {
                "type": "create:deploying",
                "ingredients": [
                    { "item": "create:precision_mechanism" },
                    { "item": "mekanism:alloy_infused" }
                ],
                "results": [ { "id": "create:precision_mechanism" } ]
            },
            {
                "type": "create:deploying",
                "ingredients": [
                    { "item": "create:precision_mechanism" },
                    { "item": "mekanism:dynamic_tank" }
                ],
                "results": [ { "id": "create:precision_mechanism" } ]
            }
        ],
        "results": [
            { "id": "mekanism:pressurized_reaction_chamber" }
        ],
        "loops": 1
    }).id('kubejs:sequenced_assembly/pressurized_reaction_chamber')
})
