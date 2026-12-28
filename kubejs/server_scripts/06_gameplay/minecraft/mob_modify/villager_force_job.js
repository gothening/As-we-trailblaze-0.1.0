// 兜底：给无职业成年村民直接赋职业，绕过 AcquirePoi 的 path.canReach() 前置
// 复刻原版 AssignProfessionFromJobSite 的收尾：写 JOB_SITE → setVillagerData → refreshBrain
// 站点选择：半径内最近的、能反查到职业的空闲站；占位走 PoiManager.take（失败只告警，不影响赋职）
// 所有顶层标识符带 VFJ_ 前缀，避免与其它 server_scripts 的全局 const 冲突
var $VFJVillager = Java.loadClass('net.minecraft.world.entity.npc.Villager')
var $VFJProfession = Java.loadClass('net.minecraft.world.entity.npc.VillagerProfession')
var $VFJRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
var $VFJMemory = Java.loadClass('net.minecraft.world.entity.ai.memory.MemoryModuleType')
var $VFJOccupancy = Java.loadClass('net.minecraft.world.entity.ai.village.poi.PoiManager$Occupancy')
var $VFJGlobalPos = Java.loadClass('net.minecraft.core.GlobalPos')
var $VFJAABB = Java.loadClass('net.minecraft.world.phys.AABB')
var $VFJLevel = Java.loadClass('net.minecraft.server.level.ServerLevel')
var $VFJMap = Java.loadClass('java.util.IdentityHashMap')
var $VFJLong = Java.loadClass('java.lang.Long')

var VFJ_RADIUS = 20
var VFJ_SCAN = 96
var VFJ_INTERVAL = 100
var VFJ_TAG = '[VFJ] '
var VFJ_NONE = $VFJProfession.NONE
var VFJ_PRED = VFJ_NONE.acquirableJobSite()

// POI 类型 -> 职业：反向遍历所有已注册职业的 heldJobSite（含模组职业）
var VFJ_MAP = new $VFJMap()
var VFJ_PROFS = $VFJRegistries.VILLAGER_PROFESSION.stream().toList()
var VFJ_POIS = $VFJRegistries.POINT_OF_INTEREST_TYPE.holders().toList()
for (var vfjI = 0; vfjI < VFJ_POIS.size(); vfjI++) {
	var vfjHolder = VFJ_POIS.get(vfjI)
	for (var vfjJ = 0; vfjJ < VFJ_PROFS.size(); vfjJ++) {
		var vfjProf = VFJ_PROFS.get(vfjJ)
		if (vfjProf == VFJ_NONE) continue
		if (vfjProf.heldJobSite().test(vfjHolder)) {
			VFJ_MAP.put(vfjHolder.value(), vfjProf)
			break
		}
	}
}
console.info(VFJ_TAG + 'loaded, mapped poi types=' + VFJ_MAP.size())

var vfjTicketWarned = false
var vfjTicks = 0
var vfjStat = { villager: 0, ok: 0, rej: 0, none: 0 }

function vfjDistSqr(a, b) {
	var dx = a.getX() - b.getX()
	var dy = a.getY() - b.getY()
	var dz = a.getZ() - b.getZ()
	return dx * dx + dy * dy + dz * dz
}

