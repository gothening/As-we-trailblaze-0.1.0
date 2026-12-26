Ponder.registry(event => {
  const id = 'trailblazer:ae2/autocrafting'
  event.create(["ae2:pattern_provider", "ae2:molecular_assembler", "ae2:pattern_encoding_terminal", "ae2:1k_crafting_storage"]).scene(id, 'ME Autocrafting', id, (scene, util) => {
    const key = 'trailblazer.ponder.ae2/autocrafting.'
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
    caption('s01', [2, 1, 4], 70, false)
    wire([2, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "east"], "channels": 8}}, "north": {"id": "ae2:terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    wire([3, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west"], "channels": 8}}, "north": {"id": "ae2:pattern_encoding_terminal", "visual": {"powered": true, "missingChannel": false}}}, true)
    scene.idle(10)
    caption('s02', [3, 1, 4], 81, false)
    
    scene.addKeyframe()
    scene.rotateCameraY(20)
    scene.idle(22)
    wire([3, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "south"], "channels": 8}}, "north": {"id": "ae2:pattern_encoding_terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    scene.world.showSection([3, 1, 5], Facing.DOWN)
    scene.idle(12)
    caption('s03', [3, 1, 5], 70, false)
    caption('s04', [3, 1, 5], 70, false)
    scene.world.showSection([3, 1, 6], Facing.DOWN)
    scene.idle(12)
    caption('s05', [3, 1, 6], 70, false)
    caption('s06', [3, 1, 6], 76, false)
    wire([1, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["south", "east", "north"], "channels": 8}}}, false)
    scene.world.showSection([1, 1, 3], Facing.DOWN)
    scene.idle(12)
    caption('s07', [1, 1, 3], 70, false)
    
    scene.addKeyframe()
    scene.rotateCameraY(-20)
    scene.idle(22)
    wire([3, 1, 4], {"cable": {"id": "ae2:fluix_smart_cable", "visual": {"powered": true, "connections": ["west", "south", "east"], "channels": 8}}, "north": {"id": "ae2:pattern_encoding_terminal", "visual": {"powered": true, "missingChannel": false}}}, false)
    scene.world.showSection([4, 1, 4], Facing.DOWN)
    scene.idle(12)
    caption('s08', [4, 1, 4], 70, false)
    scene.world.showSection([5, 1, 4], Facing.DOWN)
    scene.idle(12)
    caption('s09', [5, 1, 4], 83, false)
    
    scene.addKeyframe()
    scene.showControls(46, [3.5, 2, 4.5], 'down').rightClick().withItem(Item.of('ae2:blank_pattern'))
    travel('ae2:blank_pattern', [3.5, 2.12, 2.5], [3.5, 2.12, 4.5])
    caption('s10', [3, 1, 4], 60, false)
    scene.showControls(46, [3.5, 2, 4.5], 'down').rightClick().withItem(Item.of('minecraft:oak_planks'))
    caption('s11', [3, 1, 4], 70, false)
    scene.showControls(46, [3.5, 2, 4.5], 'down').rightClick().withItem(Item.of('ae2:crafting_pattern'))
    travel('ae2:crafting_pattern', [3.5, 2.12, 4.5], [4.5, 2.12, 4.5])
    scene.showControls(46, [4.5, 2, 4.5], 'down').rightClick().withItem(Item.of('ae2:crafting_pattern'))
    caption('s12', [4, 1, 4], 63, true)
    
    scene.addKeyframe()
    scene.showControls(46, [2.5, 2, 4.5], 'down').rightClick().withItem(Item.of('minecraft:stick'))
    caption('s13', [2, 1, 4], 81, false)
    caption('s14', [3, 1, 5], 77, false)
    travel('minecraft:oak_planks', [1.5, 2.12, 5.5], [4.5, 2.12, 4.5])
    travel('minecraft:oak_planks', [4.5, 2.12, 4.5], [5.5, 2.12, 4.5])
    caption('s15', [5, 1, 4], 67, false)
    travel('minecraft:stick', [5.5, 2.12, 4.5], [4.5, 2.12, 4.5])
    travel('minecraft:stick', [4.5, 2.12, 4.5], [1.5, 2.12, 5.5])
    caption('s16', [1, 1, 5], 74, true)
    travel('minecraft:stick', [2.5, 2.12, 4.5], [2.5, 2.12, 2.5])
    
    scene.addKeyframe()
    scene.showControls(46, [3.5, 2, 4.5], 'down').rightClick().withItem(Item.of('ae2:blank_pattern'))
    travel('ae2:blank_pattern', [3.5, 2.12, 2.5], [3.5, 2.12, 4.5])
    scene.showControls(46, [3.5, 2, 4.5], 'down').rightClick().withItem(Item.of('minecraft:coal'))
    caption('s17', [3, 1, 4], 79, false)
    scene.showControls(46, [3.5, 2, 4.5], 'down').rightClick().withItem(Item.of('ae2:crafting_pattern'))
    travel('ae2:crafting_pattern', [3.5, 2.12, 4.5], [4.5, 2.12, 4.5])
    scene.showControls(46, [4.5, 2, 4.5], 'down').rightClick().withItem(Item.of('ae2:crafting_pattern'))
    scene.showControls(46, [2.5, 2, 4.5], 'down').rightClick().withItem(Item.of('minecraft:torch'))
    caption('s18', [2, 1, 4], 81, false)
    caption('s19', [3, 1, 5], 76, false)
    travel('minecraft:oak_planks', [1.5, 2.12, 5.5], [4.5, 2.12, 4.5])
    travel('minecraft:oak_planks', [4.5, 2.12, 4.5], [5.5, 2.12, 4.5])
    travel('minecraft:stick', [5.5, 2.12, 4.5], [4.5, 2.12, 4.5])
    caption('s20', [4, 1, 4], 65, false)
    travel('minecraft:coal', [1.5, 2.12, 5.5], [4.5, 2.12, 4.5])
    travel('minecraft:coal', [4.5, 2.12, 4.5], [5.5, 2.12, 4.5])
    travel('minecraft:stick', [4.5, 2.12, 4.5], [5.5, 2.12, 4.5])
    travel('minecraft:torch', [5.5, 2.12, 4.5], [4.5, 2.12, 4.5])
    travel('minecraft:torch', [4.5, 2.12, 4.5], [1.5, 2.12, 5.5])
    caption('s21', [1, 1, 5], 63, true)
    
    scene.addKeyframe()
    caption('s22', [4, 1, 4], 63, false)
    caption('s23', [3, 1, 5], 63, false)
    caption('s24', [5, 1, 4], 72, false)
    scene.markAsFinished()
  })
})
