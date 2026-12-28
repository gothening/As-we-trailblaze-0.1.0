// 战利品箱 (chest loot table) 全局编辑 —— KubeJS 7 / NeoForge 1.21.1
//
// 作用：
//   给所有战利品箱表额外追加一次必掉的星琼（1~5 个）。使用独立抽奖池，
//   不改动表内原有池的 rolls、权重、条件、函数与条目。
//
// 生效方式：监听 NeoForge LootTableLoadEvent，在内存里改写 loot table，再走一次
// 官方 codec 校验；不覆盖任何数据包 JSON。/reload 或重启后重新应用。
// 星琼独立池直接解析为 LootPool 后追加到运行时 LootTable，避免整表
// encode/re-parse：部分表含附魔等注册表引用，整表序列化在运行时并不稳定。
// 监听器注册在 EventPriority.LOWEST，保证在其它模组（例如“可视化战利品池编辑器”
// 会在同一个事件里原位替换 pools）之后执行，最终结果始终包含我们的改动。
//
// table: '*' 的含义是“所有战利品箱表”，判定规则见 chestLootIsChestTable()：
//   - 路径以 chest/ 或 chests/ 开头，或包含 /chest/、/chests/ 目录段；
//   - 或路径以 /chest 结尾；
//   - 以及 EXTRA_CHEST_TABLES 里按实例数据（结构 NBT / 模组代码）核实过的表。
//   不匹配方块掉落、实体掉落、钓鱼、考古、花盆、刷怪笼等非箱子表。
//
// 已排除的注入载荷表（CHEST_LOOT_PAYLOAD_TABLES）：它们通过 neoforge:add_table
// 全局战利品修饰符被“注入”到箱子里，本身不是箱子表；若给它们也加星琼，箱子会
// 因为注入而拿到第二份。
//
// CHEST_LOOT_SKIP_ADD 里的表有依据确认“必然经由已打补丁的子表产出”
// （试炼密室 reward 子表、暮色森林 vault 包装表），跳过添加以免一次生成拿两份。
//
// 覆盖范围、已知例外与回归测试见 kubejs/REF/_analysis/loot_coverage_check.js。

const CHEST_LOOT_EDITS = [

	{
		table: '*',
		newPool: [{ item: 'primogemcraft:stellar_jade', weight: 1, min: 1, max: 5 }],
		rolls: 1,
	},
]

// LootTableLoadEvent 只能按表 ID 分派，拿不到容器方块类型；下面两张清单是按本实例
// 结构 NBT 实证过的「容器 -> 战利品表」映射。

// 紫珀战利品箱子（quark:lootr_purpur_chest / trapped_lootr_purpur_chest）承载的 9 张表
const PURPUR_CHEST_TABLES = [
	'repurposed_structures:chests/ancient_cities/end',
	'repurposed_structures:chests/ancient_cities/end_spawner_box',
	'repurposed_structures:chests/pyramids/end',
	'repurposed_structures:chests/ruined_portals/end/large_portal',
	'repurposed_structures:chests/ruined_portals/end/small_portal',
	'repurposed_structures:chests/shipwrecks/end/map',
	'repurposed_structures:chests/shipwrecks/end/supply',
	'repurposed_structures:chests/shipwrecks/end/treasure',
	'repurposed_structures:trapped_chests/pyramids/end',
]

// 战利品潜影盒（lootr:lootr_shulker）承载的 10 张表
const LOOTR_SHULKER_TABLES = [
	'minecraft:chests/end_city_treasure',
	'nova_structures:chests/end_castle/castle_bar',
	'nova_structures:chests/end_castle/castle_brewing',
	'nova_structures:chests/end_castle/lesser_loot',
	'nova_structures:chests/end_castle/supply',
	'nova_structures:chests/end_lighthouse/supply_lighthouse',
	'repurposed_structures:shulker_boxes/outposts/end',
	'repurposed_structures:shulker_boxes/strongholds/end_hallway',
	'repurposed_structures:shulker_boxes/strongholds/end_library',
	'repurposed_structures:shulker_boxes/strongholds/end_storage_room',
]

