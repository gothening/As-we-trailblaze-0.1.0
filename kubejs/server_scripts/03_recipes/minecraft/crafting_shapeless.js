// Vanilla crafting-table SHAPELESS recipes.
// Split from workbench.js: one recipe type per file.
ServerEvents.recipes(event => {

    event.shapeless('minecraft:coal', [
        'minecraft:charcoal',
        'minecraft:charcoal',
        'minecraft:charcoal',
        'minecraft:charcoal'
    ]).id('kubejs:charcoal_to_coal')

    event.shapeless('mekanism:hdpe_sheet', [
        'oritech:plastic_sheet',
        'oritech:plastic_sheet',
        'oritech:plastic_sheet',
        'oritech:plastic_sheet'
    ]).id('kubejs:plastic_to_hdpe')

    event.shapeless('allthemodium:allthemodium_dust', ['chemlib:titanium_dust', 
        'mekanism:dust_osmium', 
        'advanced_ae:quantum_infused_dust',
         'create:cinder_flour',
          'enderio:vibrant_powder',
           'minecraft:bone_meal', 
           'mekanism:dust_lithium',
            'oritech:biosteel_dust']).id('kubejs:dust_allthemodium')

    event.shapeless('ultramarine:cobalt_dust', [
        'chemlib:cobalt_dust'
    ]).id('kubejs:cobalt_convert')

    event.shapeless('chicken_roost:c_vanilla', [
        'minecraft:egg'
    ]).id('kubejs:c_vanilla_from_egg')

    event.shapeless('minecraft:flint', [
        'minecraft:gravel',
        'minecraft:gravel',
        'minecraft:gravel'
    ]).id('kubejs:gravel_to_flint')

    event.shapeless('minecraft:bone', [
        'minecraft:bone_meal',
        'minecraft:bone_meal',
        'minecraft:bone_meal',
        'minecraft:bone_meal'
    ]).id('kubejs:bone_meal_to_bone')

    event.shapeless('minecraft:gravel', [
        'minecraft:flint',
        'minecraft:flint'
    ]).id('kubejs:flint_to_gravel')

    event.shapeless('2x minecraft:bone_meal', [
        'minecraft:rotten_flesh'
    ]).id('kubejs:rotten_flesh_to_bone_meal')

    event.shapeless('minecraft:potato', [
        'minecraft:poisonous_potato'
    ]).id('kubejs:poisonous_potato_to_botato')

    event.shapeless('minecraft:bone_meal', [
        'minecraft:dead_bush'
    ]).id('kubejs:dead_bush_to_bone_meal')

    event.shapeless('minecraft:string', [
        'minecraft:cactus'
    ]).id('kubejs:cactus')

    event.shapeless('minecraft:andesite', [
        'minecraft:cobblestone',
        'minecraft:gravel',
        'minecraft:bone_meal'
    ]).id('kubejs:cobblestone_gravel_bone_meal_to_andesite')

    event.remove({ output: 'mekanism:configurator' })

    event.shapeless('mekanism:configurator', [
    'mekanism:ingot_osmium'
        ]).id('kubejs:configurator')

    event.shapeless('ultramarine:grease', [
    'naturalist:fat'
        ]).id('kubejs:grease_convert')

    event.shapeless('minecraft:brown_wool', [
    'naturalist:fur','naturalist:fur','naturalist:fur','naturalist:fur'
        ]).id('kubejs:fur_convert')

    event.shapeless('minecraft:bone', [
    'naturalist:tooth'
        ]).id('kubejs:bone_convert')

    event.shapeless('naturalist:fat', [
    'ultramarine:grease'
        ]).id('kubejs:grease_convert_back')

    event.shapeless('minecraft:wither_rose', [
        'minecraft:wither_skeleton_skull',
        '#minecraft:flowers'
    ]).id('kubejs:wither_rose_from_wither_skeleton_skull')

    event.shapeless('explorerscompass:explorerscompass', [
        'minecraft:compass'
    ]).id('kubejs:from_fen_to_lan')

// --- chicken roost dye chickens
    const colors = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime',
                    'pink', 'gray', 'light_gray', 'cyan', 'purple', 'blue',
                    'brown', 'green', 'red', 'black']
    for (const color of colors) {
        event.shapeless(
            '1x chicken_roost:c_' + color,
            [
                'chicken_roost:' + color + '_egg'
            ]
        ).id('kubejs:' + color + '_egg_to_' + color + '_chicken')
    }

    event.shapeless('64x minecraft:torch', [
        'moremekanismprocessing:dust_apatite',
        'minecraft:stick'
    ]).id('kubejs:torch_from_apatite')

    event.shapeless('16x minecraft:fire_charge', [
        'moremekanismprocessing:dust_apatite',
        'moremekanismprocessing:dust_apatite',
        'moremekanismprocessing:dust_apatite',
        'elementarium:aluminum_dust'
    ]).id('kubejs:fire_charge_from_apatite')

    event.shapeless('2x l2complements:poseidite_ingot', [
        'minecraft:prismarine_crystals',
        'minecraft:prismarine_crystals',
        'ultramarine:prismarine_dust',
        'minecraft:copper_ingot'
    ]).id('kubejs:poseidite_ingot')

    event.remove({ output: 'primogemcraft:ordinary_coffee' })

    event.shapeless('primogemcraft:ordinary_coffee', [
        'flavor_immersed_daily:cafelatte',
        'oneiricconcept:tnt_dispenser',
        'primogemcraft:diamond_lottery'
    ]).id('kubejs:xckf')

    event.shapeless('touhou_little_maid:bookshelf', ['touhou_little_maid:power_point', '#minecraft:planks', '#minecraft:planks', '#minecraft:planks', '#minecraft:planks', 'minecraft:book', '#c:gems/diamond']).id('kubejs:altar_to_wb_bookshelf')

    event.shapeless('touhou_little_maid:broom', ['touhou_little_maid:power_point', 'minecraft:hay_block', 'minecraft:hay_block', 'minecraft:hay_block', '#c:rods/wooden', '#c:rods/wooden', 'minecraft:ender_eye']).id('kubejs:altar_to_wb_broom')

    event.shapeless('touhou_little_maid:camera', ['touhou_little_maid:power_point', 'minecraft:quartz_block', 'minecraft:quartz_block', 'minecraft:quartz_block', 'minecraft:quartz_block', '#c:obsidians', '#c:obsidians']).id('kubejs:altar_to_wb_camera')

    event.shapeless('touhou_little_maid:cchess', ['touhou_little_maid:power_point', '#minecraft:planks', '#minecraft:planks', '#minecraft:planks', '#c:dyes/black', '#c:dyes/red', '#c:gems/diamond']).id('kubejs:altar_to_wb_cchess')

    event.shapeless('touhou_little_maid:chisel', ['touhou_little_maid:power_point', '#c:rods/wooden', '#c:rods/wooden', '#c:ingots/iron', '#c:ingots/iron', '#c:dyes/yellow', '#c:dyes/red']).id('kubejs:altar_to_wb_chisel')

    event.shapeless('touhou_little_maid:computer', ['touhou_little_maid:power_point', '#minecraft:planks', '#minecraft:planks', '#minecraft:planks', 'minecraft:note_block', 'minecraft:lever', '#c:gems/diamond']).id('kubejs:altar_to_wb_computer')

    event.shapeless('touhou_little_maid:crafting_table_backpack', ['touhou_little_maid:power_point', 'touhou_little_maid:maid_backpack_middle', '#c:player_workstations/crafting_tables']).id('kubejs:altar_to_wb_crafting_table_backpack')

    event.shapeless('touhou_little_maid:drown_protect_bauble', ['touhou_little_maid:power_point', '#c:crops/nether_wart', '#c:dyes/lime', '#minecraft:fishes', '#minecraft:fishes', '#minecraft:fishes', '#minecraft:fishes']).id('kubejs:altar_to_wb_drown_protect_bauble')

    event.shapeless('touhou_little_maid:ender_chest_backpack', ['touhou_little_maid:power_point', 'touhou_little_maid:maid_backpack_middle', 'minecraft:ender_chest']).id('kubejs:altar_to_wb_ender_chest_backpack')

    event.shapeless('touhou_little_maid:explosion_protect_bauble', ['touhou_little_maid:power_point', '#c:crops/nether_wart', '#c:dyes/orange', '#c:obsidians', '#c:obsidians', '#c:obsidians', '#c:obsidians']).id('kubejs:altar_to_wb_explosion_protect_bauble')

    event.shapeless('touhou_little_maid:extinguisher', ['touhou_little_maid:power_point', 'minecraft:clay_ball', 'minecraft:clay_ball', 'minecraft:clay_ball', 'minecraft:clay_ball', '#c:dyes/orange', '#c:dyes/red']).id('kubejs:altar_to_wb_extinguisher')

    event.shapeless('touhou_little_maid:fall_protect_bauble', ['touhou_little_maid:power_point', '#c:crops/nether_wart', '#c:dyes/yellow', '#c:feathers', '#c:feathers', '#c:feathers', '#c:feathers']).id('kubejs:altar_to_wb_fall_protect_bauble')

    event.shapeless('touhou_little_maid:fire_protect_bauble', ['touhou_little_maid:power_point', '#c:crops/nether_wart', '#c:dyes/red', 'minecraft:blaze_powder', 'minecraft:blaze_powder', 'minecraft:blaze_powder', 'minecraft:blaze_powder']).id('kubejs:altar_to_wb_fire_protect_bauble')

    event.shapeless('touhou_little_maid:furnace_backpack', ['touhou_little_maid:power_point', 'touhou_little_maid:maid_backpack_middle', '#c:player_workstations/furnaces']).id('kubejs:altar_to_wb_furnace_backpack')

    event.shapeless('touhou_little_maid:gomoku', ['touhou_little_maid:power_point', '#minecraft:planks', '#minecraft:planks', '#minecraft:planks', '#c:dyes/black', '#c:dyes/white', '#c:gems/diamond']).id('kubejs:altar_to_wb_gomoku')

    event.shapeless('touhou_little_maid:item_magnet_bauble', ['touhou_little_maid:power_point', '#c:dusts/redstone', '#c:dusts/redstone', '#c:dusts/redstone', '#c:ingots/iron', '#c:ingots/iron', '#c:ingots/iron']).id('kubejs:altar_to_wb_item_magnet_bauble')

    event.shapeless('touhou_little_maid:kappa_compass', ['touhou_little_maid:power_point', '#c:obsidians', '#c:obsidians', '#c:obsidians', '#c:dyes/cyan', '#c:dusts/redstone', '#c:dusts/redstone']).id('kubejs:altar_to_wb_kappa_compass')

    event.shapeless('touhou_little_maid:keyboard', ['touhou_little_maid:power_point', '#minecraft:planks', '#minecraft:planks', '#minecraft:planks', '#minecraft:planks', 'minecraft:note_block', '#c:gems/diamond']).id('kubejs:altar_to_wb_keyboard')

    event.shapeless('touhou_little_maid:magic_protect_bauble', ['touhou_little_maid:power_point', '#c:crops/nether_wart', '#c:dyes/cyan', 'minecraft:sugar', 'minecraft:sugar', 'minecraft:sugar', 'minecraft:sugar']).id('kubejs:altar_to_wb_magic_protect_bauble')

    event.shapeless('touhou_little_maid:maid_backpack_big', ['touhou_little_maid:power_point', 'touhou_little_maid:power_point', 'minecraft:gray_wool', 'minecraft:gray_wool', 'minecraft:gray_wool', 'minecraft:gray_wool', '#c:gems/diamond', 'minecraft:gray_wool']).id('kubejs:altar_to_wb_maid_backpack_big')

    event.shapeless('touhou_little_maid:maid_backpack_middle', ['touhou_little_maid:power_point', 'minecraft:pink_wool', 'minecraft:pink_wool', 'minecraft:pink_wool', 'minecraft:pink_wool', '#c:ingots/gold', 'minecraft:pink_wool']).id('kubejs:altar_to_wb_maid_backpack_middle')

    event.shapeless('touhou_little_maid:maid_backpack_small', ['touhou_little_maid:power_point', 'minecraft:red_wool', 'minecraft:red_wool', 'minecraft:red_wool', 'minecraft:red_wool', '#c:ingots/iron', 'minecraft:red_wool']).id('kubejs:altar_to_wb_maid_backpack_small')

    event.shapeless('touhou_little_maid:maid_beacon', ['touhou_little_maid:power_point', '#minecraft:planks', '#c:dyes/red', '#minecraft:planks', '#c:obsidians', '#c:gems/diamond', '#c:obsidians']).id('kubejs:altar_to_wb_maid_beacon')

    event.shapeless('touhou_little_maid:maid_bed', ['touhou_little_maid:power_point', 'minecraft:pink_wool', '#minecraft:planks']).id('kubejs:altar_to_wb_maid_bed')

    event.shapeless('touhou_little_maid:mute_bauble', ['touhou_little_maid:power_point', '#minecraft:wool', 'minecraft:clay_ball']).id('kubejs:altar_to_wb_mute_bauble')

    event.shapeless('touhou_little_maid:nimble_fabric', ['touhou_little_maid:power_point', '#c:ender_pearls', '#minecraft:wool']).id('kubejs:altar_to_wb_nimble_fabric')

    event.shapeless('touhou_little_maid:picnic_basket', ['touhou_little_maid:power_point', '#c:chests/wooden', 'minecraft:bamboo', 'minecraft:bamboo', 'minecraft:bamboo', 'minecraft:bamboo', '#minecraft:wool_carpets']).id('kubejs:altar_to_wb_picnic_basket')

    event.shapeless('touhou_little_maid:projectile_protect_bauble', ['touhou_little_maid:power_point', '#c:crops/nether_wart', '#c:dyes/blue', 'minecraft:shield', 'minecraft:shield', 'minecraft:shield', 'minecraft:shield']).id('kubejs:altar_to_wb_projectile_protect_bauble')

    event.shapeless('touhou_little_maid:red_fox_scroll', ['touhou_little_maid:power_point', 'minecraft:paper', 'minecraft:paper', 'minecraft:paper', 'minecraft:paper', '#c:dyes/red', '#c:gems/diamond']).id('kubejs:altar_to_wb_red_fox_scroll')

    event.shapeless('touhou_little_maid:scarecrow', ['touhou_little_maid:power_point', 'minecraft:hay_block', 'minecraft:hay_block', 'minecraft:granite', 'minecraft:granite', '#c:dusts/redstone', '#c:dusts/redstone']).id('kubejs:altar_to_wb_scarecrow')

    event.shapeless('touhou_little_maid:servant_bell', ['touhou_little_maid:power_point', '#c:ingots/gold', '#c:ingots/gold', '#c:nuggets/gold', '#c:nuggets/gold', '#c:rods/wooden', '#c:rods/wooden']).id('kubejs:altar_to_wb_servant_bell')

    event.shapeless('touhou_little_maid:snack_cabinet', ['touhou_little_maid:power_point', '#minecraft:planks', '#minecraft:planks', '#minecraft:planks', '#c:glass_panes', '#c:glass_panes', 'minecraft:barrel']).id('kubejs:altar_to_wb_snack_cabinet')

    event.shapeless('touhou_little_maid:tank_backpack', ['touhou_little_maid:power_point', 'touhou_little_maid:maid_backpack_middle', 'minecraft:bucket']).id('kubejs:altar_to_wb_tank_backpack')

    event.shapeless('touhou_little_maid:trumpet', ['touhou_little_maid:power_point', '#c:ingots/gold', '#c:ingots/gold', '#c:ingots/iron', '#c:ingots/iron', '#c:ingots/iron', 'minecraft:note_block']).id('kubejs:altar_to_wb_trumpet')

    event.shapeless('touhou_little_maid:ultramarine_orb_elixir', ['touhou_little_maid:power_point', 'touhou_little_maid:power_point', '#c:gems/emerald', '#c:ender_pearls', '#c:dyes/cyan', '#c:dyes/cyan', '#c:dyes/cyan', '#c:dyes/cyan']).id('kubejs:altar_to_wb_ultramarine_orb_elixir')

    event.shapeless('touhou_little_maid:wchess', ['touhou_little_maid:power_point', '#minecraft:planks', '#minecraft:planks', '#minecraft:planks', '#c:dyes/black', '#c:dyes/white', '#c:gems/emerald']).id('kubejs:altar_to_wb_wchess')

    event.shapeless('touhou_little_maid:white_fox_scroll', ['touhou_little_maid:power_point', 'minecraft:paper', 'minecraft:paper', 'minecraft:paper', 'minecraft:paper', '#c:dyes/white', '#c:gems/diamond']).id('kubejs:altar_to_wb_white_fox_scroll')

    event.shapeless('touhou_little_maid:wireless_io', ['touhou_little_maid:power_point', '#c:ender_pearls', '#c:chests/wooden', 'minecraft:hopper']).id('kubejs:altar_to_wb_wireless_io')

    // 机器只认 1 元面额：拆解与合并全部在工作台（同输入多条配方由 Polymorph 弹窗选）。
    const money = n => 'flavor_immersed_daily_argo:money_' + n

    // 升级盒配方整体删除：jar 内 recipe/recipes 两份副本按产物一起删；chef_coin 已由 Item Obliterator 清除。
    event.remove({ output: 'ordertocook:otc_upgrade_box' })

    // 1) 拆解：一张纸币可拆成多种面额组合
    ;[
        [100, [[50, 2], [20, 5], [10, 10], [5, 20]]],
        [50,  [[10, 5], [5, 10], [1, 50]]],
        [20,  [[10, 2], [5, 4], [1, 20]]],
        [10,  [[5, 2], [1, 10]]],
        [5,   [[1, 5]]]
    ].forEach(([big, outs]) => {
        outs.forEach(([small, n]) => {
            event.shapeless(Item.of(money(small), n), [money(big)]).id('kubejs:money_' + big + '_to_' + small + 'x' + n)
        })
    })

    ;[
        [[1, 5], 5], [[5, 2], 10], [[10, 2], 20], [[5, 4], 20],
        [[50, 2], 100], [[10, 5], 50], [[20, 5], 100]
    ].forEach(([[from, n], to]) => {
        event.shapeless(money(to), [Item.of(money(from), n)]).id('kubejs:money_' + from + 'x' + n + '_to_' + to)
    })
    event.shapeless(money(50), [Item.of(money(20), 2), money(10)]).id('kubejs:money_20x2_plus_10_to_50')

    event.shapeless('allthemodium:allthemodium_upgrade_smithing_template', [
        'minecraft:netherite_upgrade_smithing_template',
        'allthemodium:allthemodium_nugget',
        'allthemodium:ancient_stone'
    ]).id('kubejs:allthemodium_template')

    event.shapeless('allthemodium:vibranium_upgrade_smithing_template', [
        'allthemodium:allthemodium_upgrade_smithing_template',
        'allthemodium:vibranium_nugget',
        'allthemodium:ancient_stone'
    ]).id('kubejs:vibranium_template')

    event.shapeless('allthemodium:unobtainium_upgrade_smithing_template', [
        'allthemodium:vibranium_upgrade_smithing_template',
        'allthemodium:unobtainium_nugget',
        'minecraft:end_stone'
    ]).id('kubejs:unobtainium_template')
})

