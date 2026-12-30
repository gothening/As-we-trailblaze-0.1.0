// priority: -416
// rocket_fuel_liquid | kubejs:rotary/rocket_fuel
// Generated with tools/ponder. Edit the Ponderer scene and import its bridge before rebuilding.
Ponder.registry(event => {
  const id = "trailblazer:machines/mekanism/rotary_condensentrator_rocket_fuel_liquid"
  if (!Item.exists("mekanism:rotary_condensentrator")) return
  const entries = ["mekanism:rotary_condensentrator"].filter(item => Item.exists(item))
  event.create(entries).scene(id, "Condensing Rocket Fuel", id, (scene, util) => {
    const g = awtMachineGuide(scene, "trailblazer.ponder.machines/mekanism/rotary_condensentrator_rocket_fuel_liquid.", 9, 0.706, -0.2, [-67,37,97], 3)
    g.show([4,1,4,4,2,4], Facing.DOWN)
    g.links([[4,1,4]])
    scene.idle(19)

    scene.addKeyframe()
    g.text("a", [4.0,2.0,4.0], 84)
    g.frame([4,2,4], "white", 72)
    scene.idle(39)
    g.show([1,1,4,1,2,4], Facing.WEST)
    g.show([2,2,4,3,2,4], Facing.WEST)
    g.links([[2,2,4],[3,2,4]])
    g.frame([1,2,4], "out", 41)
    scene.idle(26)
    g.turn(14, 0, 24)
    scene.idle(24)
    g.show([4,1,5,4,1,7], Facing.DOWN)
    g.links([[4,1,5],[4,1,6]])
    scene.idle(14)
    g.arrow([4.5,2.2,7.5], [4.5,3.2,4.5], "power", 47)
    scene.idle(21)

    scene.addKeyframe()
    g.text("b", [4.0,2.0,4.0], 182)
    g.frame([4,2,4], "feed", 54)
    g.show([7,1,4,7,2,4], Facing.EAST)
    g.show([5,2,4,6,2,4], Facing.EAST)
    g.links([[5,2,4],[6,2,4]])
    scene.idle(14)
    g.frame([7,2,4], "water", 44)
    g.arrow([7.5,3.2,4.5], [4.5,3.2,4.5], "water", 44)
    scene.idle(26)
    scene.idle(156)
    g.turn(-14, 0, 24)
    scene.idle(24)

    scene.addKeyframe()
    g.text("c", [1.0,2.0,4.0], 148)
    scene.idle(17)
    g.frame([1,2,4], "blue", 89)
    g.control(30, [1.5,3.15,4.5], "down").withItem(Item.of("enderio:rocket_fuel_bucket"))
    g.arrow([4.5,3.2,4.5], [1.5,3.2,4.5], "blue", 89)
    scene.idle(9)
    scene.idle(31)
    g.control(49, [1.5,3.15,4.5], "down").withItem(Item.of("enderio:rocket_fuel_bucket"))
    g.done([1,2,4])
    g.frame([1,2,4], "good", 54)
    scene.idle(117)
    scene.markAsFinished()
  })
})

