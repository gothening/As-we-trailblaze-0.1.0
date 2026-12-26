// 禁止村民睡觉：每 tick 清除 HOME 记忆并唤醒，避免 SleepInBed 对未加载区块的阻塞加载
const $Villager = Java.loadClass('net.minecraft.world.entity.npc.Villager')
const $MemoryModuleType = Java.loadClass('net.minecraft.world.entity.ai.memory.MemoryModuleType')

NativeEvents.onEvent('net.neoforged.neoforge.event.tick.EntityTickEvent$Pre', event => {
	const entity = event.getEntity()
	if (!(entity instanceof $Villager)) return

	const brain = entity.getBrain()
	if (entity.isSleeping()) {
		entity.stopSleeping()
	}
	if (brain.hasMemoryValue($MemoryModuleType.HOME)) {
		brain.eraseMemory($MemoryModuleType.HOME)
	}
})
