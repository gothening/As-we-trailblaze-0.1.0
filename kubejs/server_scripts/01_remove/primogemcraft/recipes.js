ServerEvents.recipes(event => {
    const removedIds = [
    'primogemcraft:qwfjrhpf',
    'primogemcraft:curio_fusion_agent',
    'primogemcraft:lvjdpf',
    'primogemcraft:qwfjrh_2',
    'primogemcraft:random_event_error_code',
    'primogemcraft:cbzxxf',
    'primogemcraft:fnjxf',
    'primogemcraft:xjdltxf',
    'primogemcraft:primogem_from_coal',
    'primogemcraft:primogem_shard_from_diamond_shard',
    'primogemcraft:trident',
    'primogemcraft:skyrider_sword',
    'primogemcraft:primogem_from_stellar_jade',
    'primogemcraft:genshincraft/primogems_from_stellar_jade',
    'primogemcraft:enhancement_ore',
    // 星轨专票：产出或消耗它的三条原版配方
    'primogemcraft:elemental_molten_bead',
    'primogemcraft:lucky_special_ticket',
    'primogemcraft:stellar_converter/masterless_starglitter_special_pass',
    ]
    for (const id of removedIds) {
        event.remove({ id: id })
    }
})
