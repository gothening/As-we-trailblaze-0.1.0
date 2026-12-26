// Raw meat tags: organize uncooked meat items by animal species.
// All items below belong to flavor_immersed_daily_argo (Argo fork), except where noted.

// Raw duck meat and duck parts.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:raw_meats/duck', [
        'flavor_immersed_daily_argo:raw_dressed_duck',
        'flavor_immersed_daily_argo:raw_duck_meat',
        'flavor_immersed_daily_argo:raw_duck_head',
        'flavor_immersed_daily_argo:raw_duck_leg',
        'flavor_immersed_daily_argo:raw_duck_thigh',
        'flavor_immersed_daily_argo:raw_duck_wing',
        'flavor_immersed_daily_argo:raw_duck_neck',
        'flavor_immersed_daily_argo:raw_duck_rump',
        'flavor_immersed_daily_argo:raw_duck_tongue',
        'flavor_immersed_daily_argo:raw_duck_web',
        'flavor_immersed_daily_argo:raw_duck_gizzard',
        'flavor_immersed_daily_argo:raw_duck_heart',
        'flavor_immersed_daily_argo:raw_duck_liver',
        'flavor_immersed_daily_argo:raw_duck_intestine',
        'flavor_immersed_daily_argo:raw_duck_blood'
    ])
})

// Raw goose meat and goose parts.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:raw_meats/goose', [
        'flavor_immersed_daily_argo:raw_dressed_goose',
        'flavor_immersed_daily_argo:raw_goose_meat',
        'flavor_immersed_daily_argo:raw_goose_leg',
        'flavor_immersed_daily_argo:raw_goose_liver',
        'flavor_immersed_daily_argo:raw_goose_intestine'
    ])
})

// Raw quail meat.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:raw_meats/quail', [
        'flavor_immersed_daily_argo:raw_dressed_quail'
    ])
})

// Raw pigeon meat.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:raw_meats/pigeon', [
        'flavor_immersed_daily_argo:raw_dressed_pigeon'
    ])
})

// Raw turkey meat.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:raw_meats/turkey', [
        'flavor_immersed_daily_argo:raw_dressed_turkey'
    ])
})

// Raw dog meat.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:raw_meats/dog', [
        'flavor_immersed_daily_argo:raw_dog_meat'
    ])
})

// Raw rabbit meat and rabbit parts.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:raw_meats/rabbit', [
        'minecraft:rabbit',
        'flavor_immersed_daily_argo:raw_rabbit_head'
    ])
})

// Raw llama meat.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:raw_meats/llama', [
        'flavor_immersed_daily_argo:raw_llama_meat'
    ])
})

// Raw donkey meat.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:raw_meats/donkey', [
        'flavor_immersed_daily_argo:raw_donkey_meat'
    ])
})

// Raw camel meat and camel hump.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:raw_meats/camel', [
        'flavor_immersed_daily_argo:raw_camel_meat',
        'flavor_immersed_daily_argo:raw_camel_hump'
    ])
})

// Raw fish that yield meat on the chopping board, their meat, and shared fish parts.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:raw_meats/fish', [
        'flavor_immersed_daily_argo:raw_anglerfish',
        'flavor_immersed_daily_argo:raw_bass',
        'flavor_immersed_daily_argo:raw_bighead_carp',
        'flavor_immersed_daily_argo:raw_black_carp',
        'flavor_immersed_daily_argo:raw_black_fish',
        'flavor_immersed_daily_argo:raw_catfish',
        'flavor_immersed_daily_argo:raw_chinese_carp',
        'flavor_immersed_daily_argo:raw_chinese_mackerel',
        'flavor_immersed_daily_argo:raw_crucian_carp',
        'flavor_immersed_daily_argo:raw_eel',
        'flavor_immersed_daily_argo:raw_goby',
        'flavor_immersed_daily_argo:raw_grass_carp',
        'flavor_immersed_daily_argo:raw_hairtail',
        'flavor_immersed_daily_argo:raw_loach',
        'flavor_immersed_daily_argo:raw_mandarin_fish',
        'flavor_immersed_daily_argo:raw_pleco',
        'flavor_immersed_daily_argo:raw_rectum',
        'flavor_immersed_daily_argo:raw_redfin',
        'flavor_immersed_daily_argo:raw_silver_carp',
        'flavor_immersed_daily_argo:raw_squid',
        'flavor_immersed_daily_argo:raw_swordfish',
        'flavor_immersed_daily_argo:raw_tench',
        'flavor_immersed_daily_argo:raw_tilapia',
        'flavor_immersed_daily_argo:raw_tuna',
        'flavor_immersed_daily_argo:raw_mackerel_meat',
        'flavor_immersed_daily_argo:raw_swordfish_meat',
        'flavor_immersed_daily_argo:raw_tuna_meat',
        'flavor_immersed_daily_argo:raw_eel_segment',
        'flavor_immersed_daily_argo:raw_hairtail_segment',
        'flavor_immersed_daily_argo:raw_squid_meat',
        'flavor_immersed_daily_argo:raw_squid_tentacle',
        'flavor_immersed_daily_argo:raw_anglerfish_liver',
        'flavor_immersed_daily_argo:raw_fish_head',
        'flavor_immersed_daily_argo:raw_fish_liver',
        'flavor_immersed_daily_argo:raw_fish_roe',
        'flavor_immersed_daily_argo:raw_fish_skin',
        'flavor_immersed_daily_argo:raw_fish_swim_bladder',
        'flavor_immersed_daily:dicedfish'
    ])
})


