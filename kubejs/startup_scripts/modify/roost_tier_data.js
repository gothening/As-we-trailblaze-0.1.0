// Shared Chicken Roost tier-correction table.
// KubeJS only allows writing to `global` from startup scripts; server scripts read it.
global.GOTHENING_ROOST_TIER_CHICKENS = [
    { id: 'c_energeticalloy', tier: 3, output: 'enderio:energetic_alloy_ingot', breeding: 'chicken_roost:basic_breeding/parents/tier4/c_energeticalloy', roost: 'chicken_roost:roost/tier4/roostv4_energeticalloy' },
    { id: 'c_soularium', tier: 3, output: 'enderio:soularium_ingot', breeding: 'chicken_roost:basic_breeding/parents/tier4/c_soularium', roost: 'chicken_roost:roost/tier4/roostv4_soularium' },
    { id: 'c_biofuel', tier: 3, output: 'mekanism:bio_fuel', breeding: 'chicken_roost:basic_breeding/parents/tier6/c_biofuel', roost: 'chicken_roost:roost/tier6/roostv6_biofuel' },
    { id: 'c_rotten', tier: 2, output: 'minecraft:rotten_flesh', breeding: 'chicken_roost:basic_breeding/parents/tier4/c_rotten', roost: 'chicken_roost:roost/tier4/roostv4_rotten' },
]
