// AWT - 科技小注 (awt:technology)
// 本版 KubeJS 无 ServerEvents.advancement，根节点用 minecraft:impossible 定义，
// 进入世界即由本脚本授予；各模组根节点的直接子节点已改挂到本根下（见 data/<ns>/advancement/）。

const TECH = 'awt:technology/'

// root：进入世界即完成
PlayerEvents.loggedIn(event => {
    awtGrantAdvancement(event.player, TECH + 'root')
})
