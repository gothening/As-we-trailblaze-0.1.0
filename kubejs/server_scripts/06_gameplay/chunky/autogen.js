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

const $JsonIO = Java.loadClass('dev.latvian.mods.kubejs.util.JsonIO')
const TAG = '[As We Trailblaze] Chunky '
let awtChunkyServer = null
let awtChunkyWatch = null

function awtChunkyConfig() {
    let path = Java.loadClass('net.neoforged.fml.loading.FMLPaths').CONFIGDIR.get()
        .resolve('gothening_chunky_autogen.json')
    let json = $JsonIO.readJson(path)
    if (json == null) throw Error('missing configuration: ' + path)
    let obj = json.getAsJsonObject()
    function value(key) {
        let item = obj.get(key)
        if (item == null || !item.isJsonPrimitive()) throw Error('missing or invalid ' + key)
        return item.getAsJsonPrimitive()
    }
    function text(key) {
        let item = value(key)
        if (!item.isString() || !String(item.getAsString()).trim()) throw Error('invalid ' + key)
        return String(item.getAsString()).trim()
    }
    function number(key) {
        let item = value(key)
        let raw = String(item.getAsString()).trim()
        if (!raw || item.isBoolean() || !isFinite(Number(raw))) throw Error('invalid ' + key)
        return Number(raw)
    }
    if (!value('enabled').isBoolean()) throw Error('invalid enabled')
    if (!value('enabled').getAsBoolean()) return null
    let cfg = { dimension: text('dimension'), shape: text('shape'), pattern: text('pattern'),
        x: number('centerX'), z: number('centerZ'), radius: number('radius') }
    if (cfg.radius < 0) throw Error('negative radius')
    return cfg
}

function awtChunkyStatus(ctx, status) {
    if (String(ctx.data.getString(ctx.key)) === status) return
    ctx.data.putString(ctx.key, status)
    console.info(TAG + ctx.key + ' ' + status)
}

function awtChunkyCheck(ctx, first) {
    let cfg = ctx.cfg
    let api = ctx.chunky.getApi()
    let live = ctx.chunky.getGenerationTasks().get(cfg.dimension)
    let task = live || ctx.chunky.getTaskLoader().loadTask(ctx.world).orElse(null)
    if (ctx.watched && ctx.watched.getProgress().isComplete()) {
        awtChunkyStatus(ctx, 'complete')
        return false
    }
    if (task) {
        let sel = task.getSelection()
        if (String(sel.world().getName()) !== cfg.dimension || sel.centerX() !== cfg.x ||
            sel.centerZ() !== cfg.z || sel.radiusX() !== cfg.radius || sel.radiusZ() !== cfg.radius ||
            String(sel.shape()) !== cfg.shape || String(sel.pattern()) !== cfg.pattern) {
            awtChunkyStatus(ctx, 'different_task')
            return false
        }
        if (task.isCancelled()) awtChunkyStatus(ctx, 'cancelled')
        else if (task.getProgress().isComplete()) awtChunkyStatus(ctx, 'complete')
        else if (!live) awtChunkyStatus(ctx, 'paused')
        else {
            ctx.watched = live
            awtChunkyStatus(ctx, 'running')
            return true
        }
        return false
    }
    if (api.isRunning(cfg.dimension)) {
        awtChunkyStatus(ctx, 'unknown')
        return false
    }
    if (!first || ctx.data.contains(ctx.key) || ctx.data.getInt('gothening_chunky_initialized') === 1 ||
        ctx.data.contains('awt_chunky_attempt')) {
        awtChunkyStatus(ctx, ctx.watched && ctx.watched.isCancelled() ? 'cancelled' : 'unknown')
        return false
    }
    if (!ctx.fresh) return false
    ctx.data.putString('awt_chunky_attempt', ctx.key)
    awtChunkyStatus(ctx, 'starting')
    let started = api.startTask(cfg.dimension, cfg.shape, cfg.x, cfg.z, cfg.radius, cfg.radius, cfg.pattern)
    awtChunkyStatus(ctx, started ? 'running' : 'failed')
    if (started) ctx.watched = ctx.chunky.getGenerationTasks().get(cfg.dimension)
    return started
}

ServerEvents.tick(event => {
    let server = event.server
    try {
        if (!awtChunkyServer || !awtChunkyServer.equals(server)) {
            awtChunkyServer = server
            awtChunkyWatch = null
            let cfg = awtChunkyConfig()
            if (!cfg) {
                console.info(TAG + 'disabled')
                return
            }
            if (!$ChunkyProvider) throw Error('provider unavailable')
            let chunky = $ChunkyProvider.get()
            let input = Java.loadClass('org.popcraft.chunky.util.Input')
            let world = input.tryWorld(chunky, cfg.dimension).orElse(null)
            if (!world) throw Error('missing dimension ' + cfg.dimension)
            if (!input.tryPattern(cfg.pattern).isPresent() || !input.tryShape(cfg.shape).isPresent())
                throw Error('invalid shape or pattern')
            let fresh = Java.loadClass('com.gothening.trailblazer.world.WorldInitialization').isNewWorld(server)
            let key = 'awt_chunky:' + [cfg.dimension, cfg.x, cfg.z, cfg.radius, cfg.shape, cfg.pattern].join('|')
            let data = server.persistentData
            if (!fresh && !data.contains(key) && data.getInt('gothening_chunky_initialized') !== 1) return
            if (['complete','cancelled','failed'].indexOf(String(data.getString(key))) >= 0) return
            let ctx = {cfg: cfg, data: data, fresh: fresh, key: key, chunky: chunky, world: world}
            awtChunkyWatch = ctx
            if (!awtChunkyCheck(ctx, true)) awtChunkyWatch = null
        } else if (awtChunkyWatch && server.getTickCount() % 20 === 0) {
            if (!awtChunkyCheck(awtChunkyWatch, false)) awtChunkyWatch = null
        }
    } catch (err) {
        if (awtChunkyWatch) awtChunkyStatus(awtChunkyWatch, 'unknown')
        awtChunkyWatch = null
        console.warn(TAG + 'skipped: ' + err)
    }
})
