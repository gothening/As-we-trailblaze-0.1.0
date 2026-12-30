// priority: -374
// fusion_fuel | mekanismgenerators:chemical_infusing/fusion_fuel
// Generated with tools/ponder. Edit the Ponderer scene and import its bridge before rebuilding.
Ponder.registry(event => {
  const id = "trailblazer:machines/mekanism/chemical_infuser_fusion_fuel"
  if (!Item.exists("mekanism:chemical_infuser")) return
  const entries = ["mekanism:chemical_infuser"].filter(item => Item.exists(item))
  event.create(entries).scene(id, "D-T Fuel", id, (scene, util) => {
    const g = awtMachineGuide(scene, "trailblazer.ponder.machines/mekanism/chemical_infuser_fusion_fuel.", 9, 0.706, -0.2, [-80,37,97], 3)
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
    g.show([4,2,5,4,2,7], Facing.EAST)
    g.links([[4,2,5],[4,2,6]])
    scene.idle(14)
    g.frame([4,2,7], "water", 44)
    g.arrow([4.5,3.2,7.5], [4.5,3.2,4.5], "water", 44)
    scene.idle(26)
    scene.idle(116)
    g.turn(-14, 0, 24)
    scene.idle(24)

    scene.addKeyframe()
    g.text("c", [1.0,2.0,4.0], 148)
    scene.idle(17)
    g.frame([1,2,4], "water", 89)
    g.arrow([4.5,3.2,4.5], [1.5,3.2,4.5], "water", 89)
    scene.idle(9)
    g.done([1,2,4])
    g.frame([1,2,4], "good", 54)
    scene.idle(148)
    scene.markAsFinished()
  })
})