// 权重逐级降低：每箱必抽一次，ATM锭 60% / 振金锭 30% / 难得素粒 10%
PURPUR_CHEST_TABLES.forEach(id => CHEST_LOOT_EDITS.push({
	table: id,
	newPool: [
		{ item: 'allthemodium:allthemodium_ingot', weight: 6 },
		{ item: 'allthemodium:vibranium_ingot', weight: 3 },
		{ item: 'allthemodium:unobtainium_nugget', weight: 1 },
	],
	rolls: 1,
}))

// minecraft:tag 的 name 不带 #；标签内 7 个物品等概率，empty 权重 9 把命中压到 10%
LOOTR_SHULKER_TABLES.forEach(id => CHEST_LOOT_EDITS.push({
	table: id,
	newPool: [
		{ type: 'empty', weight: 9 },
		{ item: 'c:ysjinshu', tag: true, weight: 1 },
	],
	rolls: 1,
}))

// ---------------------------------------------------------------------------
// 箱子表判定用的补充数据（按当前实例的 jar / 结构 NBT / 模组代码核实）
// ---------------------------------------------------------------------------

const EXTRA_CHEST_TABLES = [
	// AoA3 结构箱（其余 AoA3 structures/* 引用在 3.7.16.1 中已无对应表，属失效引用）
	'aoa3:structures/barathos/campsites/supplies',
	'aoa3:structures/barathos/resource_pit/main',
	'aoa3:structures/barathos/resource_pit/supplies',
	'aoa3:structures/precasia/precasian_lotto_hovel/main',
	// Dungeons And Villages DeeperAndDarker
	'pv:dungeon/gloom_dungeon',
	'pv:dungeon/sculk_dungeon',
	// Supplementaries 大帆船箱
	'supplementaries:loot/galleon/key',
	// 暮色森林 TFLootTables 箱子表（非 chests/ 命名）
	'twilightforest:aurora_cache',
	'twilightforest:aurora_room',
	'twilightforest:camp_tent',
	'twilightforest:darktower_cache',
	'twilightforest:darktower_key',
	'twilightforest:fallen_trunk_loot',
	'twilightforest:fancy_well',
	'twilightforest:foundation_basement',
	'twilightforest:graveyard',
	'twilightforest:hedge_cloth',
	'twilightforest:hedge_maze',
	'twilightforest:hill_1',
	'twilightforest:hill_2',
	'twilightforest:hill_3',
	'twilightforest:labyrinth_dead_end',
	'twilightforest:labyrinth_room',
	'twilightforest:labyrinth_vault',
	'twilightforest:labyrinth_vault_jackpot',
	'twilightforest:stronghold_cache',
	'twilightforest:stronghold_room',
	'twilightforest:tree_cache',
	'twilightforest:troll_garden',
	'twilightforest:troll_vault',
	'twilightforest:troll_vault_with_lamp',
	'twilightforest:well',
]

// 这些表是 neoforge:add_table 全局战利品修饰符的“载荷”，会被注入到真正的箱子表里，
// 自身不是箱子表。给它们加星琼会让被注入的箱子拿到两份，因此这里只登记、不加星琼。
const CHEST_LOOT_PAYLOAD_TABLES = [
	'enderio:chests/alloy_loot',
	'enderio:chests/common_loot',
	'flavor_immersed_daily:chests/wugang_axe',
	'touhou_little_maid:chest/ender_chest_backpack',
	'touhou_little_maid:chest/furnace_or_crafting_table_backpack',
	'touhou_little_maid:chest/maid_buried_treasure',
	'touhou_little_maid:chest/normal_backpack',
	'touhou_little_maid:chest/normal_bauble',
	'touhou_little_maid:chest/power_point',
	'touhou_little_maid:chest/random_board_state',
	'touhou_little_maid:chest/rare_bauble',
	'touhou_little_maid:chest/shrine_less',
	'touhou_little_maid:chest/shrine_more',
	'touhou_little_maid:chest/spawn_bonus',
	'touhou_little_maid:chest/structure_spawn_maid_gift',
	'touhou_little_maid:chest/tank_backpack',
	'touhou_little_maid:chest/very_rare_bauble',
	// end_city_restore.js 会把这两张载荷表引用进 Enderscape 末地城箱子，登记以免星琼出两份
	'artifacts:inject/chests/end_city_treasure',
	'thetitansneo:chests/end_city_treasure',
]

