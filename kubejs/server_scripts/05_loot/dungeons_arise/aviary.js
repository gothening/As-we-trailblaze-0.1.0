// 幻梦塔楼（DungeonsArise aviary）战利品改写 —— LootJS 版
//
// 改动：
//   aviary_barrels ：追加 2% 下界之星、5% 中子锭（两个独立池，可同爆）
//   aviary_normal  ：池 1 金锭 10->2、下界合金锭 2->10；池 2 钻石装备 -> ATM 装备
//   aviary_treasure：池 2 钻石装备 -> 振金装备；追加 20% 中子锭 / 10% 难得素粒(2~4) / 2% 启明之尘
//   三表必引子表  ：minecraft:chests/nether_bridge -> enderscape:end_city/chest
//
// 为什么不用 LootTable.DIRECT_CODEC 整表改写：整表 encode 要附魔注册表，
// LootTableLoadEvent 阶段拿不到 RegistryAccess，aviary_normal / aviary_treasure 必报
// “Can't access registry minecraft:enchantment”。LootJS 的 KubeOps 自带 RegistryOps，
// 而且只重建被点到的条目：weight、附魔 25~39、treasure 标记、condition 全部原样保留。

const $AvRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const $AvId = Java.loadClass('net.minecraft.resources.ResourceLocation')
const $AvTableRef = Java.loadClass('com.almostreliable.lootjs.core.entry.TableReferenceLootEntry')

const AVIARY_BARRELS = 'dungeons_arise:chests/aviary/aviary_barrels'
const AVIARY_NORMAL = 'dungeons_arise:chests/aviary/aviary_normal'
const AVIARY_TREASURE = 'dungeons_arise:chests/aviary/aviary_treasure'

// 池 2 只换物品，其它字段不动
const AVIARY_NORMAL_POOL2_MAP = [
	['minecraft:diamond_sword', 'allthemodium:allthemodium_sword'],
	['minecraft:diamond_boots', 'allthemodium:allthemodium_boots'],
	['minecraft:diamond_helmet', 'allthemodium:allthemodium_helmet'],
	['minecraft:diamond_leggings', 'allthemodium:allthemodium_leggings'],
	['minecraft:diamond_chestplate', 'allthemodium:allthemodium_chestplate'],
]

const AVIARY_TREASURE_POOL2_MAP = [
	['minecraft:diamond_sword', 'allthemodium:vibranium_sword'],
	['minecraft:diamond_boots', 'allthemodium:vibranium_boots'],
	['minecraft:diamond_helmet', 'allthemodium:vibranium_helmet'],
	['minecraft:diamond_leggings', 'allthemodium:vibranium_leggings'],
	['minecraft:diamond_chestplate', 'allthemodium:vibranium_chestplate'],
]

const AVIARY_OLD_SUBTABLE = 'minecraft:chests/nether_bridge'
const AVIARY_NEW_SUBTABLE = 'enderscape:end_city/chest'

function aviaryItem(id) {
	var item = $AvRegistries.ITEM.get($AvId.parse(id))
	if (item === null) {
		throw new Error('物品不存在：' + id)
	}
	return item
}

function aviaryItemId(entry) {
	return $AvRegistries.ITEM.getKey(entry.getItem()).toString()
}

// 池内条目（含 group 子条目）按映射换物品，weight / 附魔 / 条件不动
function aviaryRename(pool, map) {
	var changed = 0
	pool.modifyItemEntry(entry => {
		var id = aviaryItemId(entry)
		for (var i = 0; i < map.length; i++) {
			if (id === map[i][0]) {
				entry.setItem(aviaryItem(map[i][1]))
				changed++
				break
			}
		}
		return entry
	})
	return changed
}

function aviarySetWeight(pool, itemId, weight) {
	var changed = 0
	pool.modifyItemEntry(entry => {
		if (aviaryItemId(entry) === itemId) {
			entry.setWeight(weight)
			changed++
		}
		return entry
	})
	return changed
}

// 遍历全部池找必引子表，不依赖池下标
function aviaryReplaceSubtable(table) {
	var changed = 0
	var pools = table.getPools()
	for (var i = 0; i < pools.size(); i++) {
		pools.get(i).modifyEntry(entry => {
			if (entry instanceof $AvTableRef) {
				var location = entry.getLocation()
				if (location !== null && location.toString() === AVIARY_OLD_SUBTABLE) {
					entry.setLocation($AvId.parse(AVIARY_NEW_SUBTABLE))
					changed++
				}
			}
			return entry
		}, true)
	}
	return changed
}

LootJS.lootTables(event => {
	var barrels = event.getLootTable(AVIARY_BARRELS)
	barrels.createPool(pool => {
		pool.addEntry(LootEntry.empty().withWeight(98))
		pool.addEntry(LootEntry.of('minecraft:nether_star').withWeight(2))
	})
	barrels.createPool(pool => {
		pool.addEntry(LootEntry.empty().withWeight(95))
		pool.addEntry(LootEntry.of('avaritia:neutron_ingot').withWeight(5))
	})
	console.info('[aviary_loot] barrels：新增 2% 下界之星池 + 5% 中子锭池，子表替换 ' +
		aviaryReplaceSubtable(barrels) + ' 处')

	var normal = event.getLootTable(AVIARY_NORMAL)
	var normalPool1 = normal.getPool(1)
	if (normalPool1 !== null) {
		aviarySetWeight(normalPool1, 'minecraft:gold_ingot', 2)
		aviarySetWeight(normalPool1, 'minecraft:netherite_ingot', 10)
	}
	var normalPool2 = normal.getPool(2)
	var normalRenamed = normalPool2 === null ? 0 : aviaryRename(normalPool2, AVIARY_NORMAL_POOL2_MAP)
	console.info('[aviary_loot] normal：池 1 金锭 w2 / 下界合金锭 w10，池 2 换装 ' + normalRenamed +
		' 条，子表替换 ' + aviaryReplaceSubtable(normal) + ' 处')

	var treasure = event.getLootTable(AVIARY_TREASURE)
	var treasurePool2 = treasure.getPool(2)
	var treasureRenamed = treasurePool2 === null ? 0 : aviaryRename(treasurePool2, AVIARY_TREASURE_POOL2_MAP)
	treasure.createPool(pool => {
		pool.addEntry(LootEntry.empty().withWeight(68))
		pool.addEntry(LootEntry.of('avaritia:neutron_ingot').withWeight(20))
		pool.addEntry(LootEntry.of('allthemodium:unobtainium_nugget').withWeight(10).setCount([2, 4]))
		pool.addEntry(LootEntry.of('solsrelicsystem:dust_of_enlightenment').withWeight(2))
	})
	console.info('[aviary_loot] treasure：池 2 换装 ' + treasureRenamed +
		' 条，新增 20% 中子锭 / 10% 难得素粒(2~4) / 2% 启明之尘池，子表替换 ' +
		aviaryReplaceSubtable(treasure) + ' 处')
})
