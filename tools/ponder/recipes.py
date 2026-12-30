"""Verified grids and small visual differences between two jobs on the same equipment."""

# The offset spaces on the axe and five occupied rows on the ingot are significant.
# Maps use item IDs, never tags. The ingot examples remain documented alongside the tag.
GRIDS = {
    "009": (["ABA","BCB","ABA"], {"A":"mekanism:ingot_steel", "B":"minecraft:glass",
                                  "C":"moremekanismprocessing:aluminum_ingot"}),
    "059": (["PP","PP"], {"P":"minecraft:oak_planks"}),
    "065": (["AZA","SRS"], {"A":"enderio:soularium_ingot", "Z":"minecraft:zombie_head",
                            "S":"ae2:silicon", "R":"minecraft:redstone"}),
    "097": (["bab","aba","bab"], {"a":"minecraft:amethyst_block","b":"minecraft:obsidian"}),
    "098": (["  DDA"," DCA "," DACD"," E DD","B    "],
            {"A":"minecraft:bone_block","B":"avaritia:diamond_lattice","C":"avaritia:blaze_cube",
             "D":"minecraft:blaze_powder","E":"minecraft:soul_soil"}),
    "099": (["!!!#!!!","$!%%%!$","$!&%&!$","$!&(&!$","$!)))!$","$!!!!!$","$$$$$$$"],
            {"!":"avaritia:crystal_matrix_ingot","#":"minecraft:recovery_compass",
             "$":"primogemcraft:otherworldly_moon_gold","%":"oritech:overcharged_crystal",
             "&":"mekanism_extras:alloy_shining","(":"avaritia:double_compressed_crafting_table",
             ")":"mekanism_extras:alloy_spectrum"}),
    "100": (["NNNNNNNNN","NCXXCXXCN","NXCCXCCXN","NCXXCXXCN","NNNNNNNNN"],
            {"N":"avaritia:neutron_ingot","C":"avaritia:crystal_matrix_ingot","X":"avaritia:infinity_catalyst"}),
}
# The equipment check comes before the first feed.
TOOLS = {
    6:"minecraft:iron_ore", 9:"mekanism:crafting_formula", 13:"mekanism:robit",
    25:"enderio:basic_capacitor", 26:"enderio:basic_capacitor",
    46:"oritech:machine_fluid_addon", 52:"oritech:target_designator", 53:"oritech:target_designator",
    54:"oritech:target_designator",
    62:"mekanicalcreate:mekanical_factory_fluid_core", 65:"enderio:basic_capacitor",
    66:"enderio:basic_capacitor", 67:"enderio:basic_capacitor",
    73:"mekanism:upgrade_filter", 102:"mekanism_extras:upgrade_ionic_membrane",
}
# Second input and output, shown in sequence rather than as a combined recipe.
SWITCH = {
    "039": ("mekanism:shard_iron","mekanism:clump_iron"),
    "093": ("minecraft:wheat_seeds","mekanism:bio_fuel"),
    "waste_pellets": (None,"mekanism:pellet_plutonium"),
    "extraterrestrial_alloys": ("allthemodium:vibranium_crystal","moremekanismprocessing:crystal_ostrum"),
}

