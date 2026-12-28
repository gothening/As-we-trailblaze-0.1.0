var awtGrantQueue = {}
function awtGrantAdvancement(player, id) {
    var uuid = String(player.uuid)
    var queue = awtGrantQueue[uuid]
    if (!queue) queue = awtGrantQueue[uuid] = {}
    if (queue[id]) return
    queue[id] = { attempts: 0, due: Infinity }
    awtTryGrant(player, id, queue)
}

function awtTryGrant(player, id, queue) {
    var task = queue[id]
    var key = 'awt_granted_' + id
    var data = player.persistentData
    var failure = 'progress incomplete'
    try {
        var location = Java.loadClass('net.minecraft.resources.ResourceLocation').parse(id)
        var holder = player.server.getAdvancements().get(location)
        if (holder == null) throw Error('missing advancement')
        var progress = player.getAdvancements()
        if (!progress.getOrStartProgress(holder).isDone()) {
            // A previous grant may have been revoked by an administrator.
            if (data.getBoolean(key)) {
                delete queue[id]
                return
            }
            player.server.runCommandSilent('advancement grant ' + player.username + ' only ' + id)
        }
        if (progress.getOrStartProgress(holder).isDone()) {
            data.putBoolean(key, true)
            delete queue[id]
            return
        }
    } catch (err) {
        failure = String(err)
    }
    var delays = [20, 80, 320]
    if (task.attempts >= delays.length) {
        console.warn('[AWT] grant stopped ' + player.username + ' ' + id + ': ' + failure)
        delete queue[id]
        return
    }
    if (task.attempts === 0) console.warn('[AWT] grant retry ' + id + ': ' + failure)
    task.due = player.server.getTickCount() + delays[task.attempts++]
}

PlayerEvents.tick(event => {
    var player = event.player
    var queue = awtGrantQueue[String(player.uuid)]
    if (!queue) return
    var now = player.server.getTickCount()
    Object.keys(queue).forEach(id => {
        if (queue[id] && queue[id].due <= now) awtTryGrant(player, id, queue)
    })
})
PlayerEvents.loggedOut(event => { delete awtGrantQueue[String(event.player.uuid)] })
