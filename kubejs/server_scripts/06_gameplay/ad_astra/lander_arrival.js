// Ad Astra 进轨道维度后的落点修正。
// 上游落点固定在 atmosphereLeave（config/ad_astra.jsonc:19 = 600），而空间站结构在
// ServerboundConstructSpaceStationPacket 里固定建在 y=100，于是进站要先乘 lander 在真空里
// 掉 500 格：Lander.positionRider 每 tick 把 angle 叠到乘客 yaw（按移动键视角就转），
// Lander.isSafeToDismount 只认 onGround，LivingEntityMixin 又在 y > atmosphereLeave-10 时
// 取消 stopRiding，全程下不了车。这里在轨道维度把高空 lander 直接落到脚下最高实心方块上。
PlayerEvents.tick(event => {
    var player = event.player
    var level = player.level
    if (level.isClientSide()) return
    if (player.getServer().getTickCount() % 10 !== 0) return
    var vehicle = player.vehicle
    if (!vehicle || vehicle.type !== 'ad_astra:lander') return
    if (String(level.dimension).indexOf('_orbit') === -1) return
    if (vehicle.y <= 300) return        // lander 只能下降不能爬升，轨道维度高空只可能是刚抵达
    var x = Math.floor(vehicle.x)
    var z = Math.floor(vehicle.z)
    var top = -1000
    for (var y = 319; y > -64; y--) {
        if (!level.getBlock(x, y, z).blockState.isAir()) { top = y; break }
    }
    if (top < 0) return                // 这一列没有结构，别把人丢进虚空
    vehicle.setPos(vehicle.x, top + 1, vehicle.z)
})
