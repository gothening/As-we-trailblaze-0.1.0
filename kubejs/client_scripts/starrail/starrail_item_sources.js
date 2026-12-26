// 由 audits/starrail_item_source_audit/gen_jei.py 生成：给有来源的 trailblazer 物品加 JEI 说明。
// souvenir_coin 已确认无来源，不在表内；无来源清单见审计报告。
RecipeViewerEvents.addInformation('item', event => {
    var groups = [
        {
            text: '星际商人交易获得',
            ids: [
                'aeon_balloon', 'anti_meme_toy_box', 'arma_correctional_body_wash', 'arma_sanctus_medicus_tonic', 'asdanas_white_oak', 'at_least_we_gather_for_now', 'authentic_sousa_juice', 'badge_battle_robe',
                'banasocial_etiquette', 'berrypheasant_skewers', 'bottled_quantum_ghost', 'bright_future', 'broken_strings_roar', 'chrysos_heir_dolium', 'clockie_pizza_whole', 'cold_joke',
                'conscience', 'core_of_ice', 'crystal_lizard_satay', 'daring_wager', 'dazzling_ninja_provisions', 'deep_fried_rock_crab', 'delusion_blocks', 'diggertron_1_1_replica_model',
                'domesticated_comedic_angel', 'dragon_scale_coral', 'dream_syrup', 'dreamville_special', 'dreamy_cone_three_flavors', 'dry_emergency_light', 'duelists_plume', 'earth_crystal_ore',
                'embrace_the_mistakenana', 'enemys_scandal', 'eternal_endurance', 'everlasting_hatred', 'express_special_blend_rustic_infusion', 'extra_sodium_sausage', 'eye_of_lightning', 'feather_of_flame',
                'fighter_jet_lucky_plaque', 'floatdisc_burger', 'flying_sword_model', 'frostweave_salmon_bread', 'full_auto_dreampaint_spray', 'golden_slumbernana', 'gown_of_extermination', 'grande_rejuvepill',
                'greatsword_of_kremnos', 'halovian_winged_burger', 'hello_and_goodbye', 'hollow_bird_toy', 'hypnotic_hammer', 'immortals_delight', 'invincible_steak', 'izumo_miso',
                'jim_roger_bread_soda', 'kapo_kali', 'knights_of_loose_change', 'laudatory_press_release', 'leaf_of_imaginary', 'lighthouse_movable_action_model', 'master_thiefs_tentacle', 'mechanical_cube',
                'mechanical_parts', 'meteoric_alloy', 'mineshroom', 'mung_bean_soda', 'murderers_gaze', 'newspaper', 'nickname_bananapie', 'oak_cake_rolls',
                'oceanic_tri_flavored_ice_cream', 'odd_gummy_candy', 'origami_cake', 'origami_family_bucket', 'oronyx_slate', 'pika_white_grape_soda', 'polychromatic_sourness', 'potato_fries_sundae',
                'proof_of_trust', 'puffergoat_belly_bliss', 'quantum_ripples', 'reduce_bananxiety', 'rejuvenation_pellet', 'rye_bread_soda_iceberg', 'scalegorge_spring_water', 'sea_monsters_touch',
                'short_rejuvepill', 'signature_chili_oil_beef_offal_stew', 'snapper_jam_appetizer', 'songlotus_cake', 'soundless_satisfaction', 'sparkles_unlimited_edition_collectible_figure', 'sparxie_unlimited_edition_collectible_plushie', 'speeding_jet_surfboard',
                'steamed_puffergoat_milk', 'steelclaw_dagger', 'stone_grilled_olm', 'stone_of_the_hunt', 'stone_roasted_meat_skewer', 'suncake', 'super_livestream_matrix', 'sweet_dreams_holographic_ticket',
                'sweet_dreams_soda', 'ten_lords_revival_dust', 'the_fluffy_multi_functional_fan_glowstick', 'the_swimsuit', 'thundering_appetites', 'tian_dong', 'tranquil_duster', 'trash_sparkling_water',
                'tuskpir_wrap', 'unsolvable_cube', 'vortex_of_wind', 'wild_balaclava', 'wild_herb_soup', 'wrench_drenched_salad', 'zagreus_premium_bread_crisps', 'zagreus_premium_honey_curd',
                'zagreus_premium_red_beans', 'zagreus_premium_viscorpus',
            ]
        },
        {
            text: '工作台合成 / 星际商人交易获得',
            ids: [
                'abundance_of_luck', 'alfalfa_salad', 'all_good_potion', 'amber_huadiao_wine', 'amber_lord_jumps_over_the_wall', 'antimatter_field_generator', 'astral_express_game_disk', 'automatic_wooden_dummy',
                'bestial_remnant', 'boneflute_of_fish_calling', 'bottled_soda', 'bustling_ambience', 'childrens_fragrant_orange_pills', 'classic_soulglad', 'clockie_pizza_single_slice', 'comfort_food',
                'cosmic_fried_rice', 'deep_fried_flying_sea_anemone', 'deep_fried_honey_curd', 'delicious_bean_cake', 'delicious_shumai', 'diet_fried_rice', 'disposable_kinetic_arm', 'disposable_kinetic_cannon',
                'disposable_shield', 'dreamlight_mixed_sweets', 'dried_bread', 'dried_sagelore_fruit', 'dromas_steak', 'dust_of_alacrity', 'enhancement_paste_fire', 'enhancement_paste_ice',
                'enhancement_paste_imaginary', 'enhancement_paste_lightning', 'enhancement_paste_physical', 'enhancement_paste_quantum', 'enhancement_paste_wind', 'five_grain_jade_elixir', 'flaming_chili_sauce', 'flaming_potent_tea',
                'fleeting_happiness', 'fruitwood_grilled_shantak_moa_drumettes', 'golden_honeycake', 'grudge_notebook', 'healing_spray', 'health_detox_pill', 'high_tech_protective_gear', 'hundred_layer_sundae_zero_calories',
                'inferior_protective_gear', 'interstellar_braised_beast', 'jade_marrow_diffusion', 'kremnos_shield', 'life_transmitter', 'longevity_pill_of_cruelty', 'momentary_freedom', 'monarchs_maneuver',
                'mr_herrings_lemon_tart', 'mung_bean_soda_sukiyaki', 'northern_helm', 'pom_poms_fried_fowl', 'prayer_machine', 'punitive_food', 'redsoil_feed', 'rice_plant_panicle',
                'rough_brew_ambrosia', 'ruby_potion', 'scare_box', 'self_sufficer', 'simple_first_aid_device', 'simple_protective_gear', 'sliced_cake_stargazer', 'snow_plains_combo_stew',
                'sour_dreams_soft_candy', 'spine_marrow_sparking_blade', 'startaro_bubble', 'steel_coil', 'stone_from_the_everwinter_monument', 'sugarball_fried_viscorpi', 'sword_in_the_stone', 'take_your_life_3000',
                'tasty_field_nutrient_bar', 'the_cloud_of_doubt', 'the_moment_before_death', 'the_moment_of_betrayal', 'topological_acceleration_band', 'trick_snack', 'veil_bundle', 'vibrant_zest_core',
                'vomit_inducing_agent', 'wrathful_gauntlets', 'yucky_fried_rice',
            ]
        },
        {
            text: '女仆每日委托奖励获得',
            ids: [
                'ancient_part', 'artifexs_module', 'bough_of_thought', 'broken_dreams', 'confounding', 'discarded_ingenium_parts', 'distinctive_tattered_feather', 'dream_collection_component',
                'ethereal_omen', 'extinguished_core', 'extract_of_medicinal_herbs', 'fear_stomped_flesh', 'fresh_seed_of_dawn', 'hard_chip_of_nihility', 'immortal_scionette', 'interdimensional_leaf',
                'jade_abacus_unit', 'mythus_knots', 'old_molar', 'phase_flame', 'rusty_gear', 'silk_spindle', 'silvermane_badge', 'slime_of_harmony',
                'strange_matter_of_destruction', 'tatters_of_thought', 'tear_crystal_of_glorious_death', 'the_sound_and_the_fury', 'thermal_gel', 'thiefs_instinct', 'tranquility', 'weary',
                'whimsy_wax',
            ]
        },
        {
            text: '跃迁抽卡获得',
            ids: [
                'brewing', 'crafting', 'creeper_desuka', 'emeralds_birth', 'enchanting', 'furnace', 'herobrine_arrival', 'mining',
                'once_upon_a_time', 'redstone', 'smithing', 'trade',
            ]
        },
        {
            text: 'FTB Quests 任务奖励',
            ids: [
                'adventurers_certificate', 'ambergris_of_abundance', 'chefs_certificate', 'trailblaze_record',
            ]
        },

        {
            text: '抽卡商店兑换',
            ids: [
                'star_rail_pass', 'star_rail_special_pass',
            ]
        },
    ]
    for (var group of groups) {
        for (var id of group.ids) {
            event.add('trailblazer:' + id, [Text.gold(group.text)])
        }
    }
})
