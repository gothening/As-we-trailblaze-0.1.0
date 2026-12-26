// Auto-unlocks the AWT "trailblaze" root advancement on every login,
// so it reads as already started when a player enters the game.
// Idempotent: re-granting an already-earned advancement is a no-op.
PlayerEvents.loggedIn(event => {
    event.player.server.runCommandSilent(`advancement grant ${event.player.username} only awt:trailblaze/root`)
})
