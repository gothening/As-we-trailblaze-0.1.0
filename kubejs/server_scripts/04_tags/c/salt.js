// OEI 移除源盐后，为统一盐补齐源物品所属标签。
ServerEvents.tags('item', event => {
    const tags = [
        'c:dusts/salt',
        'c:foods',
        'c:salt',
        'c:salt_dust',
        'c:salts/sodium_chloride',
        'pgc:qyhx_hc'
    ]
    for (const tag of tags) {
        event.add(tag, 'flavor_immersed_daily:salt')
    }
    event.add('c:ores/salt', 'elementarium:halite_ore')
})
