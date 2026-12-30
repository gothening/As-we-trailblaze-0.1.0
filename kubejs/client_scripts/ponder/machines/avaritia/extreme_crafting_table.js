// priority: -412
// 100 | avaritia:infinity_ingot
// Generated with tools/ponder. Edit the Ponderer scene and import its bridge before rebuilding.
Ponder.registry(event => {
  const id = "trailblazer:machines/avaritia/extreme_crafting_table"
  if (!Item.exists("avaritia:extreme_crafting_table")) return
  const entries = ["avaritia:extreme_crafting_table"].filter(item => Item.exists(item))
  event.create(entries).scene(id, "Extreme Crafting Table", id, (scene, util) => {
    const g = awtMachineGuide(scene, "trailblazer.ponder.machines/avaritia/extreme_crafting_table.", 9, 0.706, -0.2, [-81,51,97], 4)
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
    g.fly("avaritia:neutron_ingot", [7.5,3.2,4.5], [4.5,3.2,4.5])
    scene.idle(12)
    g.show([4,1,7,4,2,7], Facing.EAST)
    scene.idle(14)
    g.frame([4,2,7], "feed", 44)
    g.arrow([4.5,3.2,7.5], [4.5,3.2,4.5], "feed", 44)
    g.fly("avaritia:crystal_matrix_ingot", [4.5,3.2,7.5], [4.5,3.2,4.5])
    scene.idle(12)
    g.show([4,1,1,4,2,1], Facing.EAST)
    scene.idle(14)
    g.frame([4,2,1], "feed", 44)
    g.arrow([4.5,3.2,1.5], [4.5,3.2,4.5], "feed", 44)
    g.fly("avaritia:infinity_catalyst", [4.5,3.2,1.5], [4.5,3.2,4.5])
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
      e.setPos(0.5500000000000003, 1.81815, 0.01712222222222226)
      e.mergeNbt({"block_state":{"Name":"minecraft:light_gray_concrete"},"transformation":{"translation":[0,0,0],"scale":[7.8999999999999995,4.522222222222222,0.065],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity51 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(7.878, 5.293, 1.939)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity52 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(7.033, 5.293, 1.939)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity53 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.189, 5.293, 1.939)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity54 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.344, 5.293, 1.939)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity55 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 5.293, 1.939)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity56 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.656, 5.293, 1.939)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity57 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.811, 5.293, 1.939)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity58 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(1.967, 5.293, 1.939)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity59 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(1.122, 5.293, 1.939)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity61 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(7.878, 4.602, 1.455)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity62 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(7.033, 4.602, 1.455)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity63 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.189, 4.602, 1.455)
      e.mergeNbt({"item":{"id":"avaritia:infinity_catalyst","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity64 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.344, 4.602, 1.455)
      e.mergeNbt({"item":{"id":"avaritia:infinity_catalyst","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity65 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 4.602, 1.455)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity66 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.656, 4.602, 1.455)
      e.mergeNbt({"item":{"id":"avaritia:infinity_catalyst","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity67 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.811, 4.602, 1.455)
      e.mergeNbt({"item":{"id":"avaritia:infinity_catalyst","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity68 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(1.967, 4.602, 1.455)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity69 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(1.122, 4.602, 1.455)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity71 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(7.878, 3.91, 0.97)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity72 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(7.033, 3.91, 0.97)
      e.mergeNbt({"item":{"id":"avaritia:infinity_catalyst","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity73 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.189, 3.91, 0.97)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity74 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.344, 3.91, 0.97)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity75 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 3.91, 0.97)
      e.mergeNbt({"item":{"id":"avaritia:infinity_catalyst","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity76 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.656, 3.91, 0.97)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity77 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.811, 3.91, 0.97)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity78 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(1.967, 3.91, 0.97)
      e.mergeNbt({"item":{"id":"avaritia:infinity_catalyst","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity79 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(1.122, 3.91, 0.97)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity81 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(7.878, 3.218, 0.485)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity82 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(7.033, 3.218, 0.485)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity83 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.189, 3.218, 0.485)
      e.mergeNbt({"item":{"id":"avaritia:infinity_catalyst","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity84 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.344, 3.218, 0.485)
      e.mergeNbt({"item":{"id":"avaritia:infinity_catalyst","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity85 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 3.218, 0.485)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity86 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.656, 3.218, 0.485)
      e.mergeNbt({"item":{"id":"avaritia:infinity_catalyst","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity87 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.811, 3.218, 0.485)
      e.mergeNbt({"item":{"id":"avaritia:infinity_catalyst","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity88 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(1.967, 3.218, 0.485)
      e.mergeNbt({"item":{"id":"avaritia:crystal_matrix_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity89 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(1.122, 3.218, 0.485)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity91 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(7.878, 2.527, 0.001)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity92 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(7.033, 2.527, 0.001)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity93 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.189, 2.527, 0.001)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity94 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.344, 2.527, 0.001)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity95 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 2.527, 0.001)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity96 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.656, 2.527, 0.001)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity97 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.811, 2.527, 0.001)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity98 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(1.967, 2.527, 0.001)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity99 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(1.122, 2.527, 0.001)
      e.mergeNbt({"item":{"id":"avaritia:neutron_ingot","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.7262222222222222,0.7262222222222222,0.7262222222222222],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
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
    scene.world.removeEntity(entity58)
    scene.world.removeEntity(entity59)
    scene.world.removeEntity(entity61)
    scene.world.removeEntity(entity62)
    scene.world.removeEntity(entity63)
    scene.world.removeEntity(entity64)
    scene.world.removeEntity(entity65)
    scene.world.removeEntity(entity66)
    scene.world.removeEntity(entity67)
    scene.world.removeEntity(entity68)
    scene.world.removeEntity(entity69)
    scene.world.removeEntity(entity71)
    scene.world.removeEntity(entity72)
    scene.world.removeEntity(entity73)
    scene.world.removeEntity(entity74)
    scene.world.removeEntity(entity75)
    scene.world.removeEntity(entity76)
    scene.world.removeEntity(entity77)
    scene.world.removeEntity(entity78)
    scene.world.removeEntity(entity79)
    scene.world.removeEntity(entity81)
    scene.world.removeEntity(entity82)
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
    scene.world.removeEntity(entity98)
    scene.world.removeEntity(entity99)
    g.show([4,1,4,4,2,4], Facing.DOWN)
    g.show([7,1,4,7,2,4], Facing.DOWN)
    g.show([4,1,7,4,2,7], Facing.DOWN)
    g.show([4,1,1,4,2,1], Facing.DOWN)
    g.show([1,1,4,1,2,4], Facing.DOWN)
    scene.idle(15)
    scene.idle(19)
    g.turn(-35, 0, 24)
    scene.idle(24)
    scene.idle(28)

    scene.addKeyframe()
    g.text("four", [1.0,2.0,4.0], 172)
    scene.idle(17)
    g.frame([1,2,4], "good", 89)
    g.arrow([4.5,3.2,4.5], [1.5,3.2,4.5], "good", 89)
    g.fly("avaritia:infinity_ingot", [4.5,3.2,4.5], [1.5,3.2,4.5])
    scene.idle(9)
    g.done([1,2,4])
    g.frame([1,2,4], "good", 54)
    scene.idle(158)
    scene.markAsFinished()
  })
})

// PONDERER_BRIDGE_ID trailblazer:machines/avaritia/extreme_crafting_table
// PONDERER_BRIDGE_JSON_BASE64 eyJpZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL2F2YXJpdGlhL2V4dHJlbWVfY3JhZnRpbmdfdGFibGUiLCJpbnRlcm5hbElkIjoidHJhaWxibGF6ZXI6bWFjaGluZXMvYXZhcml0aWEvZXh0cmVtZV9jcmFmdGluZ190YWJsZSIsImZvcm1hdFZlcnNpb24iOjEsImVkaXRhYmxlIjp0cnVlLCJ0aXRsZSI6eyJ6aF9jbiI6Iue7iOeEieW3peS9nOWPsCIsImVuX3VzIjoiRXh0cmVtZSBDcmFmdGluZyBUYWJsZSJ9LCJpdGVtcyI6WyJhdmFyaXRpYTpleHRyZW1lX2NyYWZ0aW5nX3RhYmxlIl0sInN0cnVjdHVyZXMiOlsidHJhaWxibGF6ZXI6bWFjaGluZXMvYXZhcml0aWEvZXh0cmVtZV9jcmFmdGluZ190YWJsZSJdLCJ0YWdzIjpbXSwic2NlbmVzIjpbeyJpZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL2F2YXJpdGlhL2V4dHJlbWVfY3JhZnRpbmdfdGFibGUiLCJ0aXRsZSI6eyJ6aF9jbiI6Iue7iOeEieW3peS9nOWPsCIsImVuX3VzIjoiRXh0cmVtZSBDcmFmdGluZyBUYWJsZSJ9LCJzdGVwcyI6W3sidHlwZSI6InNob3dfc3RydWN0dXJlIiwiaWQiOiJpbnRyb18wMDEiLCJzdHJ1Y3R1cmUiOiJ0cmFpbGJsYXplcjptYWNoaW5lcy9hdmFyaXRpYS9leHRyZW1lX2NyYWZ0aW5nX3RhYmxlIiwic2NhbGUiOjAuNzA2LCJibG9ja1BvcyI6WzAsMCwwXSwiYmxvY2tQb3MyIjpbOCwwLDhdLCJwYXJhbWV0ZXJzIjp7InNpemUiOjksIm9mZnNldFkiOi0wLjJ9fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJpbnRyb18wMDIiLCJkdXJhdGlvbiI6MTZ9LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6ImludHJvXzAwMyIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNCwxLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImludHJvXzAwNCIsImR1cmF0aW9uIjoxOX0seyJ0eXBlIjoidGV4dCIsImlkIjoib25lIiwidGV4dCI6eyJ6aF9jbiI6Iui/meS4gOermeaYr+e7iOeEieW3peS9nOWPsOOAgiIsImVuX3VzIjoiVGhpcyBzdGF0aW9uIGlzIHRoZSBFeHRyZW1lIENyYWZ0aW5nIFRhYmxlLiJ9LCJkdXJhdGlvbiI6MTA3LCJjb2xvciI6IndoaXRlIiwicGxhY2VOZWFyVGFyZ2V0Ijp0cnVlLCJhdHRhY2hLZXlGcmFtZSI6dHJ1ZSwicG9pbnQiOls0LjUsMi44LDQuNV19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJvbmVfMDA2IiwiY29sb3IiOiJ3aGl0ZSIsImR1cmF0aW9uIjo3MiwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzQsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoib25lXzAwNyIsImR1cmF0aW9uIjozOX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoib25lXzAwOCIsImRpcmVjdGlvbiI6Indlc3QiLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbMSwxLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJvbmVfMDA5IiwiY29sb3IiOiJvdXRwdXQiLCJkdXJhdGlvbiI6NDEsImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6Im9uZV8wMTAiLCJkdXJhdGlvbiI6MjZ9LHsidHlwZSI6InJvdGF0ZV9jYW1lcmFfeSIsImlkIjoib25lXzAxMSIsImRlZ3JlZXMiOjE0LCJkdXJhdGlvbiI6MjR9LHsidHlwZSI6ImlkbGUiLCJpZCI6Im9uZV8wMTIiLCJkdXJhdGlvbiI6MjB9LHsidHlwZSI6InRleHQiLCJpZCI6InR3byIsInRleHQiOnsiemhfY24iOiLlhYjop6PplIHnu4jnhInlt6XkvZzlj7DjgILnrYnmnZDmlpnpvZDlpIflkI7lho3mkYbmlL7ml6DlsL3plK3phY3mlrnjgIIiLCJlbl91cyI6IlVubG9jayB0aGUgRXh0cmVtZSBDcmFmdGluZyBUYWJsZS4gQXJyYW5nZSB0aGUgSW5maW5pdHkgSW5nb3QgcmVjaXBlIG9uY2UgaXRzIG1hdGVyaWFscyBhcmUgYXZhaWxhYmxlLiJ9LCJkdXJhdGlvbiI6MTY0LCJjb2xvciI6ImlucHV0IiwicGxhY2VOZWFyVGFyZ2V0Ijp0cnVlLCJhdHRhY2hLZXlGcmFtZSI6dHJ1ZSwicG9pbnQiOls0LjUsMi44LDQuNV19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0d29fMDE0IiwiY29sb3IiOiJpbnB1dCIsImR1cmF0aW9uIjo1NCwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzQsMiw0XX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoidHdvXzAxNSIsImRpcmVjdGlvbiI6ImVhc3QiLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNywxLDRdLCJibG9ja1BvczIiOls3LDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMTYiLCJkdXJhdGlvbiI6MTR9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0d29fMDE3IiwiY29sb3IiOiJpbnB1dCIsImR1cmF0aW9uIjo0NCwiYmxvY2tQb3MiOls3LDIsNF0sImJsb2NrUG9zMiI6WzcsMiw0XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InR3b18wMTgiLCJjb2xvciI6ImlucHV0IiwiZHVyYXRpb24iOjQ0LCJibG9ja1BvcyI6WzQsMiw0XSwiYmxvY2tQb3MyIjpbNywyLDRdLCJwYXJhbWV0ZXJzIjp7ImZsb3ciOiJpdGVtIiwic291cmNlIjpbNy41LDMuMiw0LjVdLCJ0YXJnZXQiOls0LjUsMy4yLDQuNV19fSx7InR5cGUiOiJjcmVhdGVfaXRlbV9lbnRpdHkiLCJpZCI6InR3b18wMTkiLCJpdGVtIjoiYXZhcml0aWE6bmV1dHJvbl9pbmdvdCIsImNvdW50IjoxLCJwb3MiOls3LjUsMy4yLDQuNV0sImxpbmtJZCI6ImRyb3BfMTgiLCJtb3Rpb24iOlstMC4yNzYyNCwwLjAsMC4wXSwibmJ0Ijoie1wiTm9HcmF2aXR5XCI6dHJ1ZX0iLCJwYXJhbWV0ZXJzIjp7ImVuZCI6WzQuNSwzLjIsNC41XX19LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMjAiLCJkdXJhdGlvbiI6MTR9LHsidHlwZSI6ImNsZWFyX2l0ZW1fZW50aXRpZXMiLCJpZCI6InR3b18wMjEiLCJsaW5rSWQiOiJkcm9wXzE4IiwiZnVsbFNjZW5lIjp0cnVlfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDIyIiwiZHVyYXRpb24iOjEyfSx7InR5cGUiOiJzaG93X3NlY3Rpb25fYW5kX21lcmdlIiwiaWQiOiJ0d29fMDIzIiwiZGlyZWN0aW9uIjoiZWFzdCIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls0LDEsN10sImJsb2NrUG9zMiI6WzQsMiw3XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAyNCIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InR3b18wMjUiLCJjb2xvciI6ImlucHV0IiwiZHVyYXRpb24iOjQ0LCJibG9ja1BvcyI6WzQsMiw3XSwiYmxvY2tQb3MyIjpbNCwyLDddfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAyNiIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NDQsImJsb2NrUG9zIjpbNCwyLDRdLCJibG9ja1BvczIiOls0LDIsN10sInBhcmFtZXRlcnMiOnsiZmxvdyI6Iml0ZW0iLCJzb3VyY2UiOls0LjUsMy4yLDcuNV0sInRhcmdldCI6WzQuNSwzLjIsNC41XX19LHsidHlwZSI6ImNyZWF0ZV9pdGVtX2VudGl0eSIsImlkIjoidHdvXzAyNyIsIml0ZW0iOiJhdmFyaXRpYTpjcnlzdGFsX21hdHJpeF9pbmdvdCIsImNvdW50IjoxLCJwb3MiOls0LjUsMy4yLDcuNV0sImxpbmtJZCI6ImRyb3BfMjYiLCJtb3Rpb24iOlswLjAsMC4wLC0wLjI3NjI0XSwibmJ0Ijoie1wiTm9HcmF2aXR5XCI6dHJ1ZX0iLCJwYXJhbWV0ZXJzIjp7ImVuZCI6WzQuNSwzLjIsNC41XX19LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMjgiLCJkdXJhdGlvbiI6MTR9LHsidHlwZSI6ImNsZWFyX2l0ZW1fZW50aXRpZXMiLCJpZCI6InR3b18wMjkiLCJsaW5rSWQiOiJkcm9wXzI2IiwiZnVsbFNjZW5lIjp0cnVlfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDMwIiwiZHVyYXRpb24iOjEyfSx7InR5cGUiOiJzaG93X3NlY3Rpb25fYW5kX21lcmdlIiwiaWQiOiJ0d29fMDMxIiwiZGlyZWN0aW9uIjoiZWFzdCIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls0LDEsMV0sImJsb2NrUG9zMiI6WzQsMiwxXX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAzMiIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InR3b18wMzMiLCJjb2xvciI6ImlucHV0IiwiZHVyYXRpb24iOjQ0LCJibG9ja1BvcyI6WzQsMiwxXSwiYmxvY2tQb3MyIjpbNCwyLDFdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAzNCIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NDQsImJsb2NrUG9zIjpbNCwyLDFdLCJibG9ja1BvczIiOls0LDIsNF0sInBhcmFtZXRlcnMiOnsiZmxvdyI6Iml0ZW0iLCJzb3VyY2UiOls0LjUsMy4yLDEuNV0sInRhcmdldCI6WzQuNSwzLjIsNC41XX19LHsidHlwZSI6ImNyZWF0ZV9pdGVtX2VudGl0eSIsImlkIjoidHdvXzAzNSIsIml0ZW0iOiJhdmFyaXRpYTppbmZpbml0eV9jYXRhbHlzdCIsImNvdW50IjoxLCJwb3MiOls0LjUsMy4yLDEuNV0sImxpbmtJZCI6ImRyb3BfMzQiLCJtb3Rpb24iOlswLjAsMC4wLDAuMjc2MjRdLCJuYnQiOiJ7XCJOb0dyYXZpdHlcIjp0cnVlfSIsInBhcmFtZXRlcnMiOnsiZW5kIjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAzNiIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiY2xlYXJfaXRlbV9lbnRpdGllcyIsImlkIjoidHdvXzAzNyIsImxpbmtJZCI6ImRyb3BfMzQiLCJmdWxsU2NlbmUiOnRydWV9LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMzgiLCJkdXJhdGlvbiI6MTJ9LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMzkiLCJkdXJhdGlvbiI6NTh9LHsidHlwZSI6InRleHQiLCJpZCI6InRocmVlIiwidGV4dCI6eyJ6aF9jbiI6IuWFiOWujOaIkOW3peS9nOWPsOS7u+WKoeOAguetieWQjue7readkOaWmem9kOWkh++8jOWGjeeUqDnDlzkg572R5qC86YCQ6KGM5qC45a+55p6B6ZmQ5ZCI5oiQ6YWN5pa544CCIiwiZW5fdXMiOiJGaW5pc2ggdGhlIHRhYmxlIHF1ZXN0IGZpcnN0LiBPbmNlIGxhdGVyIG1hdGVyaWFscyBhcmUgYXZhaWxhYmxlLCBjaGVjayBlYWNoIHJvdyBvZiB0aGUgOcOXOSByZWNpcGUuIn0sImR1cmF0aW9uIjoxODcsImNvbG9yIjoid2hpdGUiLCJwbGFjZU5lYXJUYXJnZXQiOnRydWUsImF0dGFjaEtleUZyYW1lIjp0cnVlLCJwb2ludCI6WzQuNSwyLjgsNC41XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InRocmVlXzA0MSIsImNvbG9yIjoid2hpdGUiLCJkdXJhdGlvbiI6ODMsImJsb2NrUG9zIjpbNCwyLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzA0MiIsImR1cmF0aW9uIjoxM30seyJ0eXBlIjoicm90YXRlX2NhbWVyYV95IiwiaWQiOiJ0aHJlZV8wNDMiLCJkZWdyZWVzIjoyMSwiZHVyYXRpb24iOjI0fSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidGhyZWVfMDQ0IiwiY29sb3IiOiJ3aGl0ZSIsImR1cmF0aW9uIjozOCwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzQsMiw0XSwicGFyYW1ldGVycyI6eyJyZWNpcGVHcmlkIjpbIk5OTk5OTk5OTiIsIk5DWFhDWFhDTiIsIk5YQ0NYQ0NYTiIsIk5DWFhDWFhDTiIsIk5OTk5OTk5OTiJdLCJpbmdyZWRpZW50cyI6eyJOIjoiYXZhcml0aWE6bmV1dHJvbl9pbmdvdCIsIkMiOiJhdmFyaXRpYTpjcnlzdGFsX21hdHJpeF9pbmdvdCIsIlgiOiJhdmFyaXRpYTppbmZpbml0eV9jYXRhbHlzdCJ9fX0seyJ0eXBlIjoiaGlkZV9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wNDUiLCJkaXJlY3Rpb24iOiJ1cCIsImR1cmF0aW9uIjoxNSwiYmxvY2tQb3MiOls0LDEsNF0sImJsb2NrUG9zMiI6WzQsMiw0XX0seyJ0eXBlIjoiaGlkZV9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wNDYiLCJkaXJlY3Rpb24iOiJ1cCIsImR1cmF0aW9uIjoxNSwiYmxvY2tQb3MiOls3LDEsNF0sImJsb2NrUG9zMiI6WzcsMiw0XX0seyJ0eXBlIjoiaGlkZV9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wNDciLCJkaXJlY3Rpb24iOiJ1cCIsImR1cmF0aW9uIjoxNSwiYmxvY2tQb3MiOls0LDEsN10sImJsb2NrUG9zMiI6WzQsMiw3XX0seyJ0eXBlIjoiaGlkZV9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wNDgiLCJkaXJlY3Rpb24iOiJ1cCIsImR1cmF0aW9uIjoxNSwiYmxvY2tQb3MiOls0LDEsMV0sImJsb2NrUG9zMiI6WzQsMiwxXX0seyJ0eXBlIjoiaGlkZV9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wNDkiLCJkaXJlY3Rpb24iOiJ1cCIsImR1cmF0aW9uIjoxNSwiYmxvY2tQb3MiOlsxLDEsNF0sImJsb2NrUG9zMiI6WzEsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDUwIiwiZHVyYXRpb24iOjE1fSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNTEiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6YmxvY2tfZGlzcGxheSIsInBvcyI6WzAuNTUwMDAwMDAwMDAwMDAwMywxLjgxODE1LDAuMDE3MTIyMjIyMjIyMjIyMjZdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiYmxvY2tfc3RhdGVcIjp7XCJOYW1lXCI6XCJtaW5lY3JhZnQ6bGlnaHRfZ3JheV9jb25jcmV0ZVwifSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbNy44OTk5OTk5OTk5OTk5OTk1LDQuNTIyMjIyMjIyMjIyMjIyLDAuMDY1XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNTIiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNy44NzgsNS4yOTMsMS45MzldLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpuZXV0cm9uX2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDUzIiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzcuMDMzLDUuMjkzLDEuOTM5XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6bmV1dHJvbl9pbmdvdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjJdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA1NCIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls2LjE4OSw1LjI5MywxLjkzOV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOm5ldXRyb25faW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNTUiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNS4zNDQsNS4yOTMsMS45MzldLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpuZXV0cm9uX2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDU2IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzQuNSw1LjI5MywxLjkzOV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOm5ldXRyb25faW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNTciLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMy42NTYsNS4yOTMsMS45MzldLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpuZXV0cm9uX2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDU4IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzIuODExLDUuMjkzLDEuOTM5XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6bmV1dHJvbl9pbmdvdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjJdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA1OSIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOlsxLjk2Nyw1LjI5MywxLjkzOV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOm5ldXRyb25faW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNjAiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMS4xMjIsNS4yOTMsMS45MzldLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpuZXV0cm9uX2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDYxIiwiZHVyYXRpb24iOjV9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA2MiIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls3Ljg3OCw0LjYwMiwxLjQ1NV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOm5ldXRyb25faW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNjMiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNy4wMzMsNC42MDIsMS40NTVdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpjcnlzdGFsX21hdHJpeF9pbmdvdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjJdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA2NCIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls2LjE4OSw0LjYwMiwxLjQ1NV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOmluZmluaXR5X2NhdGFseXN0XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDY1IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzUuMzQ0LDQuNjAyLDEuNDU1XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6aW5maW5pdHlfY2F0YWx5c3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNjYiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNC41LDQuNjAyLDEuNDU1XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6Y3J5c3RhbF9tYXRyaXhfaW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNjciLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMy42NTYsNC42MDIsMS40NTVdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTppbmZpbml0eV9jYXRhbHlzdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjJdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA2OCIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOlsyLjgxMSw0LjYwMiwxLjQ1NV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOmluZmluaXR5X2NhdGFseXN0XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDY5IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzEuOTY3LDQuNjAyLDEuNDU1XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6Y3J5c3RhbF9tYXRyaXhfaW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNzAiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMS4xMjIsNC42MDIsMS40NTVdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpuZXV0cm9uX2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDcxIiwiZHVyYXRpb24iOjV9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA3MiIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls3Ljg3OCwzLjkxLDAuOTddLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpuZXV0cm9uX2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDczIiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzcuMDMzLDMuOTEsMC45N10sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOmluZmluaXR5X2NhdGFseXN0XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDc0IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzYuMTg5LDMuOTEsMC45N10sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOmNyeXN0YWxfbWF0cml4X2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDc1IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzUuMzQ0LDMuOTEsMC45N10sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOmNyeXN0YWxfbWF0cml4X2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDc2IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzQuNSwzLjkxLDAuOTddLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTppbmZpbml0eV9jYXRhbHlzdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjJdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA3NyIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOlszLjY1NiwzLjkxLDAuOTddLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpjcnlzdGFsX21hdHJpeF9pbmdvdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjJdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA3OCIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOlsyLjgxMSwzLjkxLDAuOTddLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpjcnlzdGFsX21hdHJpeF9pbmdvdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjJdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA3OSIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOlsxLjk2NywzLjkxLDAuOTddLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTppbmZpbml0eV9jYXRhbHlzdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjJdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA4MCIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOlsxLjEyMiwzLjkxLDAuOTddLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpuZXV0cm9uX2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDgxIiwiZHVyYXRpb24iOjV9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA4MiIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls3Ljg3OCwzLjIxOCwwLjQ4NV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOm5ldXRyb25faW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wODMiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNy4wMzMsMy4yMTgsMC40ODVdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpjcnlzdGFsX21hdHJpeF9pbmdvdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjJdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA4NCIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls2LjE4OSwzLjIxOCwwLjQ4NV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOmluZmluaXR5X2NhdGFseXN0XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDg1IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzUuMzQ0LDMuMjE4LDAuNDg1XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6aW5maW5pdHlfY2F0YWx5c3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wODYiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNC41LDMuMjE4LDAuNDg1XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6Y3J5c3RhbF9tYXRyaXhfaW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wODciLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMy42NTYsMy4yMTgsMC40ODVdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTppbmZpbml0eV9jYXRhbHlzdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjJdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA4OCIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOlsyLjgxMSwzLjIxOCwwLjQ4NV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOmluZmluaXR5X2NhdGFseXN0XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDg5IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzEuOTY3LDMuMjE4LDAuNDg1XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6Y3J5c3RhbF9tYXRyaXhfaW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wOTAiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMS4xMjIsMy4yMTgsMC40ODVdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpuZXV0cm9uX2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDkxIiwiZHVyYXRpb24iOjV9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA5MiIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls3Ljg3OCwyLjUyNywwLjAwMV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOm5ldXRyb25faW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wOTMiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNy4wMzMsMi41MjcsMC4wMDFdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpuZXV0cm9uX2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDk0IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzYuMTg5LDIuNTI3LDAuMDAxXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6bmV1dHJvbl9pbmdvdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjJdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA5NSIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls1LjM0NCwyLjUyNywwLjAwMV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOm5ldXRyb25faW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wOTYiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNC41LDIuNTI3LDAuMDAxXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6bmV1dHJvbl9pbmdvdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjJdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA5NyIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOlszLjY1NiwyLjUyNywwLjAwMV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOm5ldXRyb25faW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wOTgiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMi44MTEsMi41MjcsMC4wMDFdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpuZXV0cm9uX2luZ290XCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMl0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDk5IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzEuOTY3LDIuNTI3LDAuMDAxXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwiYXZhcml0aWE6bmV1dHJvbl9pbmdvdFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC43MjYyMjIyMjIyMjIyMjIyLDAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjJdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzEwMCIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOlsxLjEyMiwyLjUyNywwLjAwMV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOm5ldXRyb25faW5nb3RcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuNzI2MjIyMjIyMjIyMjIyMiwwLjcyNjIyMjIyMjIyMjIyMjIsMC43MjYyMjIyMjIyMjIyMjIyXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8xMDEiLCJkdXJhdGlvbiI6NX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMTAyIiwiZHVyYXRpb24iOjg4fSx7InR5cGUiOiJjbGVhcl9lbnRpdGllcyIsImlkIjoidGhyZWVfMTAzIiwibGlua0lkIjoiZ3JpZCIsImZ1bGxTY2VuZSI6dHJ1ZX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoidGhyZWVfMTA0IiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls0LDEsNF0sImJsb2NrUG9zMiI6WzQsMiw0XX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoidGhyZWVfMTA1IiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls3LDEsNF0sImJsb2NrUG9zMiI6WzcsMiw0XX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoidGhyZWVfMTA2IiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls0LDEsN10sImJsb2NrUG9zMiI6WzQsMiw3XX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoidGhyZWVfMTA3IiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls0LDEsMV0sImJsb2NrUG9zMiI6WzQsMiwxXX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoidGhyZWVfMTA4IiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOlsxLDEsNF0sImJsb2NrUG9zMiI6WzEsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMTA5IiwiZHVyYXRpb24iOjE1fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8xMTAiLCJkdXJhdGlvbiI6MTl9LHsidHlwZSI6InJvdGF0ZV9jYW1lcmFfeSIsImlkIjoidGhyZWVfMTExIiwiZGVncmVlcyI6LTM1LCJkdXJhdGlvbiI6MjR9LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzExMiIsImR1cmF0aW9uIjoyOH0seyJ0eXBlIjoidGV4dCIsImlkIjoiZm91ciIsInRleHQiOnsiemhfY24iOiLmoLjlr7nml6DlsL3plK3lm77moYjnmoTkupTooYzphY3mlpnjgILmiYDpnIDmnZDmlpnmnaXoh6rlkI7nu63pmLbmrrXjgIIiLCJlbl91cyI6IkNoZWNrIHRoZSBmaXZlIG9jY3VwaWVkIHJvd3Mgb2YgdGhlIEluZmluaXR5IEluZ290IHJlY2lwZS4gSXRzIG1hdGVyaWFscyBjb21lIGxhdGVyLiJ9LCJkdXJhdGlvbiI6MTcyLCJjb2xvciI6Im91dHB1dCIsInBsYWNlTmVhclRhcmdldCI6dHJ1ZSwiYXR0YWNoS2V5RnJhbWUiOnRydWUsInBvaW50IjpbMS41LDIuOCw0LjVdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJmb3VyXzExNCIsImR1cmF0aW9uIjoxN30seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6ImZvdXJfMTE1IiwiY29sb3IiOiJncmVlbiIsImR1cmF0aW9uIjo4OSwiYmxvY2tQb3MiOlsxLDIsNF0sImJsb2NrUG9zMiI6WzEsMiw0XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6ImZvdXJfMTE2IiwiY29sb3IiOiJncmVlbiIsImR1cmF0aW9uIjo4OSwiYmxvY2tQb3MiOlsxLDIsNF0sImJsb2NrUG9zMiI6WzQsMiw0XSwicGFyYW1ldGVycyI6eyJmbG93IjoiaXRlbSIsInNvdXJjZSI6WzQuNSwzLjIsNC41XSwidGFyZ2V0IjpbMS41LDMuMiw0LjVdfX0seyJ0eXBlIjoiY3JlYXRlX2l0ZW1fZW50aXR5IiwiaWQiOiJmb3VyXzExNyIsIml0ZW0iOiJhdmFyaXRpYTppbmZpbml0eV9pbmdvdCIsImNvdW50IjoxLCJwb3MiOls0LjUsMy4yLDQuNV0sImxpbmtJZCI6ImRyb3BfMTE2IiwibW90aW9uIjpbLTAuMjc2MjQsMC4wLDAuMF0sIm5idCI6IntcIk5vR3Jhdml0eVwiOnRydWV9IiwicGFyYW1ldGVycyI6eyJlbmQiOlsxLjUsMy4yLDQuNV19fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJmb3VyXzExOCIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiY2xlYXJfaXRlbV9lbnRpdGllcyIsImlkIjoiZm91cl8xMTkiLCJsaW5rSWQiOiJkcm9wXzExNiIsImZ1bGxTY2VuZSI6dHJ1ZX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiZm91cl8xMjAiLCJkdXJhdGlvbiI6OX0seyJ0eXBlIjoiaW5kaWNhdGVfc3VjY2VzcyIsImlkIjoiZm91cl8xMjEiLCJibG9ja1BvcyI6WzEsMiw0XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6ImZvdXJfMTIyIiwiY29sb3IiOiJncmVlbiIsImR1cmF0aW9uIjo1NCwiYmxvY2tQb3MiOlsxLDIsNF0sImJsb2NrUG9zMiI6WzEsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiZm91cl8xMjMiLCJkdXJhdGlvbiI6MTU4fV19XX0=
