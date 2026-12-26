// 在 AllTheModium 的 Mining Dimension 开启创造飞行
const MINING_DIM = 'allthemodium:mining'

PlayerEvents.tick(event => {
	const player = event.player

	// 创造/旁观模式的飞行由游戏模式管理，跳过以免误收回
	if (player.isCreative() || player.isSpectator()) return

	const dim = String(player.level.dimension)
	const prev = player.persistentData.getString('awt_last_dim')
	player.persistentData.putString('awt_last_dim', dim)

	// 只在 Mining 维度内补授飞行；不每 tick 对齐 mayfly，否则会覆盖饰品（光锥等）授予的飞行
	if (dim === MINING_DIM) {
		if (!player.abilities.mayfly) {
			player.abilities.mayfly = true
			player.onUpdateAbilities()
		}
		return
	}

	// 只在刚离开 Mining 维度（或本会话首次见到）时收回一次
	if (prev !== dim && player.abilities.mayfly) {
		player.abilities.mayfly = false
		player.abilities.flying = false
		player.onUpdateAbilities()
	}
})
