// 标准物品补齐 c: 约定标签（阶段二干烧产物，已启用）
// 依据：_oei_unification_audit/_raw/tag_fixes.json
// OEI 只摘除被替换的源物品，不会把标准物品补进它本不在的标签
ServerEvents.tags('item', event => {
    // moremekanismprocessing:dust_antimony
    event.add('c:dusts/antimony', ['moremekanismprocessing:dust_antimony'])
    // moremekanismprocessing:dust_azure_silver
    event.add('c:dusts/azure_silver', ['moremekanismprocessing:dust_azure_silver'])
    // moremekanismprocessing:dust_calorite
    event.add('c:dusts/calorite', ['moremekanismprocessing:dust_calorite'])
    // moremekanismprocessing:dust_desh
    event.add('c:dusts/desh', ['moremekanismprocessing:dust_desh'])
    // moremekanismprocessing:dust_dilithium
    event.add('c:dusts/dilithium', ['moremekanismprocessing:dust_dilithium'])
    // moremekanismprocessing:dust_electrotine
    event.add('c:dusts/electrotine', ['moremekanismprocessing:dust_electrotine'])
    // moremekanismprocessing:dust_ostrum
    event.add('c:dusts/ostrum', ['moremekanismprocessing:dust_ostrum'])
    // moremekanismprocessing:antimony_ingot
    event.add('c:ingots/antimony', ['moremekanismprocessing:antimony_ingot'])
    // moremekanismprocessing:azure_silver_ingot
    event.add('c:ingots/azure_silver', ['moremekanismprocessing:azure_silver_ingot'])
    // moremekanismprocessing:bismuth_ingot
    event.add('c:ingots/bismuth', ['moremekanismprocessing:bismuth_ingot'])
    // moremekanismprocessing:boron_ingot
    event.add('c:ingots/boron', ['moremekanismprocessing:boron_ingot'])
    // moremekanismprocessing:cobalt_ingot
    event.add('c:ingots/cobalt', ['moremekanismprocessing:cobalt_ingot'])
    // moremekanismprocessing:lithium_ingot
    event.add('c:ingots/lithium', ['moremekanismprocessing:lithium_ingot'])
    // moremekanismprocessing:magnesium_ingot
    event.add('c:ingots/magnesium', ['moremekanismprocessing:magnesium_ingot'])
    // moremekanismprocessing:palladium_ingot
    event.add('c:ingots/palladium', ['moremekanismprocessing:palladium_ingot'])
    // moremekanismprocessing:thorium_ingot
    event.add('c:ingots/thorium', ['moremekanismprocessing:thorium_ingot'])
    // moremekanismprocessing:titanium_ingot
    event.add('c:ingots/titanium', ['moremekanismprocessing:titanium_ingot'])
    // moremekanismprocessing:antimony_nugget
    event.add('c:nuggets/antimony', ['moremekanismprocessing:antimony_nugget'])
    // moremekanismprocessing:azure_silver_nugget
    event.add('c:nuggets/azure_silver', ['moremekanismprocessing:azure_silver_nugget'])
    // moremekanismprocessing:boron_nugget
    event.add('c:nuggets/boron', ['moremekanismprocessing:boron_nugget'])
    // alltheores:enderium_nugget 随 AllTheOres 移除（无等价物合金）
    // mekanism_extras:nugget_naquadah
    event.add('c:nuggets/naquadah', ['mekanism_extras:nugget_naquadah'])
    // ultramarine:nether_cobalt_ore
    event.add('c:ores/cobalt', ['ultramarine:nether_cobalt_ore'])
    // thetitansneo:magnesium_ore
    event.add('c:ores/magnesium', ['thetitansneo:magnesium_ore'])
    // ultramarine:raw_cobalt
    event.add('c:raw_materials/cobalt', ['ultramarine:raw_cobalt'])
})