// 这些表只跳过“添加星琼”。
// - minecraft:chests/trial_chambers/reward_* 是 reward / reward_ominous 的内部子表，
//   试炼奖励箱由父表拿一次星琼即可；
// - twilightforest:troll_vault_with_lamp / labyrinth_vault_jackpot 必然内嵌基础 vault 表，
//   基础 vault 表已单独打补丁，箱子会经由嵌套引用拿到一次。
const CHEST_LOOT_SKIP_ADD = [
	'minecraft:chests/trial_chambers/reward_common',
	'minecraft:chests/trial_chambers/reward_ominous_common',
	'minecraft:chests/trial_chambers/reward_ominous_rare',
	'minecraft:chests/trial_chambers/reward_ominous_unique',
	'minecraft:chests/trial_chambers/reward_rare',
	'minecraft:chests/trial_chambers/reward_unique',
	'twilightforest:labyrinth_vault_jackpot',
	'twilightforest:troll_vault_with_lamp',
]

// 打开后会为每张改动的表输出一行日志（排查用；平时只记录错误）。
const CHEST_LOOT_LOG_EACH_TABLE = false

// ---------------------------------------------------------------------------
// 执行逻辑
// ---------------------------------------------------------------------------

const $ChestLootTable = Java.loadClass('net.minecraft.world.level.storage.loot.LootTable')
const $ChestJsonOps = Java.loadClass('com.mojang.serialization.JsonOps')
const $ChestLootPool = Java.loadClass('net.minecraft.world.level.storage.loot.LootPool')
const $ChestJsonObject = Java.loadClass('com.google.gson.JsonObject')
const $ChestJsonArray = Java.loadClass('com.google.gson.JsonArray')
const $ChestJsonPrimitive = Java.loadClass('com.google.gson.JsonPrimitive')
const $ChestInteger = Java.loadClass('java.lang.Integer')
const $ChestEventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')

function chestLootIsChestTable(tableId) {
	if (EXTRA_CHEST_TABLES.indexOf(tableId) !== -1) {
		return true
	}

	const colon = tableId.indexOf(':')
	const path = colon === -1 ? tableId : tableId.substring(colon + 1)
	if (path.indexOf('blocks/') === 0 || path.indexOf('entities/') === 0 || path.indexOf('items/') === 0) {
		return false
	}

	if (path.indexOf('chest/') === 0 || path.indexOf('chests/') === 0) {
		return true
	}
	if (path.indexOf('/chest/') !== -1 || path.indexOf('/chests/') !== -1) {
		return true
	}
	return path.length >= 6 && path.substring(path.length - 6) === '/chest'
}

// 按表 ID 归组，避免每张表都遍历全部编辑
const CHEST_LOOT_BY_TABLE = {}
const CHEST_LOOT_WILDCARD_EDITS = []
CHEST_LOOT_EDITS.forEach(edit => {
	if (edit.table === '*') {
		CHEST_LOOT_WILDCARD_EDITS.push(edit)
		return
	}
	const list = CHEST_LOOT_BY_TABLE[edit.table]
	if (list === undefined) {
		CHEST_LOOT_BY_TABLE[edit.table] = [edit]
	} else {
		list.push(edit)
	}
})

