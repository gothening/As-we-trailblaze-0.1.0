// 末地幻翼生命值改为 80 点（40 颗心）；末地城堡 Boss（普通/ ominous 两种标签）保持原样
EntityEvents.spawned('minecraft:phantom', event => {
    const phantom = event.entity;
    if (String(phantom.level.dimension) !== 'minecraft:the_end') return;
    const tags = phantom.getTags();
    if (tags.contains('phantom_boss') || tags.contains('phantom_boss_ominous')) return;
    phantom.setAttributeBaseValue('minecraft:generic.max_health', 80);
    phantom.setHealth(80);
})
