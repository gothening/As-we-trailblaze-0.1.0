// kubejs/server_scripts/06_gameplay/gateways/forgotten_hall.js
// 忘却之庭 1-12 层；同 ID 重复注册为覆盖，/reload 幂等

function fh_gate(id, name) {
    return Gateway.customBuilder(id)
        .name(name)
        .tooltipText('§7记忆的回响在此重演...')
        .size('medium')
        .color(0x3FA9F5)
        .bossEventAsBar()
        .bossEventFog(false)
        .spawnRange(10)
        .leashRange(96)
        .allowDiscarding(false)
        .allowDimChange(false)
        .playerDamageOnly(true)
        .removeMobsOnFailure(true)
        .failOnOutOfBounds(false)
        .spacing(16)
        .followRangeBoost(32)
        .defaultDropChance(0)
        .requiresNearbyPlayer(true)
        .lives(0)
}

var FH_NO_DROP = 'DeathLootTable:"minecraft:empty",ArmorDropChances:[0f,0f,0f,0f],HandDropChances:[0f,0f]'

function fh_mergeNbt(nbt) {
    var body = nbt ? String(nbt).trim().slice(1, -1).trim() : ''
    return '{' + (body ? body + ',' : '') + FH_NO_DROP + '}'
}

function fh_addMob(wave, id, count, nbt, modifier) {
    wave.addEntity(id, count).modify(function(e) {
        e.addNbt(fh_mergeNbt(nbt))
        if (modifier) modifier(e)
    })
    return wave
}

function fh_commonRewards(builder, jade) {
    return builder
        .addReward('primogemcraft:stellar_jade', jade)
        .addExperienceReward(100, 3)
        .addLootTableReward('minecraft:chests/simple_dungeon', 2, '忆庭的补给')
        .addChancedReward('{"type":"gateways:stack","stack":{"id":"minecraft:enchanted_golden_apple","count":1}}', 0.1)
}

function fh_register(builder, explosion, weaknessAmplifier, jade) {
    fh_commonRewards(builder, jade === undefined ? 20 : jade)
        .addExplosionFailure(explosion, false, false)
        .addMobEffectFailure('minecraft:weakness', 600, weaknessAmplifier)
        .register()
}

var FH_LEATHER_SWORD_ITEMS = 'ArmorItems:[{id:"minecraft:leather_boots",count:1},{id:"minecraft:leather_leggings",count:1},{id:"minecraft:leather_chestplate",count:1},{id:"minecraft:leather_helmet",count:1}],HandItems:[{id:"minecraft:stone_sword",count:1},{}],' + FH_NO_DROP
var FH_CHAIN_ITEMS = 'ArmorItems:[{id:"minecraft:chainmail_boots",count:1},{id:"minecraft:chainmail_leggings",count:1},{id:"minecraft:chainmail_chestplate",count:1},{id:"minecraft:chainmail_helmet",count:1}]'
var FH_GOLD_ITEMS = 'ArmorItems:[{id:"minecraft:golden_boots",count:1},{id:"minecraft:golden_leggings",count:1},{id:"minecraft:golden_chestplate",count:1},{id:"minecraft:golden_helmet",count:1}]'
var FH_IRON_ITEMS = 'ArmorItems:[{id:"minecraft:iron_boots",count:1},{id:"minecraft:iron_leggings",count:1},{id:"minecraft:iron_chestplate",count:1},{id:"minecraft:iron_helmet",count:1}]'
var FH_DIAMOND_ITEMS = 'ArmorItems:[{id:"minecraft:diamond_boots",count:1},{id:"minecraft:diamond_leggings",count:1},{id:"minecraft:diamond_chestplate",count:1},{id:"minecraft:diamond_helmet",count:1}]'
var FH_GOLD_PROT2_ITEMS = 'ArmorItems:[{id:"minecraft:golden_boots",count:1,components:{"minecraft:enchantments":{"levels":{"minecraft:protection":2}}}},{id:"minecraft:golden_leggings",count:1,components:{"minecraft:enchantments":{"levels":{"minecraft:protection":2}}}},{id:"minecraft:golden_chestplate",count:1,components:{"minecraft:enchantments":{"levels":{"minecraft:protection":2}}}},{id:"minecraft:golden_helmet",count:1,components:{"minecraft:enchantments":{"levels":{"minecraft:protection":2}}}}]'
var FH_DIAMOND_HELM_PROT1_ITEMS = 'ArmorItems:[{},{},{},{id:"minecraft:diamond_helmet",count:1,components:{"minecraft:enchantments":{"levels":{"minecraft:protection":1}}}}]'

