// priority: -411
// 099 | avaritia_tweak:avaritia_crafting_table
// Generated with tools/ponder. Edit the Ponderer scene and import its bridge before rebuilding.
Ponder.registry(event => {
  const id = "trailblazer:machines/avaritia/end_crafting_table"
  if (!Item.exists("avaritia:end_crafting_table")) return
  const entries = ["avaritia:end_crafting_table"].filter(item => Item.exists(item))
  event.create(entries).scene(id, "End Crafting Table", id, (scene, util) => {
    const g = awtMachineGuide(scene, "trailblazer.ponder.machines/avaritia/end_crafting_table.", 9, 0.706, -0.2, [-81,51,97], 4)
    g.show([4,1,4,4,2,4], Facing.DOWN)
    scene.idle(19)

    scene.addKeyframe()
    g.text("one", [4.0,2.0,4.0], 107)
    g.frame([4,2,4], "white", 72)
    scene.idle(39)
    g.show([1,1,4,1,2,4], Facing.WEST)
    g.frame([1,2,4], "out", 41)
    scene.idle(26)
    g.turn(14, 0, 24)
    scene.idle(24)
    scene.idle(20)

    scene.addKeyframe()
    g.text("two", [4.0,2.0,4.0], 164)
    g.frame([4,2,4], "feed", 54)
    g.show([7,1,4,7,2,4], Facing.EAST)
    scene.idle(14)
    g.frame([7,2,4], "feed", 44)
    g.arrow([7.5,3.2,4.5], [4.5,3.2,4.5], "feed", 44)
    g.fly("avaritia:crystal_matrix_ingot", [7.5,3.2,4.5], [4.5,3.2,4.5])
    scene.idle(12)
    g.show([4,1,7,4,2,7], Facing.EAST)
    scene.idle(14)
    g.frame([4,2,7], "feed", 44)
    g.arrow([4.5,3.2,7.5], [4.5,3.2,4.5], "feed", 44)
    g.fly("minecraft:recovery_compass", [4.5,3.2,7.5], [4.5,3.2,4.5])
    scene.idle(12)
    g.show([4,1,1,4,2,1], Facing.EAST)
    scene.idle(14)
    g.frame([4,2,1], "feed", 44)
    g.arrow([4.5,3.2,1.5], [4.5,3.2,4.5], "feed", 44)
    g.fly("avaritia:double_compressed_crafting_table", [4.5,3.2,1.5], [4.5,3.2,4.5])
    scene.idle(12)
    scene.idle(58)

    scene.addKeyframe()
    g.text("three", [4.0,2.0,4.0], 187)
    g.frame([4,2,4], "white", 83)
    scene.idle(13)
    g.turn(21, 0, 24)
    scene.idle(24)
    g.frame([4,2,4], "white", 38)
    scene.world.hideSection([4,1,4,4,2,4], Facing.UP)
    scene.world.hideSection([7,1,4,7,2,4], Facing.UP)
    scene.world.hideSection([4,1,7,4,2,7], Facing.UP)
    scene.world.hideSection([4,1,1,4,2,1], Facing.UP)
    scene.world.hideSection([1,1,4,1,2,4], Facing.UP)
    scene.idle(15)
    const entity50 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:block_display")
      e.setPos(1.6, 1.8449000000000002, -0.3495999999999999)
      e.mergeNbt({"block_state":{"Name":"minecraft:light_gray_concrete"},"transformation":{"translation":[0,0,0],"scale":[5.8,5.8,0.065],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity51 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.857, 6.39, 2.323)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity52 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.071, 6.39, 2.323)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity53 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.286, 6.39, 2.323)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity54 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 6.39, 2.323)
      e.mergeNbt({"item":{"id":"minecraft:recovery_compass","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity55 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.714, 6.39, 2.323)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity56 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.929, 6.39, 2.323)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity57 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.143, 6.39, 2.323)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity59 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.857, 5.747, 1.872)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity60 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.071, 5.747, 1.872)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity61 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.286, 5.747, 1.872)
      e.mergeNbt({"item":{"id":"oritech:overcharged_crystal","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity62 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 5.747, 1.872)
      e.mergeNbt({"item":{"id":"oritech:overcharged_crystal","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity63 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.714, 5.747, 1.872)
      e.mergeNbt({"item":{"id":"oritech:overcharged_crystal","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity64 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.929, 5.747, 1.872)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity65 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.143, 5.747, 1.872)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity67 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.857, 5.104, 1.421)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity68 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.071, 5.104, 1.421)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity69 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.286, 5.104, 1.421)
      e.mergeNbt({"item":{"id":"mekanism_extras:alloy_shining","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity70 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 5.104, 1.421)
      e.mergeNbt({"item":{"id":"oritech:overcharged_crystal","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity71 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.714, 5.104, 1.421)
      e.mergeNbt({"item":{"id":"mekanism_extras:alloy_shining","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity72 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.929, 5.104, 1.421)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity73 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.143, 5.104, 1.421)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity75 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.857, 4.46, 0.97)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity76 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.071, 4.46, 0.97)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity77 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.286, 4.46, 0.97)
      e.mergeNbt({"item":{"id":"mekanism_extras:alloy_shining","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity78 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 4.46, 0.97)
      e.mergeNbt({"item":{"id":"avaritia:double_compressed_crafting_table","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity79 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.714, 4.46, 0.97)
      e.mergeNbt({"item":{"id":"mekanism_extras:alloy_shining","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity80 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.929, 4.46, 0.97)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity81 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.143, 4.46, 0.97)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity83 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.857, 3.817, 0.519)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity84 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.071, 3.817, 0.519)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity85 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.286, 3.817, 0.519)
      e.mergeNbt({"item":{"id":"mekanism_extras:alloy_spectrum","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity86 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 3.817, 0.519)
      e.mergeNbt({"item":{"id":"mekanism_extras:alloy_spectrum","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity87 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.714, 3.817, 0.519)
      e.mergeNbt({"item":{"id":"mekanism_extras:alloy_spectrum","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity88 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.929, 3.817, 0.519)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity89 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.143, 3.817, 0.519)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity91 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.857, 3.173, 0.068)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity92 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.071, 3.173, 0.068)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity93 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.286, 3.173, 0.068)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity94 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 3.173, 0.068)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity95 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.714, 3.173, 0.068)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity96 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.929, 3.173, 0.068)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity97 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.143, 3.173, 0.068)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity99 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.857, 2.53, -0.383)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity100 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.071, 2.53, -0.383)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity101 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.286, 2.53, -0.383)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity102 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 2.53, -0.383)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity103 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.714, 2.53, -0.383)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity104 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.929, 2.53, -0.383)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity105 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.143, 2.53, -0.383)
      e.mergeNbt({"item":{"id":"primogemcraft:otherworldly_moon_gold","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.6757142857142857,0.6757142857142857,0.6757142857142857],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    scene.idle(88)
    scene.world.removeEntity(entity50)
    scene.world.removeEntity(entity51)
    scene.world.removeEntity(entity52)
    scene.world.removeEntity(entity53)
    scene.world.removeEntity(entity54)
    scene.world.removeEntity(entity55)
    scene.world.removeEntity(entity56)
    scene.world.removeEntity(entity57)
    scene.world.removeEntity(entity59)
    scene.world.removeEntity(entity60)
    scene.world.removeEntity(entity61)
    scene.world.removeEntity(entity62)
    scene.world.removeEntity(entity63)
    scene.world.removeEntity(entity64)
    scene.world.removeEntity(entity65)
    scene.world.removeEntity(entity67)
    scene.world.removeEntity(entity68)
    scene.world.removeEntity(entity69)
    scene.world.removeEntity(entity70)
    scene.world.removeEntity(entity71)
    scene.world.removeEntity(entity72)
    scene.world.removeEntity(entity73)
    scene.world.removeEntity(entity75)
    scene.world.removeEntity(entity76)
    scene.world.removeEntity(entity77)
    scene.world.removeEntity(entity78)
    scene.world.removeEntity(entity79)
    scene.world.removeEntity(entity80)
    scene.world.removeEntity(entity81)
    scene.world.removeEntity(entity83)
    scene.world.removeEntity(entity84)
    scene.world.removeEntity(entity85)
    scene.world.removeEntity(entity86)
    scene.world.removeEntity(entity87)
    scene.world.removeEntity(entity88)
    scene.world.removeEntity(entity89)
    scene.world.removeEntity(entity91)
    scene.world.removeEntity(entity92)
    scene.world.removeEntity(entity93)
    scene.world.removeEntity(entity94)
    scene.world.removeEntity(entity95)
    scene.world.removeEntity(entity96)
    scene.world.removeEntity(entity97)
    scene.world.removeEntity(entity99)
    scene.world.removeEntity(entity100)
    scene.world.removeEntity(entity101)
    scene.world.removeEntity(entity102)
    scene.world.removeEntity(entity103)
    scene.world.removeEntity(entity104)
    scene.world.removeEntity(entity105)
    g.show([4,1,4,4,2,4], Facing.DOWN)
    g.show([7,1,4,7,2,4], Facing.DOWN)
    g.show([4,1,7,4,2,7], Facing.DOWN)
    g.show([4,1,1,4,2,1], Facing.DOWN)
    g.show([1,1,4,1,2,4], Facing.DOWN)
    scene.idle(15)
    scene.idle(9)
    g.turn(-35, 0, 24)
    scene.idle(24)
    scene.idle(28)

    scene.addKeyframe()
    g.text("four", [1.0,2.0,4.0], 172)
    scene.idle(17)
    g.frame([1,2,4], "good", 89)
    g.arrow([4.5,3.2,4.5], [1.5,3.2,4.5], "good", 89)
    g.fly("avaritia:extreme_crafting_table", [4.5,3.2,4.5], [1.5,3.2,4.5])
    scene.idle(9)
    scene.idle(31)
    g.control(49, [1.5,3.15,4.5], "down").withItem(Item.of("avaritia:extreme_crafting_table"))
    g.done([1,2,4])
    g.frame([1,2,4], "good", 54)
    scene.idle(127)
    scene.markAsFinished()
  })
})

// PONDERER_BRIDGE_ID trailblazer:machines/avaritia/end_crafting_table
// PONDERER_BRIDGE_JSON_BASE64 eyJpZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL2F2YXJpdGlhL2VuZF9jcmFmdGluZ190YWJsZSIsImludGVybmFsSWQiOiJ0cmFpbGJsYXplcjptYWNoaW5lcy9hdmFyaXRpYS9lbmRfY3JhZnRpbmdfdGFibGUiLCJmb3JtYXRWZXJzaW9uIjoxLCJlZGl0YWJsZSI6dHJ1ZSwidGl0bGUiOnsiemhfY24iOiLnu4jmnKvlt6XkvZzlj7AiLCJlbl91cyI6IkVuZCBDcmFmdGluZyBUYWJsZSJ9LCJpdGVtcyI6WyJhdmFyaXRpYTplbmRfY3JhZnRpbmdfdGFibGUiXSwic3RydWN0dXJlcyI6WyJ0cmFpbGJsYXplcjptYWNoaW5lcy9hdmFyaXRpYS9lbmRfY3JhZnRpbmdfdGFibGUiXSwidGFncyI6W10sInNjZW5lcyI6W3siaWQiOiJ0cmFpbGJsYXplcjptYWNoaW5lcy9hdmFyaXRpYS9lbmRfY3JhZnRpbmdfdGFibGUiLCJ0aXRsZSI6eyJ6aF9jbiI6Iue7iOacq+W3peS9nOWPsCIsImVuX3VzIjoiRW5kIENyYWZ0aW5nIFRhYmxlIn0sInN0ZXBzIjpbeyJ0eXBlIjoic2hvd19zdHJ1Y3R1cmUiLCJpZCI6ImludHJvXzAwMSIsInN0cnVjdHVyZSI6InRyYWlsYmxhemVyOm1hY2hpbmVzL2F2YXJpdGlhL2VuZF9jcmFmdGluZ190YWJsZSIsInNjYWxlIjowLjcwNiwiYmxvY2tQb3MiOlswLDAsMF0sImJsb2NrUG9zMiI6WzgsMCw4XSwicGFyYW1ldGVycyI6eyJzaXplIjo5LCJvZmZzZXRZIjotMC4yfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiaW50cm9fMDAyIiwiZHVyYXRpb24iOjE2fSx7InR5cGUiOiJzaG93X3NlY3Rpb25fYW5kX21lcmdlIiwiaWQiOiJpbnRyb18wMDMiLCJkaXJlY3Rpb24iOiJkb3duIiwiZHVyYXRpb24iOjE1LCJlbnRyYW5jZUFuaW1hdGlvbiI6ImZhZGUiLCJibG9ja1BvcyI6WzQsMSw0XSwiYmxvY2tQb3MyIjpbNCwyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJpbnRyb18wMDQiLCJkdXJhdGlvbiI6MTl9LHsidHlwZSI6InRleHQiLCJpZCI6Im9uZSIsInRleHQiOnsiemhfY24iOiLov5nkuIDnq5nmmK/nu4jmnKvlt6XkvZzlj7DjgIIiLCJlbl91cyI6IlRoaXMgc3RhdGlvbiBpcyB0aGUgRW5kIENyYWZ0aW5nIFRhYmxlLiJ9LCJkdXJhdGlvbiI6MTA3LCJjb2xvciI6IndoaXRlIiwicGxhY2VOZWFyVGFyZ2V0Ijp0cnVlLCJhdHRhY2hLZXlGcmFtZSI6dHJ1ZSwicG9pbnQiOls0LjUsMi44LDQuNV19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJvbmVfMDA2IiwiY29sb3IiOiJ3aGl0ZSIsImR1cmF0aW9uIjo3MiwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzQsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoib25lXzAwNyIsImR1cmF0aW9uIjozOX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoib25lXzAwOCIsImRpcmVjdGlvbiI6Indlc3QiLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbMSwxLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJvbmVfMDA5IiwiY29sb3IiOiJvdXRwdXQiLCJkdXJhdGlvbiI6NDEsImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6Im9uZV8wMTAiLCJkdXJhdGlvbiI6MjZ9LHsidHlwZSI6InJvdGF0ZV9jYW1lcmFfeSIsImlkIjoib25lXzAxMSIsImRlZ3JlZXMiOjE0LCJkdXJhdGlvbiI6MjR9LHsidHlwZSI6ImlkbGUiLCJpZCI6Im9uZV8wMTIiLCJkdXJhdGlvbiI6MjB9LHsidHlwZSI6InRleHQiLCJpZCI6InR3byIsInRleHQiOnsiemhfY24iOiLlhYjlpIflpb3mmbbkvZPnn6npmLXplK3lkozkuozph43ljovnvKnlt6XkvZzlj7DvvIzlho3moLjlr7nkvZnkuIvmnZDmlpnjgIIiLCJlbl91cyI6IlN0YXJ0IHdpdGggQ3J5c3RhbCBNYXRyaXggSW5nb3RzIGFuZCBhIERvdWJsZSBDb21wcmVzc2VkIENyYWZ0aW5nIFRhYmxlLCB0aGVuIGNoZWNrIHRoZSBvdGhlciBpbmdyZWRpZW50cy4ifSwiZHVyYXRpb24iOjE2NCwiY29sb3IiOiJpbnB1dCIsInBsYWNlTmVhclRhcmdldCI6dHJ1ZSwiYXR0YWNoS2V5RnJhbWUiOnRydWUsInBvaW50IjpbNC41LDIuOCw0LjVdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAxNCIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NTQsImJsb2NrUG9zIjpbNCwyLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InR3b18wMTUiLCJkaXJlY3Rpb24iOiJlYXN0IiwiZHVyYXRpb24iOjE1LCJlbnRyYW5jZUFuaW1hdGlvbiI6ImZhZGUiLCJibG9ja1BvcyI6WzcsMSw0XSwiYmxvY2tQb3MyIjpbNywyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDE2IiwiZHVyYXRpb24iOjE0fSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAxNyIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NDQsImJsb2NrUG9zIjpbNywyLDRdLCJibG9ja1BvczIiOls3LDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0d29fMDE4IiwiY29sb3IiOiJpbnB1dCIsImR1cmF0aW9uIjo0NCwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzcsMiw0XSwicGFyYW1ldGVycyI6eyJmbG93IjoiaXRlbSIsInNvdXJjZSI6WzcuNSwzLjIsNC41XSwidGFyZ2V0IjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiY3JlYXRlX2l0ZW1fZW50aXR5IiwiaWQiOiJ0d29fMDE5IiwiaXRlbSI6ImF2YXJpdGlhOmNyeXN0YWxfbWF0cml4X2luZ290IiwiY291bnQiOjEsInBvcyI6WzcuNSwzLjIsNC41XSwibGlua0lkIjoiZHJvcF8xOCIsIm1vdGlvbiI6Wy0wLjI3NjI0LDAuMCwwLjBdLCJuYnQiOiJ7XCJOb0dyYXZpdHlcIjp0cnVlfSIsInBhcmFtZXRlcnMiOnsiZW5kIjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAyMCIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiY2xlYXJfaXRlbV9lbnRpdGllcyIsImlkIjoidHdvXzAyMSIsImxpbmtJZCI6ImRyb3BfMTgiLCJmdWxsU2NlbmUiOnRydWV9LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMjIiLCJkdXJhdGlvbiI6MTJ9LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InR3b18wMjMiLCJkaXJlY3Rpb24iOiJlYXN0IiwiZHVyYXRpb24iOjE1LCJlbnRyYW5jZUFuaW1hdGlvbiI6ImZhZGUiLCJibG9ja1BvcyI6WzQsMSw3XSwiYmxvY2tQb3MyIjpbNCwyLDddfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDI0IiwiZHVyYXRpb24iOjE0fSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAyNSIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NDQsImJsb2NrUG9zIjpbNCwyLDddLCJibG9ja1BvczIiOls0LDIsN119LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0d29fMDI2IiwiY29sb3IiOiJpbnB1dCIsImR1cmF0aW9uIjo0NCwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzQsMiw3XSwicGFyYW1ldGVycyI6eyJmbG93IjoiaXRlbSIsInNvdXJjZSI6WzQuNSwzLjIsNy41XSwidGFyZ2V0IjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiY3JlYXRlX2l0ZW1fZW50aXR5IiwiaWQiOiJ0d29fMDI3IiwiaXRlbSI6Im1pbmVjcmFmdDpyZWNvdmVyeV9jb21wYXNzIiwiY291bnQiOjEsInBvcyI6WzQuNSwzLjIsNy41XSwibGlua0lkIjoiZHJvcF8yNiIsIm1vdGlvbiI6WzAuMCwwLjAsLTAuMjc2MjRdLCJuYnQiOiJ7XCJOb0dyYXZpdHlcIjp0cnVlfSIsInBhcmFtZXRlcnMiOnsiZW5kIjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAyOCIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiY2xlYXJfaXRlbV9lbnRpdGllcyIsImlkIjoidHdvXzAyOSIsImxpbmtJZCI6ImRyb3BfMjYiLCJmdWxsU2NlbmUiOnRydWV9LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMzAiLCJkdXJhdGlvbiI6MTJ9LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InR3b18wMzEiLCJkaXJlY3Rpb24iOiJlYXN0IiwiZHVyYXRpb24iOjE1LCJlbnRyYW5jZUFuaW1hdGlvbiI6ImZhZGUiLCJibG9ja1BvcyI6WzQsMSwxXSwiYmxvY2tQb3MyIjpbNCwyLDFdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDMyIiwiZHVyYXRpb24iOjE0fSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAzMyIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NDQsImJsb2NrUG9zIjpbNCwyLDFdLCJibG9ja1BvczIiOls0LDIsMV19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0d29fMDM0IiwiY29sb3IiOiJpbnB1dCIsImR1cmF0aW9uIjo0NCwiYmxvY2tQb3MiOls0LDIsMV0sImJsb2NrUG9zMiI6WzQsMiw0XSwicGFyYW1ldGVycyI6eyJmbG93IjoiaXRlbSIsInNvdXJjZSI6WzQuNSwzLjIsMS41XSwidGFyZ2V0IjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiY3JlYXRlX2l0ZW1fZW50aXR5IiwiaWQiOiJ0d29fMDM1IiwiaXRlbSI6ImF2YXJpdGlhOmRvdWJsZV9jb21wcmVzc2VkX2NyYWZ0aW5nX3RhYmxlIiwiY291bnQiOjEsInBvcyI6WzQuNSwzLjIsMS41XSwibGlua0lkIjoiZHJvcF8zNCIsIm1vdGlvbiI6WzAuMCwwLjAsMC4yNzYyNF0sIm5idCI6IntcIk5vR3Jhdml0eVwiOnRydWV9IiwicGFyYW1ldGVycyI6eyJlbmQiOls0LjUsMy4yLDQuNV19fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDM2IiwiZHVyYXRpb24iOjE0fSx7InR5cGUiOiJjbGVhcl9pdGVtX2VudGl0aWVzIiwiaWQiOiJ0d29fMDM3IiwibGlua0lkIjoiZHJvcF8zNCIsImZ1bGxTY2VuZSI6dHJ1ZX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAzOCIsImR1cmF0aW9uIjoxMn0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAzOSIsImR1cmF0aW9uIjo1OH0seyJ0eXBlIjoidGV4dCIsImlkIjoidGhyZWUiLCJ0ZXh0Ijp7InpoX2NuIjoi5ZyoN8OXNyDmlrnmoLzkuK3lpK7mlL7kuozph43ljovnvKnlt6XkvZzlj7DjgILlm57muq/mjIfpkojkvY3kuo7pobbooYzmraPkuK3vvIzlm5vlkajmjInlm77ooaXmlpnjgIIiLCJlbl91cyI6IlBsYWNlIHRoZSBEb3VibGUgQ29tcHJlc3NlZCBDcmFmdGluZyBUYWJsZSBpbiB0aGUgY2VudHJlIG9mIHRoZSA3w5c3IGdyaWQuIFB1dCB0aGUgUmVjb3ZlcnkgQ29tcGFzcyBhdCB0aGUgdG9wIGNlbnRyZS4ifSwiZHVyYXRpb24iOjE4NywiY29sb3IiOiJ3aGl0ZSIsInBsYWNlTmVhclRhcmdldCI6dHJ1ZSwiYXR0YWNoS2V5RnJhbWUiOnRydWUsInBvaW50IjpbNC41LDIuOCw0LjVdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidGhyZWVfMDQxIiwiY29sb3IiOiJ3aGl0ZSIsImR1cmF0aW9uIjo4MywiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzQsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDQyIiwiZHVyYXRpb24iOjEzfSx7InR5cGUiOiJyb3RhdGVfY2FtZXJhX3kiLCJpZCI6InRocmVlXzA0MyIsImRlZ3JlZXMiOjIxLCJkdXJhdGlvbiI6MjR9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wNDQiLCJjb2xvciI6IndoaXRlIiwiZHVyYXRpb24iOjM4LCJibG9ja1BvcyI6WzQsMiw0XSwiYmxvY2tQb3MyIjpbNCwyLDRdLCJwYXJhbWV0ZXJzIjp7InJlY2lwZUdyaWQiOlsiISEhIyEhISIsIiQhJSUlISQiLCIkISYlJiEkIiwiJCEmKCYhJCIsIiQhKSkpISQiLCIkISEhISEkIiwiJCQkJCQkJCJdLCJpbmdyZWRpZW50cyI6eyIhIjoiYXZhcml0aWE6Y3J5c3RhbF9tYXRyaXhfaW5nb3QiLCIjIjoibWluZWNyYWZ0OnJlY292ZXJ5X2NvbXBhc3MiLCIkIjoicHJpbW9nZW1jcmFmdDpvdGhlcndvcmxkbHlfbW9vbl9nb2xkIiwiJSI6Im9yaXRlY2g6b3ZlcmNoYXJnZWRfY3J5c3RhbCIsIiYiOiJtZWthbmlzbV9leHRyYXM6YWxsb3lfc2hpbmluZyIsIigiOiJhdmFyaXRpYTpkb3VibGVfY29tcHJlc3NlZF9jcmFmdGluZ190YWJsZSIsIikiOiJtZWthbmlzbV9leHRyYXM6YWxsb3lfc3BlY3RydW0ifX19LHsidHlwZSI6ImhpZGVfc2VjdGlvbiIsImlkIjoidGhyZWVfMDQ1IiwiZGlyZWN0aW9uIjoidXAiLCJkdXJhdGlvbiI6MTUsImJsb2NrUG9zIjpbNCwxLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6ImhpZGVfc2VjdGlvbiIsImlkIjoidGhyZWVfMDQ2IiwiZGlyZWN0aW9uIjoidXAiLCJkdXJhdGlvbiI6MTUsImJsb2NrUG9zIjpbNywxLDRdLCJibG9ja1BvczIiOls3LDIsNF19LHsidHlwZSI6ImhpZGVfc2VjdGlvbiIsImlkIjoidGhyZWVfMDQ3IiwiZGlyZWN0aW9uIjoidXAiLCJkdXJhdGlvbiI6MTUsImJsb2NrUG9zIjpbNCwxLDddLCJibG9ja1BvczIiOls0LDIsN119LHsidHlwZSI6ImhpZGVfc2VjdGlvbiIsImlkIjoidGhyZWVfMDQ4IiwiZGlyZWN0aW9uIjoidXAiLCJkdXJhdGlvbiI6MTUsImJsb2NrUG9zIjpbNCwxLDFdLCJibG9ja1BvczIiOls0LDIsMV19LHsidHlwZSI6ImhpZGVfc2VjdGlvbiIsImlkIjoidGhyZWVfMDQ5IiwiZGlyZWN0aW9uIjoidXAiLCJkdXJhdGlvbiI6MTUsImJsb2NrUG9zIjpbMSwxLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzA1MCIsImR1cmF0aW9uIjoxNX0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDUxIiwiZW50aXR5IjoibWluZWNyYWZ0OmJsb2NrX2Rpc3BsYXkiLCJwb3MiOlsxLjYsMS44NDQ5MDAwMDAwMDAwMDAyLC0wLjM0OTU5OTk5OTk5OTk5OTldLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiYmxvY2tfc3RhdGVcIjp7XCJOYW1lXCI6XCJtaW5lY3JhZnQ6bGlnaHRfZ3JheV9jb25jcmV0ZVwifSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbNS44LDUuOCwwLjA2NV0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDUyIiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzYuODU3LDYuMzksMi4zMjNdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpjcnlzdGFsX21hdHJpeF9pbmdvdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTddLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA1MyIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls2LjA3MSw2LjM5LDIuMzIzXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6Y3J5c3RhbF9tYXRyaXhfaW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNTQiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNS4yODYsNi4zOSwyLjMyM10sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOmNyeXN0YWxfbWF0cml4X2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDU1IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzQuNSw2LjM5LDIuMzIzXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWluZWNyYWZ0OnJlY292ZXJ5X2NvbXBhc3NcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNTYiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMy43MTQsNi4zOSwyLjMyM10sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOmNyeXN0YWxfbWF0cml4X2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDU3IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzIuOTI5LDYuMzksMi4zMjNdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpjcnlzdGFsX21hdHJpeF9pbmdvdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTddLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA1OCIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOlsyLjE0Myw2LjM5LDIuMzIzXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6Y3J5c3RhbF9tYXRyaXhfaW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8wNTkiLCJkdXJhdGlvbiI6NX0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDYwIiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzYuODU3LDUuNzQ3LDEuODcyXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwicHJpbW9nZW1jcmFmdDpvdGhlcndvcmxkbHlfbW9vbl9nb2xkXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDYxIiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzYuMDcxLDUuNzQ3LDEuODcyXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6Y3J5c3RhbF9tYXRyaXhfaW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNjIiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNS4yODYsNS43NDcsMS44NzJdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJvcml0ZWNoOm92ZXJjaGFyZ2VkX2NyeXN0YWxcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNjMiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNC41LDUuNzQ3LDEuODcyXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwib3JpdGVjaDpvdmVyY2hhcmdlZF9jcnlzdGFsXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDY0IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzMuNzE0LDUuNzQ3LDEuODcyXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwib3JpdGVjaDpvdmVyY2hhcmdlZF9jcnlzdGFsXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDY1IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzIuOTI5LDUuNzQ3LDEuODcyXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6Y3J5c3RhbF9tYXRyaXhfaW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNjYiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMi4xNDMsNS43NDcsMS44NzJdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJwcmltb2dlbWNyYWZ0Om90aGVyd29ybGRseV9tb29uX2dvbGRcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8wNjciLCJkdXJhdGlvbiI6NX0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDY4IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzYuODU3LDUuMTA0LDEuNDIxXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwicHJpbW9nZW1jcmFmdDpvdGhlcndvcmxkbHlfbW9vbl9nb2xkXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDY5IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzYuMDcxLDUuMTA0LDEuNDIxXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6Y3J5c3RhbF9tYXRyaXhfaW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNzAiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNS4yODYsNS4xMDQsMS40MjFdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJtZWthbmlzbV9leHRyYXM6YWxsb3lfc2hpbmluZ1wiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTddLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA3MSIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls0LjUsNS4xMDQsMS40MjFdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJvcml0ZWNoOm92ZXJjaGFyZ2VkX2NyeXN0YWxcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNzIiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMy43MTQsNS4xMDQsMS40MjFdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJtZWthbmlzbV9leHRyYXM6YWxsb3lfc2hpbmluZ1wiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTddLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA3MyIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOlsyLjkyOSw1LjEwNCwxLjQyMV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOmNyeXN0YWxfbWF0cml4X2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDc0IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzIuMTQzLDUuMTA0LDEuNDIxXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwicHJpbW9nZW1jcmFmdDpvdGhlcndvcmxkbHlfbW9vbl9nb2xkXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDc1IiwiZHVyYXRpb24iOjV9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA3NiIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls2Ljg1Nyw0LjQ2LDAuOTddLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJwcmltb2dlbWNyYWZ0Om90aGVyd29ybGRseV9tb29uX2dvbGRcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNzciLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNi4wNzEsNC40NiwwLjk3XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6Y3J5c3RhbF9tYXRyaXhfaW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNzgiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNS4yODYsNC40NiwwLjk3XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWVrYW5pc21fZXh0cmFzOmFsbG95X3NoaW5pbmdcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNzkiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNC41LDQuNDYsMC45N10sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOmRvdWJsZV9jb21wcmVzc2VkX2NyYWZ0aW5nX3RhYmxlXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDgwIiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzMuNzE0LDQuNDYsMC45N10sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcIm1la2FuaXNtX2V4dHJhczphbGxveV9zaGluaW5nXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDgxIiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzIuOTI5LDQuNDYsMC45N10sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOmNyeXN0YWxfbWF0cml4X2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDgyIiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzIuMTQzLDQuNDYsMC45N10sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcInByaW1vZ2VtY3JhZnQ6b3RoZXJ3b3JsZGx5X21vb25fZ29sZFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTddLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzA4MyIsImR1cmF0aW9uIjo1fSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wODQiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNi44NTcsMy44MTcsMC41MTldLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJwcmltb2dlbWNyYWZ0Om90aGVyd29ybGRseV9tb29uX2dvbGRcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wODUiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNi4wNzEsMy44MTcsMC41MTldLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpjcnlzdGFsX21hdHJpeF9pbmdvdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTddLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA4NiIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls1LjI4NiwzLjgxNywwLjUxOV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcIm1la2FuaXNtX2V4dHJhczphbGxveV9zcGVjdHJ1bVwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTddLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA4NyIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls0LjUsMy44MTcsMC41MTldLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJtZWthbmlzbV9leHRyYXM6YWxsb3lfc3BlY3RydW1cIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wODgiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMy43MTQsMy44MTcsMC41MTldLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJtZWthbmlzbV9leHRyYXM6YWxsb3lfc3BlY3RydW1cIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wODkiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMi45MjksMy44MTcsMC41MTldLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpjcnlzdGFsX21hdHJpeF9pbmdvdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTddLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA5MCIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOlsyLjE0MywzLjgxNywwLjUxOV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcInByaW1vZ2VtY3JhZnQ6b3RoZXJ3b3JsZGx5X21vb25fZ29sZFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTddLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzA5MSIsImR1cmF0aW9uIjo1fSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wOTIiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNi44NTcsMy4xNzMsMC4wNjhdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJwcmltb2dlbWNyYWZ0Om90aGVyd29ybGRseV9tb29uX2dvbGRcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wOTMiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNi4wNzEsMy4xNzMsMC4wNjhdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpjcnlzdGFsX21hdHJpeF9pbmdvdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTddLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA5NCIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls1LjI4NiwzLjE3MywwLjA2OF0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOmNyeXN0YWxfbWF0cml4X2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDk1IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzQuNSwzLjE3MywwLjA2OF0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOmNyeXN0YWxfbWF0cml4X2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDk2IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzMuNzE0LDMuMTczLDAuMDY4XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6Y3J5c3RhbF9tYXRyaXhfaW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wOTciLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMi45MjksMy4xNzMsMC4wNjhdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpjcnlzdGFsX21hdHJpeF9pbmdvdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTddLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA5OCIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOlsyLjE0MywzLjE3MywwLjA2OF0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcInByaW1vZ2VtY3JhZnQ6b3RoZXJ3b3JsZGx5X21vb25fZ29sZFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTddLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzA5OSIsImR1cmF0aW9uIjo1fSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8xMDAiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNi44NTcsMi41MywtMC4zODNdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJwcmltb2dlbWNyYWZ0Om90aGVyd29ybGRseV9tb29uX2dvbGRcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8xMDEiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNi4wNzEsMi41MywtMC4zODNdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJwcmltb2dlbWNyYWZ0Om90aGVyd29ybGRseV9tb29uX2dvbGRcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8xMDIiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNS4yODYsMi41MywtMC4zODNdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJwcmltb2dlbWNyYWZ0Om90aGVyd29ybGRseV9tb29uX2dvbGRcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNjc1NzE0Mjg1NzE0Mjg1NywwLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8xMDMiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNC41LDIuNTMsLTAuMzgzXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwicHJpbW9nZW1jcmFmdDpvdGhlcndvcmxkbHlfbW9vbl9nb2xkXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMTA0IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzMuNzE0LDIuNTMsLTAuMzgzXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwicHJpbW9nZW1jcmFmdDpvdGhlcndvcmxkbHlfbW9vbl9nb2xkXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMTA1IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzIuOTI5LDIuNTMsLTAuMzgzXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwicHJpbW9nZW1jcmFmdDpvdGhlcndvcmxkbHlfbW9vbl9nb2xkXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMTA2IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzIuMTQzLDIuNTMsLTAuMzgzXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwicHJpbW9nZW1jcmFmdDpvdGhlcndvcmxkbHlfbW9vbl9nb2xkXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjY3NTcxNDI4NTcxNDI4NTcsMC42NzU3MTQyODU3MTQyODU3LDAuNjc1NzE0Mjg1NzE0Mjg1N10sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMTA3IiwiZHVyYXRpb24iOjV9LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzEwOCIsImR1cmF0aW9uIjo4OH0seyJ0eXBlIjoiY2xlYXJfZW50aXRpZXMiLCJpZCI6InRocmVlXzEwOSIsImxpbmtJZCI6ImdyaWQiLCJmdWxsU2NlbmUiOnRydWV9LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InRocmVlXzExMCIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNCwxLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InRocmVlXzExMSIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNywxLDRdLCJibG9ja1BvczIiOls3LDIsNF19LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InRocmVlXzExMiIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNCwxLDddLCJibG9ja1BvczIiOls0LDIsN119LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InRocmVlXzExMyIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNCwxLDFdLCJibG9ja1BvczIiOls0LDIsMV19LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InRocmVlXzExNCIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbMSwxLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzExNSIsImR1cmF0aW9uIjoxNX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMTE2IiwiZHVyYXRpb24iOjl9LHsidHlwZSI6InJvdGF0ZV9jYW1lcmFfeSIsImlkIjoidGhyZWVfMTE3IiwiZGVncmVlcyI6LTM1LCJkdXJhdGlvbiI6MjR9LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzExOCIsImR1cmF0aW9uIjoyOH0seyJ0eXBlIjoidGV4dCIsImlkIjoiZm91ciIsInRleHQiOnsiemhfY24iOiLlj5blh7rnu4jnhInlt6XkvZzlj7DjgILkuIvkuIDpmLblj6/ku6Xkvb/nlKjkuZ3ooYzkuZ3liJfnmoTmnoHpmZDlkIjmiJDnvZHmoLzjgIIiLCJlbl91cyI6IlRha2UgdGhlIEV4dHJlbWUgQ3JhZnRpbmcgVGFibGUuIEl0IHVubG9ja3MgYSBuaW5lLWJ5LW5pbmUgY3JhZnRpbmcgZ3JpZC4ifSwiZHVyYXRpb24iOjE3MiwiY29sb3IiOiJvdXRwdXQiLCJwbGFjZU5lYXJUYXJnZXQiOnRydWUsImF0dGFjaEtleUZyYW1lIjp0cnVlLCJwb2ludCI6WzEuNSwyLjgsNC41XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiZm91cl8xMjAiLCJkdXJhdGlvbiI6MTd9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJmb3VyXzEyMSIsImNvbG9yIjoiZ3JlZW4iLCJkdXJhdGlvbiI6ODksImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJmb3VyXzEyMiIsImNvbG9yIjoiZ3JlZW4iLCJkdXJhdGlvbiI6ODksImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOls0LDIsNF0sInBhcmFtZXRlcnMiOnsiZmxvdyI6Iml0ZW0iLCJzb3VyY2UiOls0LjUsMy4yLDQuNV0sInRhcmdldCI6WzEuNSwzLjIsNC41XX19LHsidHlwZSI6ImNyZWF0ZV9pdGVtX2VudGl0eSIsImlkIjoiZm91cl8xMjMiLCJpdGVtIjoiYXZhcml0aWE6ZXh0cmVtZV9jcmFmdGluZ190YWJsZSIsImNvdW50IjoxLCJwb3MiOls0LjUsMy4yLDQuNV0sImxpbmtJZCI6ImRyb3BfMTIyIiwibW90aW9uIjpbLTAuMjc2MjQsMC4wLDAuMF0sIm5idCI6IntcIk5vR3Jhdml0eVwiOnRydWV9IiwicGFyYW1ldGVycyI6eyJlbmQiOlsxLjUsMy4yLDQuNV19fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJmb3VyXzEyNCIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiY2xlYXJfaXRlbV9lbnRpdGllcyIsImlkIjoiZm91cl8xMjUiLCJsaW5rSWQiOiJkcm9wXzEyMiIsImZ1bGxTY2VuZSI6dHJ1ZX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiZm91cl8xMjYiLCJkdXJhdGlvbiI6OX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiZm91cl8xMjciLCJkdXJhdGlvbiI6MzF9LHsidHlwZSI6InNob3dfY29udHJvbHMiLCJpZCI6ImZvdXJfMTI4IiwicG9pbnQiOlsxLjUsMy4xNSw0LjVdLCJkaXJlY3Rpb24iOiJkb3duIiwiZHVyYXRpb24iOjQ5LCJpdGVtIjoiYXZhcml0aWE6ZXh0cmVtZV9jcmFmdGluZ190YWJsZSJ9LHsidHlwZSI6ImluZGljYXRlX3N1Y2Nlc3MiLCJpZCI6ImZvdXJfMTI5IiwiYmxvY2tQb3MiOlsxLDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJmb3VyXzEzMCIsImNvbG9yIjoiZ3JlZW4iLCJkdXJhdGlvbiI6NTQsImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImZvdXJfMTMxIiwiZHVyYXRpb24iOjEyN31dfV19
