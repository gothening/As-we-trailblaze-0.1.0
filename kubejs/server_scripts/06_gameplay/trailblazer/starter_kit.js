// Universal first-join starter kit. Edit STARTER_ITEMS only.
// Runs one tick after login so every mod's native first-join gift has already landed.
// Only players logging in after this script is installed are affected.
const STARTER_FLAG = 'gothening_starter_kit_done';
const STARTER_DELAY_TICKS = 1;
const CLEAR_ALL = true;
const STARTER_ITEMS = [
    { id: 'oneiricconcept:stardust_baseballer', count: 1 }
];

var starterKitPending = {};

function queueStarterKit(player) {
    if (player.persistentData.getBoolean(STARTER_FLAG)) return;
    var key = player.getGameProfile().getName();
    if (starterKitPending[key]) return;
    starterKitPending[key] = {
        player: player,
        grantAt: player.getServer().getTickCount() + STARTER_DELAY_TICKS
    };
}

function grantStarterKit(player) {
    if (CLEAR_ALL) {
        player.inventory.clear();
    }
    STARTER_ITEMS.forEach(function (entry) {
        player.give(Item.of(entry.id, entry.count || 1));
    });
    console.info('[starter-kit] applied for ' + player.getGameProfile().getName());
    player.persistentData.putBoolean(STARTER_FLAG, true);
}

PlayerEvents.loggedIn(event => {
    queueStarterKit(event.player);
});

ServerEvents.tick(event => {
    var now = event.server.getTickCount();

    for (var key in starterKitPending) {
        if (!starterKitPending.hasOwnProperty(key)) continue;
        var pending = starterKitPending[key];
        if (now < pending.grantAt) continue;
        delete starterKitPending[key];
        if (!pending.player || pending.player.isRemoved()) continue;
        grantStarterKit(pending.player);
    }
});
