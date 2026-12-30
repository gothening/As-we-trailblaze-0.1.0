"""Station-specific inputs, evidence, localized wording and release conditions."""
from __future__ import annotations
from dataclasses import dataclass
from spec import HERE, ordered, designs


@dataclass(frozen=True)
class Port:
    kind: str
    value: str

    @staticmethod
    def parse(raw):
        typ, sep, value = raw.partition("=")
        return Port(typ, value) if sep else Port("item", raw)

    @property
    def icon(self):
        if self.kind == "fluid":
            return BUCKETS.get(self.value)
        if self.kind in ("sample", "tool", "item", "chance", "icon"):
            return self.value

    @property
    def color(self):
        return dict(fluid="blue", chem="medium", power="fast", beam="red",
                    heat="red", tool="white", chance="slow", state="white",
                    sample="white", entity="slow").get(self.kind, "input")


BUCKETS = {
    **{x: x + "_bucket" for x in (
        "minecraft:lava", "minecraft:water", "mekanism:brine", "mekanism:heavy_water",
        "mekanism:nutritional_paste", "oritech:still_naphtha", "oritech:still_oil",
        "oritech:still_silicon_wash", "oritech:still_fuel", "mekanismelements:seawater",
        "mekanismelements:compressed_air", "mekanismelements:potassium_chloride",
        "mekanism_extras:naquadah_hexafluoride", "mekanism_extras:rich_naquadah_fuel",
        "mekanismelements:yttrium", "mekanismgenerators:fusion_fuel")},
    "enderio:fluid_nutrient_distillation_still": "enderio:nutrient_distillation_bucket",
    "enderio:fluid_rocket_fuel_still": "enderio:rocket_fuel_bucket",
    "potion": "minecraft:potion"
}

# Explicit gates. Only the affected route stops. A working recipe elsewhere on the same
# machine is not evidence for the blocked one. Originals remain indexed in design.jsonl.
STOPS = {}

