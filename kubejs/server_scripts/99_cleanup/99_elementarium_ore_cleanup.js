ServerEvents.recipes(event => {
    const ores = [
        'spodumene_ore',
        'beryl_ore',
        'borax_ore',
        'graphite_ore',
        'niter_ore',
        'fluorite_ore',
        'halite_ore',
        'magnesite_ore',
        'bauxite_ore',
        'quartz_ore',
        'apatite_ore',
        'sylvite_ore',
        'calcite_ore',
        'rutile_ore',
        'vanadinite_ore',
        'pyrolusite_ore',
        'celestine_ore',
        'barite_ore',
        'lepidolite_ore',
        'pollucite_ore',
        'deepslate_chromite_ore',
        'deepslate_thorianite_ore',
        'end_iridosmine_ore',
    ]
    ores.forEach(ore => {
        event.remove({ id: 'elementarium:' + ore + '_smelting' })
        event.remove({ id: 'elementarium:' + ore + '_blasting' })
    })
})
