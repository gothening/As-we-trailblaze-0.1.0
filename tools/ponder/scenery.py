"""Build the stage and the named regions used by both Ponderer and PonderJS."""
from __future__ import annotations
from collections import defaultdict
from itertools import product
from spec import ROOT, ASSETS
from stations import Port
from structures import load, positions, assemble, Numeric, Values

PLATE = "minecraft:smooth_quartz"
STAGE_COLOR = ("cyan", "blue", "orange", "purple")
MATERIAL = dict(item="light_gray", sample="light_gray", tool="yellow", fluid="light_blue",
                chem="purple", power="yellow", heat="orange", beam="red", entity="brown",
                state="gray", chance="lime", icon="light_gray")
TUBE = dict(item="basic_logistical_transporter", fluid="basic_mechanical_pipe",
            chem="basic_pressurized_tube", power="basic_universal_cable", heat="basic_thermodynamic_conductor")
FACES = ((0,-1,0), (0,1,0), (0,0,-1), (0,0,1), (-1,0,0), (1,0,0))
# The source scenes have already established these cores, complete rings and injector orientations.
REUSE = {
    46: ("oritech/vertical_machines", (2,2,3)),
    47: ("oritech/refinery", (4,1,2)),
    49: ("oritech/assembler", (2,1,2)),
    50: ("oritech/fragment_forge", (2,1,2)),
    51: ("oritech/foundry", (2,1,3)),
    52: ("oritech/atomic_forge", (5,1,3)),
    94: ("oritech/accelerator_impact", (7,1,0)),
    105: ("mekanismsun/artificial_sun", (4,4,2)),
    107: ("draconicevolution/fusion_crafting", (6,2,6)),
    111: ("oritech/accelerator_impact", (7,1,0)),
}
CUTAWAYS = {
    41: ("mekanism:thermal_evaporation_block", "mekanism:thermal_evaporation_valve", "mekanism:thermal_evaporation_controller"),
    62: ("mekanicalcreate:mekanical_factory_casing", "mekanicalcreate:mekanical_factory_port", "mekanicalcreate:fluid_mekanical_factory"),
    80: ("mekanismgenerators:fission_reactor_casing", "mekanismgenerators:fission_reactor_port", "mekanismgenerators:fission_fuel_assembly"),
    81: ("mekanism:boiler_casing", "mekanism:boiler_valve", "mekanism:superheating_element"),
    82: ("mekanismgenerators:turbine_casing", "mekanismgenerators:turbine_valve", "mekanismgenerators:turbine_rotor"),
}
# RelativeSide ordinal in Mekanism 10.7.19: front, left, right, back, top, bottom.
# With the machine facing north, east is left for the player looking at it from the north.
SIDE_INDEX = { (0,0,-1):0, (1,0,0):1, (-1,0,0):2, (0,0,1):3, (0,1,0):4, (0,-1,0):5 }
CONFIG = {"power":"config0", "fluid":"config1", "chem":"config2", "item":"config3"}
TYPICAL_MEK = {1,2,3,4,7,8,10,11,12,31,32,33,34,35,36,37,38,39,40,55,76,77,87,89,90,91,93}


def add(pos, offset, distance=1):
    return tuple(a + b * distance for a, b in zip(pos, offset))


def region(a, b):
    lo = [min(x,y) for x,y in zip(a,b)]
    hi = [max(x,y) for x,y in zip(a,b)]
    return lo if lo == hi else lo + hi


def boxes(cells):
    """Partition a reveal into solid cuboids, never accidentally reveal a hidden neighbour."""
    rest = set(cells)
    while rest:
        start = min(rest, key=lambda t: (t[1], t[2], t[0]))
        x,y,z = start
        end = [x,y,z]
        for dim in (0,2,1):
            while True:
                candidate = end.copy()
                candidate[dim] += 1
                plane = [range(a, b+1) if i != dim else [b]
                         for i, (a,b) in enumerate(zip(start, candidate))]
                if not all(p in rest for p in product(*plane)):
                    break
                end = candidate
        rest.difference_update(product(*(range(a,b+1) for a,b in zip(start,end))))
        yield region(start,end)