# The brief also names downstream and alternative recipes. Keep them as references
# without implying that all listed operations run on this station.
PRIMARY = {
    "009": ["kubejs:mekanism_steel_casing"],
    "046": ["oritech:centrifuge/fluid/siliconwafers"],
    "047": ["oritech:refinery/siliconwashing"],
    "057": ["ae2:charger/charged_certus_quartz_crystal"],
    "059": ["minecraft:crafting_table"],
    "079": ["mekanism:processing/lategame/polonium"],
    "084": ["mekanismgenerators:chemical_infusing/fusion_fuel"],
    "088": ["mekmm:nucleosynthesizing/uu_matter"],
    "096": ["oritech:particle/plutonium"],
    "103": ["mekanism:collector/ingot_from_polonium"],
    "099": ["avaritia_tweak:avaritia_crafting_table"],
    "062": ["create:mixing/compat/ae2/fluix_crystal"],
    "104": ["avaritia_tweak:from_5xsand_to_10xsand"],
    "105": [],
    "112": [],
    "115": ["ad_astra:compressing/iron_plate_from_compressing_iron_ingot"],
    "plutonium_pellets": ["oritech:assembler/plutoniumpelletbasic"],
}
# No numeric output claimed for a machine control, a quest item, or a material link.
CONTEXT_ONLY = {"073", "074", "092", "102", "105", "111"}
# Readable instructions for additional uses. The specification includes stage directions
# addressed to the animator. These lines address the player instead.
USE_COPY = {
    "uranium_yellowcake": ("把倍矿线的铀晶体放进富集仓。", "Feed Uranium Crystals from the ore line into the Enrichment Chamber.",
                          "取出铀黄饼，送给化学氧化机制造氧化铀。", "Route Yellow Cake Uranium to a Chemical Oxidizer for uranium oxide."),
    "sun_casing": ("把十重压缩沙子送进物品槽，另接 100 单位 UU 物质。", "Feed one Decuple Compressed Sand and 100 units of UU-Matter.",
                   "取出人造太阳外壳，按整机教程继续搭建。", "Collect the casing and follow the Artificial Sun assembly lesson."),
    "rose_quartz": ("充能赛特斯石英水晶和富集红石各占一个物品槽。", "Place Charged Certus Quartz and Enriched Redstone in separate item slots.",
                    "磨制玫瑰石英可接入电子管生产线。", "Use the Polished Rose Quartz in the Electron Tube line."),
    "supernova_alloy": ("将中子合金和星燃料分别送进融合机。", "Supply Neutron Alloy and Star Fuel through the two item inputs.",
                        "从融合机的成品槽取出超新星合金。", "Collect Supernova Alloy from the Combiner."),
    "turbofuel": ("把辐水晶和一桶原油送入工作盆，核对搅拌兼容配方。", "Add Fluxite and a bucket of crude oil to the basin. Check the mixing recipe.",
                  "用流体管收取涡轮燃料。", "Drain the Turbo Fuel through a fluid pipe."),
    "oritech_plutonium": ("粒子加速器产出的是 Oritech 钚粉，先走物品线。", "The accelerator produces Oritech Plutonium Dust. Use an item line first.",
                          "化学氧化机把粉末转成钚，出口改用加压管。", "Oxidize the dust and take the plutonium out through a pressurized tube."),
    "heavy_water_deuterium": ("装有过滤升级的电动泵给分离器供应重水。", "Feed heavy water from an Electric Pump fitted with a Filter Upgrade.",
                              "把氘接去合成聚变燃料。给氧气留出独立出口。", "Send deuterium to the fuel line and leave a separate outlet for oxygen."),
    "potassium_hydroxide": ("将蒸馏塔产出的液态氯化钾接到流体入口。", "Pump liquid potassium chloride from the evaporation plant into the fluid input.",
                            "两条化学品管分别收集氢氧化钾和氯。", "Collect potassium hydroxide and chlorine through separate tubes."),
    "rocket_fuel_liquid": ("从化学灌注器引入火箭燃料化学品，切换到冷凝。", "Supply Rocket Fuel from the Chemical Infuser and select condensing.",
                           "现在可以从液体端装桶。", "Fill a bucket at the fluid output."),
    "compressed_air_phase": ("压缩机输出化学品。将转换机设为冷凝。", "Feed compressed air as a chemical and select condensing.",
                             "同名的液态压缩空气才能接入吸附分离器。", "Feed the liquid form of compressed air to the Adsorption Separator."),
    "fusion_fuel": ("重水电解取得氘，锂活化取得氚。两者分别接入。", "Supply deuterium from heavy water and tritium from lithium activation.",
                    "把氘氚燃料送向聚变反应堆端口。", "Send D-T Fuel to the fusion reactor port."),
    "rocket_fuel_chemical": ("用两条加压管分别送入富硅岩燃料和甲烷。", "Feed Rich Naquadah Fuel and methane through two separate tubes.",
                             "所得火箭燃料仍是化学品，下一步送去冷凝。", "The Rocket Fuel is still a chemical. Condense it in the next step."),
    "yttrium_superconductor": ("放入铜锭，另接 100 mB 液态钇与 100 单位氧。", "Add a copper ingot, 100 mB of liquid yttrium and 100 units of oxygen.",
                               "把制得的超导体交给加速器支线。", "Take the Superconductor to the accelerator line."),
    "empty_crystal": ("用 64 个废料箱、液态聚变燃料和不稳定维度气体反应。", "React 64 Scrap Boxes with liquid fusion fuel and Unstable Dimensional Gas.",
                      "空晶体送去核合成。核废料使用独立的化学品出口。", "Send the Empty Crystal to nucleosynthesis. Route nuclear waste through a separate outlet."),
    "waste_pellets": ("保持水与氟石粉供应。先接钋，切换配方前清空旧介质，再接钚。", "Keep water and Fluorite Dust supplied. Clear the polonium before switching to plutonium.",
                      "两种球分开收集。两项反应都要排出乏核废料。", "Separate the two pellet types. Both recipes need an outlet for Spent Nuclear Waste."),
    "seawater_potassium": ("从海水泵将液态海水送入蒸馏塔的进液阀。", "Pump liquid seawater into the plant's input valve.",
                          "液态氯化钾从出液阀接到电解分离器。", "Route liquid potassium chloride from the output valve to the separator."),
    "light_naphtha_resin": ("装好流体处理插件。投入一份沙子和 100 mB 轻石脑油。", "Fit a Fluid Addon. Supply one Sand and 100 mB of Light Naphtha.",
                            "从物品槽收取两份石油树脂。换用石英粉制硅清洗液时要增加轻石脑油。", "Collect two Polymer Resin. The Quartz Dust route to Silicon Wash takes more Light Naphtha."),
    "carbon_sheet": ("给精炼厂接上电源。投入一份碳纤维和 500 mB 轻石脑油。", "Power the Refinery. Supply one Carbon Fibre Strand and 500 mB of Light Naphtha.",
                     "取出一块强化碳纤维板，留给装配器的离子推进器配方。", "Take one Reinforced Carbon Sheet to the Assembler for the Ion Thruster recipe."),
    "plutonium_pellets": ("两个料位各放一份 Oritech 钚粉，另两格放塑料板和镍锭。", "Use two slots for Oritech Plutonium Dust and one each for a Plastic Sheet and Nickel Ingot.",
                          "得到两颗 Oritech 钚球。Mekanism 钚球另用加压反应室。", "Collect two Oritech Plutonium Pellets. Mekanism pellets use a different reaction."),
    "ion_thruster": ("两块强化碳纤维板、高级电池和磁通门分别放入四格。", "Load two Reinforced Carbon Sheets, an Advanced Battery and a Flux Gate into four slots.",
                     "收取两个离子推进器，继续制作加速器马达。", "Collect two Ion Thrusters and continue to the Accelerator Motor."),
    "tungsten_steel": ("把钨锭和钢锭分别送到铸造器的两个料位。", "Feed a Tungsten Ingot and a Steel Ingot to separate Foundry slots.",
                       "收取两锭钨钢，留给高级感应外壳。", "Keep both Tungsten Steel Ingots for the advanced induction casing."),
    "etrium": ("准备预知粉、晶体矩阵锭和异界水晶，再接浓缩云籽流体。", "Load Prescient Powder, a Crystal Matrix Ingot and an Otherworld Crystal. Add Concentrated Cloud Seed.",
               "从反应仓取出爱特利姆锭。", "Collect Etrium Ingots from the Reaction Chamber."),
    "spectrum": ("富集闪耀和中子源球进物品槽。UU 物质从化学品端进入。", "Feed Enriched Shining and a Neutron Source Pellet as items. Supply UU-Matter as a chemical.",
                 "收取富集光谱，留给后续合金生产。", "Collect Enriched Spectrum for the next alloy step."),
    "extraterrestrial_alloys": ("戴斯锭、红物质与洁净铱浆制耐热合金。清槽后再切换配方。", "React Desh and Red Matter with clean iridium slurry for Calorite. Clear the inputs before switching.",
                                "振金晶体、紫水晶母岩与紫色颜料得到奥斯托姆晶体。", "Vibranium Crystal, Budding Amethyst and purple pigment yield an Ostrum Crystal."),
    "waste_plutonium": ("接入十份核废料，保持独立的化学品出口。", "Supply ten units of nuclear waste and keep a separate chemical outlet clear.",
                        "得到一份钚化学品。制球需要下游加压反应室。", "Collect one unit of plutonium. Make pellets in the Pressurized Reaction Chamber."),
    "lithium_tritium": ("在日照条件下将锂化学品送入活化器。", "Feed lithium in chemical form to the sunlit activator.",
                         "氚从加压管送出，与电解重水得到的氘汇合。", "Carry tritium through a pressurized tube to meet deuterium from heavy water."),
    "strontium_yttrium": ("在有日照的活化器中处理六氟化铀。", "Activate uranium hexafluoride in daylight.",
                           "此处得到锶。后续取得钇，再去反应室制作超导体。", "This step produces strontium. Obtain yttrium downstream before making superconductors."),
    "black_hole_dark_matter": ("把两个黑洞物品分别注入同一条加速环路。", "Inject two Black Hole items into the same accelerator loop.",
                               "对撞得到暗物质。等价交换路线另看能量凝聚器。", "Collect Dark Matter from the collision. See the Energy Condenser for the EMC route.")
}


