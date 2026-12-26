// 污浊浆液路线：dirty 化学品 -> 浆液流体 -> 晶体（30 条，按上游可达性筛选）。
// global.GOTHENING_SLURRY_ROUTES 是唯一有效路线集合：本文件用它注册流体，rotary.js / centrifuge_fluid.js
// 用它生成配方，不存在第二份候选列表。
//
// 可达性审计（2026-12-07 Phase 12）：只登记「整合包里真的能拿到」的 dirty 化学品。
//   AllTheOres 移除后其 12 条 dirty 路线随 ATO 化学品消失；ruby/peridot/sapphire/cinnabar
//   四宝石无矿源、无外部消费者，其 4 条 MMP 路线一并淘汰。总数 46 -> 30。
//   排除 18 条 MMP 路线（上游不存在，或配方被 processingLevel 关闭）：
//     ① MMP processingLevel=0，溶解与结晶配方不加载：coal lapis diamond redstone emerald quartz（6）
//     ② c:ores / c:raw_materials / c:raw_blocks 全空，也没有本包补充配方与标签：
//        amethyst antimony azure_silver bismuth bort crimson_iron dilithium electrotine
//        green_sapphire niter palladium thorium（12）
//   两条容易被误判、实为可获取，保留：
//     cobalt    本包 awt:overworld_cobalt_ore 在主世界石层生成 ultramarine:nether_cobalt_ore，
//               _oei_tags.js 补 c:ores/cobalt 与 c:raw_materials/cobalt；
//     magnesium thetitansneo:magnesium_ore 主世界生成（8/区块，y -64~48），_oei_tags.js 补 c:ores/magnesium。
//   合计 30 条，每条都有可追溯的溶解配方（含 03_recipes/mekanism/dissolution.js 的补充配方），
//   输入为矿石/原料/常见方块，详见 reports/slurry_audit_report.md。
//
// 名称继承（不写死中文，不自行翻译）：
//   普通模组  chemical.<namespace>.<path>
//             Mekanism Chemical.getTranslationKey() 的默认实现就是 Util.makeDescriptionId("chemical", id)，
//             直接复用该键即等于复用上游化学品的显示组件。
//   MMP       statedMaterial.moremekanismprocessing.dirty_slurry + materialType.moremekanismprocessing.<material>
//             MMP 的 MMPSlurry.getTextComponent() 走 MaterialState.createTextComponent()：
//             语言表无 chemical.* 键时用这两段式键拼装，为此逐字节复刻同一结构。
//
// 存在性核对的时机：minecraft:fluid 的 RegisterEvent 早于 mekanism:chemical
//   （GameData.getRegistrationOrder() = 先原版注册表、再按名排序的模组注册表），
//   所以流体注册阶段化学品注册表必然为空，无法在此筛选。核对改在 StartupEvents.postInit（FMLLoadCompleteEvent，注册已冻结）执行，
//   结果写 global.GOTHENING_SLURRY_LIVE，两个配方脚本只吃 LIVE.ok，缺失路线不生成任何配方。
(() => {
    const RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
    const Registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
    const MekanismAPI = Java.loadClass('mekanism.api.MekanismAPI')
    const Component = Java.loadClass('net.minecraft.network.chat.Component')

    global.GOTHENING_SLURRY_ROUTES = [
        { chemical: 'mekanism:dirty_copper', fluid: 'welt_tech:dirty_copper_slurry', crystal: 'mekanism:crystal_copper', color: 0xB87333 },
        { chemical: 'mekanism:dirty_gold', fluid: 'welt_tech:dirty_gold_slurry', crystal: 'mekanism:crystal_gold', color: 0xFFD700 },
        { chemical: 'mekanism:dirty_iron', fluid: 'welt_tech:dirty_iron_slurry', crystal: 'mekanism:crystal_iron', color: 0xA19D8D, id: 'kubejs:oritech/centrifuge/fluid/iron' },
        { chemical: 'mekanism:dirty_lead', fluid: 'welt_tech:dirty_lead_slurry', crystal: 'mekanism:crystal_lead', color: 0x5B6472 },
        { chemical: 'mekanism:dirty_osmium', fluid: 'welt_tech:dirty_osmium_slurry', crystal: 'mekanism:crystal_osmium', color: 0x9FA8B5 },
        { chemical: 'mekanism:dirty_tin', fluid: 'welt_tech:dirty_tin_slurry', crystal: 'mekanism:crystal_tin', color: 0xD3DADE },
        { chemical: 'mekanism:dirty_uranium', fluid: 'welt_tech:dirty_uranium_slurry', crystal: 'mekanism:crystal_uranium', color: 0x4CAF50 },


        { chemical: 'allthemodium:dirty_allthemodium', fluid: 'welt_tech:dirty_allthemodium_slurry', crystal: 'allthemodium:allthemodium_crystal', color: 0x1E6B8F },
        { chemical: 'allthemodium:dirty_unobtainium', fluid: 'welt_tech:dirty_unobtainium_slurry', crystal: 'allthemodium:unobtainium_crystal', color: 0x6A3D9A },
        { chemical: 'allthemodium:dirty_vibranium', fluid: 'welt_tech:dirty_vibranium_slurry', crystal: 'allthemodium:vibranium_crystal', color: 0x3B7A57 },

        { chemical: 'mekanism_extras:dirty_naquadah', fluid: 'welt_tech:dirty_naquadah_slurry', crystal: 'mekanism_extras:crystal_naquadah', color: 0x4E5B3A },
        { chemical: 'mekmm:dirty_silver', fluid: 'welt_tech:dirty_mekmm_silver_slurry', crystal: 'mekmm:crystal_silver', color: 0xE3E6E8 },

        { chemical: 'moremekanismprocessing:dirty_aluminum', fluid: 'welt_tech:dirty_mmp_aluminum_slurry', crystal: 'moremekanismprocessing:crystal_aluminum', color: 0xC9D1D9 },
        { chemical: 'moremekanismprocessing:dirty_apatite', fluid: 'welt_tech:dirty_mmp_apatite_slurry', crystal: 'moremekanismprocessing:crystal_apatite', color: 0x4EA8DE },
        { chemical: 'moremekanismprocessing:dirty_boron', fluid: 'welt_tech:dirty_mmp_boron_slurry', crystal: 'moremekanismprocessing:crystal_boron', color: 0xB9C7CC },
        { chemical: 'moremekanismprocessing:dirty_calorite', fluid: 'welt_tech:dirty_mmp_calorite_slurry', crystal: 'moremekanismprocessing:crystal_calorite', color: 0xFF8C42 },
        { chemical: 'moremekanismprocessing:dirty_cobalt', fluid: 'welt_tech:dirty_mmp_cobalt_slurry', crystal: 'moremekanismprocessing:crystal_cobalt', color: 0x2E5FA3 },
        { chemical: 'moremekanismprocessing:dirty_desh', fluid: 'welt_tech:dirty_mmp_desh_slurry', crystal: 'moremekanismprocessing:crystal_desh', color: 0x6E7B8B },
        { chemical: 'moremekanismprocessing:dirty_draconium', fluid: 'welt_tech:dirty_mmp_draconium_slurry', crystal: 'moremekanismprocessing:crystal_draconium', color: 0x8A2BE2 },
        { chemical: 'moremekanismprocessing:dirty_iridium', fluid: 'welt_tech:dirty_mmp_iridium_slurry', crystal: 'moremekanismprocessing:crystal_iridium', color: 0xD7D9E0 },
        { chemical: 'moremekanismprocessing:dirty_lithium', fluid: 'welt_tech:dirty_mmp_lithium_slurry', crystal: 'moremekanismprocessing:crystal_lithium', color: 0xC8E6C8 },
        { chemical: 'moremekanismprocessing:dirty_magnesium', fluid: 'welt_tech:dirty_mmp_magnesium_slurry', crystal: 'moremekanismprocessing:crystal_magnesium', color: 0xC0C0C0 },
        { chemical: 'moremekanismprocessing:dirty_nickel', fluid: 'welt_tech:dirty_mmp_nickel_slurry', crystal: 'moremekanismprocessing:crystal_nickel', color: 0xB6A7A0 },
        { chemical: 'moremekanismprocessing:dirty_ostrum', fluid: 'welt_tech:dirty_mmp_ostrum_slurry', crystal: 'moremekanismprocessing:crystal_ostrum', color: 0xD2B48C },
        { chemical: 'moremekanismprocessing:dirty_platinum', fluid: 'welt_tech:dirty_mmp_platinum_slurry', crystal: 'moremekanismprocessing:crystal_platinum', color: 0xD8D8E0 },
        { chemical: 'moremekanismprocessing:dirty_silver', fluid: 'welt_tech:dirty_mmp_silver_slurry', crystal: 'moremekanismprocessing:crystal_silver', color: 0xE3E6E8 },
        { chemical: 'moremekanismprocessing:dirty_sulfur', fluid: 'welt_tech:dirty_mmp_sulfur_slurry', crystal: 'moremekanismprocessing:crystal_sulfur', color: 0xF1C40F },
        { chemical: 'moremekanismprocessing:dirty_titanium', fluid: 'welt_tech:dirty_mmp_titanium_slurry', crystal: 'moremekanismprocessing:crystal_titanium', color: 0x87909A },
        { chemical: 'moremekanismprocessing:dirty_tungsten', fluid: 'welt_tech:dirty_mmp_tungsten_slurry', crystal: 'moremekanismprocessing:crystal_tungsten', color: 0x4B5563 },
        { chemical: 'moremekanismprocessing:dirty_zinc', fluid: 'welt_tech:dirty_mmp_zinc_slurry', crystal: 'moremekanismprocessing:crystal_zinc', color: 0xB4BCC4 }
    ]

    // 上游 dirty 的翻译键 = Mekanism Chemical.getTranslationKey() = Util.makeDescriptionId("chemical", id)，
    // 即 chemical.<namespace>.<path>（30 条已在启动日志里逐条打印核对过）。
    function chemicalKey(id) {
        return 'chemical.' + id.substring(0, id.indexOf(':')) + '.' + id.substring(id.indexOf(':') + 1)
    }

    StartupEvents.registry('fluid', event => {
        // Rhino：循环体里同时出现 const + 嵌套箭头函数时，const 会被提升到函数作用域并在第二轮抛
        // "redeclaration of var f"，整个注册回调中止（2026-11-26 实测只注册了第 1 条）。
        // 所以循环变量统一用 var，声明提到循环外。
        var f
        var i
        var r
        var routes = global.GOTHENING_SLURRY_ROUTES
        for (i = 0; i < routes.length; i++) {
            r = routes[i]
            f = event.create(r.fluid)
            // 不调用 noBucket()/noBlock()：保留铁桶装填与倒出。
            f.tint(r.color)
            f.stillTexture('mekanismelements:block/liquid/liquid')
            f.flowingTexture('mekanismelements:block/liquid/liquid_flow')
            // 流体显示名的真正入口是 FluidType.descriptionId（FluidType.getDescription() = translatable(该键)）。
            // 只写 displayName 不会改 JEI/桶面显示的流体名——2026-11-26 实测：66 个流体全部回落成
            // KubeJS 自动生成的英文名（Dirty Copper Slurry / Spent Liquor）。这里把 descriptionId 指到上游
            // dirty 化学品同一个键，做到"上游叫什么，流体就叫什么"；displayName 同步，供桶名派生。
            f.type(t => t.descriptionId(chemicalKey(r.chemical)))
            f.displayName(Component.translatable(chemicalKey(r.chemical)))
        }

        const waste = event.create('welt_tech:spent_liquor')
        waste.displayName('废液')
        waste.tint(0x4A5D4E)
        waste.stillTexture('mekanismelements:block/liquid/liquid')
        waste.flowingTexture('mekanismelements:block/liquid/liquid_flow')
        waste.type(t => t.descriptionId('fluid.welt_tech.spent_liquor'))
    })

    StartupEvents.registry('mekanism:chemical', event => {
        event.create('welt_tech:spent_liquor', 'mekanism:liquid')
            .displayName('废液')
            .tint(0x4A5D4E)
    })

    // 注册冻结后核对：dirty 化学品 / 晶体物品 / 浆液流体三者必须同时存在，否则该条不进 LIVE.ok。
    // 用 postInit（KubeJSModEventHandler 在 FMLLoadCompleteEvent 里触发）——init 早于全部 RegisterEvent，
    // 那里三个注册表都还是空的（本包 2026-11-26 实测：init 读到 dirty 化学品 0 条）。
    StartupEvents.postInit(() => {
        // Rhino：同一函数作用域里 const/let 复声明会抛 "redeclaration"，这里统一用 var。
        var chem = MekanismAPI.CHEMICAL_REGISTRY
        var routes = global.GOTHENING_SLURRY_ROUTES
        var ok = []
        var blocked = []
        var i
        var r
        for (i = 0; i < routes.length; i++) {
            r = routes[i]
            var hasChemical = chem.containsKey(RL.parse(r.chemical))
            var hasCrystal = Registries.ITEM.containsKey(RL.parse(r.crystal))
            var hasFluid = Registries.FLUID.containsKey(RL.parse(r.fluid))
            if (hasChemical && hasCrystal && hasFluid) {
                ok.push(r)
            } else {
                blocked.push({ route: r, hasChemical: hasChemical, hasCrystal: hasCrystal, hasFluid: hasFluid })
            }
        }
        global.GOTHENING_SLURRY_LIVE = { ok: ok, blocked: blocked }

        var total = routes.length
        var waste = chem.containsKey(RL.parse('welt_tech:spent_liquor')) && Registries.FLUID.containsKey(RL.parse('welt_tech:spent_liquor'))
        console.info('[slurry] 注册表规模 chemical=' + chem.size() + ' fluid=' + Registries.FLUID.size() +
            ' item=' + Registries.ITEM.size())
        console.info('[slurry] 候选 ' + total + ' 条，三者齐备 ' + ok.length + ' 条，阻断 ' + blocked.length +
            ' 条；废液 fluid+chemical ' + (waste ? '已注册' : '缺失'))
        if (chem.size() === 0) {
            console.error('[slurry] 化学品注册表在 postInit 仍为空，本次全部路线判为阻断；请检查注册阶段时序')
        }
        var b
        for (i = 0; i < blocked.length; i++) {
            b = blocked[i]
            console.error('[slurry] 阻断 ' + b.route.chemical + ' -> ' + b.route.crystal + ' -> ' + b.route.fluid +
                '（dirty ' + (b.hasChemical ? '在' : '缺失') + ' / 晶体 ' + (b.hasCrystal ? '在' : '缺失') +
                ' / 流体 ' + (b.hasFluid ? '在' : '缺失') + '）：该条不生成 Rotary 与离心配方')
        }
        // 名称继承的运行时凭据：上游 Chemical 的翻译键 vs 流体的 descriptionId，两者必须逐条相等。
        for (i = 0; i < ok.length; i++) {
            r = ok[i]
            try {
                console.info('[slurry] name ' + r.chemical + ' = ' + chem.get(RL.parse(r.chemical)).getTranslationKey() +
                    ' | fluid descId = ' + Registries.FLUID.get(RL.parse(r.fluid)).getFluidType().getDescriptionId())
            } catch (e) {
                console.info('[slurry] name ' + r.chemical + ' 取键失败 ' + e)
            }
        }

        // 注册表侧清点，用于发现"有上游 dirty 却无路线"的材料（本包按需保留，不是错误）。
        try {
            var keys = chem.keySet().toArray()
            var dirty = []
            var covered = {}
            var k
            for (i = 0; i < routes.length; i++) covered[routes[i].chemical] = 1
            for (i = 0; i < keys.length; i++) {
                k = keys[i]
                if (k.getPath().indexOf('dirty_') === 0) dirty.push(String(k))
            }
            var extra = []
            var d
            for (i = 0; i < dirty.length; i++) {
                d = dirty[i]
                if (!covered[d]) extra.push(d)
            }
            console.info('[slurry] 注册表内 dirty 化学品 ' + dirty.length + ' 条，其中无路线 ' + extra.length + ' 条' +
                (extra.length > 0 ? '：' + extra.join(', ') : ''))
        } catch (e) {
            console.info('[slurry] 注册表清点失败 ' + e)
        }
    })
})()
