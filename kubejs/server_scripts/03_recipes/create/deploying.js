
// Migrated from data/create/recipe/deploying/formulaic_assemblicator_from_crafting_table.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.custom({
        "type": "create:deploying",
        "ingredients": [
            {
                "item": "minecraft:crafting_table"
            },
            {
                "item": "mekanism:steel_casing"
            }
        ],
        "results": [
            {
                "id": "mekanism:formulaic_assemblicator"
            }
        ]
    }).id('create:deploying/formulaic_assemblicator_from_crafting_table')
})
