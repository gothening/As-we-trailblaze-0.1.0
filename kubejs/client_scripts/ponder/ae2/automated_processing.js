Ponder.registry(event => {
  const id = 'trailblazer:ae2/automated_processing'
  event.create(["ae2:pattern_provider", "ae2:import_bus", "mekanism:enrichment_chamber"]).scene(id, 'ME Automated Processing', id, (scene, util) => {
    const key = 'trailblazer.ponder.ae2/automated_processing.'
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

    scene.configureBasePlate(0, 0, 8)
    scene.scaleSceneView(0.73)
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
    wire([1, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["south", "east"], "channels": 8}}}, true)
    scene.idle(10)
    wire([2, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, true)
    scene.idle(10)
    wire([2, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([3, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west"], "channels": 8}}, "north": {"id": "ae2:pattern_encoding_terminal", "visual": {"powered": true, "missingChannel": false}}}, true)
    scene.idle(10)
    wire([3, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "south"], "channels": 8}}, "north": {"id": "ae2:pattern_encoding_terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    scene.world.showSection([3, 1, 5], Facing.DOWN)
    scene.idle(12)
    caption('s01', [3, 1, 4], 83, false)
    caption('s02', [3, 1, 5], 79, false)
    
    scene.addKeyframe()
    scene.showControls(46, [3.5, 2, 4.5], 'down').rightClick().withItem(Item.of('ae2:blank_pattern'))
    travel('ae2:blank_pattern', [3.5, 2.12, 2.5], [3.5, 2.12, 4.5])
    caption('s03', [3, 1, 4], 65, false)
    scene.showControls(46, [3.5, 2, 4.5], 'down').rightClick().withItem(Item.of('minecraft:clay'))
    caption('s04', [3, 1, 4], 69, false)
    scene.showControls(46, [3.5, 2, 4.5], 'down').rightClick().withItem(Item.of('minecraft:clay_ball'))
    caption('s05', [3, 1, 4], 81, false)
    wire([3, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "south", "east"], "channels": 8}}, "north": {"id": "ae2:pattern_encoding_terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    scene.world.showSection([4, 1, 4], Facing.DOWN)
    scene.idle(12)
    scene.showControls(46, [3.5, 2, 4.5], 'down').rightClick().withItem(Item.of('ae2:processing_pattern'))
    travel('ae2:processing_pattern', [3.5, 2.12, 4.5], [4.5, 2.12, 4.5])
    scene.showControls(46, [4.5, 2, 4.5], 'down').rightClick().withItem(Item.of('ae2:processing_pattern'))
    caption('s06', [4, 1, 4], 70, true)
    
    scene.addKeyframe()
    scene.rotateCameraY(28)
    scene.idle(22)
    scene.world.showSection([5, 1, 4], Facing.DOWN)
    scene.idle(12)
    scene.showControls(46, [5.5, 2, 4.5], 'down').rightClick()
    caption('s07', [5, 1, 4], 83, false)
    caption('s08', [4, 1, 4], 79, false)
    scene.world.showSection([5, 1, 5], Facing.DOWN)
    scene.idle(12)
    scene.showControls(46, [5.5, 2, 5.5], 'down').rightClick().withItem(Item.of('minecraft:coal'))
    caption('s09', [5, 1, 5], 84, false)
    caption('s10', [5, 1, 4], 72, false)
    
    scene.addKeyframe()
    scene.rotateCameraY(-48)
    scene.idle(22)
    caption('s11', [5, 1, 4], 70, false)
    wire([3, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east", "south", "up"], "channels": 8}}, "north": {"id": "ae2:pattern_encoding_terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([3, 2, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["down", "east"], "channels": 8}}}, true)
    scene.idle(10)
    wire([4, 2, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}}, true)
    scene.idle(10)
    wire([5, 2, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}}, true)
    scene.idle(10)
    wire([6, 2, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "down"], "channels": 8}}}, true)
    scene.idle(10)
    wire([6, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["up"], "channels": 8}}, "west": {"id": "ae2:import_bus", "visual": {"powered": true, "missingChannel": false}}}, true)
    scene.idle(10)
    scene.showControls(46, [6.5, 2, 4.5], 'down').rightClick().withItem(Item.of('ae2:import_bus'))
    caption('s12', [6, 1, 4], 84, false)
    caption('s13', [6, 1, 4], 83, false)
    
    scene.addKeyframe()
    scene.rotateCameraY(20)
    scene.idle(22)
    scene.showControls(46, [2.5, 2, 4.5], 'down').rightClick().withItem(Item.of('minecraft:clay_ball'))
    caption('s14', [2, 1, 4], 74, false)
    caption('s15', [3, 1, 5], 74, false)
    travel('minecraft:clay', [1.5, 2.12, 5.5], [4.5, 2.12, 4.5])
    travel('minecraft:clay', [4.5, 2.12, 4.5], [5.5, 2.12, 4.5])
    caption('s16', [4, 1, 4], 65, false)
    scene.world.setBlock([5, 1, 4], 'mekanism:enrichment_chamber[facing=north,active=true]', false)
    scene.idle(10)
    caption('s17', [5, 1, 4], 74, true)
    scene.world.setBlock([5, 1, 4], 'mekanism:enrichment_chamber[facing=north,active=false]', false)
    scene.idle(10)
    scene.showControls(46, [5.5, 2, 4.5], 'down').rightClick().withItem(Item.of('minecraft:clay_ball'))
    caption('s18', [5, 1, 4], 81, false)
    travel('minecraft:clay_ball', [5.5, 2.12, 4.5], [6.5, 2.12, 4.5])
    caption('s19', [6, 1, 4], 69, true)
    travel('minecraft:clay_ball', [6.5, 2.12, 4.5], [6.5, 3.12, 4.5])
    travel('minecraft:clay_ball', [6.5, 3.12, 4.5], [3.5, 3.12, 4.5])
    travel('minecraft:clay_ball', [3.5, 3.12, 4.5], [3.5, 2.12, 4.5])
    travel('minecraft:clay_ball', [3.5, 2.12, 4.5], [1.5, 2.12, 5.5])
    caption('s20', [3, 1, 5], 76, true)
    
    scene.addKeyframe()
    scene.rotateCameraY(18)
    scene.idle(22)
    caption('s21', [5, 1, 5], 74, false)
    caption('s22', [4, 1, 4], 79, false)
    caption('s23', [3, 1, 4], 76, false)
    caption('s24', [6, 1, 4], 81, true)
    scene.markAsFinished()
  })
})