// === 从 flavor_immersed_daily/_tomato_unify.js 合并（同类型 minecraft:crafting_shapeless） ===
ServerEvents.recipes(event => {
    event.remove({ id: 'kaleidoscope_cookery:tomato_platter' })
    event.remove({ id: 'kaleidoscope_cookery:tomato_seed' })
    event.remove({ id: 'flavor_immersed_daily:tomatoto_0' })
    event.remove({ id: 'flavor_immersed_daily:fdtofids' })
    event.remove({ id: 'flavor_immersed_daily:kaistofid' })
    event.remove({ id: 'flavor_immersed_daily:fidtokai' })
    event.remove({ id: 'flavor_immersed_daily:fidtobakery' })
    event.remove({ id: 'flavor_immersed_daily:bakeriestofid' })

    event.shapeless('kaleidoscope_cookery:tomato_platter', ['#c:crops/tomato', '#c:crops/tomato', '#c:crops/tomato', '#c:crops/tomato', '#c:crops/tomato', 'minecraft:bowl']).id('kubejs:aru/tomato_platter')
    event.shapeless('kaleidoscope_cookery:tomato_seed', ['#c:crops/tomato']).id('kubejs:aru/kaleidoscope_tomato_seed')
    event.shapeless('2x flavor_immersed_daily:tomatoseed', ['#c:crops/tomato']).id('kubejs:aru/flavor_tomato_seed')
})

