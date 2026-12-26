
// Migrated from data/mekanism/recipe/crushing/venus_sandstone_to_venus_sand.json (lossless JSON -> JS).
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:crushing/venus_sandstone_to_venus_sand' })
    event.custom({
        "neoforge:conditions": [
            {
                "type": "neoforge:mod_loaded",
                "modid": "mekanism"
            }
        ],
        "type": "mekanism:crushing",
        "input": {
            "tag": "c:sandstone/venus_sandstone",
            "count": 1
        },
        "output": {
            "count": 2,
            "id": "ad_astra:venus_sand"
        }
    }).id('mekanism:crushing/venus_sandstone_to_venus_sand')
   event.custom({
    "type": "mekanism:crushing",
    "input": { "count": 1, "item": 'primogemcraft:vayuda_turquoise_ore' },        // 或 "tag": "c:rods/blaze"
    "output": { "count": 6, "id": 'primogemcraft:vayuda_turquoise_sliver' }
}).id('mekanism:crushing/zizaisongshi')
    // 深板岩圆石 -> 粉碎深板岩：与 create:crushing 那条同一入口，碾碎机和碾碎工厂都认。
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "item": "minecraft:cobbled_deepslate" },
        "output": { "count": 1, "id": "welt_tech:crushed_deepslate" }
    }).id('kubejs:mekanism_crushed_deepslate')
})

