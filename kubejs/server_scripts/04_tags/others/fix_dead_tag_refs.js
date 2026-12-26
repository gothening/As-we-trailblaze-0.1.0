ServerEvents.tags('entity_type', event => {
    event.remove('minecraft:undead', ['thetitansneo:pig_zombie_titan_minion', 'thetitansneo:pig_zombie_titan'])
    event.remove('c:fishes', 'nomansland:cave_carp')
})
