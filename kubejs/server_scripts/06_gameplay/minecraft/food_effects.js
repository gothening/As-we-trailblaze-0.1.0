ItemEvents.foodEaten('minecraft:glow_berries', event => {
    event.player.potionEffects.add('minecraft:glowing', 100, 0)
})