# On-screen descriptions of the material labels, including conversion direction.
CAPTIONS = {
    "001": ("钢粉走物品输出，沿绿色箭头交给电力熔炼炉。", "Send Steel Dust along the green item route to the Energized Smelter."),
    "003": ("收取钢锭。制作钢制机壳还需要玻璃和铝锭。", "Collect Steel Ingots. Add glass and aluminium to make the Steel Casing."),
    "004": ("粉碎圆石是另一项作业。这里把竹子制成的燃料交给发电机。", "Cobblestone is a separate job. Send the Bio Fuel made from bamboo to the generator."),
    "006": ("检查采矿机的物品输出，再送入倍矿线。", "Check the miner's item output before passing the ore to the processing line."),
    "009": ("一次得到四个钢制机壳。补料后会按同一张公式再做一批。", "Collect four Steel Casings. Refill the machine to run the same formula again."),
    "010": ("输出为液态营养糊剂，先接流体管。", "The Nutritional Paste output is a fluid. Start with a fluid pipe."),
    "012": ("木板是主要产物。锯末图标表示可能出现的副产物。", "Planks are the primary output. The sawdust icon marks a possible by-product."),
    "013": ("充能台是机器人的归位点。检查机器人电量，确认充电生效。", "This is the Robit's home. Check its energy level to verify charging."),
    "015": ("这是一次成功洗涤的示例。收集出口的黏土球。", "This pass shows a successful wash. Collect the Clay Ball at the exit."),
    "017": ("观察羽毛在气流中的移动。这里演示作用范围。", "Follow the feather to see the reach of the fan."),
    "019": ("冲压头回到原位后，从置物台取下深板岩圆石。", "Once the press retracts, collect Cobbled Deepslate from the depot."),
    "023": ("每轮按配方基准可得到 250 mB 营养精华液，送入流体储罐。", "The base recipe yields 250 mB of Nutrient Distillation. Pipe it into the Fluid Tank."),
    "025": ("基础产物为九份无限粉。另有概率额外产粉或返还粉块。", "The base output is nine Grains of Infinity. Extra grains or a returned block are chance outputs."),
    "028": ("顶部箱子收集圆石。把它送去粉碎或冲压。", "The chest above collects cobblestone for crushing or pressing."),
    "032": ("氢和氧都属于化学品。任一输出积满都可能使分离中断。", "Both hydrogen and oxygen are chemicals. A full output tank can stall separation."),
    "033": ("本轮取水蒸气。用加压管把它接入硫酸生产线。", "For this job, send water vapor to the sulfuric acid line through a pressurized tube."),
    "039": ("两种路径都得到铁矿块。将这一批送去粉碎和富集。", "Both routes yield Iron Clumps. Crush and enrich this batch next."),
    "041": ("从出液阀收集盐水，送去电解或进一步蒸馏。", "Collect brine from the outlet valve for electrolysis or further evaporation."),
    "044": ("先用独立储能设备验证发电，保持太阳能板上方通畅。", "Verify generation on a separate energy cube. Keep the area above the panels clear."),
    "047": ("只收取 AE2 硅。原油分馏与强化碳纤维板是另外的用途。", "Collect AE2 Silicon. Crude oil fractionation and reinforced sheets are separate jobs."),
    "050": ("此处只收集末影化合物。其他粉碎配方可能另有副产物。", "Collect Enderic Compound here. Other grinding recipes can have by-products."),
    "059": ("木板汇合后从末格输出工作台。换配方时再检查箭头方向。", "The final cell releases a Crafting Table. Check the arrows again when changing jobs."),
    "066": ("从输出端取走末影珍珠与空瓶，空瓶可供下一轮使用。", "Collect the Ender Pearls and reuse the empty vial in the next cycle."),
    "067": ("生成模式下观察一只末影人。需要灵魂瓶时切换到捕获模式。", "Observe one Enderman in spawn mode. Use capture mode to fill Soul Vials."),
    "069": ("这次收集辐光粉。富集光谱在核工业阶段另有配方。", "Collect Radiance Dust here. Enriched Spectrum has a separate nuclear-stage recipe."),
    "076": ("从化学品出口接走氮气。确认气体标签后再送往下游。", "Route nitrogen from the chemical outlet. Check the label before connecting the next machine."),
    "080": ("水冷时蒸汽进入涡轮。核废料另走加压管，接到后处理设备。", "With water cooling, send steam to the turbine. Carry nuclear waste separately to reprocessing."),
    "081": ("蒸汽供给涡轮。冷钠回路与蒸汽管保持分离。", "Supply steam to the turbine. Keep the cooled sodium return separate."),
    "082": ("电力送往负载，冷凝水回到锅炉。", "Power the load and return condensed water to the boiler."),
    "084": ("这段只演示供料。成形、点火和发电请接着看聚变反应堆教程。", "This covers fuel delivery. Continue with the reactor lesson for assembly, ignition and power."),
    "093": ("积攒废料并打包为废料箱，之后再送往加压反应室。", "Collect Scrap and pack it into Scrap Boxes before sending them to the reaction chamber."),
    "094": ("收集钚粉。它是物品，经过化学氧化后才能走化学品管。", "Collect Plutonium Dust as an item. Oxidize it before using a chemical tube."),
    "098": ("拿到焚林斧后离开工作台，再用于采伐。", "Take the Blaze Axe out of the table before using it on trees."),
    "100": ("核对无尽锭图案的五行配料。所需材料来自后续阶段。", "Check the five occupied rows of the Infinity Ingot recipe. Its materials come later."),
    "106": ("收取小块混沌碎片。反物质球制 UU 物质是另一条配方。", "Take the Small Chaos Fragment. Converting Antimatter Pellets to UU-Matter is a separate job."),
    "107": ("向注入器供能，完成后在中央取出觉醒核心。", "Power the injectors and collect the Awakened Core from the centre."),
    "112": ("只有本包允许转化且 EMC 足够的目标才能产出。", "The target must allow conversion and the stored EMC must cover its cost."),
    "119": ("查看 GP 供给栏。这里不接通用电缆。", "Check the GP supply meter. No universal cable is needed."),
}
