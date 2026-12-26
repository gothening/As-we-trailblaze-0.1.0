StartupEvents.registry('block', event => {
    event.create('iron_slab', 'slab')
        .displayName('铁台阶')
        .soundType('metal')
        .hardness(5)
        .resistance(6)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagBlock('minecraft:needs_iron_tool')
})

var $Blocks = Java.loadClass('net.minecraft.world.level.block.Blocks')

StartupEvents.registry('block', event => {
    event.create('welt_tech:fluorite_glass_sand', 'falling')
        .displayName('氟化玻璃砂')
        .texture('welt_tech:block/fluorite_glass_sand')
        .copyPropertiesFrom($Blocks.SAND)
        .hardness(0.5)
        .resistance(0.5)
        .fullBlock(true)
        .dustColor(0xDBCFA3)
        .tagBlock('minecraft:mineable/shovel')
})
