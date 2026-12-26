// 移植自被修改 jar 删除的两条配方，保持 "NoFuel"：Ad Astra 自产火箭燃料不可获得。
// 火箭燃料改由 EnderIO 火箭燃料 (enderio:fluid_rocket_fuel_still) 提供，
// 见 kubejs/data/ad_astra/tags/fluid/*.json。
ServerEvents.recipes(event => {
    const removedIds = [
        'ad_astra:fuel_refinery',           // 燃料精炼机合成配方
        'ad_astra:fuel_from_refining_oil',  // 原油 -> ad_astra:fuel 精炼配方
    ]

    removedIds.forEach(id => event.remove({ id: id }))
})
