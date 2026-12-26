Ponder.registry(event => {
  const id = 'trailblazer:ae2/me_controller'
  event.create(["ae2:controller", "ae2:fluix_smart_cable", "ae2:fluix_smart_dense_cable"]).scene(id, 'ME Controllers and Channels', id, (scene, util) => {
    const key = 'trailblazer.ponder.ae2/me_controller.'
    function wire(bus, data, first) {
      scene.world.modifyBlockEntityNBT(bus, 'net.minecraft.world.level.block.entity.BlockEntity', tag => {
        tag.cable = data.cable
        if (data.north) tag.north = data.north
        if (data.west) tag.west = data.west
      }, true)
      if (!first) return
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
    }
    function travel(item, start, end) {
      const v = []
      for (let i = 0; i < 3; i++) v.push((end[i] - start[i]) / 10.86)
      const link = scene.world.createItemEntity(start, v, Item.of(item))
      scene.world.modifyEntity(link, entity => entity.setNoGravity(true))
      scene.idle(14)
      scene.world.removeEntity(link)
    }
    function caption(k, p, duration, ok) {
      scene.overlay.showOutline(ok ? PonderPalette.GREEN : PonderPalette.BLUE, 'me_focus', p, duration)
      scene.text(duration, Text.translate(key + k), [p[0]+0.5,p[1]+0.85,p[2]+0.5])
      scene.idle(duration + 6)
    }

    scene.configureBasePlate(0, 0, 11)
    scene.scaleSceneView(0.58)
    scene.showBasePlate()
    scene.idle(18)
    scene.world.showSection([2, 1, 6], Facing.DOWN)
    scene.idle(12)
    scene.world.showSection([1, 1, 6], Facing.DOWN)
    scene.idle(12)
    scene.world.showSection([1, 1, 5], Facing.DOWN)
    scene.idle(12)
    scene.world.modifyBlockEntityNBT([1, 1, 5], 'net.minecraft.world.level.block.entity.BlockEntity', tag => {
      tag.visual = {online: true, cell0: {id:'ae2:item_storage_cell_1k',state:'NOT_EMPTY'}}
    }, true)
    wire([1, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["south"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, true)
    scene.idle(18)
    caption('s01', [1, 1, 5], 96, false)
    caption('s02', [1, 1, 4], 90, false)
    
    scene.addKeyframe()
    wire([1, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["south", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([2, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, true)
    scene.idle(18)
    wire([3, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, true)
    scene.idle(18)
    wire([4, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, true)
    scene.idle(18)
    caption('s03', [4, 1, 4], 80, false)
    wire([1, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["south", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([2, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([3, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([4, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([5, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}}, true)
    scene.idle(18)
    wire([6, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, true)
    scene.idle(18)
    wire([7, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, true)
    scene.idle(18)
    wire([8, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, true)
    scene.idle(18)
    caption('s04', [8, 1, 4], 80, false)
    caption('s05', [5, 1, 4], 94, false)
    scene.showControls(46, [9.5, 2, 4.5], 'down').rightClick().withItem(Item.of('ae2:terminal'))
    wire([1, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["south", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([2, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([3, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([4, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([5, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}}, false)
    wire([6, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([7, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([8, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([9, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, true)
    scene.idle(18)
    caption('s06', [9, 1, 4], 100, true)
    
    scene.addKeyframe()
    scene.rotateCameraY(16)
    scene.idle(22)
    wire([1, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["south", "east"], "channels": 0}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": true}}}, false)
    wire([2, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 0}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": true}}}, false)
    wire([3, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 0}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": true}}}, false)
    wire([4, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 0}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": true}}}, false)
    wire([5, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 0}}}, false)
    wire([6, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 0}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": true}}}, false)
    wire([7, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 0}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": true}}}, false)
    wire([8, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 0}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": true}}}, false)
    wire([9, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west"], "channels": 0}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": true}}}, false)
    scene.world.modifyBlockEntityNBT([1, 1, 5], 'net.minecraft.world.level.block.entity.BlockEntity', tag => {
      tag.visual = {online: false, cell0: {id:'ae2:item_storage_cell_1k',state:'NOT_EMPTY'}}
    }, true)
    caption('s07', [1, 1, 5], 104, false)
    caption('s08', [1, 1, 4], 94, false)
    
    scene.addKeyframe()
    scene.world.showSection([5, 1, 5], Facing.DOWN)
    scene.idle(12)
    scene.world.modifyBlockEntityNBT([1, 1, 5], 'net.minecraft.world.level.block.entity.BlockEntity', tag => {
      tag.visual = {online: true, cell0: {id:'ae2:item_storage_cell_1k',state:'NOT_EMPTY'}}
    }, true)
    wire([1, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["south", "east"], "channels": 2}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([2, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 3}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([3, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 4}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([4, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 5}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([5, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["south", "west", "east"], "channels": 8}}}, false)
    wire([6, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 3}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([7, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 2}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([8, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 1}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([9, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west"], "channels": 0}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": true}}}, false)
    caption('s09', [5, 1, 5], 96, true)
    caption('s10', [5, 1, 5], 80, false)
    caption('s11', [5, 1, 5], 92, false)
    caption('s12', [5, 1, 4], 90, false)
    caption('s13', [4, 1, 4], 96, false)
    
    scene.addKeyframe()
    scene.rotateCameraY(-16)
    scene.idle(22)
    scene.showControls(46, [5.5, 2, 4.5], 'down').rightClick().withItem(Item.of('ae2:fluix_smart_dense_cable'))
    wire([1, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["south", "east"], "channels": 2}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([2, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 3}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([3, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 4}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([4, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 5}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([5, 1, 4], {"cable": {"id": "ae2:fluix_smart_dense_cable", "visual": {"powered": true, "connections": ["south", "west", "east"], "channels": 9}}}, false)
    wire([6, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 4}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([7, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 3}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([8, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 2}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([9, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west"], "channels": 1}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    caption('s14', [5, 1, 4], 96, true)
    scene.overlay.showOutline(PonderPalette.GREEN, 'left_branch', [1,1,4,4,1,4], 82)
    caption('s15', [4, 1, 4], 82, true)
    scene.overlay.showOutline(PonderPalette.GREEN, 'right_branch', [6,1,4,9,1,4], 90)
    caption('s16', [6, 1, 4], 90, true)
    
    scene.addKeyframe()
    scene.rotateCameraY(35)
    scene.idle(22)
    scene.showControls(46, [5.5, 2, 6.5], 'down').rightClick().withItem(Item.of('ae2:controller'))
    scene.world.showSection([5, 1, 6], Facing.DOWN)
    scene.idle(12)
    caption('s17', [5, 1, 6], 94, false)
    caption('s18', [5, 1, 5], 92, false)
    caption('s19', [5, 1, 6], 94, false)
    wire([1, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["south", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([2, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([3, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([4, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([5, 1, 4], {"cable": {"id": "ae2:fluix_smart_dense_cable", "visual": {"powered": true, "connections": ["south", "west", "east"], "channels": 32}}}, false)
    wire([6, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([7, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([8, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([9, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    caption('s20', [5, 1, 4], 96, true)
    scene.markAsFinished()
  })
})
