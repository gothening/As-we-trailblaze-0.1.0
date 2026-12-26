
const fireSettings = {
    dimension: "minecraft:the_nether",
    healthThreshold: 6, // 低于 6 点生命值时触发
    duration: 600,      
    amplifier: 0,
    cooldown: 18000,     
    cooldownKey: "as_we_trailblaze_nether_fire_protection_cooldown"
};

// KubeJS 1.21.1：使用 EntityEvents.hurt
EntityEvents.beforeHurt("minecraft:player", event => {
    const { source, entity, level } = event;

    if (!entity.isPlayer()) return;

    // 仅在下界生效
    if (String(level.dimension) !== fireSettings.dimension) return;

    // 必须在本次伤害结算前已经低于 6 点生命值
    if (entity.health >= fireSettings.healthThreshold) return;

    // 使用伤害来源的消息 ID，而不是 String(source)
    const sourceName = String(source);

    const fireDamageSources = [
    "lava",
    "inFire",
    "onFire",
    "hotFloor"
];

// 使用包含匹配，因为 sourceName 的实际值类似 "DamageSource (lava)"
    if (!fireDamageSources.some(type => sourceName.includes(type))) return;

    // 检查冷却
    const serverTick = level.getServer().getTickCount();
    const cooldownUntil = entity.persistentData.getLong(
        fireSettings.cooldownKey
    );

    if (serverTick < cooldownUntil) return;

    // 先登记冷却，防止重复触发
    entity.persistentData.putLong(
        fireSettings.cooldownKey,
        serverTick + fireSettings.cooldown
    );

    // 清除身上的燃烧状态
    entity.clearFire();

    // 添加短暂防火效果
    if (!entity.hasEffect("minecraft:fire_resistance")) {
        entity.potionEffects.add(
            "minecraft:fire_resistance",
            fireSettings.duration,
            fireSettings.amplifier,
            false,
            false
        );
    }
    // 弹出提示通知
    entity.notify(
    "世界之外的力量挽救了你",
    "珍惜生命，远离明火"
);
    // 取消当前这一次伤害
    event.cancel();
});

console.info("[As We Trailblaze] Nether fire protection script loaded.");
