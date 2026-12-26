// Mekanism chemical conversion recipes.
ServerEvents.recipes(event => {
    // 1x avaritia star fuel -> 80 mB welt_tech:star_fuel infuse type.
    event.custom({
        type: 'mekanism:chemical_conversion',
        input: {
            item: 'avaritia:star_fuel'
        },
        output: {
            id: 'welt_tech:star_fuel',
            amount: 80
        }
    }).id('kubejs:star_fuel_from_avaritia_star_fuel')



    event.custom({
        type: 'mekanism:chemical_conversion',
        input: {
            item: 'chemlib:mercury_sulfide_dust'
        },
        output: {
            id: 'welt_tech:cinnabar',
            amount: 10
        }
    })
})


// 2026-12-08 修复：avaritia_integration 用的是 1.20 结构（input.ingredient / output.infuse_type），Mekanism 1.21 解析失败，按原 ID 重建
ServerEvents.recipes(event => {
    var ROWS = [
        ['mekanism:chemical_conversion/neutron/from_dust', 'c:dusts/neutronium', 10, 'avaritia_integration:neutron'],
        ['mekanism:chemical_conversion/neutron/from_enriched', 'mekanism:enriched/neutron', 80, 'avaritia_integration:neutron'],
        ['mekanism:chemical_conversion/infinity/from_dust', 'c:dusts/infinity', 10, 'avaritia_integration:infinity'],
        ['mekanism:chemical_conversion/infinity/from_enriched', 'mekanism:enriched/infinity', 80, 'avaritia_integration:infinity']
    ]
    for (var i = 0; i < ROWS.length; i++) {
        event.custom({
            type: 'mekanism:chemical_conversion',
            input: { tag: ROWS[i][1] },
            output: { amount: ROWS[i][2], id: ROWS[i][3] }
        }).id(ROWS[i][0])
    }
})
