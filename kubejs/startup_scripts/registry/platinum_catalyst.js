StartupEvents.registry('item', event => {
    const catalysts = [
        ['pt_4', '铂催化剂（100%）'],
        ['pt_3', '铂催化剂（75%）'],
        ['pt_2', '铂催化剂（50%）'],
        ['pt_1', '铂催化剂（25%）'],
        ['pt_spent', '失活铂催化剂']
    ]
    for (const [id, name] of catalysts) {
        event.create('welt_tech:' + id)
            .displayName(name)
            .texture('welt_tech:item/' + id)
    }
})