// PONDERER_BRIDGE_ID trailblazer:machines/mekanism/chemical_infuser_fusion_fuel
// PONDERER_BRIDGE_JSON_BASE64 eyJpZCI6InRyYWlsYmxhemVyOm1hY2hpbmVzL21la2FuaXNtL2NoZW1pY2FsX2luZnVzZXJfZnVzaW9uX2Z1ZWwiLCJpbnRlcm5hbElkIjoidHJhaWxibGF6ZXI6bWFjaGluZXMvbWVrYW5pc20vY2hlbWljYWxfaW5mdXNlcl9mdXNpb25fZnVlbCIsImZvcm1hdFZlcnNpb24iOjEsImVkaXRhYmxlIjp0cnVlLCJ0aXRsZSI6eyJ6aF9jbiI6IuawmOawmuiBmuWPmOeHg+aWmSIsImVuX3VzIjoiRC1UIEZ1ZWwifSwiaXRlbXMiOlsibWVrYW5pc206Y2hlbWljYWxfaW5mdXNlciJdLCJzdHJ1Y3R1cmVzIjpbInRyYWlsYmxhemVyOm1hY2hpbmVzL21la2FuaXNtL2NoZW1pY2FsX2luZnVzZXJfZnVzaW9uX2Z1ZWwiXSwidGFncyI6W10sInNjZW5lcyI6W3siaWQiOiJ0cmFpbGJsYXplcjptYWNoaW5lcy9tZWthbmlzbS9jaGVtaWNhbF9pbmZ1c2VyX2Z1c2lvbl9mdWVsIiwidGl0bGUiOnsiemhfY24iOiLmsJjmsJrogZrlj5jnh4PmlpkiLCJlbl91cyI6IkQtVCBGdWVsIn0sInN0ZXBzIjpbeyJ0eXBlIjoic2hvd19zdHJ1Y3R1cmUiLCJpZCI6ImludHJvXzAwMSIsInN0cnVjdHVyZSI6InRyYWlsYmxhemVyOm1hY2hpbmVzL21la2FuaXNtL2NoZW1pY2FsX2luZnVzZXJfZnVzaW9uX2Z1ZWwiLCJzY2FsZSI6MC43MDYsImJsb2NrUG9zIjpbMCwwLDBdLCJibG9ja1BvczIiOls4LDAsOF0sInBhcmFtZXRlcnMiOnsic2l6ZSI6OSwib2Zmc2V0WSI6LTAuMn19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImludHJvXzAwMiIsImR1cmF0aW9uIjoxNn0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoiaW50cm9fMDAzIiwiZGlyZWN0aW9uIjoiZG93biIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls0LDEsNF0sImJsb2NrUG9zMiI6WzQsMiw0XSwicGFyYW1ldGVycyI6eyJyZW5kZXJDb25uZWN0aW9ucyI6W1s0LDEsNF1dfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiaW50cm9fMDA0IiwiZHVyYXRpb24iOjE5fSx7InR5cGUiOiJ0ZXh0IiwiaWQiOiJhIiwidGV4dCI6eyJ6aF9jbiI6IuawmOawmuiBmuWPmOeHg+aWmSIsImVuX3VzIjoiRC1UIEZ1ZWwifSwiZHVyYXRpb24iOjg0LCJjb2xvciI6IndoaXRlIiwicGxhY2VOZWFyVGFyZ2V0Ijp0cnVlLCJhdHRhY2hLZXlGcmFtZSI6dHJ1ZSwicG9pbnQiOls0LjUsMi44LDQuNV19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJhXzAwNiIsImNvbG9yIjoid2hpdGUiLCJkdXJhdGlvbiI6NzIsImJsb2NrUG9zIjpbNCwyLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImFfMDA3IiwiZHVyYXRpb24iOjM5fSx7InR5cGUiOiJzaG93X3NlY3Rpb25fYW5kX21lcmdlIiwiaWQiOiJhXzAwOCIsImRpcmVjdGlvbiI6Indlc3QiLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbMSwxLDRdLCJibG9ja1BvczIiOlsxLDIsNF19LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6ImFfMDA5IiwiZGlyZWN0aW9uIjoid2VzdCIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOlsyLDIsNF0sImJsb2NrUG9zMiI6WzMsMiw0XSwicGFyYW1ldGVycyI6eyJyZW5kZXJDb25uZWN0aW9ucyI6W1syLDIsNF0sWzMsMiw0XV19fSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoiYV8wMTAiLCJjb2xvciI6Im91dHB1dCIsImR1cmF0aW9uIjo0MSwiYmxvY2tQb3MiOlsxLDIsNF0sImJsb2NrUG9zMiI6WzEsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiYV8wMTEiLCJkdXJhdGlvbiI6MjZ9LHsidHlwZSI6InJvdGF0ZV9jYW1lcmFfeSIsImlkIjoiYV8wMTIiLCJkZWdyZWVzIjoxNCwiZHVyYXRpb24iOjI0fSx7InR5cGUiOiJzaG93X3NlY3Rpb25fYW5kX21lcmdlIiwiaWQiOiJhXzAxMyIsImRpcmVjdGlvbiI6ImRvd24iLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNCwxLDVdLCJibG9ja1BvczIiOls0LDEsN10sInBhcmFtZXRlcnMiOnsicmVuZGVyQ29ubmVjdGlvbnMiOltbNCwxLDVdLFs0LDEsNl1dfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiYV8wMTQiLCJkdXJhdGlvbiI6MTR9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJhXzAxNSIsImNvbG9yIjoiZmFzdCIsImR1cmF0aW9uIjo0NywiYmxvY2tQb3MiOls0LDEsNF0sImJsb2NrUG9zMiI6WzQsMiw3XSwicGFyYW1ldGVycyI6eyJmbG93IjoicG93ZXIiLCJzb3VyY2UiOls0LjUsMi4yLDcuNV0sInRhcmdldCI6WzQuNSwzLjIsNC41XX19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImFfMDE2IiwiZHVyYXRpb24iOjIxfSx7InR5cGUiOiJ0ZXh0IiwiaWQiOiJiIiwidGV4dCI6eyJ6aF9jbiI6IumHjeawtOeUteino+WPluW+l+awmO+8jOmUgua0u+WMluWPluW+l+awmuOAguS4pOiAheWIhuWIq+aOpeWFpeOAgiIsImVuX3VzIjoiU3VwcGx5IGRldXRlcml1bSBmcm9tIGhlYXZ5IHdhdGVyIGFuZCB0cml0aXVtIGZyb20gbGl0aGl1bSBhY3RpdmF0aW9uLiJ9LCJkdXJhdGlvbiI6MTgyLCJjb2xvciI6ImlucHV0IiwicGxhY2VOZWFyVGFyZ2V0Ijp0cnVlLCJhdHRhY2hLZXlGcmFtZSI6dHJ1ZSwicG9pbnQiOls0LjUsMi44LDQuNV19LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJiXzAxOCIsImNvbG9yIjoiaW5wdXQiLCJkdXJhdGlvbiI6NTQsImJsb2NrUG9zIjpbNCwyLDRdLCJibG9ja1BvczIiOls0LDIsNF19LHsidHlwZSI6InNob3dfc2VjdGlvbl9hbmRfbWVyZ2UiLCJpZCI6ImJfMDE5IiwiZGlyZWN0aW9uIjoiZWFzdCIsImR1cmF0aW9uIjoxNSwiZW50cmFuY2VBbmltYXRpb24iOiJmYWRlIiwiYmxvY2tQb3MiOls3LDEsNF0sImJsb2NrUG9zMiI6WzcsMiw0XX0seyJ0eXBlIjoic2hvd19zZWN0aW9uX2FuZF9tZXJnZSIsImlkIjoiYl8wMjAiLCJkaXJlY3Rpb24iOiJlYXN0IiwiZHVyYXRpb24iOjE1LCJlbnRyYW5jZUFuaW1hdGlvbiI6ImZhZGUiLCJibG9ja1BvcyI6WzUsMiw0XSwiYmxvY2tQb3MyIjpbNiwyLDRdLCJwYXJhbWV0ZXJzIjp7InJlbmRlckNvbm5lY3Rpb25zIjpbWzUsMiw0XSxbNiwyLDRdXX19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImJfMDIxIiwiZHVyYXRpb24iOjE0fSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoiYl8wMjIiLCJjb2xvciI6Im1lZGl1bSIsImR1cmF0aW9uIjo0NCwiYmxvY2tQb3MiOls3LDIsNF0sImJsb2NrUG9zMiI6WzcsMiw0XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6ImJfMDIzIiwiY29sb3IiOiJtZWRpdW0iLCJkdXJhdGlvbiI6NDQsImJsb2NrUG9zIjpbNCwyLDRdLCJibG9ja1BvczIiOls3LDIsNF0sInBhcmFtZXRlcnMiOnsiZmxvdyI6ImNoZW0iLCJzb3VyY2UiOls3LjUsMy4yLDQuNV0sInRhcmdldCI6WzQuNSwzLjIsNC41XX19LHsidHlwZSI6ImlkbGUiLCJpZCI6ImJfMDI0IiwiZHVyYXRpb24iOjI2fSx7InR5cGUiOiJzaG93X3NlY3Rpb25fYW5kX21lcmdlIiwiaWQiOiJiXzAyNSIsImRpcmVjdGlvbiI6ImVhc3QiLCJkdXJhdGlvbiI6MTUsImVudHJhbmNlQW5pbWF0aW9uIjoiZmFkZSIsImJsb2NrUG9zIjpbNCwyLDVdLCJibG9ja1BvczIiOls0LDIsN10sInBhcmFtZXRlcnMiOnsicmVuZGVyQ29ubmVjdGlvbnMiOltbNCwyLDVdLFs0LDIsNl1dfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiYl8wMjYiLCJkdXJhdGlvbiI6MTR9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJiXzAyNyIsImNvbG9yIjoibWVkaXVtIiwiZHVyYXRpb24iOjQ0LCJibG9ja1BvcyI6WzQsMiw3XSwiYmxvY2tQb3MyIjpbNCwyLDddfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoiYl8wMjgiLCJjb2xvciI6Im1lZGl1bSIsImR1cmF0aW9uIjo0NCwiYmxvY2tQb3MiOls0LDIsNF0sImJsb2NrUG9zMiI6WzQsMiw3XSwicGFyYW1ldGVycyI6eyJmbG93IjoiY2hlbSIsInNvdXJjZSI6WzQuNSwzLjIsNy41XSwidGFyZ2V0IjpbNC41LDMuMiw0LjVdfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiYl8wMjkiLCJkdXJhdGlvbiI6MjZ9LHsidHlwZSI6ImlkbGUiLCJpZCI6ImJfMDMwIiwiZHVyYXRpb24iOjExNn0seyJ0eXBlIjoicm90YXRlX2NhbWVyYV95IiwiaWQiOiJiXzAzMSIsImRlZ3JlZXMiOi0xNCwiZHVyYXRpb24iOjI0fSx7InR5cGUiOiJ0ZXh0IiwiaWQiOiJjIiwidGV4dCI6eyJ6aF9jbiI6IuaKiuawmOawmueHg+aWmemAgeWQkeiBmuWPmOWPjeW6lOWghuerr+WPo+OAgiIsImVuX3VzIjoiU2VuZCBELVQgRnVlbCB0byB0aGUgZnVzaW9uIHJlYWN0b3IgcG9ydC4ifSwiZHVyYXRpb24iOjE0OCwiY29sb3IiOiJvdXRwdXQiLCJwbGFjZU5lYXJUYXJnZXQiOnRydWUsImF0dGFjaEtleUZyYW1lIjp0cnVlLCJwb2ludCI6WzEuNSwyLjgsNC41XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiY18wMzMiLCJkdXJhdGlvbiI6MTd9LHsidHlwZSI6ImhpZ2hsaWdodF9zZWN0aW9uIiwiaWQiOiJjXzAzNCIsImNvbG9yIjoibWVkaXVtIiwiZHVyYXRpb24iOjg5LCJibG9ja1BvcyI6WzEsMiw0XSwiYmxvY2tQb3MyIjpbMSwyLDRdfSx7InR5cGUiOiJoaWdobGlnaHRfc2VjdGlvbiIsImlkIjoiY18wMzUiLCJjb2xvciI6Im1lZGl1bSIsImR1cmF0aW9uIjo4OSwiYmxvY2tQb3MiOlsxLDIsNF0sImJsb2NrUG9zMiI6WzQsMiw0XSwicGFyYW1ldGVycyI6eyJmbG93IjoiY2hlbSIsInNvdXJjZSI6WzQuNSwzLjIsNC41XSwidGFyZ2V0IjpbMS41LDMuMiw0LjVdfX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiY18wMzYiLCJkdXJhdGlvbiI6OX0seyJ0eXBlIjoiaW5kaWNhdGVfc3VjY2VzcyIsImlkIjoiY18wMzciLCJibG9ja1BvcyI6WzEsMiw0XX0seyJ0eXBlIjoiaGlnaGxpZ2h0X3NlY3Rpb24iLCJpZCI6ImNfMDM4IiwiY29sb3IiOiJncmVlbiIsImR1cmF0aW9uIjo1NCwiYmxvY2tQb3MiOlsxLDIsNF0sImJsb2NrUG9zMiI6WzEsMiw0XX0seyJ0eXBlIjoiaWRsZSIsImlkIjoiY18wMzkiLCJkdXJhdGlvbiI6MTQ4fV19XX0=
