// priority: -410
// 098 | avaritia:blaze_axe
// Generated with tools/ponder. Edit the Ponderer scene and import its bridge before rebuilding.
Ponder.registry(event => {
  const id = "trailblazer:machines/avaritia/nether_crafting_table"
  if (!Item.exists("avaritia:nether_crafting_table")) return
  const entries = ["avaritia:nether_crafting_table"].filter(item => Item.exists(item))
  event.create(entries).scene(id, "Nether Crafting Table", id, (scene, util) => {
    const g = awtMachineGuide(scene, "trailblazer.ponder.machines/avaritia/nether_crafting_table.", 9, 0.706, -0.2, [-87,51,97], 4)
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
    g.text("two", [4.0,2.0,4.0], 218)
    g.frame([4,2,4], "feed", 54)
    g.show([7,1,4,7,2,4], Facing.EAST)
    scene.idle(14)
    g.frame([7,2,4], "feed", 44)
    g.arrow([7.5,3.2,4.5], [4.5,3.2,4.5], "feed", 44)
    g.fly("minecraft:bone_block", [7.5,3.2,4.5], [4.5,3.2,4.5])
    scene.idle(12)
    g.show([4,1,7,4,2,7], Facing.EAST)
    scene.idle(14)
    g.frame([4,2,7], "feed", 44)
    g.arrow([4.5,3.2,7.5], [4.5,3.2,4.5], "feed", 44)
    g.fly("avaritia:diamond_lattice", [4.5,3.2,7.5], [4.5,3.2,4.5])
    scene.idle(12)
    g.show([4,1,1,4,2,1], Facing.EAST)
    scene.idle(14)
    g.frame([4,2,1], "feed", 44)
    g.arrow([4.5,3.2,1.5], [4.5,3.2,4.5], "feed", 44)
    g.fly("avaritia:blaze_cube", [4.5,3.2,1.5], [4.5,3.2,4.5])
    scene.idle(12)
    g.show([7,1,2,7,2,2], Facing.EAST)
    scene.idle(14)
    g.frame([7,2,2], "feed", 44)
    g.arrow([7.5,3.2,2.5], [4.5,3.2,4.5], "feed", 44)
    g.fly("minecraft:blaze_powder", [7.5,3.2,2.5], [4.5,3.2,4.5])
    scene.idle(12)
    g.show([7,1,6,7,2,6], Facing.EAST)
    scene.idle(14)
    g.frame([7,2,6], "feed", 44)
    g.arrow([7.5,3.2,6.5], [4.5,3.2,4.5], "feed", 44)
    g.fly("minecraft:soul_soil", [7.5,3.2,6.5], [4.5,3.2,4.5])
    scene.idle(12)
    scene.idle(32)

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
    scene.world.hideSection([7,1,2,7,2,2], Facing.UP)
    scene.world.hideSection([7,1,6,7,2,6], Facing.UP)
    scene.world.hideSection([1,1,4,1,2,4], Facing.UP)
    scene.idle(15)
    const entity68 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:block_display")
      e.setPos(1.65, 1.8358500000000004, -0.32089999999999996)
      e.mergeNbt({"block_state":{"Name":"minecraft:light_gray_concrete"},"transformation":{"translation":[0,0,0],"scale":[5.7,5.7,0.065],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity69 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 6.179, 2.21)
      e.mergeNbt({"item":{"id":"minecraft:blaze_powder","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity70 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.42, 6.179, 2.21)
      e.mergeNbt({"item":{"id":"minecraft:blaze_powder","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity71 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.34, 6.179, 2.21)
      e.mergeNbt({"item":{"id":"minecraft:bone_block","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity73 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.58, 5.295, 1.59)
      e.mergeNbt({"item":{"id":"minecraft:blaze_powder","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity74 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 5.295, 1.59)
      e.mergeNbt({"item":{"id":"avaritia:blaze_cube","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity75 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.42, 5.295, 1.59)
      e.mergeNbt({"item":{"id":"minecraft:bone_block","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity77 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.58, 4.41, 0.97)
      e.mergeNbt({"item":{"id":"minecraft:blaze_powder","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity78 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 4.41, 0.97)
      e.mergeNbt({"item":{"id":"minecraft:bone_block","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity79 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.42, 4.41, 0.97)
      e.mergeNbt({"item":{"id":"avaritia:blaze_cube","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity80 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.34, 4.41, 0.97)
      e.mergeNbt({"item":{"id":"minecraft:blaze_powder","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity82 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.58, 3.525, 0.35)
      e.mergeNbt({"item":{"id":"minecraft:soul_soil","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity83 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.42, 3.525, 0.35)
      e.mergeNbt({"item":{"id":"minecraft:blaze_powder","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity84 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(2.34, 3.525, 0.35)
      e.mergeNbt({"item":{"id":"minecraft:blaze_powder","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity86 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(6.66, 2.641, -0.27)
      e.mergeNbt({"item":{"id":"avaritia:diamond_lattice","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    scene.idle(88)
    scene.world.removeEntity(entity68)
    scene.world.removeEntity(entity69)
    scene.world.removeEntity(entity70)
    scene.world.removeEntity(entity71)
    scene.world.removeEntity(entity73)
    scene.world.removeEntity(entity74)
    scene.world.removeEntity(entity75)
    scene.world.removeEntity(entity77)
    scene.world.removeEntity(entity78)
    scene.world.removeEntity(entity79)
    scene.world.removeEntity(entity80)
    scene.world.removeEntity(entity82)
    scene.world.removeEntity(entity83)
    scene.world.removeEntity(entity84)
    scene.world.removeEntity(entity86)
    g.show([4,1,4,4,2,4], Facing.DOWN)
    g.show([7,1,4,7,2,4], Facing.DOWN)
    g.show([4,1,7,4,2,7], Facing.DOWN)
    g.show([4,1,1,4,2,1], Facing.DOWN)
    g.show([7,1,2,7,2,2], Facing.DOWN)
    g.show([7,1,6,7,2,6], Facing.DOWN)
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
    g.fly("avaritia:blaze_axe", [4.5,3.2,4.5], [1.5,3.2,4.5])
    scene.idle(9)
    scene.idle(31)
    g.control(49, [1.5,3.15,4.5], "down").withItem(Item.of("minecraft:oak_log"))
    g.done([1,2,4])
    g.frame([1,2,4], "good", 54)
    scene.idle(127)
    scene.markAsFinished()
  })
})

// PONDERER_BRIDGE_ID trailblazer:machines/avaritia/nether_crafting_table
// PONDERER_BRIDGE_JSON_BASE64 eyJpZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL2F2YXJpdGlhL25ldGhlcl9jcmFmdGluZ190YWJsZSIsImludGVybmFsSWQiOiJ0cmFpbGJsYXplcjptYWNoaW5lcy9hdmFyaXRpYS9uZXRoZXJfY3JhZnRpbmdfdGFibGUiLCJmb3JtYXRWZXJzaW9uIjoxLCJlZGl0YWJsZSI6dHJ1ZSwidGl0bGUiOnsiemhfY24iOiLngrzni7Hlt6XkvZzlj7AiLCJlbl91cyI6Ik5ldGhlciBDcmFmdGluZyBUYWJsZSJ9LCJpdGVtcyI6WyJhdmFyaXRpYTpuZXRoZXJfY3JhZnRpbmdfdGFibGUiXSwic3RydWN0dXJlcyI6WyJ0cmFpbGJsYXplcjptYWNoaW5lcy9hdmFyaXRpYS9uZXRoZXJfY3JhZnRpbmdfdGFibGUiXSwidGFncyI6W10sInNjZW5lcyI6W3siaWQiOiJ0cmFpbGJsYXplcjptYWNoaW5lcy9hdmFyaXRpYS9uZXRoZXJfY3JhZnRpbmdfdGFibGUiLCJ0aXRsZSI6eyJ6aF9jbiI6IueCvOeLseW3peS9nOWPsCIsImVuX3VzIjoiTmV0aGVyIENyYWZ0aW5nIFRhYmxlIn0sInN0ZXBzIjpbeyJ0eXBlIjoic2hvd19zdHJ1Y3R1cmUiLCJpZCI6ImludHJvXzAwMSIsInN0cnVjdHVyZSI6InRyYWlsYmxhemVyOm1hY2hpbmVzL2F2YXJpdGlhL25ldGhlcl9jcmFmdGluZ190YWJsZSIsInNjYWxlIjowLjcwNiwiYmxvY2tQb3MiOlswLDAsMF0sImJsb2NrUG9zMiI6WzgsMCw4XSwicGFyYW1ldGVycyI6eyJzaXplIjo5LCJvZmZzZXRZIjotMC4yfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiaW50cm9fMDAyIiwiZHVyYXRpb24iOjE2fSx7InR5cGUiOiJzaG93X3NlY3Rpb25fYW5kX21lcmdlIiwiaWQiOiJpbnRyb18wMDMiLCJkaXJlY3Rpb24iOiJkb3duIiwiZHVyYXRpb24iOjE1LCJlbnRyYW5jZUFuaW1hdGlvbiI6ImZhZGUiLCJibG9ja1BvcyI6WzQsMSw0XSwiYmxvY2tQb3MyIjpbNCwyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJpbnRyb18wMDQiLCJkdXJhdGlvbiI6MTl9LHsidHlwZSI6InRleHQiLCJpZCI6Im9uZSIsInRleHQiOnsiemhfY24iOiLov5nkuIDnq5nmmK/ngrzni7Hlt6XkvZzlj7DjgIIiLCJlbl91cyI6IlRoaXMgc3RhdGlvbiBpcyB0aGUgTmV0aGVyIENyYWZ0aW5nIFRhYmxlLiJ9LCJkdXJhdGlvbiI6MTA3LCJjb2xvciI6IndoaXRlIiwicGxhY2VOZWFyVGFyZ2V0Ijp0cnVlLCJhdHRhY2hLZXlGcmFtZSI6dHJ1ZSwicG9pbnQiOls0LjUsMi44LDQuNV19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJvbmVfMDA2IiwiY29sb3IiOiJ3aGl0ZSIsImR1cmF0aW9uIjo3MiwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzQsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoib25lXzAwNyIsImR1cmF0aW9uIjozOX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoib25lXzAwOCIsImRpcmVjdGlvbiI6Indlc3QiLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbMSwxLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJvbmVfMDA5IiwiY29sb3IiOiJvdXRwdXQiLCJkdXJhdGlvbiI6NDEsImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6Im9uZV8wMTAiLCJkdXJhdGlvbiI6MjZ9LHsidHlwZSI6InJvdGF0ZV9jYW1lcmFfeSIsImlkIjoib25lXzAxMSIsImRlZ3JlZXMiOjE0LCJkdXJhdGlvbiI6MjR9LHsidHlwZSI6ImlkbGUiLCJpZCI6Im9uZV8wMTIiLCJkdXJhdGlvbiI6MjB9LHsidHlwZSI6InRleHQiLCJpZCI6InR3byIsInRleHQiOnsiemhfY24iOiLpqqjlnZfjgIHpkrvnn7PmmbbmoLzjgIHng4jnhLDnq4vmlrnjgIHng4jnhLDnsonlkozngbXprYLlnJ/opoHmjInmoLzmlL7lhaXjgIIiLCJlbl91cyI6IkFycmFuZ2UgYm9uZSBibG9ja3MsIERpYW1vbmQgTGF0dGljZSwgYSBCbGF6ZSBDdWJlLCBCbGF6ZSBQb3dkZXIgYW5kIFNvdWwgU29pbC4ifSwiZHVyYXRpb24iOjIxOCwiY29sb3IiOiJpbnB1dCIsInBsYWNlTmVhclRhcmdldCI6dHJ1ZSwiYXR0YWNoS2V5RnJhbWUiOnRydWUsInBvaW50IjpbNC41LDIuOCw0LjVdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAxNCIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NTQsImJsb2NrUG9zIjpbNCwyLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InR3b18wMTUiLCJkaXJlY3Rpb24iOiJlYXN0IiwiZHVyYXRpb24iOjE1LCJlbnRyYW5jZUFuaW1hdGlvbiI6ImZhZGUiLCJibG9ja1BvcyI6WzcsMSw0XSwiYmxvY2tQb3MyIjpbNywyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDE2IiwiZHVyYXRpb24iOjE0fSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAxNyIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NDQsImJsb2NrUG9zIjpbNywyLDRdLCJibG9ja1BvczIiOls3LDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0d29fMDE4IiwiY29sb3IiOiJpbnB1dCIsImR1cmF0aW9uIjo0NCwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzcsMiw0XSwicGFyYW1ldGVycyI6eyJmbG93IjoiaXRlbSIsInNvdXJjZSI6WzcuNSwzLjIsNC41XSwidGFyZ2V0IjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiY3JlYXRlX2l0ZW1fZW50aXR5IiwiaWQiOiJ0d29fMDE5IiwiaXRlbSI6Im1pbmVjcmFmdDpib25lX2Jsb2NrIiwiY291bnQiOjEsInBvcyI6WzcuNSwzLjIsNC41XSwibGlua0lkIjoiZHJvcF8xOCIsIm1vdGlvbiI6Wy0wLjI3NjI0LDAuMCwwLjBdLCJuYnQiOiJ7XCJOb0dyYXZpdHlcIjp0cnVlfSIsInBhcmFtZXRlcnMiOnsiZW5kIjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAyMCIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiY2xlYXJfaXRlbV9lbnRpdGllcyIsImlkIjoidHdvXzAyMSIsImxpbmtJZCI6ImRyb3BfMTgiLCJmdWxsU2NlbmUiOnRydWV9LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMjIiLCJkdXJhdGlvbiI6MTJ9LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InR3b18wMjMiLCJkaXJlY3Rpb24iOiJlYXN0IiwiZHVyYXRpb24iOjE1LCJlbnRyYW5jZUFuaW1hdGlvbiI6ImZhZGUiLCJibG9ja1BvcyI6WzQsMSw3XSwiYmxvY2tQb3MyIjpbNCwyLDddfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDI0IiwiZHVyYXRpb24iOjE0fSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAyNSIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NDQsImJsb2NrUG9zIjpbNCwyLDddLCJibG9ja1BvczIiOls0LDIsN119LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0d29fMDI2IiwiY29sb3IiOiJpbnB1dCIsImR1cmF0aW9uIjo0NCwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzQsMiw3XSwicGFyYW1ldGVycyI6eyJmbG93IjoiaXRlbSIsInNvdXJjZSI6WzQuNSwzLjIsNy41XSwidGFyZ2V0IjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiY3JlYXRlX2l0ZW1fZW50aXR5IiwiaWQiOiJ0d29fMDI3IiwiaXRlbSI6ImF2YXJpdGlhOmRpYW1vbmRfbGF0dGljZSIsImNvdW50IjoxLCJwb3MiOls0LjUsMy4yLDcuNV0sImxpbmtJZCI6ImRyb3BfMjYiLCJtb3Rpb24iOlswLjAsMC4wLC0wLjI3NjI0XSwibmJ0Ijoie1wiTm9HcmF2aXR5XCI6dHJ1ZX0iLCJwYXJhbWV0ZXJzIjp7ImVuZCI6WzQuNSwzLjIsNC41XX19LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMjgiLCJkdXJhdGlvbiI6MTR9LHsidHlwZSI6ImNsZWFyX2l0ZW1fZW50aXRpZXMiLCJpZCI6InR3b18wMjkiLCJsaW5rSWQiOiJkcm9wXzI2IiwiZnVsbFNjZW5lIjp0cnVlfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDMwIiwiZHVyYXRpb24iOjEyfSx7InR5cGUiOiJzaG93X3NlY3Rpb25fYW5kX21lcmdlIiwiaWQiOiJ0d29fMDMxIiwiZGlyZWN0aW9uIjoiZWFzdCIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls0LDEsMV0sImJsb2NrUG9zMiI6WzQsMiwxXX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAzMiIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InR3b18wMzMiLCJjb2xvciI6ImlucHV0IiwiZHVyYXRpb24iOjQ0LCJibG9ja1BvcyI6WzQsMiwxXSwiYmxvY2tQb3MyIjpbNCwyLDFdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAzNCIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NDQsImJsb2NrUG9zIjpbNCwyLDFdLCJibG9ja1BvczIiOls0LDIsNF0sInBhcmFtZXRlcnMiOnsiZmxvdyI6Iml0ZW0iLCJzb3VyY2UiOls0LjUsMy4yLDEuNV0sInRhcmdldCI6WzQuNSwzLjIsNC41XX19LHsidHlwZSI6ImNyZWF0ZV9pdGVtX2VudGl0eSIsImlkIjoidHdvXzAzNSIsIml0ZW0iOiJhdmFyaXRpYTpibGF6ZV9jdWJlIiwiY291bnQiOjEsInBvcyI6WzQuNSwzLjIsMS41XSwibGlua0lkIjoiZHJvcF8zNCIsIm1vdGlvbiI6WzAuMCwwLjAsMC4yNzYyNF0sIm5idCI6IntcIk5vR3Jhdml0eVwiOnRydWV9IiwicGFyYW1ldGVycyI6eyJlbmQiOls0LjUsMy4yLDQuNV19fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDM2IiwiZHVyYXRpb24iOjE0fSx7InR5cGUiOiJjbGVhcl9pdGVtX2VudGl0aWVzIiwiaWQiOiJ0d29fMDM3IiwibGlua0lkIjoiZHJvcF8zNCIsImZ1bGxTY2VuZSI6dHJ1ZX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAzOCIsImR1cmF0aW9uIjoxMn0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoidHdvXzAzOSIsImRpcmVjdGlvbiI6ImVhc3QiLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNywxLDJdLCJibG9ja1BvczIiOls3LDIsMl19LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wNDAiLCJkdXJhdGlvbiI6MTR9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0d29fMDQxIiwiY29sb3IiOiJpbnB1dCIsImR1cmF0aW9uIjo0NCwiYmxvY2tQb3MiOls3LDIsMl0sImJsb2NrUG9zMiI6WzcsMiwyXX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InR3b18wNDIiLCJjb2xvciI6ImlucHV0IiwiZHVyYXRpb24iOjQ0LCJibG9ja1BvcyI6WzQsMiwyXSwiYmxvY2tQb3MyIjpbNywyLDRdLCJwYXJhbWV0ZXJzIjp7ImZsb3ciOiJpdGVtIiwic291cmNlIjpbNy41LDMuMiwyLjVdLCJ0YXJnZXQiOls0LjUsMy4yLDQuNV19fSx7InR5cGUiOiJjcmVhdGVfaXRlbV9lbnRpdHkiLCJpZCI6InR3b18wNDMiLCJpdGVtIjoibWluZWNyYWZ0OmJsYXplX3Bvd2RlciIsImNvdW50IjoxLCJwb3MiOls3LjUsMy4yLDIuNV0sImxpbmtJZCI6ImRyb3BfNDIiLCJtb3Rpb24iOlstMC4yNzYyNCwwLjAsMC4xODQxNl0sIm5idCI6IntcIk5vR3Jhdml0eVwiOnRydWV9IiwicGFyYW1ldGVycyI6eyJlbmQiOls0LjUsMy4yLDQuNV19fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDQ0IiwiZHVyYXRpb24iOjE0fSx7InR5cGUiOiJjbGVhcl9pdGVtX2VudGl0aWVzIiwiaWQiOiJ0d29fMDQ1IiwibGlua0lkIjoiZHJvcF80MiIsImZ1bGxTY2VuZSI6dHJ1ZX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzA0NiIsImR1cmF0aW9uIjoxMn0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoidHdvXzA0NyIsImRpcmVjdGlvbiI6ImVhc3QiLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNywxLDZdLCJibG9ja1BvczIiOls3LDIsNl19LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wNDgiLCJkdXJhdGlvbiI6MTR9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0d29fMDQ5IiwiY29sb3IiOiJpbnB1dCIsImR1cmF0aW9uIjo0NCwiYmxvY2tQb3MiOls3LDIsNl0sImJsb2NrUG9zMiI6WzcsMiw2XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InR3b18wNTAiLCJjb2xvciI6ImlucHV0IiwiZHVyYXRpb24iOjQ0LCJibG9ja1BvcyI6WzQsMiw0XSwiYmxvY2tQb3MyIjpbNywyLDZdLCJwYXJhbWV0ZXJzIjp7ImZsb3ciOiJpdGVtIiwic291cmNlIjpbNy41LDMuMiw2LjVdLCJ0YXJnZXQiOls0LjUsMy4yLDQuNV19fSx7InR5cGUiOiJjcmVhdGVfaXRlbV9lbnRpdHkiLCJpZCI6InR3b18wNTEiLCJpdGVtIjoibWluZWNyYWZ0OnNvdWxfc29pbCIsImNvdW50IjoxLCJwb3MiOls3LjUsMy4yLDYuNV0sImxpbmtJZCI6ImRyb3BfNTAiLCJtb3Rpb24iOlstMC4yNzYyNCwwLjAsLTAuMTg0MTZdLCJuYnQiOiJ7XCJOb0dyYXZpdHlcIjp0cnVlfSIsInBhcmFtZXRlcnMiOnsiZW5kIjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzA1MiIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiY2xlYXJfaXRlbV9lbnRpdGllcyIsImlkIjoidHdvXzA1MyIsImxpbmtJZCI6ImRyb3BfNTAiLCJmdWxsU2NlbmUiOnRydWV9LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wNTQiLCJkdXJhdGlvbiI6MTJ9LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wNTUiLCJkdXJhdGlvbiI6MzJ9LHsidHlwZSI6InRleHQiLCJpZCI6InRocmVlIiwidGV4dCI6eyJ6aF9jbiI6IuWIh+WIsOeCvOeLseW3peS9nOWPsO+8jOaMieeEmuael+aWp+mFjeaWueaRhuaUvuS6lOenjeadkOaWmeOAguWPluWHuuaIkOWTgeWQjuWGjeWOu+mHh+S8kOOAgiIsImVuX3VzIjoiVXNlIHRoZSBOZXRoZXIgdGFibGUncyBCbGF6ZSBBeGUgbGF5b3V0IGZvciB0aGUgZml2ZSBtYXRlcmlhbHMuIENvbGxlY3QgdGhlIGZpbmlzaGVkIGF4ZSBiZWZvcmUgaGVhZGluZyB0byB0aGUgdHJlZXMuIn0sImR1cmF0aW9uIjoxODcsImNvbG9yIjoid2hpdGUiLCJwbGFjZU5lYXJUYXJnZXQiOnRydWUsImF0dGFjaEtleUZyYW1lIjp0cnVlLCJwb2ludCI6WzQuNSwyLjgsNC41XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InRocmVlXzA1NyIsImNvbG9yIjoid2hpdGUiLCJkdXJhdGlvbiI6ODMsImJsb2NrUG9zIjpbNCwyLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzA1OCIsImR1cmF0aW9uIjoxM30seyJ0eXBlIjoicm90YXRlX2NhbWVyYV95IiwiaWQiOiJ0aHJlZV8wNTkiLCJkZWdyZWVzIjoyMSwiZHVyYXRpb24iOjI0fSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidGhyZWVfMDYwIiwiY29sb3IiOiJ3aGl0ZSIsImR1cmF0aW9uIjozOCwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzQsMiw0XSwicGFyYW1ldGVycyI6eyJyZWNpcGVHcmlkIjpbIiAgRERBIiwiIERDQSAiLCIgREFDRCIsIiBFIEREIiwiQiAgICAiXSwiaW5ncmVkaWVudHMiOnsiQSI6Im1pbmVjcmFmdDpib25lX2Jsb2NrIiwiQiI6ImF2YXJpdGlhOmRpYW1vbmRfbGF0dGljZSIsIkMiOiJhdmFyaXRpYTpibGF6ZV9jdWJlIiwiRCI6Im1pbmVjcmFmdDpibGF6ZV9wb3dkZXIiLCJFIjoibWluZWNyYWZ0OnNvdWxfc29pbCJ9fX0seyJ0eXBlIjoiaGlkZV9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wNjEiLCJkaXJlY3Rpb24iOiJ1cCIsImR1cmF0aW9uIjoxNSwiYmxvY2tQb3MiOls0LDEsNF0sImJsb2NrUG9zMiI6WzQsMiw0XX0seyJ0eXBlIjoiaGlkZV9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wNjIiLCJkaXJlY3Rpb24iOiJ1cCIsImR1cmF0aW9uIjoxNSwiYmxvY2tQb3MiOls3LDEsNF0sImJsb2NrUG9zMiI6WzcsMiw0XX0seyJ0eXBlIjoiaGlkZV9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wNjMiLCJkaXJlY3Rpb24iOiJ1cCIsImR1cmF0aW9uIjoxNSwiYmxvY2tQb3MiOls0LDEsN10sImJsb2NrUG9zMiI6WzQsMiw3XX0seyJ0eXBlIjoiaGlkZV9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wNjQiLCJkaXJlY3Rpb24iOiJ1cCIsImR1cmF0aW9uIjoxNSwiYmxvY2tQb3MiOls0LDEsMV0sImJsb2NrUG9zMiI6WzQsMiwxXX0seyJ0eXBlIjoiaGlkZV9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wNjUiLCJkaXJlY3Rpb24iOiJ1cCIsImR1cmF0aW9uIjoxNSwiYmxvY2tQb3MiOls3LDEsMl0sImJsb2NrUG9zMiI6WzcsMiwyXX0seyJ0eXBlIjoiaGlkZV9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wNjYiLCJkaXJlY3Rpb24iOiJ1cCIsImR1cmF0aW9uIjoxNSwiYmxvY2tQb3MiOls3LDEsNl0sImJsb2NrUG9zMiI6WzcsMiw2XX0seyJ0eXBlIjoiaGlkZV9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wNjciLCJkaXJlY3Rpb24iOiJ1cCIsImR1cmF0aW9uIjoxNSwiYmxvY2tQb3MiOlsxLDEsNF0sImJsb2NrUG9zMiI6WzEsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDY4IiwiZHVyYXRpb24iOjE1fSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNjkiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6YmxvY2tfZGlzcGxheSIsInBvcyI6WzEuNjUsMS44MzU4NTAwMDAwMDAwMDA0LC0wLjMyMDg5OTk5OTk5OTk5OTk2XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcImJsb2NrX3N0YXRlXCI6e1wiTmFtZVwiOlwibWluZWNyYWZ0OmxpZ2h0X2dyYXlfY29uY3JldGVcIn0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzUuNyw1LjcsMC4wNjVdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA3MCIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls0LjUsNi4xNzksMi4yMV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcIm1pbmVjcmFmdDpibGF6ZV9wb3dkZXJcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNzEiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMy40Miw2LjE3OSwyLjIxXSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWluZWNyYWZ0OmJsYXplX3Bvd2RlclwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC45Mjg4MDAwMDAwMDAwMDAxLDAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDFdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA3MiIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOlsyLjM0LDYuMTc5LDIuMjFdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJtaW5lY3JhZnQ6Ym9uZV9ibG9ja1wiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC45Mjg4MDAwMDAwMDAwMDAxLDAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDFdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzA3MyIsImR1cmF0aW9uIjo1fSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNzQiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNS41OCw1LjI5NSwxLjU5XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWluZWNyYWZ0OmJsYXplX3Bvd2RlclwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC45Mjg4MDAwMDAwMDAwMDAxLDAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDFdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA3NSIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls0LjUsNS4yOTUsMS41OV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcImF2YXJpdGlhOmJsYXplX2N1YmVcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNzYiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMy40Miw1LjI5NSwxLjU5XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWluZWNyYWZ0OmJvbmVfYmxvY2tcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8wNzciLCJkdXJhdGlvbiI6NX0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDc4IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzUuNTgsNC40MSwwLjk3XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWluZWNyYWZ0OmJsYXplX3Bvd2RlclwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC45Mjg4MDAwMDAwMDAwMDAxLDAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDFdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA3OSIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls0LjUsNC40MSwwLjk3XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWluZWNyYWZ0OmJvbmVfYmxvY2tcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wODAiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMy40Miw0LjQxLDAuOTddLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpibGF6ZV9jdWJlXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxLDAuOTI4ODAwMDAwMDAwMDAwMV0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDgxIiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzIuMzQsNC40MSwwLjk3XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWluZWNyYWZ0OmJsYXplX3Bvd2RlclwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC45Mjg4MDAwMDAwMDAwMDAxLDAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDFdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzA4MiIsImR1cmF0aW9uIjo1fSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wODMiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNS41OCwzLjUyNSwwLjM1XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWluZWNyYWZ0OnNvdWxfc29pbFwiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC45Mjg4MDAwMDAwMDAwMDAxLDAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDFdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA4NCIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOlszLjQyLDMuNTI1LDAuMzVdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJtaW5lY3JhZnQ6YmxhemVfcG93ZGVyXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxLDAuOTI4ODAwMDAwMDAwMDAwMV0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDg1IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzIuMzQsMy41MjUsMC4zNV0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcIm1pbmVjcmFmdDpibGF6ZV9wb3dkZXJcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8wODYiLCJkdXJhdGlvbiI6NX0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDg3IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzYuNjYsMi42NDEsLTAuMjddLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJhdmFyaXRpYTpkaWFtb25kX2xhdHRpY2VcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8wODgiLCJkdXJhdGlvbiI6NX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDg5IiwiZHVyYXRpb24iOjg4fSx7InR5cGUiOiJjbGVhcl9lbnRpdGllcyIsImlkIjoidGhyZWVfMDkwIiwibGlua0lkIjoiZ3JpZCIsImZ1bGxTY2VuZSI6dHJ1ZX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoidGhyZWVfMDkxIiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls0LDEsNF0sImJsb2NrUG9zMiI6WzQsMiw0XX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoidGhyZWVfMDkyIiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls3LDEsNF0sImJsb2NrUG9zMiI6WzcsMiw0XX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoidGhyZWVfMDkzIiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls0LDEsN10sImJsb2NrUG9zMiI6WzQsMiw3XX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoidGhyZWVfMDk0IiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls0LDEsMV0sImJsb2NrUG9zMiI6WzQsMiwxXX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoidGhyZWVfMDk1IiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls3LDEsMl0sImJsb2NrUG9zMiI6WzcsMiwyXX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoidGhyZWVfMDk2IiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls3LDEsNl0sImJsb2NrUG9zMiI6WzcsMiw2XX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoidGhyZWVfMDk3IiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOlsxLDEsNF0sImJsb2NrUG9zMiI6WzEsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDk4IiwiZHVyYXRpb24iOjE1fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8wOTkiLCJkdXJhdGlvbiI6MTl9LHsidHlwZSI6InJvdGF0ZV9jYW1lcmFfeSIsImlkIjoidGhyZWVfMTAwIiwiZGVncmVlcyI6LTM1LCJkdXJhdGlvbiI6MjR9LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzEwMSIsImR1cmF0aW9uIjoyOH0seyJ0eXBlIjoidGV4dCIsImlkIjoiZm91ciIsInRleHQiOnsiemhfY24iOiLmi7/liLDnhJrmnpfmlqflkI7nprvlvIDlt6XkvZzlj7DvvIzlho3nlKjkuo7ph4fkvJDjgIIiLCJlbl91cyI6IlRha2UgdGhlIEJsYXplIEF4ZSBvdXQgb2YgdGhlIHRhYmxlIGJlZm9yZSB1c2luZyBpdCBvbiB0cmVlcy4ifSwiZHVyYXRpb24iOjE3MiwiY29sb3IiOiJvdXRwdXQiLCJwbGFjZU5lYXJUYXJnZXQiOnRydWUsImF0dGFjaEtleUZyYW1lIjp0cnVlLCJwb2ludCI6WzEuNSwyLjgsNC41XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiZm91cl8xMDMiLCJkdXJhdGlvbiI6MTd9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJmb3VyXzEwNCIsImNvbG9yIjoiZ3JlZW4iLCJkdXJhdGlvbiI6ODksImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJmb3VyXzEwNSIsImNvbG9yIjoiZ3JlZW4iLCJkdXJhdGlvbiI6ODksImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOls0LDIsNF0sInBhcmFtZXRlcnMiOnsiZmxvdyI6Iml0ZW0iLCJzb3VyY2UiOls0LjUsMy4yLDQuNV0sInRhcmdldCI6WzEuNSwzLjIsNC41XX19LHsidHlwZSI6ImNyZWF0ZV9pdGVtX2VudGl0eSIsImlkIjoiZm91cl8xMDYiLCJpdGVtIjoiYXZhcml0aWE6YmxhemVfYXhlIiwiY291bnQiOjEsInBvcyI6WzQuNSwzLjIsNC41XSwibGlua0lkIjoiZHJvcF8xMDUiLCJtb3Rpb24iOlstMC4yNzYyNCwwLjAsMC4wXSwibmJ0Ijoie1wiTm9HcmF2aXR5XCI6dHJ1ZX0iLCJwYXJhbWV0ZXJzIjp7ImVuZCI6WzEuNSwzLjIsNC41XX19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImZvdXJfMTA3IiwiZHVyYXRpb24iOjE0fSx7InR5cGUiOiJjbGVhcl9pdGVtX2VudGl0aWVzIiwiaWQiOiJmb3VyXzEwOCIsImxpbmtJZCI6ImRyb3BfMTA1IiwiZnVsbFNjZW5lIjp0cnVlfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJmb3VyXzEwOSIsImR1cmF0aW9uIjo5fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJmb3VyXzExMCIsImR1cmF0aW9uIjozMX0seyJ0eXBlIjoic2hvd19jb250cm9scyIsImlkIjoiZm91cl8xMTEiLCJwb2ludCI6WzEuNSwzLjE1LDQuNV0sImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6NDksIml0ZW0iOiJtaW5lY3JhZnQ6b2FrX2xvZyJ9LHsidHlwZSI6ImluZGljYXRlX3N1Y2Nlc3MiLCJpZCI6ImZvdXJfMTEyIiwiYmxvY2tQb3MiOlsxLDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJmb3VyXzExMyIsImNvbG9yIjoiZ3JlZW4iLCJkdXJhdGlvbiI6NTQsImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImZvdXJfMTE0IiwiZHVyYXRpb24iOjEyN31dfV19
