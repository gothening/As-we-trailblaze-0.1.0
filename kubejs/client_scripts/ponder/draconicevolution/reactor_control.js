// priority: -151
Ponder.registry(event => {
  const id = 'trailblazer:draconicevolution/reactor_control'
  event.create(['draconicevolution:reactor_core', 'draconicevolution:reactor_stabilizer', 'draconicevolution:reactor_injector', 'draconicevolution:flux_gate']).scene(id, 'Charging, containment and shutdown', id, (scene, util) => {
    const g = awtPonderGuide(scene, 'trailblazer.ponder.draconicevolution/reactor_control.', 15, 0.405, -2.75, [-76, 33, 111])

    // Show the actual core item at the schematic center. Ticking the core block
    // would run TileReactorCore.checkPlayerCollision on the real client player.
    scene.world.createEntity(level => {
      const core = level.createEntity('minecraft:item_display')
      core.setPos(7.5, 7.5, 7.5)
      core.mergeNbt({item: {id: 'draconicevolution:reactor_core', count: 1}})
      return core
    })
    g.show([7, 7, 2])
    g.show([12, 7, 7])
    g.show([7, 7, 12])
    g.show([2, 7, 7])
    g.show([7, 3, 7])
    g.show([7, 2, 7])
    g.show([1, 7, 7])
    g.show([7, 1, 7])
    g.show([0, 7, 7])
    scene.idle(33)

    // Load and charge from cold
    scene.addKeyframe()
    g.click([2, 7, 7], null, 36)
    g.fly('draconicevolution:awakened_draconium_ingot', [2.5, 10.3, 7.5], [2.5, 8.14, 7.5])
    g.say('text_1', [2, 7, 7], 96, 'feed')
    g.text('text_2', [7, 7, 7], 90, 'power')
    g.route([[7, 1, 7], [7, 2, 7], [7, 3, 7], [7, 7, 7]], 'power', null, 58, 0.5)
    scene.idle(80)
    g.frame([1, 7, 7], 'bad', 61)
    g.text('text_3', [7, 7, 7], 81, 'power')
    g.route([[7, 3, 7], [7, 7, 7]], 'power', null, 58, 0.5)
    scene.idle(85)
    g.click([2, 7, 7], null, 36)
    g.done([7, 7, 7])
    g.say('text_4', [7, 7, 7], 98, 'good')

    // Watch the field, saturation and temperature together
    scene.addKeyframe()
    g.arrow([7.5, 7.5, 2.5], [7.5, 7.5, 7.5], 'good', 72)
    g.arrow([12.5, 7.5, 7.5], [7.5, 7.5, 7.5], 'good', 72)
    g.arrow([7.5, 7.5, 12.5], [7.5, 7.5, 7.5], 'good', 72)
    g.arrow([2.5, 7.5, 7.5], [7.5, 7.5, 7.5], 'good', 72)
    g.text('text_5', [7, 7, 7], 110, 'power')
    g.route([[7, 1, 7], [7, 3, 7], [7, 7, 7]], 'power', null, 58, 0.6)
    scene.idle(107)
    g.click([1, 7, 7], null, 36)
    g.text('text_6', [0, 7, 7], 95, 'out')
    g.route([[7, 7, 7], [2, 7, 7], [1, 7, 7], [0, 7, 7]], 'out', null, 58, 1.12)
    scene.idle(85)
    g.text('text_7', [0, 7, 7], 97, 'bad')
    g.route([[7, 7, 7], [2, 7, 7], [1, 7, 7], [0, 7, 7]], 'bad', null, 58, 1.12)
    scene.idle(87)
    g.frame([7, 3, 7], 'bad', 85)
    g.say('text_8', [7, 7, 7], 112, 'bad')

    // Shut down before exhausting the fuel
    scene.addKeyframe()
    g.click([1, 7, 7], null, 36)
    g.frame([1, 7, 7], 'bad', 60)
    scene.idle(47)
    g.click([2, 7, 7], null, 36)
    g.text('text_9', [7, 7, 7], 96, 'power')
    g.route([[7, 1, 7], [7, 3, 7], [7, 7, 7]], 'power', null, 58, 0.52)
    scene.idle(93)
    g.say('text_10', [7, 7, 7], 82, 'blue')
    g.done([7, 7, 7])
    g.say('text_11', [7, 7, 7], 86, 'good')
    scene.idle(15)
    scene.markAsFinished()
  })
})