// ==== Phase 13：Elementarium 1 锭 → 1 粉（粉碎机），仅补齐缺失项 ====
ServerEvents.recipes(event => {
    // ==== Phase 13：Elementarium 锭→粉（粉碎机）====
    // 材料表由 config/elementarium/{elements,config}.json 推导：仅补齐缺失的锭粉互转。
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/lithium" },
        "output": { "count": 1, "id": "elementarium:lithium_dust" }
    }).id('kubejs:elementarium_lithium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/beryllium" },
        "output": { "count": 1, "id": "elementarium:beryllium_dust" }
    }).id('kubejs:elementarium_beryllium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/boron" },
        "output": { "count": 1, "id": "elementarium:boron_dust" }
    }).id('kubejs:elementarium_boron_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/sodium" },
        "output": { "count": 1, "id": "elementarium:sodium_dust" }
    }).id('kubejs:elementarium_sodium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/magnesium" },
        "output": { "count": 1, "id": "elementarium:magnesium_dust" }
    }).id('kubejs:elementarium_magnesium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:silicon" },
        "output": { "count": 1, "id": "welt_tech:silicon_dust" }
    }).id('kubejs:elementarium_silicon_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/potassium" },
        "output": { "count": 1, "id": "elementarium:potassium_dust" }
    }).id('kubejs:elementarium_potassium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/calcium" },
        "output": { "count": 1, "id": "elementarium:calcium_dust" }
    }).id('kubejs:elementarium_calcium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/scandium" },
        "output": { "count": 1, "id": "elementarium:scandium_dust" }
    }).id('kubejs:elementarium_scandium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/titanium" },
        "output": { "count": 1, "id": "elementarium:titanium_dust" }
    }).id('kubejs:elementarium_titanium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/vanadium" },
        "output": { "count": 1, "id": "elementarium:vanadium_dust" }
    }).id('kubejs:elementarium_vanadium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/chromium" },
        "output": { "count": 1, "id": "elementarium:chromium_dust" }
    }).id('kubejs:elementarium_chromium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/manganese" },
        "output": { "count": 1, "id": "elementarium:manganese_dust" }
    }).id('kubejs:elementarium_manganese_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/gallium" },
        "output": { "count": 1, "id": "elementarium:gallium_dust" }
    }).id('kubejs:elementarium_gallium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/germanium" },
        "output": { "count": 1, "id": "elementarium:germanium_dust" }
    }).id('kubejs:elementarium_germanium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/arsenic" },
        "output": { "count": 1, "id": "elementarium:arsenic_dust" }
    }).id('kubejs:elementarium_arsenic_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/rubidium" },
        "output": { "count": 1, "id": "elementarium:rubidium_dust" }
    }).id('kubejs:elementarium_rubidium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/strontium" },
        "output": { "count": 1, "id": "elementarium:strontium_dust" }
    }).id('kubejs:elementarium_strontium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/yttrium" },
        "output": { "count": 1, "id": "elementarium:yttrium_dust" }
    }).id('kubejs:elementarium_yttrium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/zirconium" },
        "output": { "count": 1, "id": "elementarium:zirconium_dust" }
    }).id('kubejs:elementarium_zirconium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/niobium" },
        "output": { "count": 1, "id": "elementarium:niobium_dust" }
    }).id('kubejs:elementarium_niobium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/molybdenum" },
        "output": { "count": 1, "id": "elementarium:molybdenum_dust" }
    }).id('kubejs:elementarium_molybdenum_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/technetium" },
        "output": { "count": 1, "id": "elementarium:technetium_dust" }
    }).id('kubejs:elementarium_technetium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/ruthenium" },
        "output": { "count": 1, "id": "elementarium:ruthenium_dust" }
    }).id('kubejs:elementarium_ruthenium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/rhodium" },
        "output": { "count": 1, "id": "elementarium:rhodium_dust" }
    }).id('kubejs:elementarium_rhodium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/palladium" },
        "output": { "count": 1, "id": "elementarium:palladium_dust" }
    }).id('kubejs:elementarium_palladium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/cadmium" },
        "output": { "count": 1, "id": "elementarium:cadmium_dust" }
    }).id('kubejs:elementarium_cadmium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/indium" },
        "output": { "count": 1, "id": "elementarium:indium_dust" }
    }).id('kubejs:elementarium_indium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "item": "moremekanismprocessing:antimony_ingot" },
        "output": { "count": 1, "id": "elementarium:antimony_dust" }
    }).id('kubejs:elementarium_antimony_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/tellurium" },
        "output": { "count": 1, "id": "elementarium:tellurium_dust" }
    }).id('kubejs:elementarium_tellurium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/cesium" },
        "output": { "count": 1, "id": "elementarium:cesium_dust" }
    }).id('kubejs:elementarium_cesium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/barium" },
        "output": { "count": 1, "id": "elementarium:barium_dust" }
    }).id('kubejs:elementarium_barium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/lanthanum" },
        "output": { "count": 1, "id": "elementarium:lanthanum_dust" }
    }).id('kubejs:elementarium_lanthanum_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/cerium" },
        "output": { "count": 1, "id": "elementarium:cerium_dust" }
    }).id('kubejs:elementarium_cerium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/praseodymium" },
        "output": { "count": 1, "id": "elementarium:praseodymium_dust" }
    }).id('kubejs:elementarium_praseodymium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/neodymium" },
        "output": { "count": 1, "id": "elementarium:neodymium_dust" }
    }).id('kubejs:elementarium_neodymium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/promethium" },
        "output": { "count": 1, "id": "elementarium:promethium_dust" }
    }).id('kubejs:elementarium_promethium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/samarium" },
        "output": { "count": 1, "id": "elementarium:samarium_dust" }
    }).id('kubejs:elementarium_samarium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/europium" },
        "output": { "count": 1, "id": "elementarium:europium_dust" }
    }).id('kubejs:elementarium_europium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/gadolinium" },
        "output": { "count": 1, "id": "elementarium:gadolinium_dust" }
    }).id('kubejs:elementarium_gadolinium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/terbium" },
        "output": { "count": 1, "id": "elementarium:terbium_dust" }
    }).id('kubejs:elementarium_terbium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/dysprosium" },
        "output": { "count": 1, "id": "elementarium:dysprosium_dust" }
    }).id('kubejs:elementarium_dysprosium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/holmium" },
        "output": { "count": 1, "id": "elementarium:holmium_dust" }
    }).id('kubejs:elementarium_holmium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/erbium" },
        "output": { "count": 1, "id": "elementarium:erbium_dust" }
    }).id('kubejs:elementarium_erbium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/thulium" },
        "output": { "count": 1, "id": "elementarium:thulium_dust" }
    }).id('kubejs:elementarium_thulium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/ytterbium" },
        "output": { "count": 1, "id": "elementarium:ytterbium_dust" }
    }).id('kubejs:elementarium_ytterbium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/lutetium" },
        "output": { "count": 1, "id": "elementarium:lutetium_dust" }
    }).id('kubejs:elementarium_lutetium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/hafnium" },
        "output": { "count": 1, "id": "elementarium:hafnium_dust" }
    }).id('kubejs:elementarium_hafnium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/tantalum" },
        "output": { "count": 1, "id": "elementarium:tantalum_dust" }
    }).id('kubejs:elementarium_tantalum_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/rhenium" },
        "output": { "count": 1, "id": "elementarium:rhenium_dust" }
    }).id('kubejs:elementarium_rhenium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/thallium" },
        "output": { "count": 1, "id": "elementarium:thallium_dust" }
    }).id('kubejs:elementarium_thallium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/bismuth" },
        "output": { "count": 1, "id": "elementarium:bismuth_dust" }
    }).id('kubejs:elementarium_bismuth_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/polonium" },
        "output": { "count": 1, "id": "elementarium:polonium_dust" }
    }).id('kubejs:elementarium_polonium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/francium" },
        "output": { "count": 1, "id": "elementarium:francium_dust" }
    }).id('kubejs:elementarium_francium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/radium" },
        "output": { "count": 1, "id": "elementarium:radium_dust" }
    }).id('kubejs:elementarium_radium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/actinium" },
        "output": { "count": 1, "id": "elementarium:actinium_dust" }
    }).id('kubejs:elementarium_actinium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/thorium" },
        "output": { "count": 1, "id": "elementarium:thorium_dust" }
    }).id('kubejs:elementarium_thorium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/protactinium" },
        "output": { "count": 1, "id": "elementarium:protactinium_dust" }
    }).id('kubejs:elementarium_protactinium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/neptunium" },
        "output": { "count": 1, "id": "elementarium:neptunium_dust" }
    }).id('kubejs:elementarium_neptunium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/plutonium" },
        "output": { "count": 1, "id": "elementarium:plutonium_dust" }
    }).id('kubejs:elementarium_plutonium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/americium" },
        "output": { "count": 1, "id": "elementarium:americium_dust" }
    }).id('kubejs:elementarium_americium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/curium" },
        "output": { "count": 1, "id": "elementarium:curium_dust" }
    }).id('kubejs:elementarium_curium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/berkelium" },
        "output": { "count": 1, "id": "elementarium:berkelium_dust" }
    }).id('kubejs:elementarium_berkelium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/californium" },
        "output": { "count": 1, "id": "elementarium:californium_dust" }
    }).id('kubejs:elementarium_californium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/einsteinium" },
        "output": { "count": 1, "id": "elementarium:einsteinium_dust" }
    }).id('kubejs:elementarium_einsteinium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/fermium" },
        "output": { "count": 1, "id": "elementarium:fermium_dust" }
    }).id('kubejs:elementarium_fermium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/mendelevium" },
        "output": { "count": 1, "id": "elementarium:mendelevium_dust" }
    }).id('kubejs:elementarium_mendelevium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/nobelium" },
        "output": { "count": 1, "id": "elementarium:nobelium_dust" }
    }).id('kubejs:elementarium_nobelium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/lawrencium" },
        "output": { "count": 1, "id": "elementarium:lawrencium_dust" }
    }).id('kubejs:elementarium_lawrencium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/rutherfordium" },
        "output": { "count": 1, "id": "elementarium:rutherfordium_dust" }
    }).id('kubejs:elementarium_rutherfordium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/dubnium" },
        "output": { "count": 1, "id": "elementarium:dubnium_dust" }
    }).id('kubejs:elementarium_dubnium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/seaborgium" },
        "output": { "count": 1, "id": "elementarium:seaborgium_dust" }
    }).id('kubejs:elementarium_seaborgium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/bohrium" },
        "output": { "count": 1, "id": "elementarium:bohrium_dust" }
    }).id('kubejs:elementarium_bohrium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/hassium" },
        "output": { "count": 1, "id": "elementarium:hassium_dust" }
    }).id('kubejs:elementarium_hassium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/meitnerium" },
        "output": { "count": 1, "id": "elementarium:meitnerium_dust" }
    }).id('kubejs:elementarium_meitnerium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/darmstadtium" },
        "output": { "count": 1, "id": "elementarium:darmstadtium_dust" }
    }).id('kubejs:elementarium_darmstadtium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/roentgenium" },
        "output": { "count": 1, "id": "elementarium:roentgenium_dust" }
    }).id('kubejs:elementarium_roentgenium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/copernicium" },
        "output": { "count": 1, "id": "elementarium:copernicium_dust" }
    }).id('kubejs:elementarium_copernicium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/nihonium" },
        "output": { "count": 1, "id": "elementarium:nihonium_dust" }
    }).id('kubejs:elementarium_nihonium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/flerovium" },
        "output": { "count": 1, "id": "elementarium:flerovium_dust" }
    }).id('kubejs:elementarium_flerovium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/moscovium" },
        "output": { "count": 1, "id": "elementarium:moscovium_dust" }
    }).id('kubejs:elementarium_moscovium_dust_from_ingot')
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/livermorium" },
        "output": { "count": 1, "id": "elementarium:livermorium_dust" }
    }).id('kubejs:elementarium_livermorium_dust_from_ingot')
})

ServerEvents.recipes(event => {
    // ==== Phase 13 补遗：锌锭→锌粉。原覆盖判定把被禁用的 moremekanismprocessing:dust_zinc 当成已有产出，
    // 实测 elementarium:zinc_dust 没有任何来自 c:ingots/zinc 的产出口，故补齐。====
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "tag": "c:ingots/zinc" },
        "output": { "count": 1, "id": "elementarium:zinc_dust" }
    }).id('kubejs:elementarium_zinc_dust_from_ingot')
})
ServerEvents.recipes(event => {
    event.custom({
        "type": "mekanism:crushing",
        "input": { "count": 1, "item": "elementarium:raw_cinnabar" },
        "output": { "count": 1, "id": "chemlib:mercury_sulfide_dust" }
    }).id('kubejs:mercury_sulfide_dust_from_raw_cinnabar')
})