var FH_CHICKEN_JOCKEY = '{Passengers:[{id:"minecraft:zombie",IsBaby:1b,' + FH_LEATHER_SWORD_ITEMS + '}],IsChickenJockey:1b,PersistenceRequired:1b}'
var FH_WITHER_SPIDER_JOCKEY = '{Passengers:[{id:"minecraft:wither_skeleton",' + FH_LEATHER_SWORD_ITEMS + '}],PersistenceRequired:1b}'
var FH_JOHNNY = '{CustomName:\'{"text":"Johnny"}\',CanPickUpLoot:0b,' + FH_IRON_ITEMS + '}'

var FH_REGEN_POTION_REWARD = '{"type":"gateways:stack","stack":{"id":"minecraft:potion","count":4,"components":{"minecraft:potion_contents":{"custom_effects":[{"id":"minecraft:regeneration","duration":3600,"amplifier":0,"ambient":false,"show_particles":true,"show_icon":true}]}}}}'
var FH_INSTANT_HEALTH_REWARD = '{"type":"gateways:stack","stack":{"id":"minecraft:potion","count":4,"components":{"minecraft:potion_contents":{"potion":"minecraft:healing"}}}}'

ServerEvents.loaded(function(event) {
    fh_register(fh_gate('trailblazer:forgotten_hall_1', '§b忘却之庭 第 1 层')
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 0.2, 'multiply_total')
            fh_addMob(wave, 'minecraft:zombie', 4, '{PersistenceRequired:1b}')
            fh_addMob(wave, 'minecraft:silverfish', 3, '{PersistenceRequired:1b}')
            wave.maxTime(6000).setupTime(60)
            wave.addReward('minecraft:iron_ingot', 6)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 0.3, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 1)
            wave.addEffect('minecraft:speed', 0, 1)
            fh_addMob(wave, 'minecraft:skeleton', 2, '{CanPickUpLoot:0b}', function(e) {
                e.addAttribute('minecraft:generic.attack_damage', 2)
            })
            fh_addMob(wave, 'minecraft:witch', 1, '{CanPickUpLoot:0b}', function(e) {
                e.addAttribute('minecraft:generic.max_health', 10)
                e.addEffect('minecraft:regeneration', 0, 1)
            })
            fh_addMob(wave, 'minecraft:pillager', 2, '{CanPickUpLoot:0b}', function(e) {
                e.addAttribute('minecraft:generic.movement_speed', 0.1, 'multiply_total')
            })
            wave.maxTime(6000).setupTime(80)
            wave.addReward('minecraft:gold_ingot', 4)
        }), 2.0, 1)

    fh_register(fh_gate('trailblazer:forgotten_hall_2', '§b忘却之庭 第 2 层')
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 0.5, 'multiply_total')
            fh_addMob(wave, 'minecraft:magma_cube', 1, '{PersistenceRequired:1b,Size:7,Tags:["awt_hall_magma"]}')
            fh_addMob(wave, 'minecraft:slime', 1, '{PersistenceRequired:1b,Size:7}')
            wave.maxTime(6000).setupTime(60)
            wave.addReward('minecraft:iron_ingot', 6)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 0.3, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 1)
            wave.addEffect('minecraft:speed', 0, 1)
            fh_addMob(wave, 'minecraft:endermite', 3, '{CanPickUpLoot:0b}', function(e) {
                e.addAttribute('minecraft:generic.attack_damage', 2)
            })
            fh_addMob(wave, 'minecraft:rabbit', 2, '{CanPickUpLoot:0b,RabbitType:99}', function(e) {
                e.addAttribute('minecraft:generic.max_health', 10)
                e.addEffect('minecraft:regeneration', 0, 1)
            })
            fh_addMob(wave, 'minecraft:stray', 3, '{CanPickUpLoot:0b}', function(e) {
                e.addAttribute('minecraft:generic.movement_speed', 0.1, 'multiply_total')
            })
            wave.maxTime(6000).setupTime(80)
            wave.addReward('minecraft:gold_ingot', 4)
        }), 2.0, 1)

    fh_register(fh_gate('trailblazer:forgotten_hall_3', '§b忘却之庭 第 3 层')
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 0.5, 'multiply_total')
            fh_addMob(wave, 'minecraft:phantom', 4, '{PersistenceRequired:1b}')
            fh_addMob(wave, 'minecraft:vex', 4, '{CanPickUpLoot:0b}')
            wave.maxTime(6000).setupTime(60)
            wave.addReward('minecraft:lapis_lazuli', 18)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 0.5, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 1)
            wave.addEffect('minecraft:speed', 0, 1)
            fh_addMob(wave, 'minecraft:creeper', 4, '{CanPickUpLoot:0b}')
            fh_addMob(wave, 'minecraft:drowned', 1, '{CanPickUpLoot:0b}')
            
            wave.maxTime(6000).setupTime(80)
            wave.addReward('minecraft:redstone', 16)
        }), 2.0, 1)

    fh_register(fh_gate('trailblazer:forgotten_hall_4', '§b忘却之庭 第 4 层')
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 1, 'multiply_total')
            fh_addMob(wave, 'minecraft:chicken', 4, FH_CHICKEN_JOCKEY)
            fh_addMob(wave, 'minecraft:spider', 1, FH_WITHER_SPIDER_JOCKEY)
            wave.maxTime(6000).setupTime(60)
            wave.addReward('minecraft:diamond', 10)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 0.8, 'multiply_total')
            wave.addEffect('minecraft:strength', 0, 1)
            fh_addMob(wave, 'minecraft:vindicator', 4, '{CanPickUpLoot:0b}')
            fh_addMob(wave, 'minecraft:evoker', 2, '{CanPickUpLoot:0b}')
            fh_addMob(wave, 'minecraft:vex', 2, '{CanPickUpLoot:0b}')
            wave.maxTime(6000).setupTime(80)
            wave.addReward('minecraft:emerald', 10)
        }), 3.0, 2)

    fh_register(fh_gate('trailblazer:forgotten_hall_5', '§b忘却之庭 第 5 层')
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 0.5, 'multiply_total')
            fh_addMob(wave, 'minecraft:guardian', 3, '{PersistenceRequired:1b,' + FH_CHAIN_ITEMS + '}')
            fh_addMob(wave, 'minecraft:elder_guardian', 1, '{PersistenceRequired:1b,' + FH_CHAIN_ITEMS + '}')
            wave.maxTime(4800).setupTime(60)
            wave.addReward('minecraft:sponge', 1)
            wave.addReward('minecraft:heart_of_the_sea', 1)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 1, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 0.5, 'multiply_total')
            wave.addEffect('minecraft:strength', 0, 1)
            fh_addMob(wave, 'minecraft:zombified_piglin', 2, '{CanPickUpLoot:0b,' + FH_GOLD_ITEMS + '}')
            fh_addMob(wave, 'minecraft:zoglin', 2, '{CanPickUpLoot:0b,' + FH_GOLD_ITEMS + '}')
            fh_addMob(wave, 'minecraft:blaze', 2, '{CanPickUpLoot:0b,' + FH_GOLD_ITEMS + '}')
            fh_addMob(wave, 'minecraft:breeze', 1, '{CanPickUpLoot:0b,' + FH_GOLD_ITEMS + '}')
            wave.maxTime(4800).setupTime(80)
            wave.addReward('minecraft:gold_ingot', 4)
            wave.addReward('minecraft:blaze_rod', 4)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 2, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 0.5, 'multiply_total')
            wave.addEffect('minecraft:strength', 0, 1)
            fh_addMob(wave, 'minecraft:ghast', 4, '{CanPickUpLoot:0b,' + FH_GOLD_ITEMS + '}')
            fh_addMob(wave, 'twilightforest:carminite_ghastguard', 1, '{CanPickUpLoot:0b,' + FH_GOLD_ITEMS + '}')
            wave.maxTime(4800).setupTime(80)
            wave.addReward('minecraft:ghast_tear', 4)
        }), 3.0, 2)

    fh_register(fh_gate('trailblazer:forgotten_hall_6', '§b忘却之庭 第 6 层')
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 0.5, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 1, 'multiply_total')
            fh_addMob(wave, 'minecraft:iron_golem', 2, '{PersistenceRequired:1b,' + FH_IRON_ITEMS + '}')
            fh_addMob(wave, 'twilightforest:carminite_golem', 2, '{PersistenceRequired:1b,' + FH_IRON_ITEMS + '}')
            wave.maxTime(4800).setupTime(60)
            wave.addReward('minecraft:anvil', 1)
            wave.addReward('minecraft:iron_block', 6)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 1, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 0.5, 'multiply_total')
            wave.addEffect('minecraft:strength', 0, 1)
            fh_addMob(wave, 'minecraft:piglin_brute', 2, '{CanPickUpLoot:0b,' + FH_GOLD_PROT2_ITEMS + '}')
            fh_addMob(wave, 'minecraft:hoglin', 2, '{CanPickUpLoot:0b,' + FH_GOLD_PROT2_ITEMS + '}')
            fh_addMob(wave, 'minecraft:piglin', 2, '{CanPickUpLoot:0b,' + FH_GOLD_PROT2_ITEMS + '}')
            wave.maxTime(4800).setupTime(80)
            wave.addReward('minecraft:netherite_scrap', 2)
            wave.addReward('minecraft:gold_block', 4)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 1, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 0.5, 'multiply_total')
            wave.addEffect('minecraft:strength', 0, 1)
            fh_addMob(wave, 'minecraft:enderman', 4, '{CanPickUpLoot:0b}')
            fh_addMob(wave, 'minecraft:shulker', 2, '{CanPickUpLoot:0b}')
            wave.maxTime(4800).setupTime(80)
            wave.addReward('minecraft:ender_eye', 8)
            wave.addReward('minecraft:ender_pearl', 4)
        }), 3.0, 2)

    fh_register(fh_gate('trailblazer:forgotten_hall_7', '§b忘却之庭 第 7 层')
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 2, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 1, 'multiply_total')
            wave.addEffect('minecraft:regeneration', 0, 1)
            fh_addMob(wave, 'primogemcraft:abundance_blight_zombie', 5, '{PersistenceRequired:1b,' + FH_DIAMOND_HELM_PROT1_ITEMS + '}')
            fh_addMob(wave, 'minecraft:husk', 2, '{PersistenceRequired:1b,' + FH_DIAMOND_HELM_PROT1_ITEMS + '}')
            fh_addMob(wave, 'twilightforest:skeleton_druid', 1, '{PersistenceRequired:1b,' + FH_DIAMOND_HELM_PROT1_ITEMS + '}')
            wave.maxTime(4800).setupTime(60)
            wave.addRewardJson(FH_REGEN_POTION_REWARD)
            wave.addRewardJson(FH_INSTANT_HEALTH_REWARD)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 2, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 1, 'multiply_total')
            wave.addEffect('minecraft:regeneration', 0, 1)
            wave.addEffect('minecraft:speed', 0, 1)
            fh_addMob(wave, 'minecraft:ravager', 2, '{CanPickUpLoot:0b,' + FH_IRON_ITEMS + '}')
            fh_addMob(wave, 'minecraft:vindicator', 1, FH_JOHNNY)
            fh_addMob(wave, 'twilightforest:wraith', 2, '{CanPickUpLoot:0b,' + FH_IRON_ITEMS + '}')
            wave.maxTime(4800).setupTime(80)
            wave.addReward('minecraft:totem_of_undying', 1)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 0.5, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 0.5, 'multiply_total')
            wave.addEffect('minecraft:strength', 0, 1)
            fh_addMob(wave, 'minecraft:wither', 1, '{CanPickUpLoot:0b,' + FH_IRON_ITEMS + '}')
            fh_addMob(wave, 'minecraft:wither_skeleton', 4, '{CanPickUpLoot:0b,' + FH_IRON_ITEMS + '}')
            wave.maxTime(4800).setupTime(80)
            wave.addReward('minecraft:nether_star', 2)
        }), 3.0, 2)

    fh_register(fh_gate('trailblazer:forgotten_hall_8', '§b忘却之庭 第 8 层')
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 4, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 1, 'multiply_total')
            wave.addEffect('minecraft:regeneration', 0, 1)
            fh_addMob(wave, 'minecraft:endermite', 10, '{PersistenceRequired:1b,' + FH_DIAMOND_ITEMS + '}')
            fh_addMob(wave, 'twilightforest:towerwood_borer', 10, '{PersistenceRequired:1b,' + FH_DIAMOND_ITEMS + '}')
            fh_addMob(wave, 'twilightforest:troll', 1, '{PersistenceRequired:1b,' + FH_DIAMOND_ITEMS + '}')
            wave.maxTime(3600).setupTime(60)
            wave.addReward('twilightforest:transformation_powder', 4)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.scale', 0.5, 'multiply_total')
            wave.addEffect('minecraft:regeneration', 0, 1)
            wave.addEffect('minecraft:speed', 0, 1)
            fh_addMob(wave, 'minecraft:warden', 2, '{CanPickUpLoot:0b,' + FH_IRON_ITEMS + '}')
            wave.maxTime(3600).setupTime(80)
            wave.addReward('l2complements:sculkium_ingot', 4)
            wave.addReward('minecraft:echo_shard', 4)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 2, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 1.5, 'multiply_total')
            wave.addAttribute('minecraft:generic.scale', 2, 'multiply_total')
            wave.addEffect('minecraft:strength', 0, 1)
            fh_addMob(wave, 'twilightforest:alpha_yeti', 1, '{CanPickUpLoot:0b,' + FH_IRON_ITEMS + '}')
            fh_addMob(wave, 'twilightforest:yeti', 4, '{CanPickUpLoot:0b}')
            wave.maxTime(3600).setupTime(80)
            wave.addReward('minecraft:elytra', 1)
            wave.addReward('excessive_utilities:angel_ring', 1)
        }), 3.0, 2)

    fh_register(fh_gate('trailblazer:forgotten_hall_9', '§b忘却之庭 第 9 层')
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 2.5, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 1, 'multiply_total')
            wave.addEffect('minecraft:speed', 0, 1)
            fh_addMob(wave, 'twilightforest:hostile_wolf', 8)
            fh_addMob(wave, 'twilightforest:mist_wolf', 4)
            fh_addMob(wave, 'twilightforest:hedge_spider', 6)
            wave.maxTime(3600).setupTime(60)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 5, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 1, 'multiply_total')
            wave.addEffect('minecraft:regeneration', 0, 1)
            fh_addMob(wave, 'twilightforest:swarm_spider', 10)
            fh_addMob(wave, 'minecraft:cave_spider', 6)
            fh_addMob(wave, 'twilightforest:king_spider', 2)
            wave.maxTime(3600).setupTime(80)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 5, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 1, 'multiply_total')
            wave.addEffect('minecraft:speed', 0, 1)
            fh_addMob(wave, 'twilightforest:death_tome', 4)
            fh_addMob(wave, 'minecraft:bogged', 4)
            fh_addMob(wave, 'twilightforest:mosquito_swarm', 3)
            wave.maxTime(3600).setupTime(80)
        })
        .addWave(function(wave) {
            fh_addMob(wave, 'thetitansneo:snow_golem_titan', 1)
            wave.maxTime(3600).setupTime(80)
        }), 3.0, 2, 40)

    fh_register(fh_gate('trailblazer:forgotten_hall_10', '§b忘却之庭 第 10 层')
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 4, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 1.5, 'multiply_total')
            wave.addEffect('minecraft:speed', 0, 1)
            fh_addMob(wave, 'twilightforest:kobold', 8)
            fh_addMob(wave, 'twilightforest:redcap', 6)
            fh_addMob(wave, 'twilightforest:helmet_crab', 4)
            wave.maxTime(3600).setupTime(60)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 4, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 1.5, 'multiply_total')
            wave.addEffect('minecraft:regeneration', 0, 1)
            fh_addMob(wave, 'twilightforest:fire_beetle', 4)
            fh_addMob(wave, 'twilightforest:slime_beetle', 4)
            fh_addMob(wave, 'twilightforest:pinch_beetle', 3)
            wave.maxTime(3600).setupTime(80)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 4, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 2, 'multiply_total')
            wave.addEffect('minecraft:strength', 0, 1)
            fh_addMob(wave, 'twilightforest:blockchain_goblin', 4)
            fh_addMob(wave, 'twilightforest:minotaur', 6)
            wave.maxTime(3600).setupTime(80)
        })
        .addWave(function(wave) {
            fh_addMob(wave, 'thetitansneo:omegafish', 1)
            wave.maxTime(3600).setupTime(80)
        }), 3.0, 2, 40)

    fh_register(fh_gate('trailblazer:forgotten_hall_11', '§b忘却之庭 第 11 层')
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 4, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 2, 'multiply_total')
            wave.addEffect('minecraft:speed', 1, 1)
            fh_addMob(wave, 'twilightforest:winter_wolf', 8)
            fh_addMob(wave, 'twilightforest:snow_guardian', 6)
            wave.maxTime(3600).setupTime(60)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 5, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 2, 'multiply_total')
            wave.addEffect('minecraft:regeneration', 0, 1)
            fh_addMob(wave, 'twilightforest:ice_crystal', 8)
            fh_addMob(wave, 'twilightforest:stable_ice_core', 8)
            wave.maxTime(3600).setupTime(80)
        })
        .addWave(function(wave) {
            wave.addAttribute('minecraft:generic.max_health', 2, 'multiply_total')
            wave.addAttribute('minecraft:generic.attack_damage', 2, 'multiply_total')
            wave.addEffect('minecraft:strength', 1, 1)
            fh_addMob(wave, 'twilightforest:alpha_yeti', 2)
            fh_addMob(wave, 'twilightforest:yeti', 6)
            wave.maxTime(3600).setupTime(80)
        })
        .addWave(function(wave) {
            fh_addMob(wave, 'thetitansneo:spider_titan', 1)
            wave.maxTime(3600).setupTime(80)
        }), 3.0, 2, 40)

    fh_register(fh_gate('trailblazer:forgotten_hall_12', '§b忘却之庭 第 12 层')
        .addWave(function(wave) {
            fh_addMob(wave, 'thetitansneo:slime_titan', 1)
            wave.maxTime(3600).setupTime(60)
        })
        .addWave(function(wave) {
            fh_addMob(wave, 'thetitansneo:magmacube_titan', 1)
            wave.maxTime(3600).setupTime(80)
        })
        .addWave(function(wave) {
            fh_addMob(wave, 'thetitansneo:cave_spider_titan', 1)
            wave.maxTime(3600).setupTime(80)
        })
        .addWave(function(wave) {
            fh_addMob(wave, 'thetitansneo:zombie_titan', 1)
            wave.maxTime(3600).setupTime(80)
        }), 3.0, 2, 40)
})

