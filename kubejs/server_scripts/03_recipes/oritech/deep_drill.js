// Oritech deep drill ore mappings (remove -> add).
ServerEvents.recipes(event => {
    const replacements = [
        { node: 'coal', output: 'minecraft:coal_ore' },
        { node: 'copper', output: 'minecraft:copper_ore' },
        { node: 'diamond', output: 'minecraft:diamond_ore' },
        { node: 'gold', output: 'minecraft:gold_ore' },
        { node: 'iron', output: 'minecraft:iron_ore' },
        { node: 'lapis', output: 'minecraft:lapis_ore' },
        { node: 'nickel', output: 'oritech:nickel_ore' },
        { node: 'platinum', output: 'oritech:deepslate_platinum_ore' },
        { node: 'redstone', output: 'minecraft:redstone_ore' },
        { node: 'uranium', output: 'oritech:deepslate_uranium_ore' }
    ]

    for (const replacement of replacements) {
        event.remove({ id: 'oritech:deepdrill/' + replacement.node })

        event.custom({
            type: 'oritech:deep_drill',
            ingredients: [
                { item: 'oritech:resource_node_' + replacement.node }
            ],
            results: [
                { id: replacement.output, count: 1 }
            ],
            time: 1
        }).id('kubejs:oritech/deepdrill/' + replacement.node + '_ore')
    }
})
