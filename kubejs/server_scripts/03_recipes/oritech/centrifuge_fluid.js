// Oritech fluid centrifuge recipes.
ServerEvents.recipes(event => {
    // Centrifuge fluid recipe. Keep this inside the existing ServerEvents.recipes callback.

    event.custom({
        type: 'oritech:centrifuge_fluid',
        fluidInput: {
            amount: 100,
            fluid: 'oritech:still_sulfuric_acid'
            // Tag 需要写 "#c:sulfuric_acid"
        },
        ingredients: [
            { item: 'minecraft:prismarine' }
        ],
        results: [
            {
                id: 'chemlib:manganese_oxide_dust',
                count: 1
            }
        ],
        fluidOutputs: [
            {
                amount: 100,
                fluid: 'minecraft:water'
            }
        ],
        time: 100
    }).id('kubejs:oritech/centrifuge/fluid/manganese')

// kubejs:oritech/centrifuge/fluid/iron 已合并进本文件（旧配方把 mekanism:clean_iron 当流体，加载失败）。

    // 250 mB water + 1x #c:fuels/bio -> 100 mB oritech:still_biofuel.
    // Restores oritech:centrifuge/fluid/biofuel, which 01_remove/oritech/recipes.js deletes.
    // 标签成员：oritech:biomass、mekanism:bio_fuel、techreborn:plantball。
    event.custom({
        type: 'oritech:centrifuge_fluid',
        fluidInput: {
            amount: 250,
            fluid: 'minecraft:water'
        },
        ingredients: [
            { tag: 'c:fuels/bio' }
        ],
        results: [],
        fluidOutputs: [
            {
                amount: 100,
                fluid: 'oritech:still_biofuel'
            }
        ],
        time: 20
    }).id('kubejs:oritech/centrifuge/fluid/biofuel')

    // 100 mB mekanism:ethene -> 100 mB chemlib:ethanol_fluid.
    event.custom({
        type: 'oritech:centrifuge_fluid',
        fluidInput: {
            amount: 100,
            fluid: 'mekanism:ethene'
        },
        ingredients: [],
        results: [],
        fluidOutputs: [
            {
                amount: 100,
                fluid: 'chemlib:ethanol_fluid'
            }
        ],
        time: 100
    }).id('kubejs:oritech/centrifuge/fluid/ethanol')

    // 50 mB enderio:fluid_hootch_still + 1x mekanismelements:dust_calcium_oxide -> 50 mB chemlib:ethanol_fluid.
    event.custom({
        type: 'oritech:centrifuge_fluid',
        fluidInput: {
            amount: 50,
            fluid: 'enderio:fluid_hootch_still'
        },
        ingredients: [
            { item: 'mekanismelements:dust_calcium_oxide' }
        ],
        results: [],
        fluidOutputs: [
            {
                amount: 50,
                fluid: 'chemlib:ethanol_fluid'
            }
        ],
        time: 100
    }).id('kubejs:oritech/centrifuge/fluid/ethanol_from_hootch')
})

// === 从 centrifuge_slurry.js 合并（同类型 oritech:centrifuge_fluid，一类型一文件） ===
// 铁沿用原配方 ID kubejs:oritech/centrifuge/fluid/iron（旧配方已从 centrifuge_fluid.js 删除，合并到此处）。
// 只用 startup_scripts/slurry_routes.js 在注册冻结后核对出的 global.GOTHENING_SLURRY_LIVE.ok。
ServerEvents.recipes(event => {
    const live = global.GOTHENING_SLURRY_LIVE
    if (!live) {
        console.error('[slurry] 未拿到 GOTHENING_SLURRY_LIVE，跳过全部离心浆液配方')
        return
    }

    for (const r of live.ok) {
        event.custom({
            type: 'oritech:centrifuge_fluid',
            fluidInput: { amount: 200, fluid: r.fluid },
            ingredients: [],
            results: [{ id: r.crystal, count: 1 }],
            fluidOutputs: [{ amount: 100, fluid: 'welt_tech:spent_liquor' }],
            time: 60
        }).id(r.id || 'kubejs:oritech/centrifuge/fluid/' + r.fluid.replace('welt_tech:', ''))
    }
})
