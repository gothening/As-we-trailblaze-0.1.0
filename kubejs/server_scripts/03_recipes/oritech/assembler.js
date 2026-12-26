ServerEvents.recipes(event => {
    event.custom({
        type: 'oritech:assembler',
        ingredients: [
            { tag: 'c:plates/plastic' },
            { tag: 'c:ingots/electrum' },
            { item: 'chemlib:manganese_oxide_dust' },
            { tag: 'c:ingots/steel' }
        ],
        results: [{ count: 1, id: 'oritech:basic_battery' }],
        time: 48
    }).id('welt_tech:oritech/assembler/manganese_oxide_battery')

    event.custom({
        type: 'oritech:assembler',
        ingredients: [
            { tag: 'c:glass_blocks' },
            { tag: 'c:glass_blocks' },
            { item: 'chemlib:strontium_carbonate_dust' },
            { tag: 'oritech:plating' }
        ],
        results: [{ count: 2, id: 'oritech:industrial_glass_block' }],
        time: 120
    }).id('welt_tech:oritech/assembler/strontium_industrial_glass')
})
