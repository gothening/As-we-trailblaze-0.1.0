ServerEvents.recipes(event => {
    const removedIds = [
    'sophisticatedbackpacks:stack_upgrade_omega_tier',
    ]
    for (const id of removedIds) {
        event.remove({ id: id })
    }
})
