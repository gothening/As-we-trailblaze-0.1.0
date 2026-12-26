(function () {
    const File = Java.loadClass("dev.ftb.mods.ftbquests.quest.ServerQuestFile")
    const Custom = Java.loadClass("dev.ftb.mods.ftbquests.quest.task.CustomTask")
    const codes = {
        "4832": "7ECB2C8F8E5BB994",
        "4849": "1CC0FA98C32BCE72",
        "4865": "0C65D1D06EF22E2D",
        "4882": "57662F3363AD1D4E",
        "4898": "03E335532E500429",
        "4914": "2330578580A7E6FB",
        "4930": "06F434597C8E4826",
        "4947": "1ECB1E37F03BD290",
        "4963": "01982D485C016AEA",
        "4980": "2ABD68D7F133DD86",
        "4997": "20FE1003AEA7BA55",
        "5014": "4754372BC3C8F42A",
        "5031": "2C7046C6C6901B30",
        "5048": "5C74DD94565C117B",
        "5065": "564D4F942A235306",
        "5081": "3B6C0058F0A8EF9E",
        "5097": "1FDA673050CDBFF8",
        "5113": "76D28B7C880E3774",
        "5129": "08173513358CD4F1",
        "5145": "67F8929FFA037B8D",
        "5161": "5422FB73F80AA0C6"
}
    NetworkEvents.dataReceived("awt_dh_book", event => { event.player.addTag("awt_dh_5014") })
    NetworkEvents.dataReceived("awt_dh_wheel", event => {
        event.player.persistentData.putLong("awt_dh_wheel", event.player.level.getGameTime() + 20)
    })
    PlayerEvents.tick(event => {
        const p = event.player
        if (p.tickCount % 10 !== 0) return
        const tags = p.getTags()
        if (tags.isEmpty()) return
        const active = Object.keys(codes).filter(k => tags.contains("awt_dh_" + k))
        if (active.length === 0) return
        const file = File.INSTANCE
        if (!file) return
        const team = file.getTeamData(p).orElse(null)
        if (!team) return
        if (tags.contains("awt_dh_5065") && p.persistentData.getLong("awt_dh_wheel") > p.level.getGameTime()) {
            active.push("5081")
            p.persistentData.remove("awt_dh_wheel")
        }
        const wanted = {}
        active.forEach(k => { wanted[codes[k]] = k })
        const it = file.getAllObjects().iterator()
        while (it.hasNext()) {
            const task = it.next()
            if (!(task instanceof Custom)) continue
            const key = wanted[String(task.getCodeString())]
            if (!key) continue
            if (!team.isCompleted(task) && team.canStartTasks(task.getQuest())) {
                team.setProgress(task, task.getMaxProgress())
            }
            p.removeTag("awt_dh_" + key)
        }
    })
})()