// Cooked meat tags: organize cooked meat items by animal species.

// Cooked duck meat and duck parts.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:cooked_meats/duck', [
        'flavor_immersed_daily_argo:roast_duck',
        'flavor_immersed_daily_argo:roast_duck_meat',
        'flavor_immersed_daily_argo:roast_duck_head',
        'flavor_immersed_daily_argo:roast_duck_leg',
        'flavor_immersed_daily_argo:roast_duck_thigh',
        'flavor_immersed_daily_argo:roast_duck_wing',
        'flavor_immersed_daily_argo:roast_duck_neck',
        'flavor_immersed_daily_argo:roast_duck_rump',
        'flavor_immersed_daily_argo:roast_duck_tongue',
        'flavor_immersed_daily_argo:roast_duck_web',
        'flavor_immersed_daily_argo:roast_duck_gizzard',
        'flavor_immersed_daily_argo:roast_duck_heart',
        'flavor_immersed_daily_argo:roast_duck_liver',
        'flavor_immersed_daily_argo:roast_duck_intestine',
        'flavor_immersed_daily_argo:roast_duck_blood_cake',
        'flavor_immersed_daily_argo:braised_duck_head',
        'flavor_immersed_daily_argo:braised_duck_leg',
        'flavor_immersed_daily_argo:braised_duck_neck',
        'flavor_immersed_daily_argo:braised_duck_tongue',
        'flavor_immersed_daily_argo:braised_duck_web',
        'flavor_immersed_daily_argo:braised_duck_gizzard',
        'flavor_immersed_daily_argo:braised_duck_intestine'
    ])
})

// Cooked goose meat and goose parts.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:cooked_meats/goose', [
        'flavor_immersed_daily_argo:roasted_goose',
        'flavor_immersed_daily_argo:roast_goose_meat',
        'flavor_immersed_daily_argo:roast_goose_leg',
        'flavor_immersed_daily_argo:roast_goose_liver',
        'flavor_immersed_daily_argo:roast_goose_intestine'
    ])
})

// Cooked quail meat.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:cooked_meats/quail', [
        'flavor_immersed_daily_argo:roast_quail'
    ])
})

// Cooked pigeon meat.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:cooked_meats/pigeon', [
        'flavor_immersed_daily_argo:roast_pigeon'
    ])
})

// Cooked turkey meat.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:cooked_meats/turkey', [
        'flavor_immersed_daily_argo:roast_turkey'
    ])
})

// Cooked dog meat.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:cooked_meats/dog', [
        'flavor_immersed_daily_argo:roast_dog_meat'
    ])
})

// Cooked rabbit meat and rabbit parts.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:cooked_meats/rabbit', [
        'minecraft:cooked_rabbit',
        'flavor_immersed_daily_argo:roast_rabbit_head'
    ])
})

// Cooked llama meat.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:cooked_meats/llama', [
        'flavor_immersed_daily_argo:roast_llama_meat'
    ])
})

// Cooked donkey meat.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:cooked_meats/donkey', [
        'flavor_immersed_daily_argo:roast_donkey_meat',
        'flavor_immersed_daily_argo:braised_donkey_meat'
    ])
})

// Cooked camel meat and camel hump.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:cooked_meats/camel', [
        'flavor_immersed_daily_argo:roast_camel_meat',
        'flavor_immersed_daily_argo:roast_camel_hump',
        'flavor_immersed_daily_argo:braised_camel_meat'
    ])
})

// Cooked fish and fish parts.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily_argo:cooked_meats/fish', [
        'flavor_immersed_daily_argo:roast_bass',
        'flavor_immersed_daily_argo:roast_bighead_carp',
        'flavor_immersed_daily_argo:roast_black_carp',
        'flavor_immersed_daily_argo:roast_black_fish',
        'flavor_immersed_daily_argo:roast_catfish',
        'flavor_immersed_daily_argo:roast_chinese_carp',
        'flavor_immersed_daily_argo:roast_crucian_carp',
        'flavor_immersed_daily_argo:roast_goby',
        'flavor_immersed_daily_argo:roast_grass_carp',
        'flavor_immersed_daily_argo:roast_loach',
        'flavor_immersed_daily_argo:roast_mandarin_fish',
        'flavor_immersed_daily_argo:roast_pleco',
        'flavor_immersed_daily_argo:roast_rectum',
        'flavor_immersed_daily_argo:roast_redfin',
        'flavor_immersed_daily_argo:roast_silver_carp',
        'flavor_immersed_daily_argo:roast_tench',
        'flavor_immersed_daily_argo:roast_tilapia',
        'flavor_immersed_daily_argo:roast_mackerel',
        'flavor_immersed_daily_argo:roast_swordfish',
        'flavor_immersed_daily_argo:roast_tuna',
        'flavor_immersed_daily_argo:roast_eel_segment',
        'flavor_immersed_daily_argo:roast_hairtail_segment',
        'flavor_immersed_daily_argo:cooked_squid_meat',
        'flavor_immersed_daily_argo:cooked_squid_tentacle',
        'flavor_immersed_daily_argo:braised_hairtail',
        'flavor_immersed_daily_argo:braised_fish_roe',
        'flavor_immersed_daily:roasteddicedfish'
    ])
})