// PONDERER_BRIDGE_ID trailblazer:machines/mekanism/rotary_condensentrator_rocket_fuel_liquid
// PONDERER_BRIDGE_JSON_BASE64 eyJpZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL21la2FuaXNtL3JvdGFyeV9jb25kZW5zZW50cmF0b3Jfcm9ja2V0X2Z1ZWxfbGlxdWlkIiwiaW50ZXJuYWxJZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL21la2FuaXNtL3JvdGFyeV9jb25kZW5zZW50cmF0b3Jfcm9ja2V0X2Z1ZWxfbGlxdWlkIiwiZm9ybWF0VmVyc2lvbiI6MSwiZWRpdGFibGUiOnRydWUsInRpdGxlIjp7InpoX2NuIjoi5Ya35Yed54Gr566t54eD5paZIiwiZW5fdXMiOiJDb25kZW5zaW5nIFJvY2tldCBGdWVsIn0sIml0ZW1zIjpbIm1la2FuaXNtOnJvdGFyeV9jb25kZW5zZW50cmF0b3IiXSwic3RydWN0dXJlcyI6WyJ0cmFpbGJsYXplcjptYWNoaW5lcy9tZWthbmlzbS9yb3RhcnlfY29uZGVuc2VudHJhdG9yX3JvY2tldF9mdWVsX2xpcXVpZCJdLCJ0YWdzIjpbXSwic2NlbmVzIjpbeyJpZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL21la2FuaXNtL3JvdGFyeV9jb25kZW5zZW50cmF0b3Jfcm9ja2V0X2Z1ZWxfbGlxdWlkIiwidGl0bGUiOnsiemhfY24iOiLlhrflh53ngavnrq3nh4PmlpkiLCJlbl91cyI6IkNvbmRlbnNpbmcgUm9ja2V0IEZ1ZWwifSwic3RlcHMiOlt7InR5cGUiOiJzaG93X3N0cnVjdHVyZSIsImlkIjoiaW50cm9fMDAxIiwic3RydWN0dXJlIjoidHJhaWxibGF6ZXI6bWFjaGluZXMvbWVrYW5pc20vcm90YXJ5X2NvbmRlbnNlbnRyYXRvcl9yb2NrZXRfZnVlbF9saXF1aWQiLCJzY2FsZSI6MC43MDYsImJsb2NrUG9zIjpbMCwwLDBdLCJibG9ja1BvczIiOls4LDAsOF0sInBhcmFtZXRlcnMiOnsic2l6ZSI6OSwib2Zmc2V0WSI6LTAuMn19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImludHJvXzAwMiIsImR1cmF0aW9uIjoxNn0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoiaW50cm9fMDAzIiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls0LDEsNF0sImJsb2NrUG9zMiI6WzQsMiw0XSwicGFyYW1ldGVycyI6eyJyZW5kZXJDb25uZWN0aW9ucyI6W1s0LDEsNF1dfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiaW50cm9fMDA0IiwiZHVyYXRpb24iOjE5fSx7InR5cGUiOiJ0ZXh0IiwiaWQiOiJhIiwidGV4dCI6eyJ6aF9jbiI6IuWGt+WHneeBq+eureeHg+aWmSIsImVuX3VzIjoiQ29uZGVuc2luZyBSb2NrZXQgRnVlbCJ9LCJkdXJhdGlvbiI6ODQsImNvbG9yIjoid2hpdGUiLCJwbGFjZU5lYXJUYXJnZXQiOnRydWUsImF0dGFjaEtleUZyYW1lIjp0cnVlLCJwb2ludCI6WzQuNSwyLjgsNC41XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6ImFfMDA2IiwiY29sb3IiOiJ3aGl0ZSIsImR1cmF0aW9uIjo3MiwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzQsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiYV8wMDciLCJkdXJhdGlvbiI6Mzl9LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6ImFfMDA4IiwiZGlyZWN0aW9uIjoid2VzdCIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOlsxLDEsNF0sImJsb2NrUG9zMiI6WzEsMiw0XX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoiYV8wMDkiLCJkaXJlY3Rpb24iOiJ3ZXN0IiwiZHVyYXRpb24iOjE1LCJlbnRyYW5jZUFuaW1hdGlvbiI6ImZhZGUiLCJibG9ja1BvcyI6WzIsMiw0XSwiYmxvY2tQb3MyIjpbMywyLDRdLCJwYXJhbWV0ZXJzIjp7InJlbmRlckNvbm5lY3Rpb25zIjpbWzIsMiw0XSxbMywyLDRdXX19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJhXzAxMCIsImNvbG9yIjoib3V0cHV0IiwiZHVyYXRpb24iOjQxLCJibG9ja1BvcyI6WzEsMiw0XSwiYmxvY2tQb3MyIjpbMSwyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJhXzAxMSIsImR1cmF0aW9uIjoyNn0seyJ0eXBlIjoicm90YXRlX2NhbWVyYV95IiwiaWQiOiJhXzAxMiIsImRlZ3JlZXMiOjE0LCJkdXJhdGlvbiI6MjR9LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6ImFfMDEzIiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls0LDEsNV0sImJsb2NrUG9zMiI6WzQsMSw3XSwicGFyYW1ldGVycyI6eyJyZW5kZXJDb25uZWN0aW9ucyI6W1s0LDEsNV0sWzQsMSw2XV19fSx7InR5cGUiOiJpZGxlIiwiaWQiOiJhXzAxNCIsImR1cmF0aW9uIjoxNH0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6ImFfMDE1IiwiY29sb3IiOiJmYXN0IiwiZHVyYXRpb24iOjQ3LCJibG9ja1BvcyI6WzQsMSw0XSwiYmxvY2tQb3MyIjpbNCwyLDddLCJwYXJhbWV0ZXJzIjp7ImZsb3ciOiJwb3dlciIsInNvdXJjZSI6WzQuNSwyLjIsNy41XSwidGFyZ2V0IjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiYV8wMTYiLCJkdXJhdGlvbiI6MjF9LHsidHlwZSI6InRleHQiLCJpZCI6ImIiLCJ0ZXh0Ijp7InpoX2NuIjoi5LuO5YyW5a2m54GM5rOo5Zmo5byV5YWl54Gr566t54eD5paZ5YyW5a2m5ZOB77yM5YiH5o2i5Yiw5Ya35Yed44CCIiwiZW5fdXMiOiJTdXBwbHkgUm9ja2V0IEZ1ZWwgZnJvbSB0aGUgQ2hlbWljYWwgSW5mdXNlciBhbmQgc2VsZWN0IGNvbmRlbnNpbmcuIn0sImR1cmF0aW9uIjoxODIsImNvbG9yIjoiaW5wdXQiLCJwbGFjZU5lYXJUYXJnZXQiOnRydWUsImF0dGFjaEtleUZyYW1lIjp0cnVlLCJwb2ludCI6WzQuNSwyLjgsNC41XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6ImJfMDE4IiwiY29sb3IiOiJpbnB1dCIsImR1cmF0aW9uIjo1NCwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzQsMiw0XX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoiYl8wMTkiLCJkaXJlY3Rpb24iOiJlYXN0IiwiZHVyYXRpb24iOjE1LCJlbnRyYW5jZUFuaW1hdGlvbiI6ImZhZGUiLCJibG9ja1BvcyI6WzcsMSw0XSwiYmxvY2tQb3MyIjpbNywyLDRdfSx7InR5cGUiOiJzaG93X3NlY3Rpb25fYW5kX21lcmdlIiwiaWQiOiJiXzAyMCIsImRpcmVjdGlvbiI6ImVhc3QiLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNSwyLDRdLCJibG9ja1BvczIiOls2LDIsNF0sInBhcmFtZXRlcnMiOnsicmVuZGVyQ29ubmVjdGlvbnMiOltbNSwyLDRdLFs2LDIsNF1dfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiYl8wMjEiLCJkdXJhdGlvbiI6MTR9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJiXzAyMiIsImNvbG9yIjoibWVkaXVtIiwiZHVyYXRpb24iOjQ0LCJibG9ja1BvcyI6WzcsMiw0XSwiYmxvY2tQb3MyIjpbNywyLDRdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoiYl8wMjMiLCJjb2xvciI6Im1lZGl1bSIsImR1cmF0aW9uIjo0NCwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzcsMiw0XSwicGFyYW1ldGVycyI6eyJmbG93IjoiY2hlbSIsInNvdXJjZSI6WzcuNSwzLjIsNC41XSwidGFyZ2V0IjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiYl8wMjQiLCJkdXJhdGlvbiI6MjZ9LHsidHlwZSI6ImlkbGUiLCJpZCI6ImJfMDI1IiwiZHVyYXRpb24iOjE1Nn0seyJ0eXBlIjoicm90YXRlX2NhbWVyYV95IiwiaWQiOiJiXzAyNiIsImRlZ3JlZXMiOi0xNCwiZHVyYXRpb24iOjI0fSx7InR5cGUiOiJ0ZXh0IiwiaWQiOiJjIiwidGV4dCI6eyJ6aF9jbiI6IueOsOWcqOWPr+S7peS7jua2suS9k+err+ijheahtuOAgiIsImVuX3VzIjoiRmlsbCBhIGJ1Y2tldCBhdCB0aGUgZmx1aWQgb3V0cHV0LiJ9LCJkdXJhdGlvbiI6MTQ4LCJjb2xvciI6Im91dHB1dCIsInBsYWNlTmVhclRhcmdldCI6dHJ1ZSwiYXR0YWNoS2V5RnJhbWUiOnRydWUsInBvaW50IjpbMS41LDIuOCw0LjVdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJjXzAyOCIsImR1cmF0aW9uIjoxN30seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6ImNfMDI5IiwiY29sb3IiOiJibHVlIiwiZHVyYXRpb24iOjg5LCJibG9ja1BvcyI6WzEsMiw0XSwiYmxvY2tQb3MyIjpbMSwyLDRdfSx7InR5cGUiOiJzaG93X2NvbnRyb2xzIiwiaWQiOiJjXzAzMCIsInBvaW50IjpbMS41LDMuMTUsNC41XSwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjozMCwiaXRlbSI6ImVuZGVyaW86cm9ja2V0X2Z1ZWxfYnVja2V0In0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6ImNfMDMxIiwiY29sb3IiOiJibHVlIiwiZHVyYXRpb24iOjg5LCJibG9ja1BvcyI6WzEsMiw0XSwiYmxvY2tQb3MyIjpbNCwyLDRdLCJwYXJhbWV0ZXJzIjp7ImZsb3ciOiJmbHVpZCIsInNvdXJjZSI6WzQuNSwzLjIsNC41XSwidGFyZ2V0IjpbMS41LDMuMiw0LjVdfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiY18wMzIiLCJkdXJhdGlvbiI6OX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiY18wMzMiLCJkdXJhdGlvbiI6MzF9LHsidHlwZSI6InNob3dfY29udHJvbHMiLCJpZCI6ImNfMDM0IiwicG9pbnQiOlsxLjUsMy4xNSw0LjVdLCJkaXJlY3Rpb24iOiJkb3duIiwiZHVyYXRpb24iOjQ5LCJpdGVtIjoiZW5kZXJpbzpyb2NrZXRfZnVlbF9idWNrZXQifSx7InR5cGUiOiJpbmRpY2F0ZV9zdWNjZXNzIiwiaWQiOiJjXzAzNSIsImJsb2NrUG9zIjpbMSwyLDRdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoiY18wMzYiLCJjb2xvciI6ImdyZWVuIiwiZHVyYXRpb24iOjU0LCJibG9ja1BvcyI6WzEsMiw0XSwiYmxvY2tQb3MyIjpbMSwyLDRdfSx7InR5cGUiOiJpZGxlIiwiaWQiOiJjXzAzNyIsImR1cmF0aW9uIjoxMTd9XX1dfQ==
