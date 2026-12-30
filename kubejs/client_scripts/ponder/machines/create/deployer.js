// priority: -360
// 060 | create:deploying/formulaic_assemblicator_from_crafting_table
// Generated with tools/ponder. Edit the Ponderer scene and import its bridge before rebuilding.
Ponder.registry(event => {
  const id = "trailblazer:machines/create/deployer"
  if (!Item.exists("create:deployer")) return
  const entries = ["create:deployer"].filter(item => Item.exists(item))
  event.create(entries).scene(id, "Deployer", id, (scene, util) => {
    const g = awtMachineGuide(scene, "trailblazer.ponder.machines/create/deployer.", 9, 0.667, -0.68, [-90,43,100], 4)
    g.show([4,1,4,4,2,4], Facing.DOWN)
    const part3 = scene.world.showIndependentSection([4,4,4], Facing.DOWN)
    scene.world.configureCenterOfRotation(part3, [4.5,4.5,4.5])
    scene.idle(19)

    scene.addKeyframe()
    g.text("one", [4.0,4.0,4.0], 107)
    g.frame([4,4,4], "white", 72)
    scene.idle(39)
    g.show([1,1,4,1,2,4], Facing.WEST)
    g.frame([1,2,4], "out", 41)
    scene.idle(26)
    g.turn(14, 0, 24)
    scene.idle(24)
    scene.idle(20)
    g.show([4,4,5,4,4,6], Facing.DOWN)
    scene.idle(14)
    g.frame([4,4,6], "power", 46)
    scene.idle(21)

    scene.addKeyframe()
    g.text("two", [4.0,4.0,4.0], 164)
    g.frame([4,4,4], "feed", 54)
    g.show([7,1,4,7,2,4], Facing.EAST)
    scene.idle(14)
    g.frame([7,2,4], "feed", 44)
    g.arrow([7.5,3.2,4.5], [4.5,3.2,4.5], "feed", 44)
    g.fly("minecraft:crafting_table", [7.5,3.2,4.5], [4.5,3.2,4.5])
    scene.idle(12)
    g.show([4,1,7,4,2,7], Facing.EAST)
    scene.idle(14)
    g.frame([4,2,7], "white", 44)
    g.control(36, [4.5,3.15,7.5], "down").rightClick().withItem(Item.of("mekanism:steel_casing"))
    g.frame([4,4,4], "white", 38)
    scene.idle(26)
    scene.idle(98)

    scene.addKeyframe()
    g.text("three", [4.0,4.0,4.0], 187)
    g.frame([4,4,4], "white", 83)
    scene.idle(13)
    const entity37 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 3.25, 4.5)
      e.mergeNbt({"item":{"id":"minecraft:crafting_table","count":1},"item_display":"fixed","billboard":"fixed"})
      return e
    })
    g.control(52, [4.5,5.15,4.5], "down").rightClick().withItem(Item.of("mekanism:steel_casing"))
    scene.idle(42)
    scene.world.moveSection(part3, [0,-0.8,0], 15)
    scene.idle(18)
    scene.world.removeEntity(entity37)
    const entity43 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 3.25, 4.5)
      e.mergeNbt({"item":{"id":"mekanism:formulaic_assemblicator","count":1},"item_display":"fixed","billboard":"fixed"})
      return e
    })
    scene.world.moveSection(part3, [0,0.8,0], 15)
    scene.idle(17)
    scene.idle(53)
    scene.world.removeEntity(entity43)
    scene.idle(56)
    g.turn(-14, 0, 24)
    scene.idle(24)
    scene.idle(28)

    scene.addKeyframe()
    g.text("four", [1.0,2.0,4.0], 172)
    scene.idle(17)
    g.frame([1,2,4], "good", 89)
    g.arrow([4.5,3.2,4.5], [1.5,3.2,4.5], "good", 89)
    g.fly("mekanism:formulaic_assemblicator", [4.5,3.2,4.5], [1.5,3.2,4.5])
    scene.idle(9)
    g.done([1,2,4])
    g.frame([1,2,4], "good", 54)
    scene.idle(158)
    scene.markAsFinished()
  })
})

