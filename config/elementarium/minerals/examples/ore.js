// Elementarium — example ore defined with KubeJS.
//
// To use it: install KubeJS, then copy this file into your instance's
//     kubejs/startup_scripts/
// folder and restart the game. (Startup scripts only run at game load.)
//
// This creates a real ore with baked textures, loot, smelting, c: tags and a
// worldgen entry — exactly like a JSON mineral, just written in JavaScript.

Elementarium.createOre('ilmenite')
    .displayName('Ilmenite')
    .formula('FeTiO₃')          // display formula (tooltip)
    .component('titanium', 1)   // FIRST component = primary (smelting target)
    .component('iron', 1)
    .component('oxygen', 3)
    .color('#4A4E55')           // primary tint (hex)
    .secondaryColor('#22242A')  // optional secondary tint
    .oreStyle('normal3')        // dense|gems|gems2|gems3|lapis|lignite|normal|normal2|normal3|normal4|sandy
    .rawStyle('raw_1')          // raw_1|raw_2|raw_3
    .drop('raw')                // raw (drops a Raw item) | self (the ore drops itself)
    .variants('stone', 'deepslate')  // stone|deepslate|nether|end
    .miningTier('iron')         // wood|stone|iron|diamond
    .worldgen(9, 8, 0, 112)     // veinSize, veinsPerChunk, minY, maxY
    .distribution('triangle')   // triangle|uniform
    .register()
