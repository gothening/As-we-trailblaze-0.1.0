(function () {
    const Actions = Java.loadClass("com.gothening.trailblazer.DanhengActions")
    NetworkEvents.dataReceived("awt_dh_book", event => Actions.book(event.player))
    NetworkEvents.dataReceived("awt_dh_wheel", event => Actions.wheel(event.player))
    PlayerEvents.loggedIn(event => Actions.clear(event.player))
    PlayerEvents.loggedOut(event => Actions.clear(event.player))
    PlayerEvents.tick(event => {
        if (event.player.tickCount % 10 === 0) Actions.flush(event.player)
    })
})()
