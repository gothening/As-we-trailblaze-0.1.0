// priority: -409
// 097 | minecraft:crying_obsidian
// Generated with tools/ponder. Edit the Ponderer scene and import its bridge before rebuilding.
Ponder.registry(event => {
  const id = "trailblazer:machines/avaritia/sculk_crafting_table"
  if (!Item.exists("avaritia:sculk_crafting_table")) return
  const entries = ["avaritia:sculk_crafting_table"].filter(item => Item.exists(item))
  event.create(entries).scene(id, "Sculk Crafting Table", id, (scene, util) => {
    const g = awtMachineGuide(scene, "trailblazer.ponder.machines/avaritia/sculk_crafting_table.", 9, 0.706, -0.2, [-81,37,97], 4)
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
    g.fly("minecraft:obsidian", [7.5,3.2,4.5], [4.5,3.2,4.5])
    scene.idle(12)
    g.show([4,1,7,4,2,7], Facing.EAST)
    scene.idle(14)
    g.frame([4,2,7], "feed", 44)
    g.arrow([4.5,3.2,7.5], [4.5,3.2,4.5], "feed", 44)
    g.fly("minecraft:amethyst_block", [4.5,3.2,7.5], [4.5,3.2,4.5])
    scene.idle(12)
    scene.idle(98)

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
    scene.world.hideSection([1,1,4,1,2,4], Facing.UP)
    scene.idle(15)
    const entity41 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:block_display")
      e.setPos(2.73, 2.22037, 0.29902000000000006)
      e.mergeNbt({"block_state":{"Name":"minecraft:light_gray_concrete"},"transformation":{"translation":[0,0,0],"scale":[3.54,3.54,0.065],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity42 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.58, 4.795, 1.59)
      e.mergeNbt({"item":{"id":"minecraft:obsidian","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity43 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 4.795, 1.59)
      e.mergeNbt({"item":{"id":"minecraft:amethyst_block","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity44 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.42, 4.795, 1.59)
      e.mergeNbt({"item":{"id":"minecraft:obsidian","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity46 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.58, 3.91, 0.97)
      e.mergeNbt({"item":{"id":"minecraft:amethyst_block","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity47 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 3.91, 0.97)
      e.mergeNbt({"item":{"id":"minecraft:obsidian","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity48 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.42, 3.91, 0.97)
      e.mergeNbt({"item":{"id":"minecraft:amethyst_block","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity50 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.58, 3.025, 0.35)
      e.mergeNbt({"item":{"id":"minecraft:obsidian","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity51 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 3.025, 0.35)
      e.mergeNbt({"item":{"id":"minecraft:amethyst_block","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity52 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.42, 3.025, 0.35)
      e.mergeNbt({"item":{"id":"minecraft:obsidian","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    scene.idle(88)
    scene.world.removeEntity(entity41)
    scene.world.removeEntity(entity42)
    scene.world.removeEntity(entity43)
    scene.world.removeEntity(entity44)
    scene.world.removeEntity(entity46)
    scene.world.removeEntity(entity47)
    scene.world.removeEntity(entity48)
    scene.world.removeEntity(entity50)
    scene.world.removeEntity(entity51)
    scene.world.removeEntity(entity52)
    g.show([4,1,4,4,2,4], Facing.DOWN)
    g.show([7,1,4,7,2,4], Facing.DOWN)
    g.show([4,1,7,4,2,7], Facing.DOWN)
    g.show([1,1,4,1,2,4], Facing.DOWN)
    scene.idle(15)
    scene.idle(29)
    g.turn(-35, 0, 24)
    scene.idle(24)
    scene.idle(28)

    scene.addKeyframe()
    g.text("four", [1.0,2.0,4.0], 172)
    scene.idle(17)
    g.frame([1,2,4], "good", 89)
    g.arrow([4.5,3.2,4.5], [1.5,3.2,4.5], "good", 89)
    g.fly("minecraft:crying_obsidian", [4.5,3.2,4.5], [1.5,3.2,4.5])
    scene.idle(9)
    g.done([1,2,4])
    g.frame([1,2,4], "good", 54)
    scene.idle(158)
    scene.markAsFinished()
  })
})

// PONDERER_BRIDGE_ID trailblazer:machines/avaritia/sculk_crafting_table
// PONDERER_BRIDGE_JSON_BASE64 eyJpZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL2F2YXJpdGlhL3NjdWxrX2NyYWZ0aW5nX3RhYmxlIiwiaW50ZXJuYWxJZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL2F2YXJpdGlhL3NjdWxrX2NyYWZ0aW5nX3RhYmxlIiwiZm9ybWF0VmVyc2lvbiI6MSwiZWRpdGFibGUiOnRydWUsInRpdGxlIjp7InpoX2NuIjoi5bm95Yy/5bel5L2c5Y+wIiwiZW5fdXMiOiJTY3VsayBDcmFmdGluZyBUYWJsZSJ9LCJpdGVtcyI6WyJhdmFyaXRpYTpzY3Vsa19jcmFmdGluZ190YWJsZSJdLCJzdHJ1Y3R1cmVzIjpbInRyYWlsYmxhemVyOm1hY2hpbmVzL2F2YXJpdGlhL3NjdWxrX2NyYWZ0aW5nX3RhYmxlIl0sInRhZ3MiOltdLCJzY2VuZXMiOlt7ImlkIjoidHJhaWxibGF6ZXI6bWFjaGluZXMvYXZhcml0aWEvc2N1bGtfY3JhZnRpbmdfdGFibGUiLCJ0aXRsZSI6eyJ6aF9jbiI6IuW5veWMv+W3peS9nOWPsCIsImVuX3VzIjoiU2N1bGsgQ3JhZnRpbmcgVGFibGUifSwic3RlcHMiOlt7InR5cGUiOiJzaG93X3N0cnVjdHVyZSIsImlkIjoiaW50cm9fMDAxIiwic3RydWN0dXJlIjoidHJhaWxibGF6ZXI6bWFjaGluZXMvYXZhcml0aWEvc2N1bGtfY3JhZnRpbmdfdGFibGUiLCJzY2FsZSI6MC43MDYsImJsb2NrUG9zIjpbMCwwLDBdLCJibG9ja1BvczIiOls4LDAsOF0sInBhcmFtZXRlcnMiOnsic2l6ZSI6OSwib2Zmc2V0WSI6LTAuMn19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImludHJvXzAwMiIsImR1cmF0aW9uIjoxNn0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoiaW50cm9fMDAzIiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls0LDEsNF0sImJsb2NrUG9zMiI6WzQsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiaW50cm9fMDA0IiwiZHVyYXRpb24iOjE5fSx7InR5cGUiOiJ0ZXh0IiwiaWQiOiJvbmUiLCJ0ZXh0Ijp7InpoX2NuIjoi6L+Z5LiA56uZ5piv5bm95Yy/5bel5L2c5Y+w44CCIiwiZW5fdXMiOiJUaGlzIHN0YXRpb24gaXMgdGhlIFNjdWxrIENyYWZ0aW5nIFRhYmxlLiJ9LCJkdXJhdGlvbiI6MTA3LCJjb2xvciI6IndoaXRlIiwicGxhY2VOZWFyVGFyZ2V0Ijp0cnVlLCJhdHRhY2hLZXlGcmFtZSI6dHJ1ZSwicG9pbnQiOls0LjUsMi44LDQuNV19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJvbmVfMDA2IiwiY29sb3IiOiJ3aGl0ZSIsImR1cmF0aW9uIjo3MiwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzQsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoib25lXzAwNyIsImR1cmF0aW9uIjozOX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoib25lXzAwOCIsImRpcmVjdGlvbiI6Indlc3QiLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbMSwxLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJvbmVfMDA5IiwiY29sb3IiOiJvdXRwdXQiLCJkdXJhdGlvbiI6NDEsImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6Im9uZV8wMTAiLCJkdXJhdGlvbiI6MjZ9LHsidHlwZSI6InJvdGF0ZV9jYW1lcmFfeSIsImlkIjoib25lXzAxMSIsImRlZ3JlZXMiOjE0LCJkdXJhdGlvbiI6MjR9LHsidHlwZSI6ImlkbGUiLCJpZCI6Im9uZV8wMTIiLCJkdXJhdGlvbiI6MjB9LHsidHlwZSI6InRleHQiLCJpZCI6InR3byIsInRleHQiOnsiemhfY24iOiLlh4blpIfkupTlnZfpu5Hmm5znn7Plkozlm5vlnZfntKvmsLTmmbbjgIIiLCJlbl91cyI6IlByZXBhcmUgZml2ZSBPYnNpZGlhbiBhbmQgZm91ciBBbWV0aHlzdCBCbG9ja3MuIn0sImR1cmF0aW9uIjoxNjQsImNvbG9yIjoiaW5wdXQiLCJwbGFjZU5lYXJUYXJnZXQiOnRydWUsImF0dGFjaEtleUZyYW1lIjp0cnVlLCJwb2ludCI6WzQuNSwyLjgsNC41XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InR3b18wMTQiLCJjb2xvciI6ImlucHV0IiwiZHVyYXRpb24iOjU0LCJibG9ja1BvcyI6WzQsMiw0XSwiYmxvY2tQb3MyIjpbNCwyLDRdfSx7InR5cGUiOiJzaG93X3NlY3Rpb25fYW5kX21lcmdlIiwiaWQiOiJ0d29fMDE1IiwiZGlyZWN0aW9uIjoiZWFzdCIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls3LDEsNF0sImJsb2NrUG9zMiI6WzcsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAxNiIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InR3b18wMTciLCJjb2xvciI6ImlucHV0IiwiZHVyYXRpb24iOjQ0LCJibG9ja1BvcyI6WzcsMiw0XSwiYmxvY2tQb3MyIjpbNywyLDRdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAxOCIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NDQsImJsb2NrUG9zIjpbNCwyLDRdLCJibG9ja1BvczIiOls3LDIsNF0sInBhcmFtZXRlcnMiOnsiZmxvdyI6Iml0ZW0iLCJzb3VyY2UiOls3LjUsMy4yLDQuNV0sInRhcmdldCI6WzQuNSwzLjIsNC41XX19LHsidHlwZSI6ImNyZWF0ZV9pdGVtX2VudGl0eSIsImlkIjoidHdvXzAxOSIsIml0ZW0iOiJtaW5lY3JhZnQ6b2JzaWRpYW4iLCJjb3VudCI6MSwicG9zIjpbNy41LDMuMiw0LjVdLCJsaW5rSWQiOiJkcm9wXzE4IiwibW90aW9uIjpbLTAuMjc2MjQsMC4wLDAuMF0sIm5idCI6IntcIk5vR3Jhdml0eVwiOnRydWV9IiwicGFyYW1ldGVycyI6eyJlbmQiOls0LjUsMy4yLDQuNV19fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDIwIiwiZHVyYXRpb24iOjE0fSx7InR5cGUiOiJjbGVhcl9pdGVtX2VudGl0aWVzIiwiaWQiOiJ0d29fMDIxIiwibGlua0lkIjoiZHJvcF8xOCIsImZ1bGxTY2VuZSI6dHJ1ZX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAyMiIsImR1cmF0aW9uIjoxMn0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoidHdvXzAyMyIsImRpcmVjdGlvbiI6ImVhc3QiLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNCwxLDddLCJibG9ja1BvczIiOls0LDIsN119LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMjQiLCJkdXJhdGlvbiI6MTR9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0d29fMDI1IiwiY29sb3IiOiJpbnB1dCIsImR1cmF0aW9uIjo0NCwiYmxvY2tQb3MiOls0LDIsN10sImJsb2NrUG9zMiI6WzQsMiw3XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InR3b18wMjYiLCJjb2xvciI6ImlucHV0IiwiZHVyYXRpb24iOjQ0LCJibG9ja1BvcyI6WzQsMiw0XSwiYmxvY2tQb3MyIjpbNCwyLDddLCJwYXJhbWV0ZXJzIjp7ImZsb3ciOiJpdGVtIiwic291cmNlIjpbNC41LDMuMiw3LjVdLCJ0YXJnZXQiOls0LjUsMy4yLDQuNV19fSx7InR5cGUiOiJjcmVhdGVfaXRlbV9lbnRpdHkiLCJpZCI6InR3b18wMjciLCJpdGVtIjoibWluZWNyYWZ0OmFtZXRoeXN0X2Jsb2NrIiwiY291bnQiOjEsInBvcyI6WzQuNSwzLjIsNy41XSwibGlua0lkIjoiZHJvcF8yNiIsIm1vdGlvbiI6WzAuMCwwLjAsLTAuMjc2MjRdLCJuYnQiOiJ7XCJOb0dyYXZpdHlcIjp0cnVlfSIsInBhcmFtZXRlcnMiOnsiZW5kIjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAyOCIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiY2xlYXJfaXRlbV9lbnRpdGllcyIsImlkIjoidHdvXzAyOSIsImxpbmtJZCI6ImRyb3BfMjYiLCJmdWxsU2NlbmUiOnRydWV9LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMzAiLCJkdXJhdGlvbiI6MTJ9LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMzEiLCJkdXJhdGlvbiI6OTh9LHsidHlwZSI6InRleHQiLCJpZCI6InRocmVlIiwidGV4dCI6eyJ6aF9jbiI6Ium7keabnOefs+aUvuWbm+inkuWSjOS4reWkruOAguaKiuWbm+S4que0q+awtOaZtuWdl+Whq+WFpeS9meS4i+eahOagvOWtkO+8jOWPluWHuuWTreazo+eahOm7keabnOefs+OAgiIsImVuX3VzIjoiUGxhY2Ugb2JzaWRpYW4gaW4gdGhlIGNvcm5lcnMgYW5kIGNlbnRyZS4gRmlsbCB0aGUgcmVtYWluaW5nIHNsb3RzIHdpdGggQW1ldGh5c3QgQmxvY2tzIHRvIG1ha2UgQ3J5aW5nIE9ic2lkaWFuLiJ9LCJkdXJhdGlvbiI6MTg3LCJjb2xvciI6IndoaXRlIiwicGxhY2VOZWFyVGFyZ2V0Ijp0cnVlLCJhdHRhY2hLZXlGcmFtZSI6dHJ1ZSwicG9pbnQiOls0LjUsMi44LDQuNV19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wMzMiLCJjb2xvciI6IndoaXRlIiwiZHVyYXRpb24iOjgzLCJibG9ja1BvcyI6WzQsMiw0XSwiYmxvY2tQb3MyIjpbNCwyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8wMzQiLCJkdXJhdGlvbiI6MTN9LHsidHlwZSI6InJvdGF0ZV9jYW1lcmFfeSIsImlkIjoidGhyZWVfMDM1IiwiZGVncmVlcyI6MjEsImR1cmF0aW9uIjoyNH0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InRocmVlXzAzNiIsImNvbG9yIjoid2hpdGUiLCJkdXJhdGlvbiI6MzgsImJsb2NrUG9zIjpbNCwyLDRdLCJibG9ja1BvczIiOls0LDIsNF0sInBhcmFtZXRlcnMiOnsicmVjaXBlR3JpZCI6WyJiYWIiLCJhYmEiLCJiYWIiXSwiaW5ncmVkaWVudHMiOnsiYSI6Im1pbmVjcmFmdDphbWV0aHlzdF9ibG9jayIsImIiOiJtaW5lY3JhZnQ6b2JzaWRpYW4ifX19LHsidHlwZSI6ImhpZGVfc2VjdGlvbiIsImlkIjoidGhyZWVfMDM3IiwiZGlyZWN0aW9uIjoidXAiLCJkdXJhdGlvbiI6MTUsImJsb2NrUG9zIjpbNCwxLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6ImhpZGVfc2VjdGlvbiIsImlkIjoidGhyZWVfMDM4IiwiZGlyZWN0aW9uIjoidXAiLCJkdXJhdGlvbiI6MTUsImJsb2NrUG9zIjpbNywxLDRdLCJibG9ja1BvczIiOls3LDIsNF19LHsidHlwZSI6ImhpZGVfc2VjdGlvbiIsImlkIjoidGhyZWVfMDM5IiwiZGlyZWN0aW9uIjoidXAiLCJkdXJhdGlvbiI6MTUsImJsb2NrUG9zIjpbNCwxLDddLCJibG9ja1BvczIiOls0LDIsN119LHsidHlwZSI6ImhpZGVfc2VjdGlvbiIsImlkIjoidGhyZWVfMDQwIiwiZGlyZWN0aW9uIjoidXAiLCJkdXJhdGlvbiI6MTUsImJsb2NrUG9zIjpbMSwxLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzA0MSIsImR1cmF0aW9uIjoxNX0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDQyIiwiZW50aXR5IjoibWluZWNyYWZ0OmJsb2NrX2Rpc3BsYXkiLCJwb3MiOlsyLjczLDIuMjIwMzcsMC4yOTkwMjAwMDAwMDAwMDAwNl0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJibG9ja19zdGF0ZVwiOntcIk5hbWVcIjpcIm1pbmVjcmFmdDpsaWdodF9ncmF5X2NvbmNyZXRlXCJ9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlszLjU0LDMuNTQsMC4wNjVdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA0MyIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls1LjU4LDQuNzk1LDEuNTldLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJtaW5lY3JhZnQ6b2JzaWRpYW5cIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNDQiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNC41LDQuNzk1LDEuNTldLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJtaW5lY3JhZnQ6YW1ldGh5c3RfYmxvY2tcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNDUiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMy40Miw0Ljc5NSwxLjU5XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWluZWNyYWZ0Om9ic2lkaWFuXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxLDAuOTI4ODAwMDAwMDAwMDAwMV0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDQ2IiwiZHVyYXRpb24iOjV9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA0NyIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls1LjU4LDMuOTEsMC45N10sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcIm1pbmVjcmFmdDphbWV0aHlzdF9ibG9ja1wiLFwiY291bnRcIjoxfSxcImJpbGxib2FyZFwiOlwiZml4ZWRcIixcIml0ZW1fZGlzcGxheVwiOlwiZ3VpXCIsXCJicmlnaHRuZXNzXCI6e1wiYmxvY2tcIjoxNSxcInNreVwiOjE1fSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMC45Mjg4MDAwMDAwMDAwMDAxLDAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDFdLFwibGVmdF9yb3RhdGlvblwiOntcImF4aXNcIjpbMSwwLDBdLFwiYW5nbGVcIjowLjYxMDg2NTIzODE5ODAxNTN9LFwicmlnaHRfcm90YXRpb25cIjpbMCwwLDAsMV19fSJ9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA0OCIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls0LjUsMy45MSwwLjk3XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWluZWNyYWZ0Om9ic2lkaWFuXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxLDAuOTI4ODAwMDAwMDAwMDAwMV0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDQ5IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzMuNDIsMy45MSwwLjk3XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWluZWNyYWZ0OmFtZXRoeXN0X2Jsb2NrXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxLDAuOTI4ODAwMDAwMDAwMDAwMV0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDUwIiwiZHVyYXRpb24iOjV9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzA1MSIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls1LjU4LDMuMDI1LDAuMzVdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJtaW5lY3JhZnQ6b2JzaWRpYW5cIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNTIiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNC41LDMuMDI1LDAuMzVdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJtaW5lY3JhZnQ6YW1ldGh5c3RfYmxvY2tcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wNTMiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMy40MiwzLjAyNSwwLjM1XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWluZWNyYWZ0Om9ic2lkaWFuXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxLDAuOTI4ODAwMDAwMDAwMDAwMV0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDU0IiwiZHVyYXRpb24iOjV9LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzA1NSIsImR1cmF0aW9uIjo4OH0seyJ0eXBlIjoiY2xlYXJfZW50aXRpZXMiLCJpZCI6InRocmVlXzA1NiIsImxpbmtJZCI6ImdyaWQiLCJmdWxsU2NlbmUiOnRydWV9LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InRocmVlXzA1NyIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNCwxLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InRocmVlXzA1OCIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNywxLDRdLCJibG9ja1BvczIiOls3LDIsNF19LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InRocmVlXzA1OSIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNCwxLDddLCJibG9ja1BvczIiOls0LDIsN119LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InRocmVlXzA2MCIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbMSwxLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzA2MSIsImR1cmF0aW9uIjoxNX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDYyIiwiZHVyYXRpb24iOjI5fSx7InR5cGUiOiJyb3RhdGVfY2FtZXJhX3kiLCJpZCI6InRocmVlXzA2MyIsImRlZ3JlZXMiOi0zNSwiZHVyYXRpb24iOjI0fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8wNjQiLCJkdXJhdGlvbiI6Mjh9LHsidHlwZSI6InRleHQiLCJpZCI6ImZvdXIiLCJ0ZXh0Ijp7InpoX2NuIjoi5pS26LW35ZOt5rOj55qE6buR5puc55+z77yM5YaN5p+l55yL6YCa5ZCR54K854ux5bel5L2c5Y+w55qE5Lu75Yqh44CCIiwiZW5fdXMiOiJDb2xsZWN0IENyeWluZyBPYnNpZGlhbiBhbmQgY2hlY2sgdGhlIHF1ZXN0IGxlYWRpbmcgdG8gdGhlIG5leHQgdGFibGUuIn0sImR1cmF0aW9uIjoxNzIsImNvbG9yIjoib3V0cHV0IiwicGxhY2VOZWFyVGFyZ2V0Ijp0cnVlLCJhdHRhY2hLZXlGcmFtZSI6dHJ1ZSwicG9pbnQiOlsxLjUsMi44LDQuNV19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImZvdXJfMDY2IiwiZHVyYXRpb24iOjE3fSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoiZm91cl8wNjciLCJjb2xvciI6ImdyZWVuIiwiZHVyYXRpb24iOjg5LCJibG9ja1BvcyI6WzEsMiw0XSwiYmxvY2tQb3MyIjpbMSwyLDRdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoiZm91cl8wNjgiLCJjb2xvciI6ImdyZWVuIiwiZHVyYXRpb24iOjg5LCJibG9ja1BvcyI6WzEsMiw0XSwiYmxvY2tQb3MyIjpbNCwyLDRdLCJwYXJhbWV0ZXJzIjp7ImZsb3ciOiJpdGVtIiwic291cmNlIjpbNC41LDMuMiw0LjVdLCJ0YXJnZXQiOlsxLjUsMy4yLDQuNV19fSx7InR5cGUiOiJjcmVhdGVfaXRlbV9lbnRpdHkiLCJpZCI6ImZvdXJfMDY5IiwiaXRlbSI6Im1pbmVjcmFmdDpjcnlpbmdfb2JzaWRpYW4iLCJjb3VudCI6MSwicG9zIjpbNC41LDMuMiw0LjVdLCJsaW5rSWQiOiJkcm9wXzY4IiwibW90aW9uIjpbLTAuMjc2MjQsMC4wLDAuMF0sIm5idCI6IntcIk5vR3Jhdml0eVwiOnRydWV9IiwicGFyYW1ldGVycyI6eyJlbmQiOlsxLjUsMy4yLDQuNV19fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJmb3VyXzA3MCIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiY2xlYXJfaXRlbV9lbnRpdGllcyIsImlkIjoiZm91cl8wNzEiLCJsaW5rSWQiOiJkcm9wXzY4IiwiZnVsbFNjZW5lIjp0cnVlfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJmb3VyXzA3MiIsImR1cmF0aW9uIjo5fSx7InR5cGUiOiJpbmRpY2F0ZV9zdWNjZXNzIiwiaWQiOiJmb3VyXzA3MyIsImJsb2NrUG9zIjpbMSwyLDRdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoiZm91cl8wNzQiLCJjb2xvciI6ImdyZWVuIiwiZHVyYXRpb24iOjU0LCJibG9ja1BvcyI6WzEsMiw0XSwiYmxvY2tQb3MyIjpbMSwyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJmb3VyXzA3NSIsImR1cmF0aW9uIjoxNTh9XX1dfQ==
