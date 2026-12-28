// Mekanism rotary condensentrator recipes.
ServerEvents.recipes(event => {
    // Rotary Condensentrator: bioethanol fluid <-> bioethanol chemical (registered in startup_scripts/chemical.js).
    event.custom({
        type: 'mekanism:rotary',
        chemical_input: {
            amount: 1,
            chemical: 'mekanismgenerators:bioethanol'
        },
        chemical_output: {
            amount: 1,
            id: 'mekanismgenerators:bioethanol'
        },
        fluid_input: {
            amount: 1,
            tag: 'c:bioethanol'
        },
        fluid_output: {
            amount: 1,
            id: 'mekanismgenerators:bioethanol'
        }
    }).id('kubejs:rotary/bioethanol')


    // Rotary Condensentrator: oritech:still_biofuel fluid <-> mekanism:bio chemical.
    // The oxidizer / chemical converter routes from bio fuel are removed in 01_remove/mekanism/recipes.js,
    // so this machine is the only source of mekanism:bio.
    event.custom({
        type: 'mekanism:rotary',
        chemical_input: {
            amount: 1,
            chemical: 'mekanism:bio'
        },
        chemical_output: {
            amount: 1,
            id: 'mekanism:bio'
        },
        fluid_input: {
            amount: 1,
            fluid: 'oritech:still_biofuel'
        },
        fluid_output: {
            amount: 1,
            id: 'oritech:still_biofuel'
        }
    }).id('kubejs:rotary/bio')


    // Rotary Condensentrator: californium chemical <-> californium fluid.
    event.custom({
        type: 'mekanism:rotary',
        chemical_input: {
            amount: 100,
            chemical: 'mekanismelements:californium'
        },
        chemical_output: {
            amount: 100,
            id: 'mekanismelements:californium'
        },
        fluid_input: {
            amount: 100,
            fluid: 'mekanismelements:californium'
        },
        fluid_output: {
            amount: 100,
            id: 'mekanismelements:californium'
        }
    }).id('kubejs:rotary/californium')


    // Rotary Condensentrator: mekanismsun:helium chemical <-> mekanismelements:helium fluid.
    event.custom({
        type: 'mekanism:rotary',
        chemical_input: {
            amount: 1,
            chemical: 'mekanismsun:helium'
        },
        chemical_output: {
            amount: 1,
            id: 'mekanismsun:helium'
        },
        fluid_input: {
            amount: 1,
            fluid: 'mekanismelements:helium'
        },
        fluid_output: {
            amount: 1,
            id: 'mekanismelements:helium'
        }
    }).id('kubejs:mekanismelements_helium_from_mekanismsun_helium')


    // Rotary Condensentrator: EnderIO fluid <-> registered Mekanism chemical.
    event.custom({
        type: 'mekanism:rotary',
        chemical_input: {
            amount: 1,
            chemical: 'enderio:fluid_rocket_fuel_still'
        },
        chemical_output: {
            amount: 1,
            id: 'enderio:fluid_rocket_fuel_still'
        },
        fluid_input: {
            amount: 1,
            fluid: 'enderio:fluid_rocket_fuel_still'
        },
        fluid_output: {
            amount: 1,
            id: 'enderio:fluid_rocket_fuel_still'
        }
    }).id('kubejs:rotary/rocket_fuel')

    // Vanilla brine rotary recipe is replaced by the two welt_tech pairs below.
    event.remove({ id: 'mekanism:rotary/brine' })

    // Rotary Condensentrator: sodium hydroxide solution <-> sodium hydroxide.
    event.custom({
        type: 'mekanism:rotary',
        chemical_input: { amount: 1, chemical: 'welt_tech:sodium_hydroxide' },
        chemical_output: { amount: 1, id: 'welt_tech:sodium_hydroxide' },
        fluid_input: { amount: 1, fluid: 'welt_tech:sodium_hydroxide_solution' },
        fluid_output: { amount: 1, id: 'welt_tech:sodium_hydroxide_solution' }
    }).id('brineline:hydroxide_solution')

    // Rotary Condensentrator: #c:brine <-> mekanism:brine.
    event.custom({
        type: 'mekanism:rotary',
        chemical_input: { amount: 1, chemical: 'mekanism:brine' },
        chemical_output: { amount: 1, id: 'mekanism:brine' },
        fluid_input: { amount: 1, tag: 'c:brine' },
        fluid_output: { amount: 1, id: 'mekanism:brine' }
    }).id('brineline:brine_rotary')
})

// === 从 rotary_slurry.js 合并（同类型 mekanism:rotary，一类型一文件） ===
// 污浊化学品 <-> 浆液流体，1000 mB : 1000 mB。一条 mekanism:rotary 配方本身含两个方向。
// 只用 startup_scripts/slurry_routes.js 在注册冻结后核对出的 global.GOTHENING_SLURRY_LIVE.ok：
// 上游 dirty 化学品、晶体、流体缺任意一项的路线在这里不生成配方。
ServerEvents.recipes(event => {
    const live = global.GOTHENING_SLURRY_LIVE
    if (!live) {
        console.error('[slurry] 未拿到 GOTHENING_SLURRY_LIVE，跳过全部 Rotary 浆液配方')
        return
    }

    for (const r of live.ok) {
        event.custom({
            type: 'mekanism:rotary',
            chemical_input: { amount: 1000, chemical: r.chemical },
            chemical_output: { amount: 1000, id: r.chemical },
            fluid_input: { amount: 1000, fluid: r.fluid },
            fluid_output: { amount: 1000, id: r.fluid }
        }).id('kubejs:rotary/' + r.fluid.replace('welt_tech:', ''))
    }

    // 废液同样双向转换，方便接入 Mekanism 化学品管网。
    event.custom({
        type: 'mekanism:rotary',
        chemical_input: { amount: 1000, chemical: 'welt_tech:spent_liquor' },
        chemical_output: { amount: 1000, id: 'welt_tech:spent_liquor' },
        fluid_input: { amount: 1000, fluid: 'welt_tech:spent_liquor' },
        fluid_output: { amount: 1000, id: 'welt_tech:spent_liquor' }
    }).id('kubejs:rotary/spent_liquor')
})
