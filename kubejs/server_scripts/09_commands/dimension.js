// /dimension <维度ID>：OP 维度跳转。主世界落点为世界出生点；其它维度没有独立出生点，落点为 (0, 海平面, 0)
ServerEvents.commandRegistry(event => {
    const { commands: Commands, arguments: Arguments } = event

    event.register(
        Commands.literal('dimension')
            .requires(source => source.hasPermission(2))
            .then(
                // DIMENSION 自带维度 ID 补全，且对无效 ID 抛 CommandSyntaxException，省掉手工遍历维度
                Commands.argument('dimension', Arguments.DIMENSION.create(event))
                    .executes(ctx => {
                        const source = ctx.source
                        const player = source.player
                        if (!player) {
                            source.sendFailure(Text.of('该命令只能由玩家执行'))
                            return 0
                        }

                        // 该节点的解析值本身就是 ResourceLocation，用它取原始 ID 拼提示语
                        const id = String(Arguments.RESOURCE_LOCATION.getResult(ctx, 'dimension'))

                        if (String(player.level.getDimension()) === id) {
                            source.sendFailure(Text.of('已经处于该维度'))
                            return 0
                        }

                        let target
                        try {
                            target = Arguments.DIMENSION.getResult(ctx, 'dimension')
                        } catch (e) {
                            source.sendFailure(Text.of(`维度不存在或不可用：${id}`))
                            return 0
                        }

                        const spawn = target.getSharedSpawnPos()
                        const overworld = id === 'minecraft:overworld'
                        const x = overworld ? spawn.getX() : 0
                        const z = overworld ? spawn.getZ() : 0
                        const y = overworld ? spawn.getY() : target.getSeaLevel()
                        const yaw = overworld ? target.getSharedSpawnAngle() : 0

                        // KubeJS 把 Entity#getXRot 重命名为 getPitch（EntityMixin 上 RemapForJS），原名在 JS 里不存在
                        const ok = player.teleportToLevel(target, x + 0.5, y, z + 0.5, yaw, player.getPitch())
                        if (!ok) {
                            source.sendFailure(Text.of(`无法传送至维度：${id}`))
                            return 0
                        }

                        source.sendSuccess(Text.of(`已传送至维度：${id}`), false)
                        return 1
                    })
            )
    )
})