def block(name, **props):
    return dict(Name=name, **({"Properties":{k:str(v).lower() for k,v in props.items()}} if props else {}))


def transmitter(kind, faces, end_faces, extract=None):
    ids = [3]*6
    for i in faces + end_faces:
        ids[i] = 2 if i == extract else 0
    name = "mekanism:" + TUBE[kind]
    return (block(name), {"id":name, "connections":Numeric(sum(1<<i for i in faces),1),
                          "acceptors":Numeric(sum(1<<i for i in end_faces),1),
                          "connection":Values(ids,3,11)})


class Stage:
    def __init__(self, d):
        self.d = d
        self.n = d["n"]
        self.main = d["machine"]
        self.cells = {}
        self.groups = defaultdict(set)
        self.connected = set()
        self.routes = {}
        self.support = {}
        self.size = 9
        self.centre = (4,2,4)
        self.work = self.centre
        self.dest = (1,2,4)
        self.aux = (4,1,7)
        self.slot = (7,2,4)
        self.cores = []
        self.ports = {}
        self.advanced = {}
        self.source = None
        self.shell = None
        self.paths = {}
        if self.n in (94,105,107,111):
            self.reference()
        elif self.n in (85,86):
            self.size = 11
            self.floor()
            self.shifter()
        elif self.n in (88,96):
            self.floor()
            self.large()
        else:
            self.floor()
            self.install()
            self.services()
            self.io()
        self.decorate()
        self.height = 1 + max(p[1] for p in self.cells)
        self.scale = round(min(6.35/self.size, 4.0/(self.height+1.0)), 3)
        self.y_offset = round(0.52 - self.height * 0.24, 3)
        assert len(self.cells) == sum(map(len,self.groups.values())), (self.n, "unowned blocks")
        assert self.work in self.cells, (self.n,self.work)

    def put(self, group, pos, name, nbt=None, **props):
        pos = tuple(pos)
        if pos in self.cells:
            raise ValueError(f"{self.d['key']}: overlapping cells {pos}, {self.cells[pos][0]} / {name}")
        self.cells[pos] = (block(name,**props) if isinstance(name,str) else name, nbt)
        self.groups[group].add(pos)
        return pos

    def free(self, group, pos, name, **props):
        if pos not in self.cells:
            self.put(group, pos, name, **props)

    def floor(self):
        color = STAGE_COLOR[self.d["stage"]-1]
        for x,z in product(range(self.size), repeat=2):
            corner = int(x in (0,self.size-1)) + int(z in (0,self.size-1))
            name = PLATE
            if corner == 2:
                name = "minecraft:"+color+"_concrete"
            elif corner and (x+z)%2 == 0:
                name = "minecraft:polished_andesite"
            self.put("base",(x,0,z),name)

    def reference(self):
        name, self.work = REUSE[self.n]
        self.source = name
        old = load(ROOT/ASSETS/("ponder/"+name+".nbt"))
        self.size = old["size"][0]
        self.floor()
        for p, (state, tag) in positions(old).items():
            if p[1] and state["Name"] != "minecraft:air":
                self.put("body",p,state,tag)
                if state["Name"].split(":")[-1] in TUBE.values():
                    self.connected.add(p)
        if self.n in (94,111):
            self.centre, self.dest, self.slot, self.aux = (7,1,7), (5,1,13), (12,1,7), (7,1,0)
            self.paths["in0"] = [(7,1,0), (7,1,1), (7,1,7)]
            self.paths["in1"] = [(12,1,7),(7,1,7)]
            self.paths["out0"] = [(7,1,7),(5,1,7),(5,1,13)]
        if self.n == 105:
            self.centre = self.work
            self.slot, self.dest, self.aux = (7,4,1), (0,4,6), (2,4,4)
            self.paths["in0"] = [self.slot,(4,4,1),self.work]
            self.paths["out0"] = [(2,4,4),(0,4,4)]
            self.paths["out1"] = [(2,4,6),self.dest]
        if self.n == 107:
            self.centre = self.work
            self.slot, self.dest, self.aux = (6,2,1), (6,2,11), (2,2,5)
            self.paths["in0"] = [self.slot,self.work]
            self.paths["in1"] = [(5,2,2),self.work]
            self.paths["in2"] = [(10,2,7),self.work]
        for i, port in enumerate(self.d["inputs"]):
            self.routes["in"+str(i)] = (port, self.paths["in"+str(i)])
        for i, port in enumerate(self.d["outputs"]):
            self.routes["out"+str(i)] = (port, self.paths.get("out"+str(i),[self.work,self.dest]))

    def shifter(self):
        # 7x7 face pattern used by the installed Mekanism SPS validator. A valve is
        # on the wall. Its coil occupies the next position INWARD, not a second valve.
        mask = ("0011100","0122210","1222221","1222221","1222221","0122210","0011100")
        self.work, self.centre = (5,4,3), (5,4,5)
        self.aux, self.slot, self.dest = (5,4,0), (10,4,5), (0,4,5)
        self.ports = {"power":(5,4,2),"in":(8,4,5),"out":(2,4,5)}
        for x,y,z in product(range(7),repeat=3):
            coords=(x,y,z)
            if not any(v in (0,6) for v in coords):
                continue
            a,b=(y,z) if x in (0,6) else (x,z) if y in (0,6) else (x,y)
            kind=mask[a][b]
            if kind=="0":
                continue
            pos=(x+2,y+1,z+2)
            if pos in self.ports.values():
                self.put("body",pos,"mekanism:sps_port")
            elif kind=="1":
                self.put("body",pos,"mekanism:sps_casing")
            else:
                self.put("window" if y==6 or z==0 else "body",pos,"mekanism:structural_glass")
        self.put("body",self.work,"mekanism:supercharged_coil")
        self.put("power",self.aux,"mekanism:basic_energy_cube")
        self.put("in0",self.slot,"mekanism:basic_chemical_tank")
        self.put("out0",self.dest,"mekanism:antiprotonic_nucleosynthesizer",facing="north")
        for group, kind, p, ends in (("power","power",(5,4,1),[2,3]),("in0","chem",(9,4,5),[4,5]),
                                     ("out0","chem",(1,4,5),[4,5])):
            self.put(group,p,*transmitter(kind,[],ends))
            self.connected.add(p)
        self.routes["in0"] = self.d["inputs"][0], [self.slot,self.ports["in"]]
        self.routes["out0"] = self.d["outputs"][0], [self.ports["out"],self.dest]

    def large(self):
        # The physical core of the Mekmm machine is at the foot. AE2MM's core is part 13.
        if self.n == 88:
            self.work = self.centre = self.put("body",(4,1,4),self.main, facing="north",active=False)
            self.put("detail",(7,1,3),"mekanism:antiprotonic_nucleosynthesizer", facing="north")
            self.aux, self.slot, self.dest = (3,1,7), (4,1,7), (4,3,7)
            self.ports["power"] = (3,1,5)
            self.put("power",self.aux,"mekanism:basic_energy_cube")
            self.put("in0",self.slot,"minecraft:barrel",facing="up")
            self.put("in1",(5,3,7),"mekanism:basic_chemical_tank")
            self.put("out0",self.dest,"minecraft:barrel",facing="south")
            for group, kind, p in (("power","power",(3,1,6)), ("in0","item",(4,1,6)),
                                   ("in1","chem",(5,3,6)), ("out0","item",(4,3,6))):
                self.put(group,p,*transmitter(kind,[],[2,3],{"in0":3,"out0":2}.get(group)))
                self.connected.add(p)
            self.routes["in0"] = self.d["inputs"][0], [self.slot,(4,1,5)]
            self.routes["in1"] = self.d["inputs"][1], [(5,3,7),(5,3,5)]
            self.routes["out0"] = self.d["outputs"][0], [(4,3,5),self.dest]
        else:
            for y,z,x in product(range(3),repeat=3):
                self.put("body",(3+x,1+y,3+z),self.main,part=9*y+3*z+x,facing="north")
            self.aux, self.slot, self.dest = (2,1,5), (7,1,3), (2,1,3)
            self.ports["power"] = (3,1,5)
            self.put("power",self.aux,"ae2:energy_cell")
            self.put("out0",self.dest,"ae2:drive")
            self.put("detail",(7,1,6),"oritech:accelerator_controller")
            self.put("detail",(2,1,4),"ae2:cable_bus",{"id":"ae2:cable_bus",
                "cable":{"id":"ae2:fluix_glass_cable","visual":{"connections":["north","south","east"],"powered":True}},
                "west":{"id":"ae2:terminal","visual":{"powered":True,"missingChannel":False}}})
            self.connected.add((2,1,4))
            for i,pos in enumerate((self.slot,(7,1,5))):
                self.put("in"+str(i),pos,"minecraft:barrel",facing="up")
                self.routes["in"+str(i)] = self.d["inputs"][i], [pos,(5,1,pos[2])]
            self.routes["out0"] = self.d["outputs"][0], [(3,1,3),self.dest]

    def install(self):
        n = self.n
        c = self.centre
        put = self.put
        if n in CUTAWAYS:
            outer, valve, inner = CUTAWAYS[n]
            # This is a port cross-section. Do not imply that a complete reactor fits this footprint.
            for x,y in product(range(3,6), range(1,4)):
                material = inner if (x,y)==(4,2) else valve if y==2 else outer
                put("body",(x,y,4),material)
            if n==62:
                put("detail",(4,2,5),"mekanicalcreate:mekanical_factory_fluid_core")
            if n==80:
                put("detail",(4,3,5),"mekanismgenerators:control_rod_assembly")
            if n==82:
                put("detail",(4,3,5),"mekanismgenerators:saturating_condenser")
        elif n in REUSE:
            name, ref = REUSE[n]
            self.source = name
            old = positions(load(ROOT/ASSETS/("ponder/"+name+".nbt")))
            for p,(state,tag) in old.items():
                rid = state["Name"]
                if not rid.startswith("oritech:"):
                    continue
                if n==46 and p[0]!=ref[0]:
                    continue
                if "machine_speed_addon" in rid or "machine_extender" in rid:
                    continue
                rel = tuple(q-r for q,r in zip(p,ref))
                if n==52 and rid=="oritech:laser_arm_block":
                    rel = (-2,0,0)
                if n==52 and rel[0]<-2 and rid!="oritech:laser_arm_block":
                    continue
                group = "detail" if rid=="oritech:laser_arm_block" else "body"
                pos = put(group,add(c,rel),state,tag)
                if "machine_core" in rid:
                    self.cores.append(pos)
            if n==46:
                put("detail",(3,2,4),"oritech:machine_fluid_addon",facing="west")
        elif n in (16,19,60):
            self.work = put("body",(4,4,4),self.main,**({} if n==16 else {"facing":"down" if n==60 else "north"}))
            put("body",c,"create:basin" if n==16 else "create:depot")
            if n==16 and not self.d["extra"]:
                put("detail",(4,1,4),"create:blaze_burner", blaze="kindled")
            self.advanced["head"] = (4,4,4)
        elif n==18:
            self.work=put("body",(5,3,4),self.main,axis="z")
            put("body",(3,3,4),self.main,axis="z")
            put("catch",(4,1,4),"minecraft:barrel",facing="up")
            self.centre=(4,3,4)
            self.advanced["wheels"]=[(3,3,4),(5,3,4)]
        elif n in (15,17):
            if n==15:
                self.work=put("body",(6,2,4),self.main,facing="west")
                put("detail",(5,2,4),"minecraft:water",level="0")
                put("body",(4,1,4),"create:depot")
            else:
                put("body",(5,2,4),"create:encased_fan",facing="west")
                put("body",c,self.main,facing="west")
        elif n==59:
            for x,y in product((4,5),(2,3)):
                put("body",(x,y,4),self.main,facing="north",
                    pointing="down" if y==3 else "right")
        elif n in (29,30,115):
            self.shell=(7,2,4) if n==30 else c
            if n==30:
                put("body",c,self.main,facing="north")
                put("detail",(5,2,4),"minecraft:lava",level="0")
            if n==115:
                put("shell",c,self.main,facing="north",lit="false",powered="false")
            else:
                put("shell",self.shell,"mekanism:basic_fluid_tank",active="false")
        elif n==84:
            self.work=put("body",c,"mekanism:chemical_infuser",facing="north")
            put("detail",(1,3,4),self.main)
            put("detail",(1,2,5),"mekanismgenerators:fusion_reactor_frame")
        elif n==6:
            put("body",c,self.main,facing="north")
            put("sample",(6,1,3),"minecraft:iron_ore")
            put("sample",(6,1,5),"minecraft:coal_ore")
            for p in [(5,1,3),(5,1,5),(6,1,4),(7,1,3),(7,1,5)]:
                put("sample",p,"minecraft:stone")
        elif n==28:
            put("body",c,self.main)
            put("detail",(4,3,4),"minecraft:barrel",facing="up")
        elif n in (48,53,73,74,102):
            put("body",c,self.main)
            if n==53:
                put("detail",(6,2,4),"oritech:laser_arm_block",facing="north",machine_assembled="false")
            sample={48:"oritech:still_oil",53:"oritech:resource_node_iron",73:"minecraft:water",74:"minecraft:water",102:"minecraft:lime_stained_glass"}[n]
            if n==102:
                put("detail",(6,2,6),"mekanism:electric_pump")
                put("downstream",(1,2,2),"mekanism:chemical_infuser",facing="north")
                put("downstream",(3,2,2),"mekanism:rotary_condensentrator",facing="north")
            # Oil is shown with a bucket, without assuming its registered fluid has a block of the same name.
            if n==48:
                sample="minecraft:black_stained_glass"
            for x,z in product(range(3,6),repeat=2):
                surround = {53:"minecraft:bedrock",102:"minecraft:glass"}.get(n,sample)
                put("sample",(x,1,z),sample if (x,z)==(4,4) else surround)
        elif n==92:
            put("body",c,self.main)
            put("cover",(4,3,4),"minecraft:stone")
        elif n in (44,78,113):
            put("body",c,self.main)
            for x,z in product(range(3,6),repeat=2):
                put("cover",(x,5,z),"minecraft:gray_stained_glass" if n==113 else "minecraft:gray_concrete")
            if n==113:
                put("detail",(4,4,4),"minecraft:glowstone")
        elif n in (67,109,110):
            put("body",c,self.main)
            for x in range(1,4):
                for z in range(3,6):
                    put("arena",(x,1,z),"minecraft:polished_andesite")
            for x in (1,3):
                put("arena",(x,2,5),"minecraft:iron_bars")
        elif n in (112,114):
            put("body",c,self.main)
            if n==114:
                put("detail",(5,2,4),"projecte:collector_mk1")
                put("detail",(3,2,4),"projecte:condenser_mk1")
        elif n==120:
            put("body",c,self.main)
            put("detail",(3,2,4),"ae2:cable_bus",{"id":"ae2:cable_bus",
                "cable":{"id":"ae2:fluix_glass_cable","visual":{"connections":["east","west"],"powered":True}},
                "north":{"id":"ae2:terminal","visual":{"powered":True,"missingChannel":False}}})
            self.connected.add((3,2,4))
        else:
            props = {"facing":"north"} if n in TYPICAL_MEK else {}
            if n==83:
                props={"facing":"west"}
            put("body",c,self.main,**props)
            if n in (1,2,4,7):
                put("parallel",(6,2,6),self.d["parts"][0],facing="north")
            if n==9:
                put("detail",(6,2,6),"minecraft:crafting_table")
            if n==14:
                put("detail",(4,1,4),"minecraft:hopper",facing="west")
            if n==22:
                put("detail",(6,3,6),"create:mechanical_press",facing="north")
                put("detail",(6,1,6),"create:depot")
            if n==25:
                put("detail",(5,2,4),"minecraft:hopper",facing="west")
            if n==27:
                put("detail",(1,1,3),"minecraft:iron_ore")
            if n==54:
                put("detail",(4,2,5),"oritech:machine_redstone_addon")
            if n==75:
                put("detail",(1,2,6),"mekanismelements:adsorption_separator")
            if n==79:
                put("detail",(6,2,6),"mekanism:solar_neutron_activator")
                for pos in ((4,5,4),(6,5,6)):
                    put("detail",pos,"minecraft:gray_concrete")
            if n==103:
                put("detail",(6,2,6),"avaritia:neutron_collector")
            if n==104:
                put("detail",(6,2,6),self.main)
                self.cells[c]=(block("avaritia:neutron_compressor",facing="north"),None)
            if n==91:
                put("detail",(6,2,6),"mekanism:enrichment_chamber")
                put("detail",(2,2,6),"mekanism:chemical_washer")
            if n==123:
                put("detail",(6,2,6),"minecraft:polished_blackstone_slab",type="bottom")
        if n not in (14,15,18,28,41,48,53,59,62,73,74,102,80,81,82,85,86):
            self.free("body",(4,1,4),"minecraft:polished_andesite")

    def services(self):
        n,drive=self.n,self.d["drive"]
        put=self.free
        if drive=="shaft":
            y=self.work[1]
            if n in (15,17):
                self.aux=(7,2,4)
                put("power",self.aux,"create:shaft",axis="x")
            elif n==18:
                self.aux=(5,3,6)
                for x in [3,5]:
                    put("power",(x,3,5),"create:shaft",axis="z")
                    put("power",(x,3,6),"create:cogwheel",axis="z")
            else:
                self.aux=(4,y,6)
                for z in [5,6]:
                    put("power",(4,y,z),"create:cogwheel" if n in (14,16,59) else "create:shaft",
                        axis="y" if n in (14,16,59) else "z")
        elif n in (52,53):
            # Power the laser arm. The drill's conventional power input is zero.
            x = 2 if n==52 else 6
            self.aux = (x,1,6)
            self.ports["power"] = (x,2,4)
            put("power",self.aux,"mekanism:basic_energy_cube")
            for p,faces,ends in [((x,1,5),[2],[3]),((x,1,4),[3],[1])]:
                self.put("power",p,*transmitter("power",faces,ends))
                self.connected.add(p)
        elif drive in ("FE","AE","heat"):
            name={"FE":"mekanism:basic_energy_cube","AE":"ae2:energy_cell","heat":"mekanism:resistive_heater"}[drive]
            put("power",self.aux,name)
            for z in (5,6):
                p=(4,1,z)
                if p in self.cells:
                    continue
                if drive=="AE":
                    put("power",p,"minecraft:purple_stained_glass")
                elif n in (47,48,73,74,102):
                    put("power",p,"minecraft:yellow_concrete")
                else:
                    faces,ends=([3],[2]) if z==5 else ([2],[3])
                    state,nbt=transmitter("power" if drive=="FE" else "heat",faces,ends)
                    self.put("power",p,state,nbt)
                    self.connected.add(p)
            if n in TYPICAL_MEK and self.cells.get((4,1,4),({},))[0].get("Name")=="minecraft:polished_andesite":
                self.cells[(4,1,4)]=transmitter("power",[3],[1])
                self.connected.add((4,1,4))
                self.cells[(4,1,5)]=transmitter("power",[2,3],[])
            if n==54:
                put("power",(1,2,5),"mekanism:basic_energy_cube")
        elif drive=="sky":
            self.aux=(4,5,4)

    def io(self):
        n=self.n
        c=self.centre
        ins=self.d["inputs"]
        outs=self.d["outputs"]
        options=[(7,2,4),(4,2,7),(4,2,1),(7,2,2),(7,2,6),(6,2,1)]
        if n in (32,78):
            options=[(7,2,4),(4,2,7)]
        if n==36:
            options=[(7,2,4),(4,2,1)]
        if n in (35,38,39):
            options=[(4,2,1),(7,2,4)] if ins[0].kind=="chem" else [(7,2,4),(4,2,1)]
        if n==28:
            options=[(5,2,4),(3,2,4)]
        if n==114:
            options=[(5,2,4)]
        if n==6:
            options=[(6,1,3),(6,1,5)]
        if n in (48,53,73,74,102):
            options[0]=(4,1,4)
        if n==18:
            options=[(4,5,4)]
        if n in (14,15,17):
            options=[(4,4,4),(7,2,2)]
        if n==30:
            options[0]=self.shell
        if n==92:
            options[0]=(4,4,4)
        if n==102:
            options[1]=(7,2,4)
        if n in (28,18,114,120):
            self.dest={28:(4,3,4),18:(4,1,4),114:(3,2,4),120:(2,2,4)}[n]
        if n==17:
            self.dest=(1,2,4)
        if n==113:
            self.dest=(3,2,4)
        if n in (67,109,110):
            self.dest=(2,2,4)
        output_places=[self.dest, next((p for p in [(4,2,1),(4,2,7),(1,2,2),(1,2,6)] if p not in options[:len(ins)] and p not in self.cells))]
        config={}
        for group, ports, places in (("in",ins,options), ("out",outs,output_places)):
            for ix,(port,pos) in enumerate(zip(ports,places,strict=False)):
                entering=group=="in"
                tag=group+str(ix)
                end=pos
                if entering and ix==0:
                    self.slot=pos
                if not entering and port.value=="check":
                    self.put(tag,pos,"minecraft:gray_stained_glass")
                    self.routes[tag]=(port,[c,pos])
                    continue
                name=station_block(port, entering)
                if not entering and ix==0 and self.d["dest"].kind=="item":
                    name=self.d["dest"].value
                if n==28 and entering:
                    name=port.value
                if n==15 and ix==0 and entering:
                    end=(5,2,4)
                if n==17 and entering:
                    end=(5,2,4)
                if n==110 and entering:
                    end=(2,2,4)
                if n in (67,109,110) and not entering:
                    if n!=67:
                        end=(1,2,3)
                    if n==110:
                        name="minecraft:hopper"
                if n in (73,74,48,102) and entering and ix==0:
                    end=(4,1,4)
                if n==54 and not entering:
                    name="oritech:drone_port_block"
                if n==84 and entering:
                    name="mekanism:electrolytic_separator" if ix==0 else "mekanism:solar_neutron_activator"
                if n==5 and entering:
                    name="mekanism:crusher"
                if n==3 and entering:
                    name="mekanism:metallurgic_infuser"
                if n==24 and ix==1:
                    name="enderio:vat"
                if n==11 and ix==1:
                    name="mekanism:rotary_condensentrator"
                if n in (42,43) and not entering:
                    name="mekanism:thermal_evaporation_valve"
                if n==12 and ix==1:
                    name="minecraft:barrel"
                if n==87 and port.kind=="sample" and ix==0:
                    end=(6,2,6)
                if n==123 and entering:
                    end=(6,2,6)
                if end not in self.cells and not (n==18 and entering) and port.kind!="entity" and not (n in (92,101) and entering):
                    self.put(tag,end,name)
                if end[1]==2 and (end[0]!=4 or end[2]!=4):
                    self.free(tag,(end[0],1,end[2]),"minecraft:"+MATERIAL[port.kind]+"_concrete")
                start=c
                if n in CUTAWAYS and end[0]!=4:
                    start=(5 if entering else 3,2,4)
                if n==60 and entering and ix==1:
                    start=self.work
                if n==14 and not entering:
                    start=(4,1,4)
                if n==18:
                    start=(4,3,4)
                if n==6 and entering:
                    start=(4,2,4)
                if n==30 and entering:
                    start=(5,2,4)
                if n==52 and not entering:
                    start=(4,3,4)
                self.routes[tag]=(port,[end,start] if entering else [start,end])
                if n in TYPICAL_MEK and port.kind in CONFIG and self.pipe(tag,port,start,end,entering):
                    direction=tuple((x-y)//3 for x,y in zip(end,start))
                    flags=config.setdefault(CONFIG[port.kind],[0]*6)
                    # A dual chemical inlet/outlet needs a distinct secondary data type.
                    value=1 if entering else 4
                    if n==34 and entering and port.kind=="chem":
                        value=2+ix
                    elif n==32 and not entering and port.kind=="chem":
                        value=5+ix
                    elif n==8 and entering and port.kind=="item":
                        value=2+ix
                    flags[SIDE_INDEX[direction]]=value
        if config and n in TYPICAL_MEK:
            config["config0"]=[0,0,0,0,0,1]
            state=self.cells[c][0]
            self.cells[c]=(state,{"id":self.main,"component_config":{k:Values(v,3,11) for k,v in config.items()}})
        if len(self.routes) != len(ins)+len(outs):
            raise ValueError(f"Missing routes for {self.d['key']}")

    def pipe(self,group,port,hub,end,entering):
        delta=tuple(a-b for a,b in zip(end,hub))
        if sum(map(abs,delta))!=3 or max(map(abs,delta))!=3:
            return False
        shift=tuple(i//3 for i in delta)
        if any(add(hub,shift,k) in self.cells for k in (1,2)):
            return False
        direction=FACES.index(shift)
        for i in (1,2):
            inner=direction if i==1 else direction^1
            outside=inner^1
            pull=outside if port.kind=="item" and (entering==(i==2)) else None
            p=add(hub,shift,i)
            self.put(group,p,*transmitter(port.kind,[inner],[outside],pull))
            self.connected.add(p)
        return True

    def decorate(self):
        for tag, (port,path) in self.routes.items():
            marker=path[0] if tag.startswith("in") else path[-1]
            x,_,z=marker
            if (x,0,z) in self.cells:
                self.cells[x,0,z]=(block("minecraft:"+MATERIAL[port.kind]+"_concrete"),None)
        # Colored insert below the working block also distinguishes the four stages.
        x,_,z=self.work
        self.cells[x,0,z]=(block("minecraft:"+STAGE_COLOR[self.d["stage"]-1]+"_concrete"),None)

    def nbt(self):
        # Live Ad Astra tickers cast PonderLevel to ClientLevel. The compressor and
        # both empty tank shells are inert block displays, even in the editor.
        physical = {p:cell for p,cell in self.cells.items() if p != self.shell}
        return assemble([self.size,self.height,self.size],physical)


def station_block(port, entering):
    if port.kind=="fluid":
        return "create:fluid_tank"
    if port.kind=="chem":
        return "mekanism:basic_chemical_tank"
    if port.kind=="power":
        return {"AE":"ae2:energy_cell","FE":"mekanism:basic_energy_cube",
                "EMC":"projecte:relay_mk1","GP":"minecraft:light_gray_stained_glass",
                "OP":"minecraft:light_gray_stained_glass"}.get(port.value,"minecraft:polished_andesite")
    if port.kind=="tool":
        return "create:depot"
    if port.kind in ("state","sample"):
        return "minecraft:polished_andesite"
    return "minecraft:barrel"
