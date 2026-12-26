// AWT - 08_advancements 共用的幂等授予入口
function awtGrantAdvancement(player, id) {
    var key = 'awt_granted_' + id
    if (player.persistentData.getBoolean(key)) return
    player.persistentData.putBoolean(key, true)
    player.server.runCommandSilent('advancement grant ' + player.username + ' only ' + id)
}
