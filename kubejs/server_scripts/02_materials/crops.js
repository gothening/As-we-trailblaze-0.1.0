// Crop tags used for agricultural material unification.
ServerEvents.tags('item', event => {
    event.add('c:crops/ginger', [
        'gan_delight_reborn:ginger',
        'flavor_immersed_daily:ginger'
    ])
    event.add('c:crops/plum', [
        'flavor_immersed_daily:plum',
        'flavor_immersed_daily:greenplum'
    ])
    event.add('c:crops/eggplant', [
        'flavor_immersed_daily:aubergine',
        'culturaldelights:eggplant',
        'kaleidoscope_chinesefood:eggplant'
    ])
    event.add('c:crops/celery', [
        'flavor_immersed_daily:celery',
        'gan_delight_reborn:celery'
    ])
    event.add('c:crops/garlic', [
        'flavor_immersed_daily:garlic',
        'moderndelight:garlic',
        'gan_delight_reborn:garlic'
    ])
    event.add('c:crops/corn', [
        'culturaldelights:corn_cob',
        'flavor_immersed_daily:corn'
    ])
    event.add('c:crops/lotus_root', [
        'flavor_immersed_daily:lotusroot',
        'gan_delight_reborn:lotus_root'
    ])
    event.add('c:crops/peanut', [
        'flavor_immersed_daily:peanut',
        'gan_delight_reborn:peanut'
    ])
    event.add('c:crops/potato', [
        'flavor_immersed_daily:sweetpotato',
        'gan_delight_reborn:sweet_potato'
    ])
    event.add('c:crops/cherry', [
        'flavor_immersed_daily:cherry',
        'moderndelight:cherry'
    ])
    event.add('c:crops/squash', [
        'deep_aether:blue_squash',
        'deep_aether:green_squash',
        'deep_aether:purple_squash'
    ])
})
