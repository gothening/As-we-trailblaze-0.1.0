// priority: -326
// 029 | mechanic / verification stop
// Generated with tools/ponder. Edit the Ponderer scene and import its bridge before rebuilding.
Ponder.registry(event => {
  const id = "trailblazer:machines/mekanism/basic_fluid_tank"
  if (!Item.exists("mekanism:basic_fluid_tank")) return
  const entries = ["mekanism:basic_fluid_tank"].filter(item => Item.exists(item))
  event.create(entries).scene(id, "Basic Fluid Tank", id, (scene, util) => {
    const g = awtMachineGuide(scene, "trailblazer.ponder.machines/mekanism/basic_fluid_tank.", 9, 0.706, -0.2, [-80,37,97], 4)
    g.show([4,1,4], Facing.DOWN)
    const entity3 = scene.world.createEntity(level => {
      const e = level.createEntity("minecraft:block_display")
      e.setPos(4, 2, 4)
      e.mergeNbt({"block_state":{"Name":"mekanism:basic_fluid_tank","Properties":{"active":"false"}}})
      return e
    })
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
    g.frame([7,2,4], "white", 44)
    g.control(30, [7.5,3.15,4.5], "down").rightClick().withItem(Item.of("minecraft:bucket"))
    g.frame([4,2,4], "white", 38)
    scene.idle(26)
    g.show([4,1,7,4,2,7], Facing.EAST)
    scene.idle(14)
    g.frame([4,2,7], "blue", 44)
    g.control(36, [4.5,3.15,7.5], "down").withItem(Item.of("minecraft:lava_bucket"))
    g.arrow([4.5,3.2,7.5], [4.5,3.2,4.5], "blue", 44)
    scene.idle(26)
    scene.idle(98)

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
    g.frame([1,2,4], "blue", 89)
    g.control(36, [1.5,3.15,4.5], "down").withItem(Item.of("minecraft:lava_bucket"))
    g.arrow([4.5,3.2,4.5], [1.5,3.2,4.5], "blue", 89)
    scene.idle(9)
    g.done([1,2,4])
    g.frame([1,2,4], "good", 54)
    scene.idle(172)
    scene.markAsFinished()
  })
})

