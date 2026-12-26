ServerEvents.loaded(function() {
    function echo(key, name, entity, count) {
        Gateway.customBuilder('trailblazer:echo_of_war_' + key)
            .name('历战回响·' + name)
            .addWave(function(wave) {
                wave.addAttribute('minecraft:generic.max_health', 0.2, 'multiply_total')
                wave.addEntity(entity, count).modify(function(e) {
                    e.addNbt('{Tags:["awt_echo_of_war"]}')
                })
                wave.maxTime(6000).setupTime(100)
            })
            .addReward('primogemcraft:stellar_jade', 10)
            .register()
    }
    echo('wither', '凋灵', 'minecraft:wither', 1)
    echo('warden', '监守者', 'minecraft:warden', 1)
    echo('naga', '娜迦', 'twilightforest:naga', 1)
    echo('lich', '巫妖王', 'twilightforest:lich', 1)
    echo('minoshroom', '米诺陶', 'twilightforest:minoshroom', 1)
    echo('hydra', '九头蛇', 'twilightforest:hydra', 1)
    echo('knight_phantom', '幻影骑士', 'twilightforest:knight_phantom', 6)
    echo('ur_ghast', '暮色恶魂', 'twilightforest:ur_ghast', 1)
    echo('alpha_yeti', '雪怪首领', 'twilightforest:alpha_yeti', 1)
    echo('snow_queen', '冰雪女王', 'twilightforest:snow_queen', 1)
})
