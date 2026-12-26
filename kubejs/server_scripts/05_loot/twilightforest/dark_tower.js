// Adds carminite to the Twilight Forest dark tower chest loot table.
// 只解析并追加独立池，不整表 encode→parse（整表序列化会清空附魔 HolderSet）。
const TWILIGHT_DARK_TOWER_TABLE = 'twilightforest:darktower_cache'
const TWILIGHT_CARMINITE = 'twilightforest:carminite'
const TWILIGHT_CARMINITE_WEIGHT = 5

const $TwilightJsonOps = Java.loadClass('com.mojang.serialization.JsonOps')
const $TwilightJsonParser = Java.loadClass('com.google.gson.JsonParser')
const $TwilightLootPool = Java.loadClass('net.minecraft.world.level.storage.loot.LootPool')

const TWILIGHT_PATCHED = {}

NativeEvents.onEvent('net.neoforged.neoforge.event.LootTableLoadEvent', event => {
    const tableId = event.getName().toString()
    if (tableId !== TWILIGHT_DARK_TOWER_TABLE || TWILIGHT_PATCHED[tableId] === true) return

    const poolJson = {
        rolls: 1,
        entries: [{
            type: 'minecraft:item',
            name: TWILIGHT_CARMINITE,
            weight: TWILIGHT_CARMINITE_WEIGHT,
            functions: [{
                function: 'minecraft:set_count',
                count: { type: 'minecraft:uniform', min: 1, max: 3 }
            }]
        }]
    }
    const parsed = $TwilightLootPool.CODEC.parse(
        $TwilightJsonOps.INSTANCE,
        $TwilightJsonParser.parseString(JSON.stringify(poolJson))
    ).result()
    if (!parsed.isPresent()) return
    event.getTable().addPool(parsed.get())
    TWILIGHT_PATCHED[tableId] = true
})
