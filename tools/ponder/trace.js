// Executes trusted pack scene builders against recording objects, never a Minecraft world.
// Usage: node tools/ponder/trace.js <instance> [gui-width gui-height] [--events]
'use strict'
const {readFileSync, readdirSync} = require('node:fs')
const {join, relative} = require('node:path')
const vm = require('node:vm')
const root = process.argv[2] || '.'
const width = Number(process.argv[3]) || 640
const height = Number(process.argv[4]) || 360
const folder = join(root, 'kubejs/client_scripts/ponder')
const files = readdirSync(folder, {recursive: true}).filter(f => f.endsWith('.js')).sort()
const sources = files.map(f => [join(folder, f), readFileSync(join(folder, f), 'utf8')])
const pending = []
let file
const named = (...keys) => Object.fromEntries(keys.map(k => [k, k]))
const context = vm.createContext({
  Java: {loadClass(name) {
    if (name !== 'net.createmod.ponder.foundation.instruction.RotateSceneInstruction') throw Error(name)
    return class Rotation { constructor(dx, dy, relative) { Object.assign(this, {dx, dy, relative}) } }
  }},
  Ponder: {registry(callback) {
    callback({create(items) {
      return {scene(id, title, nbt, build) {
        pending.push({file, id, title, nbt, items: Array.isArray(items) ? items : [items], build})
        return this
      }}
    }})
  }},
  Client: {getWindow: () => ({getGuiScaledWidth: () => width, getGuiScaledHeight: () => height}),
           font: {split: () => ({size: () => 1})}},
  Item: {of: id => id, exists: () => true}, Text: {translate: key => key}, AABB: {of: (...a) => a},
  BlockPos: class BlockPos { constructor(...pos) { this.pos = pos } },
  Facing: named('DOWN', 'UP', 'EAST', 'WEST', 'NORTH', 'SOUTH'),
  PonderPalette: named('WHITE', 'BLACK', 'RED', 'GREEN', 'BLUE', 'SLOW', 'MEDIUM', 'FAST', 'INPUT', 'OUTPUT')
})
for (const [path, src] of sources) {
  file = relative(root, path).split('\\').join('/')
  vm.runInContext(src, context, {filename: file, timeout: 2000})
}
const records = []
const originalGuide = context.awtPonderGuide
for (const {build, ...info} of pending) {
  let now = 0, entity = 0
  const events = [], calls = {}, captions = [], used = new Set(), source = []
  const translated = []
  context.Text.translate = key => { translated.push(key); return key }
  let depth = 0
  if (process.argv.includes('--guide') && originalGuide) {
    const wrap = (name, fn) => (...args) => {
      source.push([now, name, ...args])
      depth++
      try { return fn(...args) } finally { depth-- }
    }
    context.awtPonderGuide = (scene, ...args) => {
      const g = wrap('guide', (...a) => originalGuide(scene, ...a))(...args)
      return Object.fromEntries(Object.entries(g).map(([k, fn]) => [k, wrap('g.' + k, fn)]))
    }
  }
  const record = (name, ...args) => {
    if (args.some(a => a === undefined || (typeof a === 'number' && !Number.isFinite(a))))
      throw Error(info.id + ' invalid argument for ' + name)
    calls[name] = (calls[name] || 0) + 1
    events.push([now, name, ...args])
    if (depth === 0) source.push([now, name, ...args])
  }
  const group = keys => Object.fromEntries(keys.split(' ').map(k => [k, (...args) => record(k, ...args)]))
  const chain = {
    independent(y) { record('independent', y); return this },
    rightClick() { record('rightClick'); return this },
    leftClick() { record('leftClick'); return this },
    withItem(item) { used.add(item); record('withItem', item); return this },
    colored(color) { record('colored', color); return this },
    attachKeyFrame() { record('attachKeyFrame'); return this },
    placeNearTarget() { record('placeNearTarget'); return this }
  }
  const world = {
    ...group('showSection hideSection setBlock setBlocks removeEntity rotateSection moveSection configureCenterOfRotation hideIndependentSection'),
    createItemEntity(pos, v, item) {
      used.add(item)
      record('createItemEntity', pos, v, item, ++entity)
      return entity
    },
    createEntity(fn) {
      const token = ++entity
      record('createEntity', token)
      fn({createEntity(type) { return {
        setPos(...p) { record('entityPos', token, type, ...p) },
        mergeNbt(tag) {
          if (tag.item) used.add(tag.item.id)
          record('entityData', token, type, tag)
        }
      }}})
      return token
    },
    modifyEntity(id, fn) { record('modifyEntity', id); fn(group('setNoGravity setPos setDeltaMovement')) },
    modifyBlockEntityNBT(pos, cls, fn, redraw) { const data = {}; fn(data); record('modifyBlockEntityNBT', pos, cls, data, !!redraw) },
    showIndependentSection(...args) { record('showIndependentSection', ...args, ++entity); return entity },
    makeSectionIndependent(...args) { record('makeSectionIndependent', ...args, ++entity); return entity },
    addElement(...args) { record('addElement', ...args); return {onRenderFirst() { record('onRenderFirst') }} }
  }
  const scene = {
    world,
    ...group('configureBasePlate scaleSceneView setSceneOffsetY showBasePlate addKeyframe rotateCameraY markAsFinished showStructure'),
    effects: group('indicateSuccess indicateRedstone'),
    overlay: {...group('showOutline showBigLine showLine chaseBoundingBoxOutline'),
      addElement(ticks) {
        record('addOverlay', ticks)
        return {onRender() { record('onRender', translated.at(-1)) }}
      }},
    addInstruction(rotation) {
      record('rotateCameraX', rotation.dx)
      record('rotateCameraY', rotation.dy)
    },
    text(duration, key, ...args) { captions.push(key); record('text', duration, key, ...args); return chain },
    showControls(...args) { record('showControls', ...args); return chain },
    idle(ticks) {
      if (!Number.isInteger(ticks) || ticks < 0) throw Error('Invalid duration ' + ticks)
      record('idle', ticks)
      now += ticks
    }
  }
  context.build = build
  context.scene = scene
  try {
    vm.runInContext('build(scene, {})', context, {filename: info.file, timeout: 2000})
  } catch (e) {
    console.error(info.id)
    throw e
  }
  if (calls.onRender && !captions.length) captions.push(...translated)
  const geometry = events.filter(e => ['configureBasePlate', 'scaleSceneView', 'setSceneOffsetY', 'rotateCameraY', 'rotateCameraX'].includes(e[1]))
  const digest = require('node:crypto').createHash('sha256').update(JSON.stringify(events)).digest('hex')
  records.push({...info, ticks: now, captions, used: [...used], geometry, calls, digest,
                source: process.argv.includes('--guide') ? source : undefined,
                events: process.argv.includes('--events') ? events : undefined})
}
console.log(JSON.stringify(records))
