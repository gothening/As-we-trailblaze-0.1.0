// 末影人灵魂瓶 -> 末影珍珠（EnderIO 灵魂绑定机）。
//
// 为什么不是 Create 搅拌配方：
// 1.21.1 的标准物品原料（Ingredient）在解析时会丢掉 "components" 字段
// （Ingredient.ItemValue 只使用 ItemStack.SIMPLE_ITEM_CODEC，只保留 item），
// 而 Create 搅拌配方只支持标准 Ingredient，无法判断瓶子里装的是哪种生物。
// 唯一支持组件判断的 neoforge:components 使用的是精确相等比较，
// 需要与捕捉时写入的完整实体 NBT（entity_tag）完全一致，静态配方无法表达。
// EnderIO 的 soul_binding 配方原生支持 entity_type 过滤，并且灵魂绑定机
// 消耗瓶中灵魂后会把空灵魂瓶返还到输出槽，正好满足原来的设计。
ServerEvents.recipes(event => {
    event.custom({
        type: 'enderio:soul_binding',
        // 1 个末影人灵魂瓶 + 4 个硅 -> 4 个末影珍珠，并返还空灵魂瓶。
        // energy / experience 只是机器运行成本，可随时调整。
        energy: 10000,
        experience: 0,
        entity_type: 'minecraft:enderman',
        input: {
            item: 'ae2:silicon',
            count: 4
        },
        output: {
            id: 'minecraft:ender_pearl',
            count: 4
        }
    }).id('kubejs:ender_pearl_from_enderman_soul_vial')
})