// 任意两个 #c:mushrooms + 碗；旧的固定搭配配方移除，避免同输入弹窗。
ServerEvents.recipes(event => {
    event.remove({ id: 'minecraft:mushroom_stew' })
    event.remove({ id: 'nomansland:mushroom_stew' })
    event.shapeless('minecraft:mushroom_stew', ['#c:mushrooms', '#c:mushrooms', 'minecraft:bowl']).id('kubejs:mushroom_stew_any')
})

// 红树全套 → 鞣酸；原配方（水瓶 + 暮色橡树苗 + 根须 + 暮色橡树叶）保留。
ServerEvents.recipes(event => {
    event.shapeless('twilightforest:tannin', [
        'minecraft:potion[potion_contents={potion:"minecraft:water"}]',
        '#minecraft:leaves',
        '#minecraft:saplings',
        'minecraft:mangrove_roots'
    ]).id('kubejs:tannin_from_water_leaves_saplings_roots')
})

// 氟化玻璃砂替代氧化钙粉；原配方保留。
ServerEvents.recipes(event => {
    event.shapeless(Item.of('mekanismelements:powder_high_quality_concrete', 3), [
        '#c:dusts/lead',
        'minecraft:sand',
        'welt_tech:fluorite_glass_sand'
    ]).id('kubejs:powder_high_quality_concrete_from_fluorite_glass_sand')
})