const CHEST_LOOT_STATS = {
	chestTables: 0,
	added: 0,
	skippedAdd: 0,
	failed: 0,
}

// 读取 DataResult 的失败原因，避免把编码/解码失败静默当成成功
function chestLootResultError(dataResult) {
	let message = '未知原因'
	let error
	let detail
	try {
		error = dataResult.error()
		if (error.isPresent()) {
			detail = error.get()
			// Rhino 的动态类型信息拿不到 DataResult.Error.message()，用反射取错误文本
			message = String(detail.getClass().getMethod('message').invoke(detail))
		}
	} catch (ignored) {
	}
	return message
}

// 同一张表在一次加载中只处理一次，避免重复事件导致重复追加星琼池
const CHEST_LOOT_PATCHED_TABLES = {}

function chestLootHandleTableLoad(event) {
	try {
		chestLootApplyTableEdits(event)
	} catch (error) {
		CHEST_LOOT_STATS.failed++
		console.error('[chest_loot] 处理战利品表时发生异常，已跳过该表（不影响世界加载）：' + error)
	}
}

function chestLootApplyTableEdits(event) {
	const tableId = event.getName().toString()
	const exactEdits = CHEST_LOOT_BY_TABLE[tableId]
	const isChestTable = chestLootIsChestTable(tableId)
	if (exactEdits === undefined && CHEST_LOOT_WILDCARD_EDITS.length === 0) {
		return
	}
	if (exactEdits === undefined && !isChestTable) {
		return
	}

	const isPayload = CHEST_LOOT_PAYLOAD_TABLES.indexOf(tableId) !== -1
	const skipAdd = CHEST_LOOT_SKIP_ADD.indexOf(tableId) !== -1

	const poolEdits = []
	const addEdits = []
	if (exactEdits !== undefined) {
		exactEdits.forEach(edit => {
			if (edit.newPool !== undefined) {
				poolEdits.push(edit)
			}
			if (edit.add !== undefined) {
				addEdits.push({ edit: edit, poolIndex: edit.pool === undefined ? 0 : edit.pool })
			}
		})
	}
	CHEST_LOOT_WILDCARD_EDITS.forEach(edit => {
		if (!isChestTable || isPayload) {
			return
		}
		if (edit.newPool !== undefined && !skipAdd) {
			poolEdits.push(edit)
		}
		if (edit.add !== undefined) {
			addEdits.push({ edit: edit, poolIndex: edit.pool === undefined ? 0 : edit.pool })
		}
	})
	if (poolEdits.length === 0 && addEdits.length === 0) {
		if (skipAdd && isChestTable) {
			CHEST_LOOT_STATS.skippedAdd++
		}
		return
	}
	if (CHEST_LOOT_PATCHED_TABLES[tableId] === true) {
		return
	}

	const table = event.getTable()
	// Rhino（KubeJS 打包的犀牛）在函数体内的块级 const/let 有槽位重声明缺陷：
	// 之前 const directAdded 写在 if 块里必定抛 InternalError，这里把声明提升到函数顶部。
	let directAdded = 0
	const encodedResult = $ChestLootTable.DIRECT_CODEC.encodeStart($ChestJsonOps.INSTANCE, table)
	const encoded = encodedResult.result()
	if (!encoded.isPresent()) {
		// 部分表含附魔等注册表引用，整表序列化在运行时不稳定；
		// 这里不整表改写，只解析独立星琼池并直接追加到运行时表。
		directAdded = chestLootAddPoolsDirect(table, tableId, poolEdits)
		CHEST_LOOT_PATCHED_TABLES[tableId] = true
		if (addEdits.length > 0) {
			console.warn('[chest_loot] ' + tableId + ' 整表编码失败，已跳过 ' + addEdits.length + ' 条 add 编辑')
		}
		if (directAdded > 0) {
			console.warn('[chest_loot] ' + tableId + ' 整表编码失败，已直接追加独立星琼池：' + chestLootResultError(encodedResult))
		} else if (poolEdits.length > 0) {
			console.error('[chest_loot] ' + tableId + ' 编码失败且星琼池未能追加：' + chestLootResultError(encodedResult))
			CHEST_LOOT_STATS.failed++
		}
		return
	}

	const root = encoded.get().getAsJsonObject()
	// 整表序列化会把附魔函数的 options（注册表 HolderSet）写成空数组 []；
	// parse 回来的表附魔候选集为空，enchant_with_levels 只会把 book 换成空附魔书。
	// 检出该情形就放弃整表改写，退回"只追加独立池"，原表对象（含已绑定的附魔标签）保持不动。
	if (chestLootHasEmptiedEnchantOptions(root)) {
		directAdded = chestLootAddPoolsDirect(table, tableId, poolEdits)
		CHEST_LOOT_PATCHED_TABLES[tableId] = true
		if (addEdits.length > 0) {
			console.warn('[chest_loot] ' + tableId + ' 附魔 options 被序列化写空，已放弃整表改写，同时跳过 ' + addEdits.length + ' 条 add 编辑')
		}
		if (directAdded > 0) {
			console.warn('[chest_loot] ' + tableId + ' 附魔 options 被序列化写空，已改为直接追加独立星琼池（原表附魔函数保持不变）')
		}
		return
	}

	const pools = chestLootPools(root)
	const log = []
	let added = 0

	poolEdits.forEach(edit => {
		if (!chestLootPoolConflicts(pools, edit.newPool)) {
			const rolls = edit.rolls === undefined ? 1 : edit.rolls
			chestLootAddPool(pools, edit.newPool, rolls)
			added++
			log.push('新增独立池 ' + edit.newPool.length + ' 条 rolls=' + rolls)
		}
	})
	addEdits.forEach(item => {
		const count = chestLootAddToPool(pools, item.poolIndex, item.edit.add)
		if (count > 0) {
			log.push('池 ' + item.poolIndex + ' 追加 ' + count + ' 条')
		}
	})

	if (log.length === 0) {
		CHEST_LOOT_PATCHED_TABLES[tableId] = true
		return
	}

	const parsedResult = $ChestLootTable.DIRECT_CODEC.parse($ChestJsonOps.INSTANCE, root)
	const parsed = parsedResult.result()
	if (!parsed.isPresent()) {
		console.error('[chest_loot] ' + tableId + ' 改后结构非法，整表放弃：' + chestLootResultError(parsedResult))
		CHEST_LOOT_STATS.failed++
		return
	}

	event.setTable(parsed.get())
	CHEST_LOOT_PATCHED_TABLES[tableId] = true
	CHEST_LOOT_STATS.chestTables++
	CHEST_LOOT_STATS.added += added
	if (CHEST_LOOT_LOG_EACH_TABLE) {
		console.info('[chest_loot] ' + tableId + ': ' + log.join('；'))
	}
}

