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

function armoryOpenGui(player, heldStack, title, choices) {
  player.openChestGUI(ARMORY_COMPONENT.literal(title), 1, function (gui) {
    var xs = [1, 3, 5, 7]
    for (var i = 0; i < choices.length; i++) {
      (function (itemId, x) {
        gui.slot(x, 0, function (slot) {
          slot.setItem(Item.of(itemId))
          slot.setLeftClicked(function (event) {
            if (heldStack.isEmpty()) return
            heldStack.shrink(1)
            player.closeMenu()
            // 关界面当 tick 末尾会整格归还背包，give 晚 2 tick 才不会被覆盖
            player.server.scheduleInTicks(2, function () { player.give(Item.of(itemId)) })
          })
        })
      })(choices[i], xs[i])
    }
  })
}

ItemEvents.rightClicked('himeko_adventure:basic_weapon_box', function (event) {
  var player = event.player || event.entity
  if (!player) return
  armoryOpenGui(player, event.item, '简易武装箱 · 随机四选一', armoryDrawFour(ARMORY_SIMPLE_POOL))
  event.cancel() // cancel() 立刻抛 EventExit 中止脚本，必须放在最后一行
})

ItemEvents.rightClicked('himeko_adventure:advanced_weapon_box', function (event) {
  var player = event.player || event.entity
  if (!player) return
  armoryOpenGui(player, event.item, '进阶武装箱 · 随机四选一', armoryDrawFour(ARMORY_ADVANCED_POOL))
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
