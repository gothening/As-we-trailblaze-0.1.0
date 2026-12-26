// 金字塔地牢（allthemodium:ancient_pyramid）刷怪笼怪物强化：
// 最大生命、攻击伤害 = 该怪自身基础值 ×4。
//
// 为什么必须分两段（checkSpawn 打标 → spawned 改属性）：
//   BaseSpawner.java:154-164 先调 EventHooks.finalizeMobSpawnSpawner(...)，
//   EventHooks.java:346-355 里先 post FinalizeSpawnEvent（即 checkSpawn），再调 mob.finalizeSpawn(...)；
//   WitherSkeleton.java:82 在 finalizeSpawn 内把 ATTACK_DAMAGE 重设回 4.0，
//   所以在 checkSpawn 里改攻击力会被它自己覆盖，属性只能在 spawned（EntityJoinLevelEvent）落地。
//
// 只处理刷怪笼产的怪：checkSpawn 的 event.spawner 非 null 才可能是刷怪笼/试炼刷怪笼，
// 自然生成走 EventHooks.java:320（spawner 为 null），不会被打标。

var PYR_DIM = 'allthemodium:the_other'
var PYR_STRUCT = 'allthemodium:ancient_pyramid'
var PYR_MARK = 'awt_pyr_mark'   // 这只怪来自金字塔刷怪笼（checkSpawn 打标）
var PYR_DONE = 'awt_pyr_done'   // 已强化过，区块重载不再乘第二次
var PYR_TYPES = ['minecraft:zombie', 'minecraft:skeleton', 'minecraft:witch', 'minecraft:wither_skeleton']

const PYR_ATTR = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
const PYR_ENTITY = Java.loadClass('net.minecraft.world.entity.Entity')
const PYR_STRUCT_KEY = Java.loadClass('net.minecraft.core.registries.Registries').STRUCTURE

// 结构判定：structureManager 按属性取；registryAccess 实测取到方法对象，必须调用。
// 与 08_advancements/awt_trailblaze.js 的结构判定写法保持一致。
function pyrInStructure(level, pos) {
    var sm = level.structureManager
    if (!sm) return false
    var reg = level.registryAccess().registryOrThrow(PYR_STRUCT_KEY)
    var it = sm.getAllStructuresAt(pos).keySet().iterator()
    while (it.hasNext()) {
        var s = it.next()
        if (String(reg.getKey(s)) !== PYR_STRUCT) continue
        return sm.getStructureWithPieceAt(pos, s).isValid()
    }
    return false
}

// checkSpawn：只判来源（维度 + 刷怪笼方块 + 结构范围），不动属性
function pyrMark(event) {
    var spawner = event.spawner
    if (!spawner) return
    var block = spawner.block()
    if (!block) return
    if (String(block.getDimension()) !== PYR_DIM) return
    var data = event.entity.persistentData
    if (data.getBoolean(PYR_MARK)) return
    if (!pyrInStructure(event.getLevel(), block.getPos())) return
    data.putBoolean(PYR_MARK, true)
}

PYR_TYPES.forEach(function (id) {
    EntityEvents.checkSpawn(id, pyrMark)
})

// spawned：此时 finalizeSpawn 已跑完，属性是最终基础值
EntityEvents.spawned(function (event) {
    var entity = event.entity
    var data = entity.persistentData
    if (!data.getBoolean(PYR_MARK) || data.getBoolean(PYR_DONE)) return
    var hp = entity.getAttribute(PYR_ATTR.MAX_HEALTH)
    if (hp) hp.setBaseValue(hp.getBaseValue() * 4)
    var atk = entity.getAttribute(PYR_ATTR.ATTACK_DAMAGE)
    if (atk) atk.setBaseValue(atk.getBaseValue() * 4)
    entity.setHealth(entity.getMaxHealth())   // 用加成后的有效上限补满
    data.putBoolean(PYR_DONE, true)
})

// DamageSource 的 getter 在本实例 Rhino 里解析不稳定（#71 报错），两种写法各试一次；
// 取到的不是 Entity（Function 对象或 undefined）就当作拿不到，避免每次挨打都抛错刷日志。
function pyrAsEntity(src, prop, getter) {
    var v = src[prop]
    if (v instanceof PYR_ENTITY) return v
    try { v = src[getter]() } catch (err) { v = null }
    return (v instanceof PYR_ENTITY) ? v : null
}

// 间接伤害补乘：attack_damage 只管近战，箭矢与女巫药水不吃属性。
// 只在上游是已打标的怪、且直接伤害源不是它自己（排除近战）时乘 4，避免与属性双乘。
EntityEvents.beforeHurt(function (event) {
    var src = event.source
    var attacker = pyrAsEntity(src, 'entity', 'getEntity')
    if (!attacker || !attacker.persistentData.getBoolean(PYR_MARK)) return
    var direct = pyrAsEntity(src, 'directEntity', 'getDirectEntity')
    if (direct && direct.getStringUUID() === attacker.getStringUUID()) return
    event.damage = event.damage * 4
})