// ATO 移除后的残留修复：铝块→锭、Allthemodium 粉碎系列锤子标签。
ServerEvents.recipes(event => {
    // elementarium:aluminum_ingot_from_block 产物是已移除的 alltheores:aluminum_ingot。
    event.shapeless('9x elementarium:aluminum_ingot', ['#c:storage_blocks/aluminum']).id('kubejs:aluminum_ingot_from_metal_block')
    // Allthemodium 原配方第二格是 alltheores:ore_hammers 标签，改为 c:tools/hammer（由 quark:hammer 供给）。
    event.shapeless('2x allthemodium:allthemodium_dust', ['allthemodium:raw_allthemodium', '#c:tools/hammer']).id('kubejs:allthemodium_dust_from_ore_crushing')
    event.shapeless('2x allthemodium:vibranium_dust', ['allthemodium:raw_vibranium', '#c:tools/hammer']).id('kubejs:vibranium_dust_from_ore_crushing')
    event.shapeless('2x allthemodium:unobtainium_dust', ['allthemodium:raw_unobtainium', '#c:tools/hammer']).id('kubejs:unobtainium_dust_from_ore_crushing')
    event.shapeless('allthemodium:ancient_cracked_stone_bricks', ['#allthemodium:ancient_stone_bricks', '#c:tools/hammer']).id('kubejs:ancient_cracked_stone_bricks_from_crushing')
    event.shapeless('allthemodium:ancient_chiseled_stone_bricks', ['#allthemodium:ancient_cracked_stone_bricks', '#c:tools/hammer']).id('kubejs:ancient_chiseled_stone_bricks_from_crushing')
})

ServerEvents.recipes(event => {
    event.shapeless('ae2:silicon', ['oritech:silicon']).id('kubejs:silicon/legacy/oritech/silicon')
    event.shapeless('ae2:silicon', ['enderio:silicon']).id('kubejs:silicon/legacy/enderio/silicon')
    event.shapeless('ae2:silicon', ['elementarium:silicon_ingot']).id('kubejs:silicon/legacy/elementarium/silicon_ingot')
    event.shapeless('welt_tech:silicon_dust', ['elementarium:silicon_dust']).id('kubejs:silicon/legacy/elementarium/silicon_dust')
    event.shapeless('welt_tech:silicon_dust', ['chemlib:silicon_dust']).id('kubejs:silicon/legacy/chemlib/silicon_dust')
    event.shapeless('extendedae:silicon_block', ['elementarium:silicon_block']).id('kubejs:silicon/legacy/elementarium/silicon_block')
    event.shapeless('extendedae:silicon_block', ['oritech:silicon_block']).id('kubejs:silicon/legacy/oritech/silicon_block')
})
