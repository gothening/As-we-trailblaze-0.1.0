// 武装箱：右键开箱从随机四件装备里选一件；指定结构箱 20% 概率放入武装箱。
// KubeJS 7 / NeoForge 1.21.1。Rhino 顶层统一用 var，避免块级 const 重声明。

var ARMORY_SIMPLE_POOL = [
  'flame_chase_artifacts:roller_skates',
  'flame_chase_artifacts:folding_knife',
  'flame_chase_artifacts:peace_pistol',
  'flame_chase_artifacts:lucky_star',
  'flame_chase_artifacts:flower_of_life',
  'flame_chase_artifacts:mass_production_armor',
  'flame_chase_artifacts:ethereal_drill',
  'flame_chase_artifacts:photon_battery'
]

var ARMORY_ADVANCED_POOL = [
  'flame_chase_artifacts:anti_grav_boots',
  'flame_chase_artifacts:firestorm_surge',
  'flame_chase_artifacts:electromagnetic_catapult',
  'flame_chase_artifacts:chasing_stars',
  'flame_chase_artifacts:blooming_step_by_step',
  'flame_chase_artifacts:light_speed_propeller',
  'flame_chase_artifacts:electric_spark_boot',
  'flame_chase_artifacts:meteor_fragment_slashing_ship',
  'flame_chase_artifacts:weapon_master',
  'flame_chase_artifacts:high_frequency_chainsaw',
  'flame_chase_artifacts:kill_red_eye',
  'flame_chase_artifacts:meteoric_wings',
  'flame_chase_artifacts:confidence_injector',
  'flame_chase_artifacts:kinetic_stimulus_sword',
  'flame_chase_artifacts:battlefield_evolution_manual',
  'flame_chase_artifacts:orbital_ark',
  'flame_chase_artifacts:anti_satellite_sniper_rifle',
  'flame_chase_artifacts:cover_generating_gun',
  'flame_chase_artifacts:adaptive_exoskeleton',
  'flame_chase_artifacts:beheading_operation',
  'flame_chase_artifacts:energy_sail',
  'flame_chase_artifacts:random_dice',
  'flame_chase_artifacts:hot_blooded_fist',
  'flame_chase_artifacts:tooth_for_tooth_armor',
  'flame_chase_artifacts:flag_of_victory',
  'flame_chase_artifacts:mad_joke_engine',
  'flame_chase_artifacts:ring_of_life',
  'flame_chase_artifacts:pain_block_chip',
  'flame_chase_artifacts:substance_decomposition_liquid',
  'flame_chase_artifacts:absolute_heat',
  'flame_chase_artifacts:very_hard_armor',
  'flame_chase_artifacts:flash_grenade',
  'flame_chase_artifacts:photon_shield',
  'flame_chase_artifacts:wormhole_tunneling_bit',
  'flame_chase_artifacts:planetary_drilling_bomb',
  'flame_chase_artifacts:perpetual_motion_machine'
]

var ARMORY_COMPONENT = Java.loadClass('net.minecraft.network.chat.Component')

function armoryDrawFour(pool) {
  var copy = pool.slice()
  for (var i = copy.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1))
    var temp = copy[i]
    copy[i] = copy[j]
    copy[j] = temp
  }
  return copy.slice(0, 4)
}

var ARMORY_STACK = Java.loadClass('net.minecraft.world.item.ItemStack')
var ARMORY_TAG = Java.loadClass('net.minecraft.nbt.CompoundTag')
var ARMORY_UUID = Java.loadClass('java.util.UUID')
var ARMORY_INT = Java.loadClass('java.lang.Integer')
var ARMORY_RECEIPT = 'awt_armory_receipt'
var ARMORY_WAIT = {}

