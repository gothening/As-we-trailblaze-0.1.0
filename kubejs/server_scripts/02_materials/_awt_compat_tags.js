// ATO 移除后 alltheores:ore_hammers 标签消失，用 Quark 的锤承接统一锤标签。
// 依据：quark jar 内含 assets/quark/models/item/hammer.json（quark:hammer 存在），且未提供任何 c:tools/hammer 标签文件。
ServerEvents.tags('item', event => {
    event.add('c:tools/hammer', ['quark:hammer'])

    // Phase 13：原版煤矿/红石矿没有任何 c:ores 成员，导致 mekanism / enderio / alchemistry / excessive_utilities
    // 的 8 条矿石加工配方引用空标签。补入真实矿物成员。
    event.add('c:ores/coal', ['minecraft:coal_ore', 'minecraft:deepslate_coal_ore'])
    event.add('c:ores/redstone', ['minecraft:redstone_ore', 'minecraft:deepslate_redstone_ore'])
})
