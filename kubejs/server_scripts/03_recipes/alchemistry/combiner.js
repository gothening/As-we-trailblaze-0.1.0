// alchemistry:combiner —— 8 份硫化汞 → 朱砂粉。
// ATO 移除后原配方产物 alltheores:cinnabar_dust 不存在，改指 MMP 的朱砂粉（c:dusts/cinnabar 现有成员之一）。
ServerEvents.recipes(event => {
    event.custom({
        type: 'alchemistry:combiner',
        group: 'alchemistry:combiner',
        input: [{ count: 8, ingredient: { item: 'chemlib:mercury_sulfide' } }],
        result: { item: 'chemlib:mercury_sulfide_dust' }
    }).id('kubejs:mercury_sulfide_dust_from_combiner')
})
