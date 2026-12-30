// priority: 45
// The pack's original guide is also shared by older lessons. Only machine scenes
// reserve a caption column on small screens. All positions use scaled GUI pixels.
function awtMachineGuide(scene, key, size, scale, offset, bounds, chapters) {
  const window = Client.getWindow()
  const width = window.getGuiScaledWidth()
  const height = window.getGuiScaledHeight()
  const compact = width < 480 || height < 310
  const column = Math.min(131, Math.floor(width * 0.275))
  const shrink = compact ? Math.min(1,
    (width - 2 * column - 17) / (30 * scale * size),
    (height - 132) / (bounds[1] - bounds[0])) : 1
  const g = awtPonderGuide(scene, key, size, scale * shrink, offset,
    [bounds[0] * shrink, bounds[1] * shrink, bounds[2] * shrink])
  let yaw = 145, pitch = -35
  const rotate = g.turn
  g.turn = (degrees, dx, ticks) => {
    yaw += degrees
    if (degrees) rotate(degrees)
    if (!dx) return
    pitch += dx
    // Match Ponderer's two-axis instruction, including its easing when seeking.
    const Rotation = Java.loadClass('net.createmod.ponder.foundation.instruction.RotateSceneInstruction')
    scene.addInstruction(new Rotation(dx, 0, true))
  }
  // Make room for the native item and click bubble when pointing at tall blocks.
  g.control = (ticks, p, direction) => {
    const theta = yaw * Math.PI / 180
    const slope = -pitch * Math.PI / 180
    const dx = p[0] - size / 2, dz = p[2] - size / 2
    const z = dz * Math.cos(theta) - dx * Math.sin(theta)
    const y = height / 2 + 30 * scale * shrink *
      (z * Math.sin(slope) - (p[1] - 1 + offset) * Math.cos(slope))
    if (direction === 'down' && y < 106) {
      direction = dx * Math.cos(theta) + dz * Math.sin(theta) > 0 ? 'right' : 'left'
      // Leave the title and pause tip clear while keeping the item over its port.
      if (y < 88) {
        p = [p[0], p[1] - (88 - y) / (30 * scale * shrink * Math.max(0.25, Math.cos(slope))), p[2]]
      }
    }
    return scene.showControls(ticks, p, direction)
  }
  if (!compact) return g

  let index = 0
  g.text = (line, p, ticks) => {
    const message = Text.translate(key + line)
    const chapter = ++index
    const layer = scene.overlay.addElement(ticks)
    const font = Client.font
    let wrap = column - 12
    let rows = font.split(message, wrap).size()
    const room = height - 148
    let zoom = 1
    if (rows * 9 > room) {
      zoom = Math.min(1, Math.sqrt(room / (rows * 9)) * 0.98)
      wrap = Math.floor((column - 12) / zoom)
      rows = font.split(message, wrap).size()
      zoom = Math.min(zoom, room / (rows * 9))
    }
    const h = Math.ceil(rows * 9 * zoom) + 12
    // Ponder reserves the left edge for links to related lessons.
    const x = width - column - 4
    const y = Math.floor((height - h) / 2)
    layer.onRender(ctx => {
      const graphics = ctx.getGraphics()
      const stack = graphics.pose()
      // PonderJS 2.4.0 schedules this element but never animates its fade field.
      const age = layer.getCurrentTick()
      const alpha = Math.min(1, age / 5, (ticks - age) / 5)
      if (alpha < 0.04) return
      stack.pushPose()
      try {
        stack.translate(x, y, 0)
        graphics.fill(0, 0, column, h, (Math.floor(alpha * 235) << 24) | 0x0b131d)
        const part = (column - 10) / chapters
        for (let i = 0; i < chapters; i++) {
          graphics.fill(5 + Math.round(i * part), 3, 3 + Math.round((i + 1) * part), 4,
            (Math.floor(alpha * 255) << 24) | (i < chapter ? 0x62e6dd : 0x405764))
        }
        stack.translate(6, 8, 0)
        stack.scale(zoom, zoom, 1)
        graphics.drawWordWrap(font, message, 0, 0, wrap,
          (Math.floor(alpha * 255) << 24) | 0xfffbe8)
      } finally {
        stack.popPose()
      }
    })
  }
  return g
}
