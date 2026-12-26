// 补回被 Enderscape 架空的末地城奖励池 —— 只改 KubeJS，不动任何 jar
//
// 背景：7 个模组把奖励注入 minecraft:chests/end_city_treasure，但 Enderscape 用
//   resourcepacks/new_end_cities 把结构换成 enderscape:end_city 后，原表成了死表。
// 做法同 template_chest_loot.js 的 direct 分支：把 LootPool JSON 解析后直接 addPool
//   到运行时 LootTable，不整表 encode（末地城表含附魔注册表引用，整表序列化不稳定）。

const $EndCityJsonOps = Java.loadClass('com.mojang.serialization.JsonOps')
const $EndCityJsonParser = Java.loadClass('com.google.gson.JsonParser')
const $EndCityLootPool = Java.loadClass('net.minecraft.world.level.storage.loot.LootPool')
const $EndCityEventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')

// 原版末地城所有箱子共用一张表，Enderscape 拆成以下 3 张。
// spawner/basic 是刷怪笼旁小箱、spawner/key 是必掉钥匙的机制表，不补。
const END_CITY_RESTORE_TABLES = [
	'enderscape:end_city/chest',
	'enderscape:end_city/vault',
	'enderscape:end_city/elytra_vault',
]

// 每项是一个完整 LootPool，等价于对应模组原本注入原版末地城表的内容。
const END_CITY_RESTORE_POOLS = [
	// 奇异饰品：载荷表自带 30% 的稀有度条件池（5 种饰品）
	{
		rolls: 1,
		entries: [{ type: 'minecraft:loot_table', value: 'artifacts:inject/chests/end_city_treasure' }],
	},
	// 夸克：原本是往原版池 1 追加唱片条目（weight 5 / quality 1，池 1 权重和 85、rolls 2~6）。
	// 这里用独立池 + empty 85 复刻同一分布，不改动 Enderscape 自己的池。
	{
		rolls: { type: 'minecraft:uniform', min: 2, max: 6 },
		entries: [
			{ type: 'minecraft:item', name: 'quark:music_disc_endermosh', weight: 5, quality: 1 },
			{ type: 'minecraft:empty', weight: 85 },
		],
	},
	// 末影接口：neoforge:add_table 的 common_loot 载荷表
	{
		rolls: 1,
		entries: [{ type: 'minecraft:loot_table', value: 'enderio:chests/common_loot' }],
	},
	// 泰坦生物 Neo：两个 10% 池（诡异凋灵娃娃 / RNG Relinquisher）
	{
		rolls: 1,
		entries: [{ type: 'minecraft:loot_table', value: 'thetitansneo:chests/end_city_treasure' }],
	},
	// Sol's Relic System 星核：原代码按配置动态算权重，这里按本实例配置硬编码：
	// tier1/2/3 = 1/3/8% × endCityMultiplier 3.0 = 3/9/24%（合计 36%），比例 1:3:8。
	// shortcut: 改 sols 配置后需同步这里的 chance/weight，否则概率会漂移。
	{
		rolls: 1,
		conditions: [{ condition: 'minecraft:random_chance', chance: 0.36 }],
		entries: [
			{ type: 'minecraft:item', name: 'solsrelicsystem:aster_core_tier1', weight: 1 },
			{ type: 'minecraft:item', name: 'solsrelicsystem:aster_core_tier2', weight: 3 },
			{ type: 'minecraft:item', name: 'solsrelicsystem:aster_core_tier3', weight: 8 },
		],
	},
	// Sol's Relic System 启明之尘：dustEndCityChance = 7%
	{
		rolls: 1,
		conditions: [{ condition: 'minecraft:random_chance', chance: 0.07 }],
		entries: [{ type: 'minecraft:item', name: 'solsrelicsystem:dust_of_enlightenment' }],
	},
]

const END_CITY_RESTORED = {}

NativeEvents.onEvent($EndCityEventPriority.LOWEST, 'net.neoforged.neoforge.event.LootTableLoadEvent', event => {
	const tableId = event.getName().toString()
	if (END_CITY_RESTORE_TABLES.indexOf(tableId) === -1 || END_CITY_RESTORED[tableId] === true) {
		return
	}
	const table = event.getTable()
	let added = 0
	END_CITY_RESTORE_POOLS.forEach(poolJson => {
		const json = $EndCityJsonParser.parseString(JSON.stringify(poolJson))
		const result = $EndCityLootPool.CODEC.parse($EndCityJsonOps.INSTANCE, json)
		if (!result.result().isPresent()) {
			console.error('[end_city_restore] ' + tableId + ' 池解析失败：' + result.error())
			return
		}
		table.addPool(result.result().get())
		added++
	})
	END_CITY_RESTORED[tableId] = true
	console.info('[end_city_restore] ' + tableId + ' 补回 ' + added + '/' + END_CITY_RESTORE_POOLS.length + ' 个池')
})