function armoryDeliver(player) {
  var data = player.persistentData
  if (!data.contains(ARMORY_RECEIPT)) return
  var rec = data.getCompound(ARMORY_RECEIPT)
  var phase = String(rec.getString('phase'))
  if (phase !== 'pending' && phase !== 'refund') return
  if (!player.isAlive() || !player.containerMenu.equals(player.inventoryMenu)) return
  if (!rec.getUUID('owner').equals(player.getUUID())) return
  if (player.server.restoreInventories().containsKey(player.getUUID())) return
  var id = String(rec.getString('serial'))
  if (ARMORY_WAIT[id]) return
  var inv = player.getInventory()
  var output
  try {
    output = ARMORY_STACK.parseOptional(player.registryAccess(), rec.getCompound(phase === 'pending' ? 'reward' : 'source'))
  } catch (err) {
    console.warn('[AWT] armory decode ' + id + ': ' + err)
  }
  if (!output || output.getCount() !== 1) {
    rec.putString('phase', phase === 'pending' ? 'refund' : 'review')
    return
  }
  var target = inv.getSlotWithRemainingSpace(output)
  if (target < 0) target = inv.getFreeSlot()
  if (target < 0) return
  var dest = inv.getItem(target)
  var before = dest.getCount()
  if (before && !ARMORY_STACK.isSameItemSameComponents(dest, output)) return
  rec.putInt('target', target)
  rec.putInt('previous', before)
  rec.putString('phase', 'review')
  if (before) dest.grow(1)
  else inv.setItem(target, output.copy())
  var after = inv.getItem(target)
  if (after.getCount() !== before + 1 || !ARMORY_STACK.isSameItemSameComponents(after, output)) return
  rec.putString('phase', phase === 'pending' ? 'delivered' : 'refunded')
  inv.setChanged()
  player.inventoryMenu.broadcastChanges()
}

PlayerEvents.loggedIn(event => armoryDeliver(event.player))
PlayerEvents.tick(event => {
  if (event.player.server.getTickCount() % 20 === 0) armoryDeliver(event.player)
})

function armoryOpenGui(player, heldStack, hand, title, choices) {
  var server = player.server
  if (!server || !server.isSameThread() || !player.containerMenu.equals(player.inventoryMenu)) return
  var data = player.persistentData
  if (data.contains(ARMORY_RECEIPT)) {
    var phase = String(data.getCompound(ARMORY_RECEIPT).getString('phase'))
    if (phase !== 'delivered' && phase !== 'refunded') return
  }
  var uuid = player.getUUID()
  var serial = String(ARMORY_UUID.randomUUID())
  var offhand = String(hand) === 'OFF_HAND'
  var inv = player.getInventory()
  var index = offhand ? Java.loadClass('net.minecraft.world.entity.player.Inventory').SLOT_OFFHAND : inv.selected
  var source = heldStack.copy()
  var locked = false
  player.openChestGUI(ARMORY_COMPONENT.literal(title), 1, function (gui) {
    var xs = [1, 3, 5, 7]
    gui.closed = function () { locked = true }
    for (var i = 0; i < choices.length; i++) {
      (function (itemId, x) {
        var selected = Item.of(itemId).copyWithCount(1)
        gui.slot(x, 0, function (slot) {
          slot.setItem(selected.copy())
          slot.setLeftClicked(function (event) {
            if (locked || !server.isSameThread()) return
            locked = true
            var owner = server.getPlayerList().getPlayer(uuid)
            if (!owner || !owner.equals(player) || !owner.isAlive()) return
            if (!owner.containerMenu.data || !owner.containerMenu.data.equals(gui)) return
            if (!event.slot.equals(slot) || selected.isEmpty()) return
            var captured = server.restoreInventories().get(uuid)
            var stack = offhand ? inv.getItem(index) : captured && captured.get(ARMORY_INT.valueOf(index))
            if ((!offhand && inv.selected !== index) || !stack || stack.isEmpty() ||
                stack.getCount() !== source.getCount() || !ARMORY_STACK.isSameItemSameComponents(stack, source)) {
              owner.closeMenu()
              return
            }
            var rec = new ARMORY_TAG()
            rec.putUUID('owner', uuid)
            rec.putString('serial', serial)
            rec.putString('hand', String(hand))
            rec.putInt('slot', index)
            rec.putInt('count', stack.getCount())
            rec.put('source', source.copyWithCount(1).save(owner.registryAccess()))
            rec.put('reward', selected.save(owner.registryAccess()))
            rec.putString('phase', 'debit')
            data.put(ARMORY_RECEIPT, rec)
            stack.shrink(1)
            if (stack.getCount() !== source.getCount() - 1) {
              rec.putString('phase', stack.getCount() === source.getCount() ? 'cancelled' : 'review')
              if (String(rec.getString('phase')) === 'cancelled') data.remove(ARMORY_RECEIPT)
              owner.closeMenu()
              return
            }
            rec.putString('phase', 'pending')
            ARMORY_WAIT[serial] = true
            owner.closeMenu()
            server.scheduleInTicks(2, function () {
              delete ARMORY_WAIT[serial]
              var online = server.getPlayerList().getPlayer(uuid)
              if (online) armoryDeliver(online)
            })
          })
        })
      })(choices[i], xs[i])
    }
  })
}

