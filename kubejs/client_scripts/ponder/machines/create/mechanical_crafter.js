// priority: -359
// 059 | minecraft:crafting_table
// Generated with tools/ponder. Edit the Ponderer scene and import its bridge before rebuilding.
Ponder.registry(event => {
  const id = "trailblazer:machines/create/mechanical_crafter"
  if (!Item.exists("create:mechanical_crafter")) return
  const entries = ["create:mechanical_crafter"].filter(item => Item.exists(item))
  event.create(entries).scene(id, "Mechanical Crafter", id, (scene, util) => {
    const g = awtMachineGuide(scene, "trailblazer.ponder.machines/create/mechanical_crafter.", 9, 0.706, -0.44, [-66,41,102], 4)
    g.show([4,2,4,5,3,4], Facing.DOWN)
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
    g.show([4,2,5,4,2,6], Facing.DOWN)
    scene.idle(14)
    g.frame([4,2,6], "power", 46)
    scene.idle(21)

    scene.addKeyframe()
    g.text("two", [4.0,2.0,4.0], 164)
    g.frame([4,2,4], "feed", 54)
    g.show([7,1,4,7,2,4], Facing.EAST)
    scene.idle(14)
    g.frame([7,2,4], "feed", 44)
    g.arrow([7.5,3.2,4.5], [4.5,3.2,4.5], "feed", 44)
    g.fly("minecraft:oak_planks", [7.5,3.2,4.5], [4.5,3.2,4.5])
    scene.idle(12)
    scene.idle(138)

    scene.addKeyframe()
    g.text("three", [4.0,2.0,4.0], 187)
    g.frame([4,2,4], "white", 83)
    scene.idle(13)
    g.turn(21, 0, 24)
    scene.idle(24)
    g.frame([4,2,4], "white", 38)
    scene.world.hideSection([7,1,4,7,2,4], Facing.UP)
    scene.world.hideSection([1,1,4,1,2,4], Facing.UP)
    scene.idle(15)
    const entity35 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:block_display")
      e.setPos(3.27, 2.66263, 0.60898)
      e.mergeNbt({"block_state":{"Name":"minecraft:light_gray_concrete"},"transformation":{"translation":[0,0,0],"scale":[2.46,2.46,0.065],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity36 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.04, 4.352, 1.28)
      e.mergeNbt({"item":{"id":"minecraft:oak_planks","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity37 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.96, 4.352, 1.28)
      e.mergeNbt({"item":{"id":"minecraft:oak_planks","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    const entity39 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(5.04, 3.468, 0.66)
      e.mergeNbt({"item":{"id":"minecraft:oak_planks","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    const entity40 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(3.96, 3.468, 0.66)
      e.mergeNbt({"item":{"id":"minecraft:oak_planks","count":1},"billboard":"fixed","item_display":"gui","brightness":{"block":15,"sky":15},"transformation":{"translation":[0,0,0],"scale":[0.9288000000000001,0.9288000000000001,0.9288000000000001],"left_rotation":{"axis":[1,0,0],"angle":0.6108652381980153},"right_rotation":[0,0,0,1]}})
      return e
    })
    scene.idle(5)
    scene.idle(88)
    scene.world.removeEntity(entity35)
    scene.world.removeEntity(entity36)
    scene.world.removeEntity(entity37)
    scene.world.removeEntity(entity39)
    scene.world.removeEntity(entity40)
    g.show([7,1,4,7,2,4], Facing.DOWN)
    g.show([1,1,4,1,2,4], Facing.DOWN)
    scene.idle(15)
    scene.idle(34)
    g.turn(-35, 0, 24)
    scene.idle(24)
    scene.idle(28)

    scene.addKeyframe()
    g.text("four", [1.0,2.0,4.0], 172)
    scene.idle(17)
    g.frame([1,2,4], "good", 89)
    g.arrow([4.5,3.2,4.5], [1.5,3.2,4.5], "good", 89)
    g.fly("minecraft:crafting_table", [4.5,3.2,4.5], [1.5,3.2,4.5])
    scene.idle(9)
    g.done([1,2,4])
    g.frame([1,2,4], "good", 54)
    scene.idle(158)
    scene.markAsFinished()
  })
})

// PONDERER_BRIDGE_ID trailblazer:machines/create/mechanical_crafter
// PONDERER_BRIDGE_JSON_BASE64 eyJpZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL2NyZWF0ZS9tZWNoYW5pY2FsX2NyYWZ0ZXIiLCJpbnRlcm5hbElkIjoidHJhaWxibGF6ZXI6bWFjaGluZXMvY3JlYXRlL21lY2hhbmljYWxfY3JhZnRlciIsImZvcm1hdFZlcnNpb24iOjEsImVkaXRhYmxlIjp0cnVlLCJ0aXRsZSI6eyJ6aF9jbiI6IuWKqOWKm+WQiOaIkOWZqCIsImVuX3VzIjoiTWVjaGFuaWNhbCBDcmFmdGVyIn0sIml0ZW1zIjpbImNyZWF0ZTptZWNoYW5pY2FsX2NyYWZ0ZXIiXSwic3RydWN0dXJlcyI6WyJ0cmFpbGJsYXplcjptYWNoaW5lcy9jcmVhdGUvbWVjaGFuaWNhbF9jcmFmdGVyIl0sInRhZ3MiOltdLCJzY2VuZXMiOlt7ImlkIjoidHJhaWxibGF6ZXI6bWFjaGluZXMvY3JlYXRlL21lY2hhbmljYWxfY3JhZnRlciIsInRpdGxlIjp7InpoX2NuIjoi5Yqo5Yqb5ZCI5oiQ5ZmoIiwiZW5fdXMiOiJNZWNoYW5pY2FsIENyYWZ0ZXIifSwic3RlcHMiOlt7InR5cGUiOiJzaG93X3N0cnVjdHVyZSIsImlkIjoiaW50cm9fMDAxIiwic3RydWN0dXJlIjoidHJhaWxibGF6ZXI6bWFjaGluZXMvY3JlYXRlL21lY2hhbmljYWxfY3JhZnRlciIsInNjYWxlIjowLjcwNiwiYmxvY2tQb3MiOlswLDAsMF0sImJsb2NrUG9zMiI6WzgsMCw4XSwicGFyYW1ldGVycyI6eyJzaXplIjo5LCJvZmZzZXRZIjotMC40NH19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImludHJvXzAwMiIsImR1cmF0aW9uIjoxNn0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoiaW50cm9fMDAzIiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzUsMyw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiaW50cm9fMDA0IiwiZHVyYXRpb24iOjE5fSx7InR5cGUiOiJ0ZXh0IiwiaWQiOiJvbmUiLCJ0ZXh0Ijp7InpoX2NuIjoi6L+Z5LiA56uZ5piv5Yqo5Yqb5ZCI5oiQ5Zmo44CCIiwiZW5fdXMiOiJUaGlzIHN0YXRpb24gaXMgdGhlIE1lY2hhbmljYWwgQ3JhZnRlci4ifSwiZHVyYXRpb24iOjEwNywiY29sb3IiOiJ3aGl0ZSIsInBsYWNlTmVhclRhcmdldCI6dHJ1ZSwiYXR0YWNoS2V5RnJhbWUiOnRydWUsInBvaW50IjpbNC41LDIuOCw0LjVdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoib25lXzAwNiIsImNvbG9yIjoid2hpdGUiLCJkdXJhdGlvbiI6NzIsImJsb2NrUG9zIjpbNCwyLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6Im9uZV8wMDciLCJkdXJhdGlvbiI6Mzl9LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6Im9uZV8wMDgiLCJkaXJlY3Rpb24iOiJ3ZXN0IiwiZHVyYXRpb24iOjE1LCJlbnRyYW5jZUFuaW1hdGlvbiI6ImZhZGUiLCJibG9ja1BvcyI6WzEsMSw0XSwiYmxvY2tQb3MyIjpbMSwyLDRdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoib25lXzAwOSIsImNvbG9yIjoib3V0cHV0IiwiZHVyYXRpb24iOjQxLCJibG9ja1BvcyI6WzEsMiw0XSwiYmxvY2tQb3MyIjpbMSwyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJvbmVfMDEwIiwiZHVyYXRpb24iOjI2fSx7InR5cGUiOiJyb3RhdGVfY2FtZXJhX3kiLCJpZCI6Im9uZV8wMTEiLCJkZWdyZWVzIjoxNCwiZHVyYXRpb24iOjI0fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJvbmVfMDEyIiwiZHVyYXRpb24iOjIwfSx7InR5cGUiOiJzaG93X3NlY3Rpb25fYW5kX21lcmdlIiwiaWQiOiJvbmVfMDEzIiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls0LDIsNV0sImJsb2NrUG9zMiI6WzQsMiw2XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoib25lXzAxNCIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6Im9uZV8wMTUiLCJjb2xvciI6ImZhc3QiLCJkdXJhdGlvbiI6NDYsImJsb2NrUG9zIjpbNCwyLDZdLCJibG9ja1BvczIiOls0LDIsNl19LHsidHlwZSI6ImlkbGUiLCJpZCI6Im9uZV8wMTYiLCJkdXJhdGlvbiI6MjF9LHsidHlwZSI6InRleHQiLCJpZCI6InR3byIsInRleHQiOnsiemhfY24iOiLmjqXkuIrml4vovazliqjlipvvvIzmiorlm5vkuKrliqjlipvlkIjmiJDlmajmjpLmiJDkuKTooYzkuKTliJfjgIIiLCJlbl91cyI6IlN1cHBseSByb3RhdGlvbiBhbmQgYXJyYW5nZSBmb3VyIE1lY2hhbmljYWwgQ3JhZnRlcnMgaW4gYSB0d28tYnktdHdvIHNxdWFyZS4ifSwiZHVyYXRpb24iOjE2NCwiY29sb3IiOiJpbnB1dCIsInBsYWNlTmVhclRhcmdldCI6dHJ1ZSwiYXR0YWNoS2V5RnJhbWUiOnRydWUsInBvaW50IjpbNC41LDIuOCw0LjVdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAxOCIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NTQsImJsb2NrUG9zIjpbNCwyLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InR3b18wMTkiLCJkaXJlY3Rpb24iOiJlYXN0IiwiZHVyYXRpb24iOjE1LCJlbnRyYW5jZUFuaW1hdGlvbiI6ImZhZGUiLCJibG9ja1BvcyI6WzcsMSw0XSwiYmxvY2tQb3MyIjpbNywyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDIwIiwiZHVyYXRpb24iOjE0fSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAyMSIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NDQsImJsb2NrUG9zIjpbNywyLDRdLCJibG9ja1BvczIiOls3LDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0d29fMDIyIiwiY29sb3IiOiJpbnB1dCIsImR1cmF0aW9uIjo0NCwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzcsMiw0XSwicGFyYW1ldGVycyI6eyJmbG93IjoiaXRlbSIsInNvdXJjZSI6WzcuNSwzLjIsNC41XSwidGFyZ2V0IjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiY3JlYXRlX2l0ZW1fZW50aXR5IiwiaWQiOiJ0d29fMDIzIiwiaXRlbSI6Im1pbmVjcmFmdDpvYWtfcGxhbmtzIiwiY291bnQiOjEsInBvcyI6WzcuNSwzLjIsNC41XSwibGlua0lkIjoiZHJvcF8yMiIsIm1vdGlvbiI6Wy0wLjI3NjI0LDAuMCwwLjBdLCJuYnQiOiJ7XCJOb0dyYXZpdHlcIjp0cnVlfSIsInBhcmFtZXRlcnMiOnsiZW5kIjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAyNCIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiY2xlYXJfaXRlbV9lbnRpdGllcyIsImlkIjoidHdvXzAyNSIsImxpbmtJZCI6ImRyb3BfMjIiLCJmdWxsU2NlbmUiOnRydWV9LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMjYiLCJkdXJhdGlvbiI6MTJ9LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMjciLCJkdXJhdGlvbiI6MTM4fSx7InR5cGUiOiJ0ZXh0IiwiaWQiOiJ0aHJlZSIsInRleHQiOnsiemhfY24iOiLorqnlm5vkuKrlkIjmiJDlmajnmoTnrq3lpLTmsYflkJHlkIzkuIDlh7rlj6PjgILmr4/moLzmlL7kuIDlnZfmnKjmnb/vvIzov73ouKrphY3mlpnlkIjlubbjgIIiLCJlbl91cyI6IlBvaW50IGZvdXIgY3JhZnRlcnMgdG93YXJkIGEgc2luZ2xlIGV4aXQuIFBsYWNlIGEgcGxhbmsgaW4gZWFjaCBjZWxsIGFuZCBmb2xsb3cgdGhlIGluZ3JlZGllbnRzIGFzIHRoZXkgbWVyZ2UuIn0sImR1cmF0aW9uIjoxODcsImNvbG9yIjoid2hpdGUiLCJwbGFjZU5lYXJUYXJnZXQiOnRydWUsImF0dGFjaEtleUZyYW1lIjp0cnVlLCJwb2ludCI6WzQuNSwyLjgsNC41XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InRocmVlXzAyOSIsImNvbG9yIjoid2hpdGUiLCJkdXJhdGlvbiI6ODMsImJsb2NrUG9zIjpbNCwyLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzAzMCIsImR1cmF0aW9uIjoxM30seyJ0eXBlIjoicm90YXRlX2NhbWVyYV95IiwiaWQiOiJ0aHJlZV8wMzEiLCJkZWdyZWVzIjoyMSwiZHVyYXRpb24iOjI0fSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidGhyZWVfMDMyIiwiY29sb3IiOiJ3aGl0ZSIsImR1cmF0aW9uIjozOCwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzQsMiw0XSwicGFyYW1ldGVycyI6eyJyZWNpcGVHcmlkIjpbIlBQIiwiUFAiXSwiaW5ncmVkaWVudHMiOnsiUCI6Im1pbmVjcmFmdDpvYWtfcGxhbmtzIn19fSx7InR5cGUiOiJoaWRlX3NlY3Rpb24iLCJpZCI6InRocmVlXzAzMyIsImRpcmVjdGlvbiI6InVwIiwiZHVyYXRpb24iOjE1LCJibG9ja1BvcyI6WzcsMSw0XSwiYmxvY2tQb3MyIjpbNywyLDRdfSx7InR5cGUiOiJoaWRlX3NlY3Rpb24iLCJpZCI6InRocmVlXzAzNCIsImRpcmVjdGlvbiI6InVwIiwiZHVyYXRpb24iOjE1LCJibG9ja1BvcyI6WzEsMSw0XSwiYmxvY2tQb3MyIjpbMSwyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8wMzUiLCJkdXJhdGlvbiI6MTV9LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6InRocmVlXzAzNiIsImVudGl0eSI6Im1pbmVjcmFmdDpibG9ja19kaXNwbGF5IiwicG9zIjpbMy4yNywyLjY2MjYzLDAuNjA4OThdLCJsaW5rSWQiOiJncmlkIiwibmJ0Ijoie1wiYmxvY2tfc3RhdGVcIjp7XCJOYW1lXCI6XCJtaW5lY3JhZnQ6bGlnaHRfZ3JheV9jb25jcmV0ZVwifSxcInRyYW5zZm9ybWF0aW9uXCI6e1widHJhbnNsYXRpb25cIjpbMCwwLDBdLFwic2NhbGVcIjpbMi40NiwyLjQ2LDAuMDY1XSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wMzciLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbNS4wNCw0LjM1MiwxLjI4XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWluZWNyYWZ0Om9ha19wbGFua3NcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJjcmVhdGVfZW50aXR5IiwiaWQiOiJ0aHJlZV8wMzgiLCJlbnRpdHkiOiJtaW5lY3JhZnQ6aXRlbV9kaXNwbGF5IiwicG9zIjpbMy45Niw0LjM1MiwxLjI4XSwibGlua0lkIjoiZ3JpZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWluZWNyYWZ0Om9ha19wbGFua3NcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImZpeGVkXCIsXCJpdGVtX2Rpc3BsYXlcIjpcImd1aVwiLFwiYnJpZ2h0bmVzc1wiOntcImJsb2NrXCI6MTUsXCJza3lcIjoxNX0sXCJ0cmFuc2Zvcm1hdGlvblwiOntcInRyYW5zbGF0aW9uXCI6WzAsMCwwXSxcInNjYWxlXCI6WzAuOTI4ODAwMDAwMDAwMDAwMSwwLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxXSxcImxlZnRfcm90YXRpb25cIjp7XCJheGlzXCI6WzEsMCwwXSxcImFuZ2xlXCI6MC42MTA4NjUyMzgxOTgwMTUzfSxcInJpZ2h0X3JvdGF0aW9uXCI6WzAsMCwwLDFdfX0ifSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8wMzkiLCJkdXJhdGlvbiI6NX0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDQwIiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzUuMDQsMy40NjgsMC42Nl0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcIm1pbmVjcmFmdDpvYWtfcGxhbmtzXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxLDAuOTI4ODAwMDAwMDAwMDAwMV0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDQxIiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzMuOTYsMy40NjgsMC42Nl0sImxpbmtJZCI6ImdyaWQiLCJuYnQiOiJ7XCJpdGVtXCI6e1wiaWRcIjpcIm1pbmVjcmFmdDpvYWtfcGxhbmtzXCIsXCJjb3VudFwiOjF9LFwiYmlsbGJvYXJkXCI6XCJmaXhlZFwiLFwiaXRlbV9kaXNwbGF5XCI6XCJndWlcIixcImJyaWdodG5lc3NcIjp7XCJibG9ja1wiOjE1LFwic2t5XCI6MTV9LFwidHJhbnNmb3JtYXRpb25cIjp7XCJ0cmFuc2xhdGlvblwiOlswLDAsMF0sXCJzY2FsZVwiOlswLjkyODgwMDAwMDAwMDAwMDEsMC45Mjg4MDAwMDAwMDAwMDAxLDAuOTI4ODAwMDAwMDAwMDAwMV0sXCJsZWZ0X3JvdGF0aW9uXCI6e1wiYXhpc1wiOlsxLDAsMF0sXCJhbmdsZVwiOjAuNjEwODY1MjM4MTk4MDE1M30sXCJyaWdodF9yb3RhdGlvblwiOlswLDAsMCwxXX19In0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDQyIiwiZHVyYXRpb24iOjV9LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzA0MyIsImR1cmF0aW9uIjo4OH0seyJ0eXBlIjoiY2xlYXJfZW50aXRpZXMiLCJpZCI6InRocmVlXzA0NCIsImxpbmtJZCI6ImdyaWQiLCJmdWxsU2NlbmUiOnRydWV9LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InRocmVlXzA0NSIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNywxLDRdLCJibG9ja1BvczIiOls3LDIsNF19LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InRocmVlXzA0NiIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbMSwxLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzA0NyIsImR1cmF0aW9uIjoxNX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDQ4IiwiZHVyYXRpb24iOjM0fSx7InR5cGUiOiJyb3RhdGVfY2FtZXJhX3kiLCJpZCI6InRocmVlXzA0OSIsImRlZ3JlZXMiOi0zNSwiZHVyYXRpb24iOjI0fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8wNTAiLCJkdXJhdGlvbiI6Mjh9LHsidHlwZSI6InRleHQiLCJpZCI6ImZvdXIiLCJ0ZXh0Ijp7InpoX2NuIjoi5pyo5p2/5rGH5ZCI5ZCO5LuO5pyr5qC86L6T5Ye65bel5L2c5Y+w44CC5o2i6YWN5pa55pe25YaN5qOA5p+l566t5aS05pa55ZCR44CCIiwiZW5fdXMiOiJUaGUgZmluYWwgY2VsbCByZWxlYXNlcyBhIENyYWZ0aW5nIFRhYmxlLiBDaGVjayB0aGUgYXJyb3dzIGFnYWluIHdoZW4gY2hhbmdpbmcgam9icy4ifSwiZHVyYXRpb24iOjE3MiwiY29sb3IiOiJvdXRwdXQiLCJwbGFjZU5lYXJUYXJnZXQiOnRydWUsImF0dGFjaEtleUZyYW1lIjp0cnVlLCJwb2ludCI6WzEuNSwyLjgsNC41XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiZm91cl8wNTIiLCJkdXJhdGlvbiI6MTd9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJmb3VyXzA1MyIsImNvbG9yIjoiZ3JlZW4iLCJkdXJhdGlvbiI6ODksImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJmb3VyXzA1NCIsImNvbG9yIjoiZ3JlZW4iLCJkdXJhdGlvbiI6ODksImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOls0LDIsNF0sInBhcmFtZXRlcnMiOnsiZmxvdyI6Iml0ZW0iLCJzb3VyY2UiOls0LjUsMy4yLDQuNV0sInRhcmdldCI6WzEuNSwzLjIsNC41XX19LHsidHlwZSI6ImNyZWF0ZV9pdGVtX2VudGl0eSIsImlkIjoiZm91cl8wNTUiLCJpdGVtIjoibWluZWNyYWZ0OmNyYWZ0aW5nX3RhYmxlIiwiY291bnQiOjEsInBvcyI6WzQuNSwzLjIsNC41XSwibGlua0lkIjoiZHJvcF81NCIsIm1vdGlvbiI6Wy0wLjI3NjI0LDAuMCwwLjBdLCJuYnQiOiJ7XCJOb0dyYXZpdHlcIjp0cnVlfSIsInBhcmFtZXRlcnMiOnsiZW5kIjpbMS41LDMuMiw0LjVdfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiZm91cl8wNTYiLCJkdXJhdGlvbiI6MTR9LHsidHlwZSI6ImNsZWFyX2l0ZW1fZW50aXRpZXMiLCJpZCI6ImZvdXJfMDU3IiwibGlua0lkIjoiZHJvcF81NCIsImZ1bGxTY2VuZSI6dHJ1ZX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiZm91cl8wNTgiLCJkdXJhdGlvbiI6OX0seyJ0eXBlIjoiaW5kaWNhdGVfc3VjY2VzcyIsImlkIjoiZm91cl8wNTkiLCJibG9ja1BvcyI6WzEsMiw0XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6ImZvdXJfMDYwIiwiY29sb3IiOiJncmVlbiIsImR1cmF0aW9uIjo1NCwiYmxvY2tQb3MiOlsxLDIsNF0sImJsb2NrUG9zMiI6WzEsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiZm91cl8wNjEiLCJkdXJhdGlvbiI6MTU4fV19XX0=
