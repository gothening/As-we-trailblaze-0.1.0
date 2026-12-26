NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingDropsEvent', function(event) {
    if (!event.getEntity().getPersistentData().contains('gateways.owner')) return
    if (event.getEntity().getTags().contains('awt_echo_of_war')) return
    event.getDrops().clear()
})
