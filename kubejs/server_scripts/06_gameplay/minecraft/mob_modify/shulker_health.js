// 潜影贝最大生命值改为 60 点（30 颗心）
EntityEvents.spawned('minecraft:shulker', event => {
    const shulker = event.entity;
    shulker.setAttributeBaseValue('minecraft:generic.max_health', 60);
    shulker.setHealth(60);
})