// PONDERER_BRIDGE_ID trailblazer:machines/mekanism/basic_fluid_tank
// PONDERER_BRIDGE_JSON_BASE64 eyJpZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL21la2FuaXNtL2Jhc2ljX2ZsdWlkX3RhbmsiLCJpbnRlcm5hbElkIjoidHJhaWxibGF6ZXI6bWFjaGluZXMvbWVrYW5pc20vYmFzaWNfZmx1aWRfdGFuayIsImZvcm1hdFZlcnNpb24iOjEsImVkaXRhYmxlIjp0cnVlLCJ0aXRsZSI6eyJ6aF9jbiI6IuWfuuehgOa1geS9k+WCqOe9kCIsImVuX3VzIjoiQmFzaWMgRmx1aWQgVGFuayJ9LCJpdGVtcyI6WyJtZWthbmlzbTpiYXNpY19mbHVpZF90YW5rIl0sInN0cnVjdHVyZXMiOlsidHJhaWxibGF6ZXI6bWFjaGluZXMvbWVrYW5pc20vYmFzaWNfZmx1aWRfdGFuayJdLCJ0YWdzIjpbXSwic2NlbmVzIjpbeyJpZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL21la2FuaXNtL2Jhc2ljX2ZsdWlkX3RhbmsiLCJ0aXRsZSI6eyJ6aF9jbiI6IuWfuuehgOa1geS9k+WCqOe9kCIsImVuX3VzIjoiQmFzaWMgRmx1aWQgVGFuayJ9LCJzdGVwcyI6W3sidHlwZSI6InNob3dfc3RydWN0dXJlIiwiaWQiOiJpbnRyb18wMDEiLCJzdHJ1Y3R1cmUiOiJ0cmFpbGJsYXplcjptYWNoaW5lcy9tZWthbmlzbS9iYXNpY19mbHVpZF90YW5rIiwic2NhbGUiOjAuNzA2LCJibG9ja1BvcyI6WzAsMCwwXSwiYmxvY2tQb3MyIjpbOCwwLDhdLCJwYXJhbWV0ZXJzIjp7InNpemUiOjksIm9mZnNldFkiOi0wLjJ9fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJpbnRyb18wMDIiLCJkdXJhdGlvbiI6MTZ9LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6ImludHJvXzAwMyIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNCwxLDRdLCJibG9ja1BvczIiOls0LDEsNF19LHsidHlwZSI6ImNyZWF0ZV9lbnRpdHkiLCJpZCI6ImludHJvXzAwNCIsImVudGl0eSI6Im1pbmVjcmFmdDpibG9ja19kaXNwbGF5IiwicG9zIjpbNCwyLDRdLCJsaW5rSWQiOiJzaGVsbCIsIm5idCI6IntcImJsb2NrX3N0YXRlXCI6e1wiTmFtZVwiOlwibWVrYW5pc206YmFzaWNfZmx1aWRfdGFua1wiLFwiUHJvcGVydGllc1wiOntcImFjdGl2ZVwiOlwiZmFsc2VcIn19fSJ9LHsidHlwZSI6ImlkbGUiLCJpZCI6ImludHJvXzAwNSIsImR1cmF0aW9uIjoxOX0seyJ0eXBlIjoidGV4dCIsImlkIjoib25lIiwidGV4dCI6eyJ6aF9jbiI6Iui/meS4gOermeaYr+WfuuehgOa1geS9k+WCqOe9kOOAgiIsImVuX3VzIjoiVGhpcyBzdGF0aW9uIGlzIHRoZSBCYXNpYyBGbHVpZCBUYW5rLiJ9LCJkdXJhdGlvbiI6MTA3LCJjb2xvciI6IndoaXRlIiwicGxhY2VOZWFyVGFyZ2V0Ijp0cnVlLCJhdHRhY2hLZXlGcmFtZSI6dHJ1ZSwicG9pbnQiOls0LjUsMi44LDQuNV19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJvbmVfMDA3IiwiY29sb3IiOiJ3aGl0ZSIsImR1cmF0aW9uIjo3MiwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzQsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoib25lXzAwOCIsImR1cmF0aW9uIjozOX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoib25lXzAwOSIsImRpcmVjdGlvbiI6Indlc3QiLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbMSwxLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJvbmVfMDEwIiwiY29sb3IiOiJvdXRwdXQiLCJkdXJhdGlvbiI6NDEsImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6Im9uZV8wMTEiLCJkdXJhdGlvbiI6MjZ9LHsidHlwZSI6InJvdGF0ZV9jYW1lcmFfeSIsImlkIjoib25lXzAxMiIsImRlZ3JlZXMiOjE0LCJkdXJhdGlvbiI6MjR9LHsidHlwZSI6ImlkbGUiLCJpZCI6Im9uZV8wMTMiLCJkdXJhdGlvbiI6MjB9LHsidHlwZSI6InRleHQiLCJpZCI6InR3byIsInRleHQiOnsiemhfY24iOiLnnIvlsqnmtYbmobblm77moIfovqjorqTmtYHkvZPjgILnvZDkvZPlj6rlsZXnpLrnqbrlo7PjgIIiLCJlbl91cyI6IlRoZSBMYXZhIEJ1Y2tldCBpY29uIGlkZW50aWZpZXMgdGhlIGZsdWlkLiBUaGUgdGFuayBzaGVsbCBzdGF5cyBlbXB0eS4ifSwiZHVyYXRpb24iOjE2NCwiY29sb3IiOiJpbnB1dCIsInBsYWNlTmVhclRhcmdldCI6dHJ1ZSwiYXR0YWNoS2V5RnJhbWUiOnRydWUsInBvaW50IjpbNC41LDIuOCw0LjVdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAxNSIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NTQsImJsb2NrUG9zIjpbNCwyLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InR3b18wMTYiLCJkaXJlY3Rpb24iOiJlYXN0IiwiZHVyYXRpb24iOjE1LCJlbnRyYW5jZUFuaW1hdGlvbiI6ImZhZGUiLCJibG9ja1BvcyI6WzcsMSw0XSwiYmxvY2tQb3MyIjpbNywyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDE3IiwiZHVyYXRpb24iOjE0fSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAxOCIsImNvbG9yIjoid2hpdGUiLCJkdXJhdGlvbiI6NDQsImJsb2NrUG9zIjpbNywyLDRdLCJibG9ja1BvczIiOls3LDIsNF19LHsidHlwZSI6InNob3dfY29udHJvbHMiLCJpZCI6InR3b18wMTkiLCJwb2ludCI6WzcuNSwzLjE1LDQuNV0sImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MzAsIml0ZW0iOiJtaW5lY3JhZnQ6YnVja2V0IiwiYWN0aW9uIjoicmlnaHQifSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAyMCIsImNvbG9yIjoid2hpdGUiLCJkdXJhdGlvbiI6MzgsImJsb2NrUG9zIjpbNCwyLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6InR3b18wMjEiLCJkdXJhdGlvbiI6MjZ9LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6InR3b18wMjIiLCJkaXJlY3Rpb24iOiJlYXN0IiwiZHVyYXRpb24iOjE1LCJlbnRyYW5jZUFuaW1hdGlvbiI6ImZhZGUiLCJibG9ja1BvcyI6WzQsMSw3XSwiYmxvY2tQb3MyIjpbNCwyLDddfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0d29fMDIzIiwiZHVyYXRpb24iOjE0fSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoidHdvXzAyNCIsImNvbG9yIjoiYmx1ZSIsImR1cmF0aW9uIjo0NCwiYmxvY2tQb3MiOls0LDIsN10sImJsb2NrUG9zMiI6WzQsMiw3XX0seyJ0eXBlIjoic2hvd19jb250cm9scyIsImlkIjoidHdvXzAyNSIsInBvaW50IjpbNC41LDMuMTUsNy41XSwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjozNiwiaXRlbSI6Im1pbmVjcmFmdDpsYXZhX2J1Y2tldCJ9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0d29fMDI2IiwiY29sb3IiOiJibHVlIiwiZHVyYXRpb24iOjQ0LCJibG9ja1BvcyI6WzQsMiw0XSwiYmxvY2tQb3MyIjpbNCwyLDddLCJwYXJhbWV0ZXJzIjp7ImZsb3ciOiJmbHVpZCIsInNvdXJjZSI6WzQuNSwzLjIsNy41XSwidGFyZ2V0IjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAyNyIsImR1cmF0aW9uIjoyNn0seyJ0eXBlIjoiaWRsZSIsImlkIjoidHdvXzAyOCIsImR1cmF0aW9uIjo5OH0seyJ0eXBlIjoidGV4dCIsImlkIjoidGhyZWUiLCJ0ZXh0Ijp7InpoX2NuIjoi5YiH5Yiw5qG25qih5byP5pS26ZuG5bKp5rWG77yM5YaN5Zyo5Y+R55S15py65peB5pS+5Ye644CC5qG25Zu+5qCH6KGo56S6572Q5YaF55qE5rWB5L2T44CCIiwiZW5fdXMiOiJTd2l0Y2ggdG8gYnVja2V0IG1vZGUuIFBpY2sgdXAgbGF2YSBhbmQgcGxhY2UgaXQgYmVzaWRlIHRoZSBnZW5lcmF0b3IuIFRoZSBpY29uIGlkZW50aWZpZXMgdGhlIGNvbnRlbnRzLiJ9LCJkdXJhdGlvbiI6MTg3LCJjb2xvciI6IndoaXRlIiwicGxhY2VOZWFyVGFyZ2V0Ijp0cnVlLCJhdHRhY2hLZXlGcmFtZSI6dHJ1ZSwicG9pbnQiOls0LjUsMi44LDQuNV19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJ0aHJlZV8wMzAiLCJjb2xvciI6IndoaXRlIiwiZHVyYXRpb24iOjgzLCJibG9ja1BvcyI6WzQsMiw0XSwiYmxvY2tQb3MyIjpbNCwyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJ0aHJlZV8wMzEiLCJkdXJhdGlvbiI6MTN9LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzAzMiIsImR1cmF0aW9uIjoxODZ9LHsidHlwZSI6InJvdGF0ZV9jYW1lcmFfeSIsImlkIjoidGhyZWVfMDMzIiwiZGVncmVlcyI6LTE0LCJkdXJhdGlvbiI6MjR9LHsidHlwZSI6ImlkbGUiLCJpZCI6InRocmVlXzAzNCIsImR1cmF0aW9uIjoyOH0seyJ0eXBlIjoidGV4dCIsImlkIjoiZm91ciIsInRleHQiOnsiemhfY24iOiLmiorlsqnmtYbpgIHliLDng63lipvlj5HnlLXmnLrml4HvvIznu6fnu63mo4Dmn6Xlj5HnlLXmnaHku7bjgIIiLCJlbl91cyI6Ik1vdmUgdGhlIGxhdmEgYmVzaWRlIGEgSGVhdCBHZW5lcmF0b3IgYW5kIGNoZWNrIHRoZSBjb25kaXRpb25zIGZvciBwb3dlciBnZW5lcmF0aW9uLiJ9LCJkdXJhdGlvbiI6MTcyLCJjb2xvciI6Im91dHB1dCIsInBsYWNlTmVhclRhcmdldCI6dHJ1ZSwiYXR0YWNoS2V5RnJhbWUiOnRydWUsInBvaW50IjpbMS41LDIuOCw0LjVdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJmb3VyXzAzNiIsImR1cmF0aW9uIjoxN30seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6ImZvdXJfMDM3IiwiY29sb3IiOiJibHVlIiwiZHVyYXRpb24iOjg5LCJibG9ja1BvcyI6WzEsMiw0XSwiYmxvY2tQb3MyIjpbMSwyLDRdfSx7InR5cGUiOiJzaG93X2NvbnRyb2xzIiwiaWQiOiJmb3VyXzAzOCIsInBvaW50IjpbMS41LDMuMTUsNC41XSwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjozNiwiaXRlbSI6Im1pbmVjcmFmdDpsYXZhX2J1Y2tldCJ9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJmb3VyXzAzOSIsImNvbG9yIjoiYmx1ZSIsImR1cmF0aW9uIjo4OSwiYmxvY2tQb3MiOlsxLDIsNF0sImJsb2NrUG9zMiI6WzQsMiw0XSwicGFyYW1ldGVycyI6eyJmbG93IjoiZmx1aWQiLCJzb3VyY2UiOls0LjUsMy4yLDQuNV0sInRhcmdldCI6WzEuNSwzLjIsNC41XX19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImZvdXJfMDQwIiwiZHVyYXRpb24iOjl9LHsidHlwZSI6ImluZGljYXRlX3N1Y2Nlc3MiLCJpZCI6ImZvdXJfMDQxIiwiYmxvY2tQb3MiOlsxLDIsNF19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJmb3VyXzA0MiIsImNvbG9yIjoiZ3JlZW4iLCJkdXJhdGlvbiI6NTQsImJsb2NrUG9zIjpbMSwyLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImZvdXJfMDQzIiwiZHVyYXRpb24iOjE3Mn1dfV19