ItemEvents.rightClicked('himeko_adventure:basic_weapon_box', function (event) {
  var player = event.player || event.entity
  if (!player) return
  armoryOpenGui(player, event.item, event.hand, '简易武装箱 · 随机四选一', armoryDrawFour(ARMORY_SIMPLE_POOL))
  event.cancel() // cancel() 立刻抛 EventExit 中止脚本，必须放在最后一行
})

ItemEvents.rightClicked('himeko_adventure:advanced_weapon_box', function (event) {
  var player = event.player || event.entity
  if (!player) return
  armoryOpenGui(player, event.item, event.hand, '进阶武装箱 · 随机四选一', armoryDrawFour(ARMORY_ADVANCED_POOL))
  event.cancel()
})

// 战利品注入：只解析独立池再 addPool，不做整表 encode→setTable，
// 避免把附魔书的 HolderSet 序列化成空数组。
var ARMORY_LOOT_POOL = Java.loadClass('net.minecraft.world.level.storage.loot.LootPool')
var ARMORY_JSON_OPS = Java.loadClass('com.mojang.serialization.JsonOps')
var ARMORY_JSON_OBJECT = Java.loadClass('com.google.gson.JsonObject')
var ARMORY_JSON_ARRAY = Java.loadClass('com.google.gson.JsonArray')
var ARMORY_JSON_PRIMITIVE = Java.loadClass('com.google.gson.JsonPrimitive')
var ARMORY_INTEGER = Java.loadClass('java.lang.Integer')
var ARMORY_EVENT_PRIORITY = Java.loadClass('net.neoforged.bus.api.EventPriority')

var ARMORY_OVERWORLD_TABLES = [
  'minecraft:chests/buried_treasure',
  'minecraft:chests/ancient_city'
]

var ARMORY_NETHER_TABLES = [
  'minecraft:chests/bastion_bridge',
  'minecraft:chests/bastion_hoglin_stable',
  'minecraft:chests/bastion_other',
  'minecraft:chests/bastion_treasure',
  'minecraft:chests/ruined_portal'
]

var ARMORY_PATCHED = {}

function armoryPoolJson(itemId) {
  var entries = new ARMORY_JSON_ARRAY()

  // empty 4 : item 1 = 20%；独立池 rolls=1
  var empty = new ARMORY_JSON_OBJECT()
  empty.add('type', new ARMORY_JSON_PRIMITIVE('minecraft:empty'))
  empty.add('weight', new ARMORY_JSON_PRIMITIVE(ARMORY_INTEGER.valueOf(4)))
  entries.add(empty)

  var item = new ARMORY_JSON_OBJECT()
  item.add('type', new ARMORY_JSON_PRIMITIVE('minecraft:item'))
  item.add('name', new ARMORY_JSON_PRIMITIVE(itemId))
  item.add('weight', new ARMORY_JSON_PRIMITIVE(ARMORY_INTEGER.valueOf(1)))
  entries.add(item)

  var pool = new ARMORY_JSON_OBJECT()
  pool.add('name', new ARMORY_JSON_PRIMITIVE('awt_armory_box'))
  pool.add('rolls', new ARMORY_JSON_PRIMITIVE(ARMORY_INTEGER.valueOf(1)))
  pool.add('entries', entries)
  return pool
}

function armoryAddPool(event, tableId, itemId) {
  if (ARMORY_PATCHED[tableId] === true) return
  if (event.getTable().getPool('awt_armory_box') !== null) {
    ARMORY_PATCHED[tableId] = true
    return
  }
  var parsed = ARMORY_LOOT_POOL.CODEC
    .parse(ARMORY_JSON_OPS.INSTANCE, armoryPoolJson(itemId))
    .result()
  if (!parsed.isPresent()) {
    console.error('[armory_loot] 池解析失败：' + tableId)
    return
  }
  try {
    event.getTable().addPool(parsed.get())
    ARMORY_PATCHED[tableId] = true
  } catch (error) {
    console.error('[armory_loot] 追加失败：' + tableId + ' ' + error)
  }
}

function armoryHandleTableLoad(event) {
  var tableId = event.getName().toString()
  if (ARMORY_OVERWORLD_TABLES.indexOf(tableId) !== -1) {
    armoryAddPool(event, tableId, 'himeko_adventure:basic_weapon_box')
  } else if (ARMORY_NETHER_TABLES.indexOf(tableId) !== -1) {
    armoryAddPool(event, tableId, 'himeko_adventure:advanced_weapon_box')
  }
}

// 与 template_chest_loot.js 同为 LOWEST：两处都直接 addPool，互不覆盖。
NativeEvents.onEvent(ARMORY_EVENT_PRIORITY.LOWEST, 'net.neoforged.neoforge.event.LootTableLoadEvent', armoryHandleTableLoad)
