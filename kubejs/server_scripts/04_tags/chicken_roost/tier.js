ServerEvents.tags('item', event => {
    const chickens = [
        'chicken_roost:c_energeticalloy',
        'chicken_roost:c_soularium'
    ]

    event.remove('c:roost/tier4', chickens)
    event.add('c:roost/tier3', chickens)

    // The config tier controls the item's level component; move the tag too so
    // breeding, soul extraction and tier-gated recipes stay consistent.
    event.remove('c:roost/tier6', 'chicken_roost:c_uranium')
    event.add('c:roost/tier7', 'chicken_roost:c_uranium')

    event.remove('c:roost/tier6', 'chicken_roost:c_biofuel')
    event.add('c:roost/tier3', 'chicken_roost:c_biofuel')

    event.remove('c:roost/tier4', 'chicken_roost:c_rotten')
    event.add('c:roost/tier2', 'chicken_roost:c_rotten')
})