// 注册在 LOWEST：保证在其它模组（如可视化战利品池编辑器）处理完同一个事件后再生效。
// 若当前 KubeJS 版本不支持带优先级的重载，则回退到默认优先级（该模组的监听器在模组
// 加载期注册，通常也会先于 KubeJS 脚本执行）。
let chestLootPriorityRegistered = false
try {
	NativeEvents.onEvent($ChestEventPriority.LOWEST, 'net.neoforged.neoforge.event.LootTableLoadEvent', chestLootHandleTableLoad)
	chestLootPriorityRegistered = true
} catch (priorityError) {
	console.warn('[chest_loot] 低优先级事件注册失败，回退默认优先级：' + priorityError)
}
if (!chestLootPriorityRegistered) {
	NativeEvents.onEvent('net.neoforged.neoforge.event.LootTableLoadEvent', chestLootHandleTableLoad)
}

try {
	ServerEvents.loaded(event => {
		console.info('[chest_loot] 全局规则汇总：处理 ' + CHEST_LOOT_STATS.chestTables +
			' 张箱子表，新增星琼池 ' + CHEST_LOOT_STATS.added +
			' 个，安全跳过 ' + CHEST_LOOT_STATS.skippedAdd +
			' 张，失败 ' + CHEST_LOOT_STATS.failed + ' 张')
	})
} catch (loadedEventError) {
	console.warn('[chest_loot] 服务端 loaded 事件不可用，跳过汇总日志：' + loadedEventError)
}