// Gateway drops are handled by mob_drops.js at the source.
var FH_MOB_CLASS = Java.loadClass('net.minecraft.world.entity.Mob')

// ---- GTE 只在 tickCount%100 时才补 target，中间空窗 5 秒，玩家跑开或刚重生时怪会发呆；这里每 10 tick 兜底 ----
var FH_GATE_MOBS = []
var FH_AGGRO_CLOCK = 0

GatewaysEvents.waveEntitySpawned(function(event) {
    if (fhp_floor(event.gatewayId) && event.waveEntity instanceof FH_MOB_CLASS) FH_GATE_MOBS.push(event.waveEntity)
})

ServerEvents.tick(function(event) {
    FH_AGGRO_CLOCK++
    if (FH_AGGRO_CLOCK % 10 !== 0 || FH_GATE_MOBS.length === 0) return
    var keep = []
    for (var i = 0; i < FH_GATE_MOBS.length; i++) {
        var mob = FH_GATE_MOBS[i]
        if (mob.isRemoved() || !mob.isAlive()) continue
        var target = mob.getTarget()
        if (!target || !target.isAlive()) {
            var player = mob.level.getNearestPlayer(mob, 96)
            if (player) mob.setTarget(player)
        }
        keep.push(mob)
    }
    FH_GATE_MOBS = keep
})

