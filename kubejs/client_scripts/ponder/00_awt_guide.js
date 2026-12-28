// priority: 50
// Shared timing and annotations for the Trailblazer lessons. Coordinates are
// block positions (or inclusive boxes); vectors are only used for world effects.
function awtPonderGuide(scene, key, size, scale, yOffset, limits) {
  // Ponder projects one unit to 30 * scale pixels. Fit the occupied height
  // between the title and controls. The empty rim can extend below that.
  const viewport = Client.getWindow()
  const width = viewport.getGuiScaledWidth()
  const height = viewport.getGuiScaledHeight()
  const pitch = 35 * Math.PI / 180
  const factor = Math.min(1, (height - 104) / (limits[1] - limits[0]),
    (height - 76) / (limits[2] - limits[0]))
  const lower = 62 - height / 2 - limits[0] * factor
  const upper = Math.min(height / 2 - 42 - limits[1] * factor,
    height / 2 - 14 - limits[2] * factor)
  scale = Math.round(scale * factor * 10000) / 10000
  yOffset -= Math.max(lower, Math.min(0, upper)) / (30 * scale * Math.cos(pitch))
  yOffset = Math.round(yOffset * 10000) / 10000
  let yaw = 145
  const colors = {
    blue: PonderPalette.BLUE, good: PonderPalette.GREEN, bad: PonderPalette.RED,
    feed: PonderPalette.INPUT, out: PonderPalette.OUTPUT, power: PonderPalette.FAST,
    water: PonderPalette.MEDIUM, white: PonderPalette.WHITE
  }
  let outline = 0

  function point(p, lift) {
    return p.length === 6
      ? [(p[0] + p[3] + 1) / 2, (p[1] + p[4]) / 2 + lift, (p[2] + p[5] + 1) / 2]
      : [p[0] + 0.5, p[1] + lift, p[2] + 0.5]
  }
  function frame(p, color, duration) {
    scene.overlay.showOutline(colors[color], 'trailblazer_' + outline++, p, duration)
  }
  function text(line, p, duration, color) {
    const message = Text.translate(key + line)
    if (!p) {
      scene.text(duration, message).independent(64)
      return
    }
    if (color) frame(p, color, duration)
    const v = point(p, 0.8)
    const theta = yaw * Math.PI / 180
    const dx = v[0] - size / 2, dz = v[2] - size / 2
    const x = 30 * scale * (dx * Math.cos(theta) + dz * Math.sin(theta))
    const z = dz * Math.cos(theta) - dx * Math.sin(theta)
    const y = 30 * scale * (z * Math.sin(pitch) - (v[1] - 1 + yOffset) * Math.cos(pitch))
    // Keep the highlight on the subject if the normal callout would cover it.
    const edge = width * (0.25 - 0.125 * Math.pow((y + 10) / 100, 2))
    if (x + 15 > edge || y > height / 2 - 87 || y < 60 - height / 2) {
      scene.text(duration, message).independent(y < 0 ? 119 : 53)
    } else {
      scene.text(duration, message, v)
    }
  }
  // A schematic level can return empty model data. Render the connected Mekanism
  // model from the actual transmitter after the 15-tick section movement.
  function links(cells, visibleTicks) {
    const positions = []
    for (let i = 0; i < cells.length; i++) {
      positions.push(new BlockPos(cells[i][0], cells[i][1], cells[i][2]))
    }
    const layer = visibleTicks == null
      ? scene.world.addElement()
      : scene.world.addElement(visibleTicks - 10)
    layer.onRenderFirst(ctx => {
      if (layer.getCurrentTick() < 14) return
      const level = ctx.getWorld()
      const pose = ctx.getGraphics().pose()
      const renderer = Client.getBlockRenderer()
      const buffer = ctx.getBuffer()
      let pos, cell, host
      for (let i = 0; i < positions.length; i++) {
        pos = positions[i]
        cell = cells[i]
        host = level.getBlockEntity(pos)
        if (host == null) continue
        pose.pushPose()
        try {
          pose.translate(cell[0], cell[1], cell[2])
          renderer.renderSingleBlock(level.getBlockState(pos), pose, buffer,
            15728880, 10 << 16, host.getModelData(), null)
        } finally {
          pose.popPose()
        }
      }
    })
  }
  function fly(item, a, b) {
    // Ponder interpolates from the last tick's position. Walk the arrow exactly
    // so drag and the hidden parts of a cutaway cannot divert a moving item.
    const drop = scene.world.createItemEntity(a, [0, 0, 0], Item.of(item))
    scene.world.modifyEntity(drop, e => e.setNoGravity(true))
    function move(t) {
      const x = a[0] + (b[0] - a[0]) * t
      const y = a[1] + (b[1] - a[1]) * t
      const z = a[2] + (b[2] - a[2]) * t
      scene.world.modifyEntity(drop, e => e.setPos(x, y, z))
    }
    for (let step = 1; step <= 13; step++) {
      scene.idle(1)
      move(step / 13)
    }
    scene.idle(1)
    scene.world.removeEntity(drop)
  }
  function arrow(a, b, color, ticks) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]
    const length = Math.sqrt(dx * dx + dy * dy + dz * dz)
    if (length < 0.01) return
    const h = Math.sqrt(dx * dx + dz * dz)
    const reach = Math.min(0.38, length * 0.38)
    const w = reach * 0.58
    const sx = h < 0.01 ? w : -w * dz / h
    const sz = h < 0.01 ? 0 : w * dx / h
    const x = b[0] - dx * reach / length
    const y = b[1] - dy * reach / length
    const z = b[2] - dz * reach / length
    scene.overlay.showBigLine(colors[color], a, b, ticks)
    scene.overlay.showLine(colors[color], b, [x + sx, y, z + sz], ticks)
    scene.overlay.showLine(colors[color], b, [x - sx, y, z - sz], ticks)
  }
  function route(path, color, item, ticks, height) {
    const lift = height == null ? 1.18 : height
    // Keep these mutable. Rhino can retain loop-local const values across iterations.
    let a, b
    for (let i = 1; i < path.length; i++) {
      a = point(path[i - 1], lift)
      b = point(path[i], lift)
      arrow(a, b, color, ticks)
      if (item) fly(item, a, b)
      else scene.idle(7)
    }
  }
  scene.configureBasePlate(0, 0, size)
  scene.scaleSceneView(scale)
  scene.setSceneOffsetY(yOffset)
  scene.showBasePlate()
  scene.idle(16)
  return {
    frame: frame, text: text, links: links, fly: fly, arrow: arrow, route: route,
    turn: degrees => { yaw += degrees; scene.rotateCameraY(degrees) },
    show: (p, dir) => scene.world.showSection(p, dir || Facing.DOWN),
    hide: p => scene.world.hideSection(p, Facing.UP),
    put: (p, state) => scene.world.setBlock(p, state, false),
    fill: (box, state) => scene.world.setBlocks(box, state, false),
    click: (p, item, ticks) => {
      const action = scene.showControls(ticks, point(p, 1), 'down').rightClick()
      if (item) action.withItem(Item.of(item))
    },
    done: p => scene.effects.indicateSuccess(p),
    say: (line, p, duration, color) => {
      text(line, p, duration, color)
      scene.idle(duration + 11)
    }
  }
}
