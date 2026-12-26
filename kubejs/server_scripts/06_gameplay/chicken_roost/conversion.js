// Converts a vanilla chicken when the player uses one of the selected materials.
// Only the seven conversions requested for this pack are included.
ItemEvents.entityInteracted(event => {
    if (event.level.isClientSide()) return
    if (String(event.hand || "") !== "MAIN_HAND") return
    if (!event.target || event.target.type !== "minecraft:chicken") return
    if (!event.item || event.item.empty) return

    const conversions = {
        'minecraft:gravel': 'c_gravel',
        'minecraft:flint': 'c_flint',
        'minecraft:bone': 'c_bone',
        'minecraft:sand': 'c_sand',
        'minecraft:quartz': 'c_quartz',
        'minecraft:netherrack': 'c_netherrack',
        'minecraft:end_stone': 'c_endstone'
    }

    const itemId = String(event.item.id)
    const chickenType = conversions[itemId]
    if (!chickenType) return

    const chicken = event.target
    const player = event.player
    const lockKey = 'gothening_chicken_conversion_lock'

    if (chicken.persistentData.getBoolean(lockKey)) return
    chicken.persistentData.putBoolean(lockKey, true)

    const x = chicken.x
    const y = chicken.y
    const z = chicken.z

    if (!player.isCreative()) {
        event.item.shrink(1)
    }

    chicken.discard()

    const convertedChicken = event.level.createEntity('chicken_roost:' + chickenType)
    convertedChicken.setPos(x, y, z)
    convertedChicken.mergeNbt({
        Age: 0,
        Health: 4.0
    })
    convertedChicken.spawn()
})
