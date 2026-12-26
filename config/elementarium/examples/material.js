// Elementarium — example material defined with KubeJS.
//
// To use it: install KubeJS, then copy this file into your instance's
//     kubejs/startup_scripts/
// folder and restart the game. (Startup scripts only run at game load.)
//
// This creates a real, tinted material with items, recipes and forge: tags —
// exactly like a JSON material, just written in JavaScript.

Elementarium.create('adamantium')
    .displayName('Adamantium')
    .symbol('Ad')
    .color('#7BE3D8')          // primary tint (hex)
    .secondaryColor('#3FA9A0') // optional overlay tint
    .style('shiny')            // metallic | shiny | dull (or a custom folder)
    .state('solid')            // solid | liquid | gas
    .forms('ingot', 'nugget', 'block', 'dust', 'tiny_dust', 'plate', 'gear')
    .register()