// 检出"整表序列化把附魔函数 options 写空"的表：序列化时若附魔标签尚未绑定，
// HolderSet 会被写成 []，parse 回来即空候选集。这类表一律不做整表改写。
// 注意：Rhino 块级 const/let 有槽位重声明缺陷，本函数只用 var。
function chestLootHasEmptiedEnchantOptions(node) {
	if (node === null || node === undefined) {
		return false
	}
	if (node.isJsonArray()) {
		var array = node.getAsJsonArray()
		for (var i = 0; i < array.size(); i++) {
			if (chestLootHasEmptiedEnchantOptions(array.get(i))) {
				return true
			}
		}
		return false
	}
	if (node.isJsonObject()) {
		var obj = node.getAsJsonObject()
		if (obj.has('function') && obj.has('options')) {
			var fn = obj.get('function').getAsString()
			if (fn.equals('minecraft:enchant_with_levels') || fn.equals('minecraft:enchant_randomly')) {
				var options = obj.get('options')
				if (options.isJsonArray() && options.getAsJsonArray().size() === 0) {
					return true
				}
			}
		}
		var iterator = obj.entrySet().iterator()
		while (iterator.hasNext()) {
			if (chestLootHasEmptiedEnchantOptions(iterator.next().getValue())) {
				return true
			}
		}
		return false
	}
	return false
}

function chestLootPools(root) {
	if (!root.has('pools')) {
		root.add('pools', new $ChestJsonArray())
	}
	return root.getAsJsonArray('pools')
}

// count 固定为 1 时不写 functions，和原版箱子表风格一致
function chestLootEntry(spec) {
	const entry = new $ChestJsonObject()
	if (spec.type === 'empty') {
		entry.add('type', new $ChestJsonPrimitive('minecraft:empty'))
	} else if (spec.tag === true) {
		// 1.21.1 的 TagEntry 必须有 expand；false = 从标签里等概率取 1 个物品
		entry.add('type', new $ChestJsonPrimitive('minecraft:tag'))
		entry.add('name', new $ChestJsonPrimitive(spec.item))
		entry.add('expand', new $ChestJsonPrimitive(false))
	} else {
		entry.add('type', new $ChestJsonPrimitive('minecraft:item'))
		entry.add('name', new $ChestJsonPrimitive(spec.item))
	}
	entry.add('weight', new $ChestJsonPrimitive($ChestInteger.valueOf(spec.weight === undefined ? 1 : spec.weight)))

	const min = spec.min === undefined ? 1 : spec.min
	const max = spec.max === undefined ? min : spec.max
	if (min !== 1 || max !== 1) {
		const count = new $ChestJsonObject()
		count.add('type', new $ChestJsonPrimitive('minecraft:uniform'))
		count.add('min', new $ChestJsonPrimitive($ChestInteger.valueOf(min)))
		count.add('max', new $ChestJsonPrimitive($ChestInteger.valueOf(max)))

		const setCount = new $ChestJsonObject()
		setCount.add('function', new $ChestJsonPrimitive('minecraft:set_count'))
		setCount.add('count', count)

		const functions = new $ChestJsonArray()
		functions.add(setCount)
		entry.add('functions', functions)
	}
	return entry
}