function vfjAssignJob(level, pm, v, cache) {
	var pos = v.blockPosition()
	var recs = pm.getInRange(VFJ_PRED, pos, VFJ_RADIUS, $VFJOccupancy.HAS_SPACE).toList()
	var best = null
	var bestProf = null
	for (var k = 0; k < recs.size(); k++) {
		var rec = recs.get(k)
		var pt = rec.getPoiType().value()
		var prof = VFJ_MAP.get(pt)
		if (prof == null) continue
		// 不用 pt.is()：Lootr 的 MixinPoiType 把 lootr 桶在 is() 里强制返回 true
		// 直接查 matchingStates 原始集合，伪站点会落空
		var states = cache.get(pt)
		if (states == null) {
			states = new $VFJMap()
			cache.put(pt, states)
		}
		var state = level.getBlockState(rec.getPos())
		if (!states.containsKey(state)) states.put(state, pt.matchingStates().contains(state))
		if (!states.get(state)) {
			vfjStat.rej++
			continue
		}
		var d = vfjDistSqr(rec.getPos(), pos)
		if (best == null || d < best.d) {
			best = { d: d, pos: rec.getPos() }
			bestProf = prof
		}
	}
	if (best == null) {
		vfjStat.none++
		return
	}
	var taken = null
	try {
		taken = pm.take(VFJ_PRED, (t, bp) => bp.equals(best.pos), best.pos, 1)
	} catch (err) {
		if (!vfjTicketWarned) {
			vfjTicketWarned = true
			console.warn(VFJ_TAG + 'poi take failed: ' + err)
		}
	}
	// 2 参 setMemory 与 Optional 重载在 Rhino 下二义，改用 3 参永不过期
	v.getBrain().setMemoryWithExpiry($VFJMemory.JOB_SITE,
		$VFJGlobalPos.of(level.dimension, best.pos), $VFJLong.MAX_VALUE)
	v.setVillagerData(v.getVillagerData().setProfession(bestProf))
	v.refreshBrain(level)
	var where = best.pos.getX() + '/' + best.pos.getY() + '/' + best.pos.getZ()
	var who = pos.getX() + '/' + pos.getY() + '/' + pos.getZ()
	vfjStat.ok++
	console.info(VFJ_TAG + bestProf.name() + ' @ ' + where + ' | villager ' + who +
		' | taken=' + (taken != null && taken.isPresent()))
}

function vfjGroupBox(groups, level, box) {
    for (var i = 0; i < groups.length; i++) {
        var group = groups[i]
        if (group.dim !== String(level.dimension)) continue
        if (!group.bounds.intersects(box)) continue
        for (var j = 0; j < group.boxes.length; j++) {
            if (!group.boxes[j].intersects(box)) continue
            var merged = group.bounds.minmax(box)
            if (merged.getXsize() > box.getXsize() * 2 || merged.getYsize() > box.getYsize() * 2 || merged.getZsize() > box.getZsize() * 2) break
            group.bounds = merged
            group.boxes.push(box)
            return group
        }
    }
    var created = { dim: String(level.dimension), bounds: box, boxes: [box] }
    groups.push(created)
    return created
}

ServerEvents.tick(event => {
	vfjTicks++
	if (vfjTicks % VFJ_INTERVAL !== 0) return
	vfjStat = { villager: 0, ok: 0, rej: 0, none: 0 }
	var cache = new $VFJMap()
    var groups = [], scans = [], seen = {}, generation = 0
    var players = event.server.players
	for (var pi = 0; pi < players.size(); pi++) {
		var player = players.get(pi)
		var level = player.level
		if (!(level instanceof $VFJLevel)) continue
		var box = new $VFJAABB(player.x - VFJ_SCAN, player.y - 48, player.z - VFJ_SCAN,
			player.x + VFJ_SCAN, player.y + 48, player.z + VFJ_SCAN)
		scans.push({level: level, box: box, group: vfjGroupBox(groups, level, box)})
    }
    for (var si = 0; si < scans.length; si++) {
        var scan = scans[si]
        var level = scan.level
        var pm = level.getPoiManager()
        if (!scan.group.all) scan.group.all = level.getEntities(null, scan.group.bounds)
        var all = scan.group.all
		for (var m = 0; m < all.size(); m++) {
			var e = all.get(m)
			if (!(e instanceof $VFJVillager)) continue
			if (e.isBaby() || !e.isAlive() || e.isRemoved()) continue
            if (!scan.box.intersects(e.getBoundingBox())) continue
            var key = scan.group.dim + '|' + String(e.uuid)
            if (seen[key] === generation) continue
			// 用 profession 名字字符串判定，避免 Rhino 下 Java 对象比较歧义
			if ('' + e.getVillagerData().getProfession().name() !== 'none') continue
			vfjStat.villager++
			try {
				vfjAssignJob(level, pm, e, cache)
                if (String(e.getVillagerData().getProfession().name()) !== 'none') generation++
                seen[key] = generation
			} catch (err) {
				console.warn(VFJ_TAG + 'assign failed: ' + err)
			}
		}
	}
	if (vfjStat.villager > 0) {
		console.info(VFJ_TAG + 'scan villagers=' + vfjStat.villager + ' ok=' + vfjStat.ok +
			' fakePoiSkipped=' + vfjStat.rej + ' noSite=' + vfjStat.none)
	}
})
