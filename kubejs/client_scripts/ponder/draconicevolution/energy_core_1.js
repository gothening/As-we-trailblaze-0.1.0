// priority: -140
Ponder.registry(event => {
  const id = 'trailblazer:draconicevolution/energy_core_1'
  event.create(['draconicevolution:energy_core', 'draconicevolution:energy_core_stabilizer', 'draconicevolution:energy_pylon']).scene(id, 'Energy Core I — stabilization and pylons', id, (scene, util) => {
    const g = awtPonderGuide(scene, 'trailblazer.ponder.draconicevolution/energy_core_1.', 9, 0.633, -0.86, [-68, 70, 98])

    // Overview
    g.show([1, 1, 0, 7, 3, 7])
    g.links([[2, 1, 1], [6, 1, 1]], 35)
    scene.idle(35)
    g.hide([1, 1, 0, 7, 3, 7])
    scene.idle(19)

    // One plane, four directions
    scene.addKeyframe()
    g.show([4, 3, 4])
    scene.idle(15)
    g.say('text_1', [4, 3, 4], 88, 'blue')
    g.show([4, 3, 1])
    scene.idle(6)
    g.show([7, 3, 4])
    scene.idle(6)
    g.show([4, 3, 7])
    scene.idle(15)
    g.say('text_2', [1, 3, 4], 100, 'bad')
    g.show([1, 3, 4])
    scene.idle(15)
    g.click([4, 3, 4], null, 36)
    g.text('text_3', [4, 3, 4], 102, 'good')
    g.arrow([4.5, 3.5, 1.5], [4.5, 3.5, 4.5], 'power', 32)
    g.arrow([7.5, 3.5, 4.5], [4.5, 3.5, 4.5], 'power', 32)
    g.arrow([4.5, 3.5, 7.5], [4.5, 3.5, 4.5], 'power', 32)
    g.arrow([1.5, 3.5, 4.5], [4.5, 3.5, 4.5], 'power', 32)
    scene.idle(15)
    g.put([4, 3, 4], 'draconicevolution:energy_core[active=true]')
    scene.world.modifyBlockEntityNBT([4, 3, 4], 'net.minecraft.world.level.block.entity.BlockEntity', tag => {
      tag.bc_managed_data = {"tier":1,"core_valid":true,"active":true,"stabilizers_valid":true,"stabilizer_pos_0":{"X":0,"Y":0,"Z":3},"stabilizer_pos_1":{"X":-3,"Y":0,"Z":0},"stabilizer_pos_2":{"X":0,"Y":0,"Z":-3},"stabilizer_pos_3":{"X":3,"Y":0,"Z":0}}
    }, true)
    g.done([4, 3, 4])
    scene.idle(98)

    // Form the pylons with glass
    scene.addKeyframe()
    g.show([2, 1, 2])
    scene.idle(6)
    g.show([6, 1, 2])
    scene.idle(15)
    g.show([2, 2, 2])
    scene.idle(6)
    g.show([6, 2, 2])
    scene.idle(15)
    g.say('text_4', [2, 1, 2], 96, 'blue')
    g.hide([2, 2, 2])
    g.hide([6, 2, 2])
    scene.idle(17)
    scene.world.modifyBlockEntityNBT([2, 1, 2], 'net.minecraft.world.level.block.entity.BlockEntity', tag => {
      tag.bc_managed_data = {structure_valid: true, direction: {value: 1}, io_mode: {value: 0}}
    }, true)
    scene.world.modifyBlockEntityNBT([6, 1, 2], 'net.minecraft.world.level.block.entity.BlockEntity', tag => {
      tag.bc_managed_data = {structure_valid: true, direction: {value: 1}, io_mode: {value: 0}}
    }, true)
    g.click([2, 2, 2], null, 36)
    g.put([2, 1, 2], 'draconicevolution:energy_pylon[facing=up,mode=input]')
    scene.world.modifyBlockEntityNBT([2, 1, 2], 'net.minecraft.world.level.block.entity.BlockEntity', tag => {
      tag.bc_managed_data = {structure_valid: true, direction: {value: 1}, io_mode: {value: 1}}
    }, true)
    g.say('text_5', [2, 2, 2], 110, 'blue')
    g.show([2, 1, 0])
    scene.idle(6)
    g.show([2, 1, 1])
    g.links([[2, 1, 1]])
    scene.idle(6)
    g.show([6, 1, 1])
    g.links([[6, 1, 1]])
    scene.idle(6)
    g.show([6, 1, 0])
    scene.idle(15)
    g.text('text_6', [4, 3, 4], 76, 'feed')
    g.route([[2, 1, 0], [2, 1, 2], [4, 3, 4]], 'feed', null, 58, 0.82)
    scene.idle(73)
    g.text('text_7', [6, 1, 0], 93, 'out')
    g.route([[4, 3, 4], [6, 1, 2], [6, 1, 0]], 'out', null, 58, 0.82)
    scene.idle(90)
    g.say('text_8', [4, 3, 4], 93, 'blue')
    scene.idle(15)
    scene.markAsFinished()
  })
})
