// 在 AllTheModium 的 Mining Dimension 开启创造飞行
const MINING_DIM = 'allthemodium:mining'

const AWTMiningFlight = Java.loadClass('net.neoforged.neoforge.common.NeoForgeMod').CREATIVE_FLIGHT
const AWTMiningModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
const AWTMiningAdd = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation').ADD_VALUE
const AWTMiningId = Java.loadClass('net.minecraft.resources.ResourceLocation').parse('trailblazer:mining_flight')

PlayerEvents.tick(event => {
    const player = event.player
    const flight = player.getAttribute(AWTMiningFlight)
    if (flight == null) return
    const eligible = player.isAlive() && String(player.level.dimension) === MINING_DIM &&
        String(player.gameMode.getGameModeForPlayer().name()) === 'SURVIVAL'
    if (eligible) {
        if (!flight.hasModifier(AWTMiningId)) {
            flight.addTransientModifier(new AWTMiningModifier(AWTMiningId, 1, AWTMiningAdd))
        }
        return
    }
    if (!flight.hasModifier(AWTMiningId)) return
    flight.removeModifier(AWTMiningId)
    if (!player.isCreative() && !player.isSpectator() && player.abilities.flying && !player.mayFly()) {
        player.abilities.flying = false
        player.onUpdateAbilities()
    }
})
