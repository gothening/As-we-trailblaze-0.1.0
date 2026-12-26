// 2026-12-08 修复：group 里 pamhc2crops:fruitsdelight:hamimelon 是非法三段式 RL，去掉该条
ServerEvents.recipes(event => {
    event.custom({
        type: 'flavor_immersed_daily:crop_conversion',
        group: ['flavor_immersed_daily:hamimelon', 'croptopia:cantaloupe', 'pamhc2crops:cantaloupeitem']
    }).id('flavor_immersed_daily:crop_conversion/hami_melon')
})
