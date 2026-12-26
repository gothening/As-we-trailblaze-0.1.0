ServerEvents.recipes(event => {
    event.remove({ id: 'oritech:silicon_blockblock' })
    event.remove({ id: 'oritech:silicon_blockblockinv' })
    event.remove({ output: 'elementarium:silicon_ingot' })
    event.remove({ output: 'elementarium:silicon_block' })
})
