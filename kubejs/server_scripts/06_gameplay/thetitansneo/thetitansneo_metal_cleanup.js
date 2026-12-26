// TheTitansNeo 1.0.8 metal cleanup
// Target: NeoForge 1.21.1 + KubeJS 2101.7.x
// Scope is deliberately restricted to TheTitansNeo registry IDs.
// It does NOT remove other mods' copper/tin/lead/silver/platinum items.

const TITANSNEO_DISABLED_ITEMS = [
    'thetitansneo:copper_ore',
    'thetitansneo:copper_ingot',
    'thetitansneo:tin_ore',
    'thetitansneo:tin_ingot',
    'thetitansneo:lead_ore',
    'thetitansneo:lead_ingot',
    'thetitansneo:silver_ore',
    'thetitansneo:silver_ingot',
    'thetitansneo:platinum_ore',
    'thetitansneo:platinum_ingot',
    'thetitansneo:copper_sword',
    'thetitansneo:copper_axe',
    'thetitansneo:copper_pickaxe',
    'thetitansneo:copper_shovel',
    'thetitansneo:copper_hoe',
    'thetitansneo:copper_helmet',
    'thetitansneo:copper_chestplate',
    'thetitansneo:copper_leggings',
    'thetitansneo:copper_boots',
    'thetitansneo:tin_sword',
    'thetitansneo:tin_axe',
    'thetitansneo:tin_pickaxe',
    'thetitansneo:tin_shovel',
    'thetitansneo:tin_hoe',
    'thetitansneo:tin_helmet',
    'thetitansneo:tin_chestplate',
    'thetitansneo:tin_leggings',
    'thetitansneo:tin_boots',
    'thetitansneo:bronze_ingot',
    'thetitansneo:bronze_sword',
    'thetitansneo:bronze_axe',
    'thetitansneo:bronze_pickaxe',
    'thetitansneo:bronze_shovel',
    'thetitansneo:bronze_hoe',
    'thetitansneo:bronze_helmet',
    'thetitansneo:bronze_chestplate',
    'thetitansneo:bronze_leggings',
    'thetitansneo:bronze_boots',
];

// TheTitansNeo adds its own copper ingot to the shared common copper-ingot tag.
// Remove only this one entry. Other mods' copper ingots remain in c:ingots/copper.
ServerEvents.tags('item', event => {
    event.remove('c:ingots/copper', 'thetitansneo:copper_ingot');
});

// Remove every recipe that consumes or produces one of the targeted TheTitansNeo
// items. This catches the ore -> ingot smelting recipes, copper/tin equipment,
// the copper + tin -> bronze alloy chain, bronze equipment, and cross-mod recipes
// that explicitly use these TheTitansNeo item IDs.
ServerEvents.recipes(event => {
    for (const itemId of TITANSNEO_DISABLED_ITEMS) {
        event.remove({ output: itemId });
        event.remove({ input: itemId });
    }

    console.info(`[TheTitansNeo Metal Cleanup] Filtered recipes using ${TITANSNEO_DISABLED_ITEMS.length} targeted item IDs.`);
});
