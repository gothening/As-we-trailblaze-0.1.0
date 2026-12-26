// 新世界自动预生成：主世界首次初始化时自动启动 Chunky（As We Trailblaze）
// 注意：Rhino 在 try 块内声明 const 会抛出 "redeclaration of var"，
// 因此本脚本在 try 内统一使用 let。
const $ChunkyProvider = (() => {
	try {
		return Java.loadClass('org.popcraft.chunky.ChunkyProvider')
	} catch (err) {
		console.warn('[As We Trailblaze] Chunky API class not found; automatic pre-generation unavailable.')
		return null
	}
})()

const $LevelResource = Java.loadClass('net.minecraft.world.level.storage.LevelResource')
const $JsonIO = Java.loadClass('dev.latvian.mods.kubejs.util.JsonIO')

const TAG = '[As We Trailblaze]'
const DEFAULT_CONFIG = {
	enabled: true,
	dimension: 'minecraft:overworld',
	centerX: -650,
	centerZ: -640,
	radius: 512,
	shape: 'square',
	pattern: 'concentric'
}

let pendingNewWorld = false
let autoChunkyAttempted = false

function getConfigPath(server) {
	return server.getWorldPath($LevelResource.ROOT).normalize()
		.getParent()
		.getParent()
		.resolve('config')
		.resolve('gothening_chunky_autogen.json')
}

function readConfig(server) {
	try {
		let element = $JsonIO.readJson(getConfigPath(server))
		let obj = $JsonIO.toObject(element)
		return {
			enabled: (obj.get ? obj.get('enabled') : obj.enabled) !== false,
			dimension: String(obj.get ? obj.get('dimension') : obj.dimension) || DEFAULT_CONFIG.dimension,
			centerX: Number(obj.get ? obj.get('centerX') : obj.centerX) || DEFAULT_CONFIG.centerX,
			centerZ: Number(obj.get ? obj.get('centerZ') : obj.centerZ) || DEFAULT_CONFIG.centerZ,
			radius: Number(obj.get ? obj.get('radius') : obj.radius) || DEFAULT_CONFIG.radius,
			shape: String(obj.get ? obj.get('shape') : obj.shape) || DEFAULT_CONFIG.shape,
			pattern: String(obj.get ? obj.get('pattern') : obj.pattern) || DEFAULT_CONFIG.pattern
		}
	} catch (err) {
		console.warn(TAG + ' Failed to read gothening_chunky_autogen.json: ' + err)
		return null
	}
}

function getPersistentData(server) {
	if (!server) return null
	try {
		let direct = server.persistentData
		if (direct !== null && direct !== undefined) return direct
	} catch (err) {}
	try {
		return server.kjs$getPersistentData()
	} catch (err) {}
	return null
}

function isInitialized(server) {
	try {
		let data = getPersistentData(server)
		return !!data && data.getInt('gothening_chunky_initialized') === 1
	} catch (err) {
		return false
	}
}

function markInitialized(server, cfg) {
	try {
		let data = getPersistentData(server)
		if (!data) {
			console.warn(TAG + ' Persistent data unavailable; initialized marker not saved.')
			return false
		}
		data.putInt('gothening_chunky_initialized', 1)
		data.putString('gothening_chunky_dimension', cfg.dimension)
		data.putDouble('gothening_chunky_center_x', cfg.centerX)
		data.putDouble('gothening_chunky_center_z', cfg.centerZ)
		data.putDouble('gothening_chunky_radius', cfg.radius)
		return true
	} catch (err) {
		console.warn(TAG + ' Failed to save initialized marker: ' + err)
		return false
	}
}

function getChunky() {
	if (!$ChunkyProvider) return null
	try {
		return $ChunkyProvider.get()
	} catch (err) {
		return null
	}
}

function getTask(chunky, dimension) {
	try {
		return chunky.getGenerationTasks().get(dimension) || null
	} catch (err) {
		return null
	}
}

function tryAutoStart(server) {
	const cfg = readConfig(server)
	if (!cfg) {
		console.info(TAG + ' Chunky automatic pre-generation unavailable; skipping safely.')
		return
	}
	if (!cfg.enabled) {
		console.info(TAG + ' Chunky automatic pre-generation disabled by config; skipping.')
		return
	}
	if (isInitialized(server)) {
		const chunky = getChunky()
		const task = chunky ? getTask(chunky, cfg.dimension) : null
		if (task && task.getProgress().isComplete()) {
			console.info(TAG + ' Chunky pre-generation already completed; skipping.')
		} else {
			console.info(TAG + ' Chunky automatic pre-generation already initialized; skipping.')
		}
		return
	}
	const chunky = getChunky()
	if (!chunky) {
		console.info(TAG + ' Chunky automatic pre-generation unavailable; skipping safely.')
		return
	}
	try {
		let api = chunky.getApi()
		let running = api.isRunning(cfg.dimension)
		let existing = getTask(chunky, cfg.dimension)
		if (running || existing) {
			console.info(TAG + ' Chunky task already exists; marking initialized and skipping.')
			markInitialized(server, cfg)
			return
		}
		let started = api.startTask(
			cfg.dimension,
			cfg.shape,
			cfg.centerX,
			cfg.centerZ,
			cfg.radius,
			cfg.radius,
			cfg.pattern
		)
		if (started) {
			console.info(TAG + ' Starting automatic Chunky pre-generation:')
			console.info(TAG + ' dimension=' + cfg.dimension)
			console.info(TAG + ' center=(' + cfg.centerX + ',' + cfg.centerZ + ')')
			console.info(TAG + ' radius=' + cfg.radius)
			markInitialized(server, cfg)
		} else {
			console.warn(TAG + ' Chunky startTask returned false; skipping safely.')
		}
	} catch (err) {
		console.warn(TAG + ' Chunky automatic pre-generation failed; skipping safely. ' + err)
	}
}

NativeEvents.onEvent('net.neoforged.neoforge.event.level.LevelEvent$Load', event => {
	let eventLevel = null
	try {
		eventLevel = event.getLevel()
		if (!eventLevel || eventLevel.isClientSide()) return
		if (String(eventLevel.dimension) !== 'minecraft:overworld') return
		let server = eventLevel.getServer()
		if (!server) return
		let isNewWorld = false
		try {
			isNewWorld = !server.overworldData().isInitialized()
		} catch (err) {
			try {
				isNewWorld = !eventLevel.getLevelData().isInitialized()
			} catch (err2) {}
		}
		if (isNewWorld) {
			pendingNewWorld = true
			console.info(TAG + ' New world detected.')
		}
	} catch (err) {
		console.warn(TAG + ' New world detection failed: ' + err)
	}
})

ServerEvents.tick(event => {
	if (!pendingNewWorld || autoChunkyAttempted) return
	pendingNewWorld = false
	autoChunkyAttempted = true
	tryAutoStart(event.server)
})