// ---- 忘却之庭：队伍首通进度 ----
var FHP_FILE = Java.loadClass('dev.ftb.mods.ftbquests.quest.ServerQuestFile')
var FHP_PEARL = Java.loadClass('dev.shadowsoffire.gateways.item.GatePearlItem')
var FHP_CUSTOM_TASK = Java.loadClass('dev.ftb.mods.ftbquests.quest.task.CustomTask')
var FHP_TEAM_KEY = 'awt_forgotten_hall_team'

function fhp_floor(id) {
    var match = /^trailblazer:forgotten_hall_([1-9]|1[0-2])$/.exec(String(id))
    return match ? Number(match[1]) : 0
}

function fhp_task(floor) {
    var file = FHP_FILE.INSTANCE
    if (!file) return null
    var code = '6F48414C4C02000' + floor.toString(16).toUpperCase()
    var it = file.getAllObjects().iterator()
    while (it.hasNext()) {
        var task = it.next()
        if (task.getCodeString() === code && task instanceof FHP_CUSTOM_TASK) return task
    }
    return null
}

function fhp_can_open(player, floor) {
    var file = FHP_FILE.INSTANCE
    var team = file ? file.getTeamData(player).orElse(null) : null
    var previous = floor > 1 ? fhp_task(floor - 1) : null
    if (!team || !fhp_task(floor) || (floor > 1 && !previous)) {
        player.tell('挑战进度数据尚未就绪，请稍后重试。')
        return null
    }
    if (previous && !team.isCompleted(previous)) {
        player.tell('还未完成 【第 ' + (floor - 1) + ' 层】挑战')
        return null
    }
    return team
}

