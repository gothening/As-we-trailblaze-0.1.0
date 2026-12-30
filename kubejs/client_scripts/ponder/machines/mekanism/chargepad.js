// priority: -312
// 013 | mechanic / verification stop
// Generated with tools/ponder. Edit the Ponderer scene and import its bridge before rebuilding.
Ponder.registry(event => {
  const id = "trailblazer:machines/mekanism/chargepad"
  if (!Item.exists("mekanism:chargepad")) return
  const entries = ["mekanism:chargepad","mekanism:robit"].filter(item => Item.exists(item))
  event.create(entries).scene(id, "Chargepad", id, (scene, util) => {
    const g = awtMachineGuide(scene, "trailblazer.ponder.machines/mekanism/chargepad.", 9, 0.706, -0.2, [-67,37,97], 4)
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
    g.show([4,1,5,4,1,7], Facing.DOWN)
    g.links([[4,1,5],[4,1,6]])
    scene.idle(14)
    g.arrow([4.5,2.2,7.5], [4.5,3.2,4.5], "power", 47)
    scene.idle(21)

    scene.addKeyframe()
    g.text("two", [4.0,2.0,4.0], 164)
    g.frame([4,2,4], "feed", 54)
    g.show([7,1,4,7,2,4], Facing.EAST)
    scene.idle(14)
    g.frame([7,2,4], "white", 44)
    g.control(36, [7.5,3.15,4.5], "down").rightClick().withItem(Item.of("mekanism:robit"))
    g.frame([4,2,4], "white", 38)
    scene.idle(26)
    const entity24 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:item_display")
      e.setPos(4.5, 3.08, 4.5)
      e.mergeNbt({"item":{"id":"mekanism:robit","count":1},"billboard":"center"})
      return e
    })
    scene.idle(138)

    scene.addKeyframe()
    g.text("three", [4.0,2.0,4.0], 187)
    g.frame([4,2,4], "white", 83)
    scene.idle(13)
    scene.idle(186)
    g.turn(-14, 0, 24)
    scene.idle(24)
    scene.idle(28)

    scene.addKeyframe()
    g.text("four", [1.0,2.0,4.0], 172)
    scene.idle(17)
    g.frame([1,2,4], "white", 89)
    scene.idle(9)
    scene.idle(31)
    g.control(49, [1.5,3.15,4.5], "down").withItem(Item.of("mekanism:robit"))
    g.done([1,2,4])
    g.frame([1,2,4], "good", 54)
    scene.idle(141)
    scene.markAsFinished()
  })
})