function chestLootAddToPool(pools, poolIndex, specs) {
	if (pools.size() === 0) {
		chestLootAddPool(pools, [], 1)
	}
	const index = Math.min(Math.max(poolIndex, 0), pools.size() - 1)
	const pool = pools.get(index).getAsJsonObject()
	if (!pool.has('entries')) {
		pool.add('entries', new $ChestJsonArray())
	}

	const entries = pool.getAsJsonArray('entries')
	let added = 0
	specs.forEach(spec => {
		if (chestLootHasItem(entries, spec.item)) {
			return
		}
		entries.add(chestLootEntry(spec))
		added++
	})
	return added
}

function chestLootAddPool(pools, specs, rolls) {
	pools.add(chestLootPoolJson(specs, rolls))
}

function chestLootPoolJson(specs, rolls) {
	const entries = new $ChestJsonArray()
	specs.forEach(spec => entries.add(chestLootEntry(spec)))

	const pool = new $ChestJsonObject()
	pool.add('rolls', new $ChestJsonPrimitive($ChestInteger.valueOf(rolls)))
	pool.add('entries', entries)
	return pool
}

// 整表无法编码时的后备路径：只解析独立星琼池，再直接追加到运行时 LootTable。
// 运行时 LootTable 在 LootTableLoadEvent 阶段尚未 freeze，addPool 可用。
function chestLootAddPoolsDirect(table, tableId, poolEdits) {
	let added = 0
	poolEdits.forEach(edit => {
		const rolls = edit.rolls === undefined ? 1 : edit.rolls
		const parsedResult = $ChestLootPool.CODEC.parse($ChestJsonOps.INSTANCE, chestLootPoolJson(edit.newPool, rolls))
		const parsed = parsedResult.result()
		if (!parsed.isPresent()) {
			console.error('[chest_loot] ' + tableId + ' 星琼池解析失败：' + chestLootResultError(parsedResult))
			CHEST_LOOT_STATS.failed++
			return
		}
		try {
			table.addPool(parsed.get())
			added++
			CHEST_LOOT_STATS.chestTables++
			CHEST_LOOT_STATS.added++
			if (CHEST_LOOT_LOG_EACH_TABLE) {
				console.info('[chest_loot] ' + tableId + ': 直接追加独立池 rolls=' + rolls)
			}
		} catch (addError) {
			console.error('[chest_loot] ' + tableId + ' 直接追加星琼池失败：' + addError)
			CHEST_LOOT_STATS.failed++
		}
	})
	return added
}

function chestLootTableHasItem(pools, itemId) {
	for (let i = 0; i < pools.size(); i++) {
		const pool = pools.get(i).getAsJsonObject()
		if (pool.has('entries') && chestLootHasItem(pool.getAsJsonArray('entries'), itemId)) {
			return true
		}
	}
	return false
}

// 池内任意物品已存在则不重复追加整个池，避免 /reload 重复触发或编辑器保存的表被二次添加
function chestLootPoolConflicts(pools, specs) {
	for (let i = 0; i < specs.length; i++) {
		if (chestLootTableHasItem(pools, specs[i].item)) {
			return true
		}
	}
	return false
}

function chestLootHasItem(entries, itemId) {
	for (let i = 0; i < entries.size(); i++) {
		const entry = entries.get(i)
		if (!entry.isJsonObject()) {
			continue
		}
		const obj = entry.getAsJsonObject()
		if (obj.has('name')) {
			// KubeJS 的 Rhino 对不同实例的 java.lang.String 用 === / indexOf 会返回 false，
			// 这里用 Java String.equals 做内容比较，保证星琼去重在运行时真正生效。
			const name = obj.get('name').getAsString()
			if (name.equals(String(itemId))) {
				return true
			}
		}
		if (obj.has('children') && chestLootHasItem(obj.getAsJsonArray('children'), itemId)) {
			return true
		}
	}
	return false
}
