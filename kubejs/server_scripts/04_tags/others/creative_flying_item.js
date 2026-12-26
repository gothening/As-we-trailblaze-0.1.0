// Flying-ability items: one item tag for scripts/quests plus a shared tooltip line.
// Tags cannot carry data components, so component-qualified stacks are trimmed to
// their base item for the tag while the tooltip keeps the exact stacks listed.
const FLYING_ABILITY_STACKS = [
    'advanced_ae:quantum_chestplate',
    'avaritia:infinity_chestplate',
    'projecte:arcana_ring',
    'projecte:swiftwolf_rending_gale',
    'oritech:jetpack',
    'oritech:exo_jetpack',
    'oritech:jetpack_elytra',
    'oritech:jetpack_exo_elytra',
    'excessive_utilities:angel_ring',
    'excessive_utilities:angel_ring[excessive_utilities:angel_ring_type="feather"]',
    'excessive_utilities:angel_ring[excessive_utilities:angel_ring_type="butterfly"]',
    'excessive_utilities:angel_ring[excessive_utilities:angel_ring_type="demon"]',
    'excessive_utilities:angel_ring[excessive_utilities:angel_ring_type="gold"]',
    'excessive_utilities:angel_ring[excessive_utilities:angel_ring_type="bat"]',
    'excessive_utilities:ring_of_the_flying_squid[excessive_utilities:charge=300]',
    'oneiricconcept:heartoftheskysea',
    'primogemcraft:skyrider_sword',
    'minecraft:elytra',
    'mekanism:hdpe_elytra',
    'avaritia:infinity_elytra',
    'mekanism:module_elytra_unit',
    'draconicevolution:item_wyvern_flight',
    'draconicevolution:item_draconic_flight',
    'draconicevolution:item_chaotic_flight',
    'mekanism:jetpack',
    'mekanism:jetpack_armored',
    'artifacts:helium_flamingo',
]

const FLYING_ABILITY_TAG_ITEMS = []
// KubeJS's Rhino engine rejects const/let re-run inside a loop body, so this
// uses a plain var like the other pack scripts do.
for (const stack of FLYING_ABILITY_STACKS) {
    var itemId = stack.split('[')[0]
    if (FLYING_ABILITY_TAG_ITEMS.indexOf(itemId) === -1) {
        FLYING_ABILITY_TAG_ITEMS.push(itemId)
    }
}

ServerEvents.tags('item', event => {
    event.add('trailblazer:flying_ability', FLYING_ABILITY_TAG_ITEMS)
})

// ItemEvents.modifyTooltips is a common KubeJS event; server-side definitions
// are synced to clients, so no client script is needed for this.
ItemEvents.modifyTooltips(event => {
    event.add(FLYING_ABILITY_STACKS, [Text.of('能提供一定飞行能力')])
})

