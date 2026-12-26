// Remove recipes for the items hidden by client_scripts/removed_items.js.
// Runs after all recipe additions so jar and generated recipes are both covered.
ServerEvents.recipes(event => {
    const removedItems = [
        // ProjectE
        'projecte:rm_sword',
        'projecte:rm_hammer',
        'projecte:catalytic_lens',
        'projecte:hyperkinetic_lens',
        'projecte:nova_cataclysm',

        // Avaritia Integration: blaze cube materials
        'avaritia_integration:blaze_cube_bolt',
        'avaritia_integration:blaze_cube_dense_plate',
        'avaritia_integration:blaze_cube_double_plate',
        'avaritia_integration:blaze_cube_dust',
        'avaritia_integration:blaze_cube_gear',
        'avaritia_integration:blaze_cube_long_rod',
        'avaritia_integration:blaze_cube_nugget',
        'avaritia_integration:blaze_cube_plate',
        'avaritia_integration:blaze_cube_ring',
        'avaritia_integration:blaze_cube_rod',
        'avaritia_integration:blaze_cube_screw',
        'avaritia_integration:blaze_cube_spring',
        'avaritia_integration:blaze_cube_wire',

        // Avaritia Integration: crystal matrix materials
        'avaritia_integration:crystal_matrix_bolt',
        'avaritia_integration:crystal_matrix_dense_plate',
        'avaritia_integration:crystal_matrix_double_plate',
        'avaritia_integration:crystal_matrix_dust',
        'avaritia_integration:crystal_matrix_gear',
        'avaritia_integration:crystal_matrix_long_rod',
        'avaritia_integration:crystal_matrix_nugget',
        'avaritia_integration:crystal_matrix_plate',
        'avaritia_integration:crystal_matrix_rod',
        'avaritia_integration:crystal_matrix_ring',
        'avaritia_integration:crystal_matrix_screw',
        'avaritia_integration:crystal_matrix_spring',
        'avaritia_integration:crystal_matrix_wire',

        // Avaritia Integration: infinity materials
        'avaritia_integration:infinity_bolt',
        'avaritia_integration:infinity_dense_plate',
        'avaritia_integration:infinity_double_plate',
        'avaritia_integration:infinity_dust',
        'avaritia_integration:infinity_long_rod',
        'avaritia_integration:infinity_plate',
        'avaritia_integration:infinity_ring',
        'avaritia_integration:infinity_rod',
        'avaritia_integration:infinity_screw',
        'avaritia_integration:infinity_spring',
        'avaritia_integration:infinity_wire',

        // Avaritia Integration: neutron materials
        'avaritia_integration:neutron_bolt',
        'avaritia_integration:neutron_dense_plate',
        'avaritia_integration:neutron_double_plate',
        'avaritia_integration:neutron_dust',
        'avaritia_integration:neutron_long_rod',
        'avaritia_integration:neutron_plate',
        'avaritia_integration:neutron_ring',
        'avaritia_integration:neutron_rod',
        'avaritia_integration:neutron_screw',
        'avaritia_integration:neutron_spring',
        'avaritia_integration:neutron_wire',

        // Avaritia Integration: misc
        'avaritia_integration:creative_compound',
        'avaritia:record_fragment'
    ]

    for (const id of removedItems) {
        event.remove({ output: id })
        event.remove({ id: id })
    }

    // 星轨专票：所有产出或消耗它的配方（含本包后加的配方）
    event.remove({ output: 'primogemcraft:star_rail_special_pass' })
    event.remove({ input: 'primogemcraft:star_rail_special_pass' })
})
