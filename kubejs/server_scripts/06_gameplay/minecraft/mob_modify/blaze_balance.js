// 降低烈焰人的索敌距离
EntityEvents.spawned('minecraft:blaze', event => {
    event.entity.setAttributeBaseValue(
        'minecraft:generic.follow_range',
        12
    )
})