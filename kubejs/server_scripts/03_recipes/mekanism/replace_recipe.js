ServerEvents.recipes(event => {
    event.replaceInput({}, 'mekanism:ingot_uranium', '#c:ingots/uranium')

    // 原配方 C 位是标签而非裸物品，按标签匹配
    event.replaceInput({ id: 'mekanism:chemical_infuser' }, '#c:circuits/basic', 'mekanism:elite_control_circuit')

    // 太阳能中子活化器：强化合金 → 辐光合金，精英控制电路 → 绝对控制电路（A/C 各两槽）
    event.replaceInput({ id: 'mekanism:solar_neutron_activator' }, '#mekanism:alloys/reinforced', 'mekanism_extras:alloy_radiance')
    event.replaceInput({ id: 'mekanism:solar_neutron_activator' }, '#c:circuits/elite', 'mekanism_extras:absolute_control_circuit')

    // 过滤升级：灌注合金 → 辐光合金（A 两槽）
    event.replaceInput({ id: 'mekanism:upgrade/filter' }, '#mekanism:alloys/infused', 'mekanism_extras:alloy_radiance')

})