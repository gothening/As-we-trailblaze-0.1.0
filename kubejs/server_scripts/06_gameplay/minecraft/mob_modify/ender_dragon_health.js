// 末影龙生命值改为 640 点（320 颗心）
EntityEvents.spawned('minecraft:ender_dragon', event => {
    const dragon = event.entity;
    dragon.setAttributeBaseValue('minecraft:generic.max_health', 640);
    dragon.setHealth(640);
})