// PONDERER_BRIDGE_ID trailblazer:machines/mekanism/chargepad
// PONDERER_BRIDGE_JSON_BASE64 eyJpZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL21la2FuaXNtL2NoYXJnZXBhZCIsImludGVybmFsSWQiOiJ0cmFpbGJsYXplcjptYWNoaW5lcy9tZWthbmlzbS9jaGFyZ2VwYWQiLCJmb3JtYXRWZXJzaW9uIjoxLCJlZGl0YWJsZSI6dHJ1ZSwidGl0bGUiOnsiemhfY24iOiLlhYXog73lj7AiLCJlbl91cyI6IkNoYXJnZXBhZCJ9LCJpdGVtcyI6WyJtZWthbmlzbTpjaGFyZ2VwYWQiLCJtZWthbmlzbTpyb2JpdCJdLCJzdHJ1Y3R1cmVzIjpbInRyYWlsYmxhemVyOm1hY2hpbmVzL21la2FuaXNtL2NoYXJnZXBhZCJdLCJ0YWdzIjpbXSwic2NlbmVzIjpbeyJpZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL21la2FuaXNtL2NoYXJnZXBhZCIsInRpdGxlIjp7InpoX2NuIjoi5YWF6IO95Y+wIiwiZW5fdXMiOiJDaGFyZ2VwYWQifSwic3RlcHMiOlt7InR5cGUiOiJzaG93X3N0cnVjdHVyZSIsImlkIjoiaW50cm9fMDAxIiwic3RydWN0dXJlIjoidHJhaWxibGF6ZXI6bWFjaGluZXMvbWVrYW5pc20vY2hhcmdlcGFkIiwic2NhbGUiOjAuNzA2LCJibG9ja1BvcyI6WzAsMCwwXSwiYmxvY2tQb3MyIjpbOCwwLDhdLCJwYXJhbWV0ZXJzIjp7InNpemUiOjksIm9mZnNldFkiOi0wLjJ9fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJpbnRyb18wMDIiLCJkdXJhdGlvbiI6MTZ9LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6ImludHJvXzAwMyIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNCwxLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImludHJvXzAwNCIsImR1cmF0aW9uIjoxOX0seyJ0eXBlIjoidGV4dCIsImlkIjoib25lIiwidGV4dCI6eyJ6aF9jbiI6Iui/meS4gOermeaYr+WFheiDveWPsOOAgiIsImVuX3VzIjoiVGhpcyBzdGF0aW9uIGlzIHRoZSBDaGFyZ2VwYWQuIn0sImR1cmF0aW9uIjoxMDcsImNvbG9yIjoid2hpdGUiLCJwbGFjZU5lYXJUYXJnZXQiOnRydWUsImF0dGFjaEtleUZyYW1lIjp0cnVlLCJwb2ludCI6WzQuNSwyLjgsNC41XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6Im9uZV8wMDYiLCJjb2xvciI6IndoaXRlIiwiZHVyYXRpb24iOjcyLCJibG9ja1BvcyI6WzQsMiw0XSwiYmxvY2tQb3MyIjpbNCwyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJvbmVfMDA3IiwiZHVyYXRpb24iOjM5fSx7InR5cGUiOiJzaG93X3NlY3Rpb25fYW5kX21lcmdlIiwiaWQiOiJvbmVfMDA4IiwiZGlyZWN0aW9uIjoid2VzdCIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOlsxLDEsNF0sImJsb2NrUG9zMiI6WzEsMiw0XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6Im9uZV8wMDkiLCJjb2xvciI6Im91dHB1dCIsImR1cmF0aW9uIjo0MSwiYmxvY2tQb3MiOlsxLDIsNF0sImJsb2NrUG9zMiI6WzEsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoib25lXzAxMCIsImR1cmF0aW9uIjoyNn0seyJ0eXBlIjoicm90YXRlX2NhbWVyYV95IiwiaWQiOiJvbmVfMDExIiwiZGVncmVlcyI6MTQsImR1cmF0aW9uIjoyNH0seyJ0eXBlIjoiaWRsZSIsImlkIjoib25lXzAxMiIsImR1cmF0aW9uIjoyMH0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoib25lXzAxMyIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNCwxLDVdLCJibG9ja1BvczIiOls0LDEsN10sInBhcmFtZXRlcnMiOnsicmVuZGVyQ29ubmVjdGlvbnMiOltbNCwxLDVdLFs0LDEsNl1dfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoib25lXzAxNCIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6Im9uZV8wMTUiLCJjb2xvciI6ImZhc3QiLCJkdXJhdGlvbiI6NDcsImJsb2NrUG9zIjpbNCwxLDRdLCJibG9ja1BvczIiOls0LDIsN10sInBhcmFtZXRlcnMiOnsiZmxvdyI6InBvd2VyIiwic291cmNlIjpbNC41LDIuMiw3LjVdLCJ0YXJnZXQiOls0LjUsMy4yLDQuNV19fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJvbmVfMDE2IiwiZHVyYXRpb24iOjIxfSx7InR5cGUiOiJ0ZXh0IiwiaWQiOiJ0d28iLCJ0ZXh0Ijp7InpoX2NuIjoi57uZ5YWF6IO95Y+w5o6l55S177yM5YaN5ou/5Ye66ZyA6KaB6KGl5YWF55S16YeP55qE5py65Zmo5Lq644CCIiwiZW5fdXMiOiJQb3dlciB0aGUgQ2hhcmdlcGFkIGFuZCBicmluZyBhIFJvYml0IHRoYXQgbmVlZHMgY2hhcmdpbmcuIn0sImR1cmF0aW9uIjoxNjQsImNvbG9yIjoiaW5wdXQiLCJwbGFjZU5lYXJUYXJnZXQiOnRydWUsImF0dGFjaEtleUZyYW1lIjp0cnVlLCJwb2ludCI6WzQuNSwyLjgsNC41XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InR3b18wMTgiLCJjb2xvciI6ImlucHV0IiwiZHVyYXRpb24iOjU0LCJibG9ja1BvcyI6WzQsMiw0XSwiYmxvY2tQb3MyIjpbNCwyLDRdfSx7InR5cGUiOiJzaG93X3NlY3Rpb25fYW5kX21lcmdlIiwiaWQiOiJ0d29fMDE5IiwiZGlyZWN0aW9uIjoiZWFzdCIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls3LDEsNF0sImJsb2NrUG9zMiI6WzcsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAyMCIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6InR3b18wMjEiLCJjb2xvciI6IndoaXRlIiwiZHVyYXRpb24iOjQ0LCJibG9ja1BvcyI6WzcsMiw0XSwiYmxvY2tQb3MyIjpbNywyLDRdfSx7InR5cGUiOiJzaG93X2NvbnRyb2xzIiwiaWQiOiJ0d29fMDIyIiwicG9pbnQiOls3LjUsMy4xNSw0LjVdLCJkaXJlY3Rpb24iOiJkb3duIiwiZHVyYXRpb24iOjM2LCJpdGVtIjoibWVrYW5pc206cm9iaXQiLCJhY3Rpb24iOiJyaWdodCJ9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0d29fMDIzIiwiY29sb3IiOiJ3aGl0ZSIsImR1cmF0aW9uIjozOCwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzQsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAyNCIsImR1cmF0aW9uIjoyNn0seyJ0eXBlIjoiY3JlYXRlX2VudGl0eSIsImlkIjoidHdvXzAyNSIsImVudGl0eSI6Im1pbmVjcmFmdDppdGVtX2Rpc3BsYXkiLCJwb3MiOls0LjUsMy4wOCw0LjVdLCJsaW5rSWQiOiJyb2JpdCIsIm5idCI6IntcIml0ZW1cIjp7XCJpZFwiOlwibWVrYW5pc206cm9iaXRcIixcImNvdW50XCI6MX0sXCJiaWxsYm9hcmRcIjpcImNlbnRlclwifSJ9LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMjYiLCJkdXJhdGlvbiI6MTM4fSx7InR5cGUiOiJ0ZXh0IiwiaWQiOiJ0aHJlZSIsInRleHQiOnsiemhfY24iOiLmiYvmjIHmnLrlmajkurrlj7Plh7vlt7LkvpvnlLXnmoTlhYXog73lj7DjgILorqnlroPlm57liLDov5nph4zooaXlhYXnlLXph4/jgIIiLCJlbl91cyI6IlVzZSB0aGUgUm9iaXQgb24gYSBwb3dlcmVkIENoYXJnZXBhZC4gSXQgcmV0dXJucyBoZXJlIHRvIHJlY2hhcmdlLiJ9LCJkdXJhdGlvbiI6MTg3LCJjb2xvciI6IndoaXRlIiwicGxhY2VOZWFyVGFyZ2V0Ijp0cnVlLCJhdHRhY2hLZXlGcmFtZSI6dHJ1ZSwicG9pbnQiOls0LjUsMi44LDQuNV19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wMjgiLCJjb2xvciI6IndoaXRlIiwiZHVyYXRpb24iOjgzLCJibG9ja1BvcyI6WzQsMiw0XSwiYmxvY2tQb3MyIjpbNCwyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8wMjkiLCJkdXJhdGlvbiI6MTN9LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzAzMCIsImR1cmF0aW9uIjoxODZ9LHsidHlwZSI6InJvdGF0ZV9jYW1lcmFfeSIsImlkIjoidGhyZWVfMDMxIiwiZGVncmVlcyI6LTE0LCJkdXJhdGlvbiI6MjR9LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzAzMiIsImR1cmF0aW9uIjoyOH0seyJ0eXBlIjoidGV4dCIsImlkIjoiZm91ciIsInRleHQiOnsiemhfY24iOiLlhYXog73lj7DmmK/mnLrlmajkurrnmoTlvZLkvY3ngrnjgILmo4Dmn6XmnLrlmajkurrnlLXph4/vvIznoa7orqTlhYXnlLXnlJ/mlYjjgIIiLCJlbl91cyI6IlRoaXMgaXMgdGhlIFJvYml0J3MgaG9tZS4gQ2hlY2sgaXRzIGVuZXJneSBsZXZlbCB0byB2ZXJpZnkgY2hhcmdpbmcuIn0sImR1cmF0aW9uIjoxNzIsImNvbG9yIjoib3V0cHV0IiwicGxhY2VOZWFyVGFyZ2V0Ijp0cnVlLCJhdHRhY2hLZXlGcmFtZSI6dHJ1ZSwicG9pbnQiOlsxLjUsMi44LDQuNV19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImZvdXJfMDM0IiwiZHVyYXRpb24iOjE3fSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoiZm91cl8wMzUiLCJjb2xvciI6IndoaXRlIiwiZHVyYXRpb24iOjg5LCJibG9ja1BvcyI6WzEsMiw0XSwiYmxvY2tQb3MyIjpbMSwyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJmb3VyXzAzNiIsImR1cmF0aW9uIjo5fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJmb3VyXzAzNyIsImR1cmF0aW9uIjozMX0seyJ0eXBlIjoic2hvd19jb250cm9scyIsImlkIjoiZm91cl8wMzgiLCJwb2ludCI6WzEuNSwzLjE1LDQuNV0sImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6NDksIml0ZW0iOiJtZWthbmlzbTpyb2JpdCJ9LHsidHlwZSI6ImluZGljYXRlX3N1Y2Nlc3MiLCJpZCI6ImZvdXJfMDM5IiwiYmxvY2tQb3MiOlsxLDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJmb3VyXzA0MCIsImNvbG9yIjoiZ3JlZW4iLCJkdXJhdGlvbiI6NTQsImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImZvdXJfMDQxIiwiZHVyYXRpb24iOjE0MX1dfV19