BlockEvents.rightClicked(function(event) {
    if (event.item.id !== 'gateways:gate_pearl') return
    var holder = FHP_PEARL.getGate(event.item)
    var floor = fhp_floor(holder.getId())
    if (floor && !fhp_can_open(event.player, floor)) event.cancel()
})

GatewaysEvents.opened(function(event) {
    var floor = fhp_floor(event.gatewayId)
    if (!floor) return
    var team = fhp_can_open(event.entity.summoner, floor)
    if (!team) {
        event.entity.discard()
        return
    }
    event.entity.getNative().persistentData.putUUID(FHP_TEAM_KEY, team.getTeamId())
})

GatewaysEvents.completed(function(event) {
    var floor = fhp_floor(event.gatewayId)
    if (!floor) return
    var data = event.entity.getNative().persistentData
    if (!data.contains(FHP_TEAM_KEY)) return
    var file = FHP_FILE.INSTANCE
    var team = file ? file.getNullableTeamData(data.getUUID(FHP_TEAM_KEY)) : null
    var task = fhp_task(floor)
    var previous = floor > 1 ? fhp_task(floor - 1) : null
    if (!team || !task || (floor > 1 && (!previous || !team.isCompleted(previous)))) {
        console.error('[AWT/FH] 首通记录失败：' + event.gatewayId)
        return
    }
    if (team.isCompleted(task)) return
    team.setProgress(task, task.getMaxProgress())
    console.info('[AWT/FH] 队伍 ' + team.getTeamId() + ' 完成第 ' + floor + ' 层')
})