// PONDERER_BRIDGE_ID trailblazer:machines/create/deployer
// PONDERER_BRIDGE_JSON_BASE64 eyJpZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL2NyZWF0ZS9kZXBsb3llciIsImludGVybmFsSWQiOiJ0cmFpbGJsYXplcjptYWNoaW5lcy9jcmVhdGUvZGVwbG95ZXIiLCJmb3JtYXRWZXJzaW9uIjoxLCJlZGl0YWJsZSI6dHJ1ZSwidGl0bGUiOnsiemhfY24iOiLmnLrmorDmiYsiLCJlbl91cyI6IkRlcGxveWVyIn0sIml0ZW1zIjpbImNyZWF0ZTpkZXBsb3llciJdLCJzdHJ1Y3R1cmVzIjpbInRyYWlsYmxhemVyOm1hY2hpbmVzL2NyZWF0ZS9kZXBsb3llciJdLCJ0YWdzIjpbXSwic2NlbmVzIjpbeyJpZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL2NyZWF0ZS9kZXBsb3llciIsInRpdGxlIjp7InpoX2NuIjoi5py65qKw5omLIiwiZW5fdXMiOiJEZXBsb3llciJ9LCJzdGVwcyI6W3sidHlwZSI6InNob3dfc3RydWN0dXJlIiwiaWQiOiJpbnRyb18wMDEiLCJzdHJ1Y3R1cmUiOiJ0cmFpbGJsYXplcjptYWNoaW5lcy9jcmVhdGUvZGVwbG95ZXIiLCJzY2FsZSI6MC42NjcsImJsb2NrUG9zIjpbMCwwLDBdLCJibG9ja1BvczIiOls4LDAsOF0sInBhcmFtZXRlcnMiOnsic2l6ZSI6OSwib2Zmc2V0WSI6LTAuNjh9fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJpbnRyb18wMDIiLCJkdXJhdGlvbiI6MTZ9LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6ImludHJvXzAwMyIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNCwxLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6ImludHJvXzAwNCIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImxpbmtJZCI6ImhlYWQiLCJlbnRyYW5jZUFuaW1hdGlvbiI6ImZhZGUiLCJibG9ja1BvcyI6WzQsNCw0XSwiYmxvY2tQb3MyIjpbNCw0LDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJpbnRyb18wMDUiLCJkdXJhdGlvbiI6MTl9LHsidHlwZSI6InRleHQiLCJpZCI6Im9uZSIsInRleHQiOnsiemhfY24iOiLov5nkuIDnq5nmmK/mnLrmorDmiYvjgIIiLCJlbl91cyI6IlRoaXMgc3RhdGlvbiBpcyB0aGUgRGVwbG95ZXIuIn0sImR1cmF0aW9uIjoxMDcsImNvbG9yIjoid2hpdGUiLCJwbGFjZU5lYXJUYXJnZXQiOnRydWUsImF0dGFjaEtleUZyYW1lIjp0cnVlLCJwb2ludCI6WzQuNSw0LjgsNC41XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6Im9uZV8wMDciLCJjb2xvciI6IndoaXRlIiwiZHVyYXRpb24iOjcyLCJibG9ja1BvcyI6WzQsNCw0XSwiYmxvY2tQb3MyIjpbNCw0LDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJvbmVfMDA4IiwiZHVyYXRpb24iOjM5fSx7InR5cGUiOiJzaG93X3NlY3Rpb25fYW5kX21lcmdlIiwiaWQiOiJvbmVfMDA5IiwiZGlyZWN0aW9uIjoid2VzdCIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOlsxLDEsNF0sImJsb2NrUG9zMiI6WzEsMiw0XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6Im9uZV8wMTAiLCJjb2xvciI6Im91dHB1dCIsImR1cmF0aW9uIjo0MSwiYmxvY2tQb3MiOlsxLDIsNF0sImJsb2NrUG9zMiI6WzEsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoib25lXzAxMSIsImR1cmF0aW9uIjoyNn0seyJ0eXBlIjoicm90YXRlX2NhbWVyYV95IiwiaWQiOiJvbmVfMDEyIiwiZGVncmVlcyI6MTQsImR1cmF0aW9uIjoyNH0seyJ0eXBlIjoiaWRsZSIsImlkIjoib25lXzAxMyIsImR1cmF0aW9uIjoyMH0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoib25lXzAxNCIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNCw0LDVdLCJibG9ja1BvczIiOls0LDQsNl19LHsidHlwZSI6ImlkbGUiLCJpZCI6Im9uZV8wMTUiLCJkdXJhdGlvbiI6MTR9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJvbmVfMDE2IiwiY29sb3IiOiJmYXN0IiwiZHVyYXRpb24iOjQ2LCJibG9ja1BvcyI6WzQsNCw2XSwiYmxvY2tQb3MyIjpbNCw0LDZdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJvbmVfMDE3IiwiZHVyYXRpb24iOjIxfSx7InR5cGUiOiJ0ZXh0IiwiaWQiOiJ0d28iLCJ0ZXh0Ijp7InpoX2NuIjoi5oqK5bel5L2c5Y+w6YCB5LiK572u54mp5Y+w44CC57uZ5py65qKw5omL5o6l5LiK5peL6L2s5Yqo5Yqb5ZKM6ZKi5Yi25py65aOz44CCIiwiZW5fdXMiOiJTZXQgYSBDcmFmdGluZyBUYWJsZSBvbiB0aGUgRGVwb3QuIEdpdmUgdGhlIERlcGxveWVyIHJvdGF0aW9uIGFuZCBhIFN0ZWVsIENhc2luZy4ifSwiZHVyYXRpb24iOjE2NCwiY29sb3IiOiJpbnB1dCIsInBsYWNlTmVhclRhcmdldCI6dHJ1ZSwiYXR0YWNoS2V5RnJhbWUiOnRydWUsInBvaW50IjpbNC41LDQuOCw0LjVdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAxOSIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NTQsImJsb2NrUG9zIjpbNCw0LDRdLCJibG9ja1BvczIiOls0LDQsNF19LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InR3b18wMjAiLCJkaXJlY3Rpb24iOiJlYXN0IiwiZHVyYXRpb24iOjE1LCJlbnRyYW5jZUFuaW1hdGlvbiI6ImZhZGUiLCJibG9ja1BvcyI6WzcsMSw0XSwiYmxvY2tQb3MyIjpbNywyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDIxIiwiZHVyYXRpb24iOjE0fSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAyMiIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NDQsImJsb2NrUG9zIjpbNywyLDRdLCJibG9ja1BvczIiOls3LDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0d29fMDIzIiwiY29sb3IiOiJpbnB1dCIsImR1cmF0aW9uIjo0NCwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzcsMiw0XSwicGFyYW1ldGVycyI6eyJmbG93IjoiaXRlbSIsInNvdXJjZSI6WzcuNSwzLjIsNC41XSwidGFyZ2V0IjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiY3JlYXRlX2l0ZW1fZW50aXR5IiwiaWQiOiJ0d29fMDI0IiwiaXRlbSI6Im1pbmVjcmFmdDpjcmFmdGluZ190YWJsZSIsImNvdW50IjoxLCJwb3MiOls3LjUsMy4yLDQuNV0sImxpbmtJZCI6ImRyb3BfMjMiLCJtb3Rpb24iOlstMC4yNzYyNCwwLjAsMC4wXSwibmJ0Ijoie1wiTm9HcmF2aXR5XCI6dHJ1ZX0iLCJwYXJhbWV0ZXJzIjp7ImVuZCI6WzQuNSwzLjIsNC41XX19LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMjUiLCJkdXJhdGlvbiI6MTR9LHsidHlwZSI6ImNsZWFyX2l0ZW1fZW50aXRpZXMiLCJpZCI6InR3b18wMjYiLCJsaW5rSWQiOiJkcm9wXzIzIiwiZnVsbFNjZW5lIjp0cnVlfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDI3IiwiZHVyYXRpb24iOjEyfSx7InR5cGUiOiJzaG93X3NlY3Rpb25fYW5kX21lcmdlIiwiaWQiOiJ0d29fMDI4IiwiZGlyZWN0aW9uIjoiZWFzdCIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls0LDEsN10sImJsb2NrUG9zMiI6WzQsMiw3XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAyOSIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InR3b18wMzAiLCJjb2xvciI6IndoaXRlIiwiZHVyYXRpb24iOjQ0LCJibG9ja1BvcyI6WzQsMiw3XSwiYmxvY2tQb3MyIjpbNCwyLDddfSx7InR5cGUiOiJzaG93X2NvbnRyb2xzIiwiaWQiOiJ0d29fMDMxIiwicG9pbnQiOls0LjUsMy4xNSw3LjVdLCJkaXJlY3Rpb24iOiJkb3duIiwiZHVyYXRpb24iOjM2LCJpdGVtIjoibWVrYW5pc206c3RlZWxfY2FzaW5nIiwiYWN0aW9uIjoicmlnaHQifSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAzMiIsImNvbG9yIjoid2hpdGUiLCJkdXJhdGlvbiI6MzgsImJsb2NrUG9zIjpbNCw0LDRdLCJibG9ja1BvczIiOls0LDQsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMzMiLCJkdXJhdGlvbiI6MjZ9LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMzQiLCJkdXJhdGlvbiI6OTh9LHsidHlwZSI6InRleHQiLCJpZCI6InRocmVlIiwidGV4dCI6eyJ6aF9jbiI6IuacuuaisOaJi+WIh+WIsOS9v+eUqOaooeW8j++8jOaJi+aMgemSouWItuacuuWjs+OAguaKiuW3peS9nOWPsOmAgeWIsOato+S4i+aWueOAgiIsImVuX3VzIjoiU2V0IHRoZSBEZXBsb3llciB0byBVc2UgbW9kZSBhbmQgZ2l2ZSBpdCBhIFN0ZWVsIENhc2luZy4gTW92ZSBhIENyYWZ0aW5nIFRhYmxlIGRpcmVjdGx5IHVuZGVybmVhdGguIn0sImR1cmF0aW9uIjoxODcsImNvbG9yIjoid2hpdGUiLCJwbGFjZU5lYXJUYXJnZXQiOnRydWUsImF0dGFjaEtleUZyYW1lIjp0cnVlLCJwb2ludCI6WzQuNSw0LjgsNC41XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InRocmVlXzAzNiIsImNvbG9yIjoid2hpdGUiLCJkdXJhdGlvbiI6ODMsImJsb2NrUG9zIjpbNCw0LDRdLCJibG9ja1BvczIiOls0LDQsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzAzNyIsImR1cmF0aW9uIjoxM30seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDM4IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzQuNSwzLjI1LDQuNV0sImxpbmtJZCI6ImJsYW5rIiwibmJ0Ijoie1wiaXRlbVwiOntcImlkXCI6XCJtaW5lY3JhZnQ6Y3JhZnRpbmdfdGFibGVcIixcImNvdW50XCI6MX0sXCJpdGVtX2Rpc3BsYXlcIjpcImZpeGVkXCIsXCJiaWxsYm9hcmRcIjpcImZpeGVkXCJ9In0seyJ0eXBlIjoic2hvd19jb250cm9scyIsImlkIjoidGhyZWVfMDM5IiwicG9pbnQiOls0LjUsNS4xNSw0LjVdLCJkaXJlY3Rpb24iOiJkb3duIiwiZHVyYXRpb24iOjUyLCJpdGVtIjoibWVrYW5pc206c3RlZWxfY2FzaW5nIiwiYWN0aW9uIjoicmlnaHQifSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8wNDAiLCJkdXJhdGlvbiI6NDJ9LHsidHlwZSI6Im1vdmVfc2VjdGlvbiIsImlkIjoidGhyZWVfMDQxIiwibGlua0lkIjoiaGVhZCIsIm9mZnNldCI6WzAsLTAuOCwwXSwiZHVyYXRpb24iOjE1fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8wNDIiLCJkdXJhdGlvbiI6MTh9LHsidHlwZSI6ImNsZWFyX2VudGl0aWVzIiwiaWQiOiJ0aHJlZV8wNDMiLCJsaW5rSWQiOiJibGFuayIsImZ1bGxTY2VuZSI6dHJ1ZX0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidGhyZWVfMDQ0IiwiZW50aXR5IjoibWluZWNyYWZ0Oml0ZW1fZGlzcGxheSIsInBvcyI6WzQuNSwzLjI1LDQuNV0sImxpbmtJZCI6ImFzc2VtYmxlZCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWVrYW5pc206Zm9ybXVsYWljX2Fzc2VtYmxpY2F0b3JcIixcImNvdW50XCI6MX0sXCJpdGVtX2Rpc3BsYXlcIjpcImZpeGVkXCIsXCJiaWxsYm9hcmRcIjpcImZpeGVkXCJ9In0seyJ0eXBlIjoibW92ZV9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wNDUiLCJsaW5rSWQiOiJoZWFkIiwib2Zmc2V0IjpbMCwwLjgsMF0sImR1cmF0aW9uIjoxNX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDQ2IiwiZHVyYXRpb24iOjE3fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8wNDciLCJkdXJhdGlvbiI6NTN9LHsidHlwZSI6ImNsZWFyX2VudGl0aWVzIiwiaWQiOiJ0aHJlZV8wNDgiLCJsaW5rSWQiOiJhc3NlbWJsZWQiLCJmdWxsU2NlbmUiOnRydWV9LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzA0OSIsImR1cmF0aW9uIjo1Nn0seyJ0eXBlIjoicm90YXRlX2NhbWVyYV95IiwiaWQiOiJ0aHJlZV8wNTAiLCJkZWdyZWVzIjotMTQsImR1cmF0aW9uIjoyNH0seyJ0eXBlIjoiaWRsZSIsImlkIjoidGhyZWVfMDUxIiwiZHVyYXRpb24iOjI4fSx7InR5cGUiOiJ0ZXh0IiwiaWQiOiJmb3VyIiwidGV4dCI6eyJ6aF9jbiI6IuetieacuuaisOaJi+aKrOi1t++8jOWPlui1sOWFrOW8j+ijhemFjeWZqOOAgiIsImVuX3VzIjoiV2FpdCBmb3IgdGhlIGhhbmQgdG8gbGlmdCwgdGhlbiBjb2xsZWN0IHRoZSBGb3JtdWxhaWMgQXNzZW1ibGljYXRvci4ifSwiZHVyYXRpb24iOjE3MiwiY29sb3IiOiJvdXRwdXQiLCJwbGFjZU5lYXJUYXJnZXQiOnRydWUsImF0dGFjaEtleUZyYW1lIjp0cnVlLCJwb2ludCI6WzEuNSwyLjgsNC41XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiZm91cl8wNTMiLCJkdXJhdGlvbiI6MTd9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJmb3VyXzA1NCIsImNvbG9yIjoiZ3JlZW4iLCJkdXJhdGlvbiI6ODksImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJmb3VyXzA1NSIsImNvbG9yIjoiZ3JlZW4iLCJkdXJhdGlvbiI6ODksImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOls0LDIsNF0sInBhcmFtZXRlcnMiOnsiZmxvdyI6Iml0ZW0iLCJzb3VyY2UiOls0LjUsMy4yLDQuNV0sInRhcmdldCI6WzEuNSwzLjIsNC41XX19LHsidHlwZSI6ImNyZWF0ZV9pdGVtX2VudGl0eSIsImlkIjoiZm91cl8wNTYiLCJpdGVtIjoibWVrYW5pc206Zm9ybXVsYWljX2Fzc2VtYmxpY2F0b3IiLCJjb3VudCI6MSwicG9zIjpbNC41LDMuMiw0LjVdLCJsaW5rSWQiOiJkcm9wXzU1IiwibW90aW9uIjpbLTAuMjc2MjQsMC4wLDAuMF0sIm5idCI6IntcIk5vR3Jhdml0eVwiOnRydWV9IiwicGFyYW1ldGVycyI6eyJlbmQiOlsxLjUsMy4yLDQuNV19fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJmb3VyXzA1NyIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiY2xlYXJfaXRlbV9lbnRpdGllcyIsImlkIjoiZm91cl8wNTgiLCJsaW5rSWQiOiJkcm9wXzU1IiwiZnVsbFNjZW5lIjp0cnVlfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJmb3VyXzA1OSIsImR1cmF0aW9uIjo5fSx7InR5cGUiOiJpbmRpY2F0ZV9zdWNjZXNzIiwiaWQiOiJmb3VyXzA2MCIsImJsb2NrUG9zIjpbMSwyLDRdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoiZm91cl8wNjEiLCJjb2xvciI6ImdyZWVuIiwiZHVyYXRpb24iOjU0LCJibG9ja1BvcyI6WzEsMiw0XSwiYmxvY2tQb3MyIjpbMSwyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJmb3VyXzA2MiIsImR1cmF0aW9uIjoxNTh9XX1dfQ==
