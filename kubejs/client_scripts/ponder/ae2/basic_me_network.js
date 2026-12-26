Ponder.registry(event => {
  const id = 'trailblazer:ae2/basic_me_network'
  const driveItem = 'ae2:drive'
  const terminalItem = 'ae2:terminal'
  const acceptorItem = 'ae2:energy_acceptor'
  const cell = 'ae2:item_storage_cell_1k'
  const cable = 'ae2:fluix_glass_cable'
  const iron = 'minecraft:iron_ingot'

  event.create([driveItem, terminalItem, acceptorItem]).scene(
    id, 'Introduction to ME Networks', id, (scene, util) => {
      const gen = [4, 1, 3]
      const power = [3, 1, 3]
      const drive = [2, 1, 3]
      const bus = [1, 1, 3]
      const slot = [2.75, 1.87, 2.98]
      const screen = [1.5, 1.5, 2.98]
      const blue = PonderPalette.BLUE
      const green = PonderPalette.GREEN
      const key = 'trailblazer.ponder.ae2/basic_me_network.'

      function note(name, ticks, point) {
        const message = Text.translate(key + name)
        if (point) scene.text(ticks, message, point)
        else scene.text(ticks, message)
        scene.idle(ticks + 6)
      }

      function reveal(pos) {
        scene.world.showSection(pos, Facing.DOWN)
        scene.idle(16)
      }

      function focus(box, color, ticks) {
        scene.overlay.showOutline(color, 'me_focus', box, ticks)
      }

      // AE2 的 visual 数据只用于客户端演示。
      function showDrive(state) {
        scene.world.modifyBlockEntityNBT(drive, 'net.minecraft.world.level.block.entity.BlockEntity', tag => {
          const view = { online: true }
          if (state) view.cell0 = { id: cell, state: state }
          tag.visual = view
        }, true)
      }

      function showBus(withTerminal) {
        scene.world.modifyBlockEntityNBT(bus, 'net.minecraft.world.level.block.entity.BlockEntity', tag => {
          tag.cable = { id: cable, visual: { connections: ['east'], powered: true } }
          if (withTerminal) {
            tag.north = { id: terminalItem, visual: { powered: true, missingChannel: false } }
          }
        }, true)
      }

      function moveItem(item, point, inward) {
        const from = [point[0], point[1] - 0.16, inward ? 1.25 : 2.78]
        const velocity = [0, 0, inward ? 0.09 : -0.09]
        const link = scene.world.createItemEntity(from, velocity, Item.of(item))
        scene.world.modifyEntity(link, entity => entity.setNoGravity(true))
        scene.idle(20)
        scene.world.removeEntity(link)
      }

      scene.configureBasePlate(0, 0, 6)
      scene.scaleSceneView(0.88)
      scene.showBasePlate()
      scene.idle(18)
      note('intro', 80)

      scene.addKeyframe()
      reveal(gen)
      scene.showControls(55, [4.5, 2, 3.5], 'down').withItem(Item.of('minecraft:coal'))
      note('fuel', 76, [4.5, 1.5, 3])
      reveal(power)
      focus(power, blue, 86)
      note('power', 86, [3.5, 1.65, 3])

      scene.addKeyframe()
      showDrive(null)
      reveal(drive)
      note('drive', 84, [2.5, 1.5, 3])
      scene.showControls(48, slot, 'down').rightClick()
      scene.idle(50)
      note('insert', 74, slot)
      moveItem(cell, slot, true)
      showDrive('EMPTY')
      scene.idle(14)

      scene.addKeyframe()
      scene.rotateCameraY(18)
      scene.idle(24)
      showBus(false)
      // 直接使用 AE2 方块实体的模型数据，避免虚拟世界丢失部件。
      const busPos = new BlockPos(bus[0], bus[1], bus[2])
      scene.world.addElement().onRenderFirst(ctx => {
        const level = ctx.getWorld()
        const host = level.getBlockEntity(busPos)
        if (host == null) return
        const pose = ctx.getGraphics().pose()
        pose.pushPose()
        try {
          pose.translate(bus[0], bus[1], bus[2])
          Client.getBlockRenderer().renderSingleBlock(
            level.getBlockState(busPos), pose, ctx.getBuffer(),
            15728880, 10 << 16, host.getModelData(), null
          )
        } finally {
          pose.popPose()
        }
      })
      scene.idle(16)
      focus(bus, blue, 72)
      note('cable', 72, [1.5, 1.5, 3.5])
      scene.showControls(46, screen, 'down').rightClick().withItem(Item.of(terminalItem))
      scene.idle(48)
      showBus(true)
      scene.idle(12)
      note('terminal', 80, screen)
      focus([1, 1, 3, 3, 1, 3], green, 70)
      note('network', 70, [2.5, 2, 3.5])

      scene.addKeyframe()
      scene.showControls(42, screen, 'down').rightClick()
      scene.idle(44)
      note('deposit', 80, screen)
      moveItem(iron, screen, true)
      showDrive('NOT_EMPTY')
      scene.idle(14)
      note('withdraw', 76, screen)
      moveItem(iron, screen, false)
      showDrive('EMPTY')
      scene.idle(14)

      scene.addKeyframe()
      scene.rotateCameraY(-18)
      scene.idle(24)
      focus(power, blue, 44)
      note('recap_power', 44, [3.5, 2, 3.5])
      focus(drive, blue, 44)
      note('recap_drive', 44, [2.5, 2, 3.5])
      scene.overlay.chaseBoundingBoxOutline(green, 'me_cell',
        AABB.of(2.55, 1.80, 2.94, 2.95, 1.96, 3.10), 50)
      note('recap_cell', 50, slot)
      scene.overlay.chaseBoundingBoxOutline(blue, 'me_wire',
        AABB.of(1.33, 1.33, 3.31, 2, 1.67, 3.69), 44)
      note('recap_cable', 44, [1.5, 1.5, 3.5])
      scene.overlay.chaseBoundingBoxOutline(green, 'me_screen',
        AABB.of(1.04, 1.04, 2.97, 1.96, 1.96, 3.27), 44)
      note('recap_terminal', 44, screen)
      note('finish', 92)
      scene.markAsFinished()
    }
  )
})
