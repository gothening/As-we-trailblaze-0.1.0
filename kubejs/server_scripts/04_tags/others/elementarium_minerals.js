ServerEvents.tags('item', event => {
    var minerals = [
        ['spodumene', 'lithium', 'spodumene_ore'],
        ['beryl', 'beryllium', 'beryl_ore'],
        ['borax', 'boron', 'borax_ore'],
        ['graphite', 'carbon', 'graphite_ore'],
        ['niter', 'nitrogen', 'niter_ore'],
        ['fluorite', 'fluorine', 'fluorite_ore'],
        ['halite', 'sodium', 'halite_ore'],
        ['magnesite', 'magnesium', 'magnesite_ore'],
        ['bauxite', 'aluminum', 'bauxite_ore'],
        ['quartz', 'silicon', 'quartz_ore'],
        ['apatite', 'phosphorus', 'apatite_ore'],
        ['sylvite', 'potassium', 'sylvite_ore'],
        ['calcite', 'calcium', 'calcite_ore'],
        ['rutile', 'titanium', 'rutile_ore'],
        ['vanadinite', 'vanadium', 'vanadinite_ore'],
        ['pyrolusite', 'manganese', 'pyrolusite_ore'],
        ['celestine', 'strontium', 'celestine_ore'],
        ['barite', 'barium', 'barite_ore'],
        ['lepidolite', 'rubidium', 'lepidolite_ore'],
        ['pollucite', 'cesium', 'pollucite_ore'],
        ['chromite', 'chromium', 'deepslate_chromite_ore'],
        ['thorianite', 'thorium', 'deepslate_thorianite_ore'],
        ['iridosmine', 'iridium', 'end_iridosmine_ore'],
    ]
    minerals.forEach(row => {
        event.remove('c:raw_materials/' + row[1], 'elementarium:raw_' + row[0])
        event.remove('c:ores/' + row[1], 'elementarium:' + row[2])
    })
    event.remove('c:raw_materials/iron', 'ultramarine:raw_hematite')
    event.remove('c:ores/iron', 'ultramarine:hematite_ore')
    event.remove('c:ores/iron', 'ultramarine:deepslate_hematite_ore')
})
