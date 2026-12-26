GatewaysEvents.waveEntitySpawned(function(event) {
    if (event.waveEntity) event.waveEntity.potionEffects.add('minecraft:glowing', -1, 0, false, true)
})
