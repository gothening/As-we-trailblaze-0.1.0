// startup_scripts/infuse_types.js
StartupEvents.registry('mekanism:chemical', event => {
    event.create('welt_tech:cinnabar', 'mekanism:infuse_type')
        .displayName('朱砂')
        .tint(0x8B0000)

    event.create('welt_tech:star_fuel', 'mekanism:infuse_type')
        .displayName('恒星燃料')
        .tint(0x00A1FF)

    // MekanismGenerators 的生物乙醇本身只是流体，这里注册同 ID 的化学品，
    // 用于 Rotary Condensentrator 的流体/化学品互转与加压反应室的化学品产物。
    event.create('mekanismgenerators:bioethanol', 'mekanism:liquid')
        .displayName('生物乙醇')
        .tint(0xCEEB3D)

    // EnderIO registers rocket fuel as a fluid. Register the matching chemical
    // so it can participate in Mekanism chemical processing and rotary conversion.
    event.create('enderio:fluid_rocket_fuel_still', 'mekanism:liquid')
        .displayName('火箭燃料')
        .tint(0x707044)
})
