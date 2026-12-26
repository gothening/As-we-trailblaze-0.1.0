ServerEvents.recipes(event => {
    // The polished rose quartz route is replaced in 03_recipes/mekanism/metallurgic_infusing.js.
    event.remove({ output: 'create:rose_quartz' })
    event.remove({ id: /^create:deploying\/waxed_/ })
})