def station_key(d):
    return d["extra"] or f"{d['n']:03}"


def stations():
    profiles = {}
    for line in (HERE / "stations.txt").read_text("utf8").splitlines():
        if not line or line.startswith("#"):
            continue
        key, drive, inputs, outputs, dest, cn, en = line.split("|")
        if key in profiles:
            raise ValueError("Repeated profile " + key)
        profiles[key] = dict(drive=drive, inputs=[Port.parse(x) for x in inputs.split() if x != "-"],
                             outputs=[Port.parse(x) for x in outputs.split()], dest=Port.parse(dest), cue=(cn, en))
    for original in ordered(designs()):
        key = station_key(original)
        d = dict(original, key=key, **profiles.pop(key))
        assert (d["outputs"][0].value == "check") == (key in STOPS), key
        recipes = list(dict.fromkeys(i for r in d["recipes"] for i in r["ids"]))
        d["primary"] = [] if key in CONTEXT_ONLY else PRIMARY.get(key, recipes[:1])
        if key == "102":
            recipes.insert(0, "mekanism_extras:rotary/rich_naquadah_fuel")
        d["references"] = [i for i in recipes if i not in d["primary"]]
        d["items"] = list(dict.fromkeys([d["machine"], *d["parts"]]))
        if d["extra"]:
            d["title"] = d["cue"]
        else:
            d["title"] = d["cn"], d["en"]
        yield d
    if profiles:
        raise ValueError("Unused profiles " + str(profiles.keys()))
