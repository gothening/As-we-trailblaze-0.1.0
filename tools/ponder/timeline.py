"""Ponderer-native timelines. Parameters on built-in steps describe PonderJS refinements."""
from __future__ import annotations
import json
import math
from scenery import CUTAWAYS, boxes, region, add, Stage
from spec import HERE
from stations import Port, STOPS, USE_COPY
from recipes import GRIDS, TOOLS, SWITCH, CAPTIONS

def localized(cn, en):
    return {"zh_cn":cn.strip(), "en_us":en.strip().replace("~.",".").replace("..",".")}


def vec(p, lift=0.88):
    if len(p)==6:
        p=[(a+b)/2 for a,b in zip(p[:3], p[3:])]
    return [p[0]+0.5,p[1]+lift,p[2]+0.5]


def box(p):
    return {"blockPos":list(p[:3]), "blockPos2":list(p[3:] or p[:3])}


def tilt(size):
    # A Ponder view is transformed separately from the actual player camera.
    # Camera billboarding follows that player and can turn flat inputs edge-on.
    return {"translation":[0,0,0],"scale":size,
            "left_rotation":{"axis":[1,0,0],"angle":math.radians(35)},
            "right_rotation":[0,0,0,1]}


def original(d, i):
    shot=d["shots"][i]
    return shot["zh_cn"],shot["en_us"]


def narration():
    lines = {}
    for line in (HERE / "narration.txt").read_text("utf8").splitlines():
        key, zh, en, ending, conclusion = line.split("|")
        if key in lines or bool(zh) != bool(en) or bool(ending) != bool(conclusion):
            raise ValueError("Incomplete narration for " + key)
        lines[key] = ((zh, en) if zh else None, (ending, conclusion) if ending else None)
    return lines


NARRATION = narration()


def captions(d):
    key=d["key"]
    if d["extra"]:
        z1,e1,z2,e2=USE_COPY[key]
        return [d["title"],(z1,e1),(z2,e2)]
    open_text, ingredients = original(d,0), original(d,1)
    if d["n"] in CUTAWAYS:
        open_text = (d["cn"]+" · 端口剖面示意。完整搭建请看整机教程。",
                     d["en"]+" · Port cutaway. See the full assembly lesson for construction.")
    if d["n"]==86:
        open_text=("反物质增压线圈 · 比较移相器的同一个端口。", "Antimatter Supercharged Coil · Compare the same port on the Phase Shifter.")
    if d["n"]==111:
        open_text = ("黑洞物品用于对撞。这里沿用加速器环路，只显示物品。",
                     "Black Holes are collision ingredients. This accelerator view uses item icons only.")
    if d["n"]==84:
        open_text = ("聚变供料 · 先看两路燃料如何汇合。","Fusion fuel supply · Follow the two inputs to the Chemical Infuser.")
    if d["n"]==115:
        open_text=("压缩机 · 铁板","Compressor · Iron Plates")
        ingredients=("接通电源，核对压缩机的输入位和输出位。","Connect power and identify the Compressor's input and output.")
    if d["n"]==100:
        ingredients=("先解锁终焉工作台。等材料齐备后再摆放无尽锭配方。","Unlock the Extreme Crafting Table. Arrange the Infinity Ingot recipe once its materials are available.")
    if d["n"]==29:
        ingredients=("用桶图标识别岩浆。演示时始终保留空罐外壳。","Watch the lava bucket icon. The tank shell stays empty in this demonstration.")
    if d["n"] in (97,98,99):
        ingredients={97:("准备五块黑曜石和四块紫水晶。","Prepare five Obsidian and four Amethyst Blocks."),
                     98:("骨块、钻石晶格、烈焰立方、烈焰粉和灵魂土要按格放入。","Arrange bone blocks, Diamond Lattice, a Blaze Cube, Blaze Powder and Soul Soil."),
                     99:("先备好晶体矩阵锭和二重压缩工作台，再核对余下材料。","Start with Crystal Matrix Ingots and a Double Compressed Crafting Table, then check the other ingredients.")}[d["n"]]
    second, fourth = NARRATION.get(key, (None, None))
    closing = STOPS.get(key) or fourth or CAPTIONS.get(key) or original(d,3)
    if d["n"]==115:
        closing=("取走铁板。本例只使用铁锭配方，天外合金板另查任务路线。", "Collect the Iron Plate. For off-world alloys, check the relevant quest separately.")
    return [open_text, second or ingredients, d["cue"], closing]


class Film:
    def __init__(self, d):
        self.d = d
        self.n = d["n"]
        self.key = d["key"]
        self.extra = bool(d["extra"])
        self.b = Stage(d)
        self.steps = []
        self.shown = set()
        self.now = 0
        self.angle = 0
        self.pitch = 35
        self.serial = 0
        self.chapter = "intro"
        self.titles = captions(d)
        self.gated = self.key in STOPS
        self.collections = {}
        self.linked = set()

    def step(self, kind, **data):
        self.serial += 1
        s=dict(type=kind, id=f"{self.chapter}_{self.serial:03d}", **data)
        self.steps.append(s)
        if kind in ("idle","rotate_camera_y"):
            self.now += data["duration"]
        return s

    def wait(self, ticks):
        if ticks>0:
            self.step("idle",duration=ticks)

    def until(self,t):
        self.wait(t-self.now)

    def turn(self, degrees, time=24, pitch=None):
        tilt = self.pitch - pitch if pitch is not None else 0
        if degrees or tilt:
            self.angle+=degrees
            self.pitch-=tilt
            self.step("rotate_camera_y",degrees=degrees,duration=time,**({"degreesX":tilt} if tilt else {}))

    def text(self, name, pair, point, duration, color="white", frame=False):
        self.chapter=name
        data={"point":vec(point,0.8)} if point is not None else {}
        s=self.step("text", text=localized(*pair), duration=duration, color=color, placeNearTarget=True,
                    attachKeyFrame=frame, **data)
        s["id"]=name

    def highlight(self, pos, color, duration, **details):
        args=dict(parameters=details) if details else {}
        self.step("highlight_section",color=color,duration=duration,**box(pos),**args)

    def reveal(self, group, direction="down", focus=False):
        if group in self.shown:
            return
        self.shown.add(group)
        b=self.b
        if group=="shell" and b.shell:
            self.entity("minecraft:block_display",list(b.shell),{"block_state":b.cells[b.shell][0]},"shell")
            return
        cells=b.groups.get(group,set())
        if not cells:
            return
        split=group=="body" and b.advanced
        parts=set(b.advanced.get("wheels",[])) | ({b.advanced["head"]} if "head" in b.advanced else set())
        for bounds in boxes(cells-parts if split else cells):
            links=[list(c) for c in sorted(b.connected & cells)
                   if all(a<=v<=m for a,v,m in zip(bounds[:3],c,bounds[3:] or bounds[:3]))]
            params=dict(parameters={"renderConnections":links}) if links else {}
            self.step("show_section_and_merge",direction=direction, duration=15,
                      entranceAnimation="fade", **box(bounds), **params)
        if split:
            for i,p in enumerate(sorted(parts)):
                name="head" if "head" in b.advanced else "wheel"+str(i)
                self.step("show_section_and_merge",direction=direction,duration=15,linkId=name,
                          entranceAnimation="fade",**box(p))
                self.linked.add(name)
        if focus:
            self.highlight(min(cells),"input",42)

    def hide(self,group):
        for bounds in boxes(self.b.groups.get(group,())):
            self.step("hide_section",direction="up",duration=15,**box(bounds))

    def control(self, point, item, duration=40, action=None, filled=False):
        kwargs={}
        if item:
            kwargs["item"]=item
        if action:
            kwargs["action"]=action
        if filled:
            kwargs["parameters"]={"components":{"enderio:soul":{"entity_type":"minecraft:enderman",
                                                                   "entity_tag":{"id":"minecraft:enderman"}}}}
        self.step("show_controls",point=vec(point,1.15),direction="down",duration=duration,**kwargs)

    def entity(self,name,p,values,link):
        self.step("create_entity",entity=name,pos=p,linkId=link,
                  nbt=json.dumps(values,ensure_ascii=False,separators=(",",":")))

    def clear(self,link):
        self.step("clear_entities",linkId=link,fullScene=True)

    def fly(self,item,a,b,ticks=14):
        link="drop_"+str(self.serial)
        self.step("create_item_entity",item=item,count=1,pos=a,linkId=link,
                  motion=[round((y-x)/10.86,5) for x,y in zip(a,b)],
                  nbt='{"NoGravity":true}',parameters={"end":b})
        self.wait(ticks)
        self.step("clear_item_entities",linkId=link,fullScene=True)

    def flow(self, start, end, kind, duration=53, item=None, color=None):
        if start==end:
            return
        color=color or {"power":"fast","fluid":"blue","chem":"medium","heat":"red",
                        "beam":"red","OP":"slow","EMC":"slow","shaft":"fast"}.get(kind,"input")
        a,b=vec(start,1.2),vec(end,1.2)
        self.highlight(region(start,end),color,duration,flow=kind,source=a,target=b)
        if item:
            self.fly(item,a,b)

    def route(self, tag, reverse=False, duration=54):
        port,path=self.b.routes[tag]
        entering=tag.startswith("in")
        focus=path[0 if entering else -1]
        out=not entering
        item=port.icon
        color = "green" if out and port.kind in ("item","chance") else port.color
        if out and tag=="out1" and port.kind=="chem":
            color="slow"
        if port.kind=="power" and port.value in ("EMC","GP","OP"):
            color="slow"
        self.highlight(focus,color,duration)
        if item and port.kind!="item":
            self.control(focus,item,min(36,duration), "right" if port.kind=="tool" else None,
                         entering and item=="enderio:soul_vial")
        if port.kind in ("sample","state"):
            return
        if port.kind=="tool":
            self.highlight(path[-1],"white",38)
            return
        if port.kind=="entity":
            link="mob"
            self.entity(port.value,vec((2,2,4),0),{"NoAI":True,"Silent":True,"Invulnerable":True,"PersistenceRequired":True}, link)
            return
        way=list(reversed(path)) if reverse else path
        for a,b in zip(way,way[1:]):
            media=port.value if port.kind=="power" else port.kind
            self.flow(a,b,media,duration,item if port.kind=="item" else None,color)

    def set(self,p,state):
        self.step("set_block",block=state,blockPos=list(p),blockPos2=list(p),spawnParticles=False)

    def plate(self):
        b=self.b
        self.step("show_structure",structure=self.d["id"],scale=b.scale,blockPos=[0,0,0],
                  blockPos2=[b.size-1,0,b.size-1],parameters={"size":b.size,"offsetY":b.y_offset})
        self.wait(16)

    def opening(self):
        b,n=self.b,self.n
        self.plate()
        self.reveal("body")
        if n in (29,115):
            self.reveal("shell")
        if n==123:
            self.entity("minecraft:item_display",[6.5,3.1,6.5],
                        {"item":{"id":"draconicevolution:creative_capacitor","count":1},
                         "billboard":"fixed","item_display":"gui"},"battery")
        if n in (48,53,73,74,102,6):
            self.reveal("sample")
        if n==18:
            self.reveal("catch")
        if n in (85,86):
            self.reveal("window")
        if n in (44,78,92,113):
            self.reveal("cover")
        if n in (67,109,110):
            self.reveal("arena")
        if n in (14,22,24,62,75,79,84,86,88,91,96,102,103,104,114,120,123):
            self.reveal("detail")
        self.wait(19)
        self.text("a" if self.extra else "one",self.titles[0],b.work,84 if self.extra else 107,"white",True)
        if n==104:
            self.highlight((6,2,6),"red",65)
        else:
            self.highlight(b.work,"white",72)
        self.wait(39)
        self.reveal("out0","west")
        self.highlight(b.dest,"output" if not self.gated else "red",41)
        self.wait(26)
        if n==88:
            self.turn(202, time=39, pitch=24)
        elif n in (18,48,53,74,107,109):
            self.turn(35, pitch={18:12,48:68,53:71,74:17,107:73,109:67}[n])
        elif n not in (94,105,111):
            self.turn(-18 if n in (15,23,30,31,42,48,54,73,74,110,114) else 14)
        self.until(144 if not self.extra else 124)

    def connect(self):
        b,n=self.b,self.n
        if n in (52,53):
            self.reveal("detail")
            self.wait(15)
        self.reveal("power")
        if "power" in b.groups:
            self.wait(14)
            if self.d["drive"]=="shaft":
                if n==18:
                    for i, angle in enumerate([-360,360]):
                        self.step("rotate_section",linkId="wheel"+str(i),rotX=0,rotY=0,rotZ=angle,duration=219)
                self.highlight(b.aux,"fast",46)
            else:
                kind="heat" if self.d["drive"]=="heat" else "power"
                self.flow(b.aux, b.ports.get("power",b.work), kind, 47)
                if n==54:
                    self.flow((1,2,5), b.dest, "power", 47)
            self.wait(21)
        if "cover" in b.groups and n!=92:
            self.highlight(b.aux,"red",32)
            self.wait(28)
            self.hide("cover")
            self.wait(20)
        if n==30:
            self.reveal("shell")
        if n==79:
            self.control(b.work,"advanced_ae:reaction_chamber",37)
            self.wait(40)
        if n==104:
            self.control((6,2,6),"excessive_utilities:compressed_sand_5",32)
            self.highlight((6,2,6),"red",36)
            self.wait(39)
            self.highlight(b.work,"green",50)
        if n==102:
            self.control((6,2,6),"mekanism:upgrade_filter",34)
            self.wait(37)
        if n in (9,15,16,25,28,30,46,54,113):
            self.reveal("detail")
            self.wait(15)
        if n in TOOLS and n not in (9,13,73,102):
            self.control(b.work,TOOLS[n],32,"right")
            self.wait(34)
        if n in (52,53):
            self.control(b.ports["power"],"oritech:target_designator",32,"right")
            self.wait(34)
            self.flow(b.ports["power"],b.work,"beam",100)
        if n==46 and not self.extra:
            self.highlight((4,3,4),"input",36)
        if n==105:
            self.control(b.work,"excessive_utilities:compressed_sand_10",39)
            self.wait(41)
            self.control(b.work,self.d["machine"],39)
            self.wait(41)

    def feed(self):
        b,n=self.b,self.n
        name="b" if self.extra else "two"
        count=len(self.d["inputs"])
        budget=max(178,count*40+32)
        if self.extra:
            budget=max(196,budget)
        start=self.now
        self.text(name,self.titles[1],b.work,budget-14,"input",True)
        self.highlight(b.work,"input",54)
        if n==6:
            self.highlight((6,1,5),"red",58)
        if n==67:
            self.highlight([1,1,3,3,2,5],"red",60)
        for i,port in enumerate(self.d["inputs"]):
            t=self.now
            tag="in"+str(i)
            self.reveal(tag,"east")
            self.wait(14)
            if n==6 and i==1:
                self.highlight((6,1,5),"red",40)
            else:
                self.route(tag,duration=44)
            self.until(t+40)
        if n==6:
            self.set((6,1,3),"minecraft:air")
        if n in (1,2,4,7):
            self.reveal("parallel")
            self.highlight((6,2,6),"input",52)
        if n==11:
            self.control((4,2,7),"mekanism:nutritional_paste_bucket",46)
        if n==13:
            self.entity("minecraft:item_display",vec(b.work,1.08),
                        {"item":{"id":"mekanism:robit","count":1},"billboard":"center"},"robit")
        if n==33 and not self.extra:
            self.wait(25)
            self.control(b.work,None,34,"right")
        if n==75:
            self.flow((1,2,4),(1,2,6),"fluid",68)
        if n==15:
            self.flow((6,2,4),(2,2,4),"air",98)
        if n==78:
            self.highlight((4,2,4),"fast",59)
        self.until(start+budget)

    def paint_grid(self):
        pattern, mapping = GRIDS[self.key]
        # Display the actual shaped layout, including blank slots. A world-space item grid
        # keeps the visual editor usable without a live server menu in a Ponder level.
        w,h = len(pattern[0]),len(pattern)
        self.turn(35-self.angle)
        self.highlight(self.b.work,"white",38,recipeGrid=pattern,ingredients=mapping)
        hidden=sorted(tag for tag in self.shown if tag.startswith(("in","out")) or
                      (tag=="body" and self.key in ("097","098","099","100")))
        for tag in hidden:
            self.hide(tag)
        self.wait(15)
        spacing=min(1.08,7.6/w,5.5/h)
        centre_y=max(3.05,h*spacing/2+0.85)+.86
        centre_z=.97
        width, height = w*spacing+0.3,h*spacing+0.3
        self.entity("minecraft:block_display",
                    [4.5-width/2,centre_y-height/2*.819-.24,centre_z-height/2*.574+.345],
                    {"block_state":{"Name":"minecraft:light_gray_concrete"},
                     "transformation":tilt([width,height,.065])},"grid")
        for y,row in enumerate(pattern):
            for x,ch in enumerate(row):
                if ch==" ":
                    continue
                rel=(y-(h-1)/2)*spacing
                pos=[round(4.5+((w-1)/2-x)*spacing,3),round(centre_y-rel*0.819,3),round(centre_z-rel*0.574,3)]
                self.entity("minecraft:item_display",pos,
                            {"item":{"id":mapping[ch],"count":1},"billboard":"fixed","item_display":"gui",
                             "brightness":{"block":15,"sky":15},
                             "transformation":tilt([spacing*.86]*3)},"grid")
            self.wait(5)
        self.wait(88)
        self.clear("grid")
        for tag in hidden:
            self.shown.discard(tag)
            self.reveal(tag)
        self.wait(15)

    def work(self):
        b,n=self.b,self.n
        start=self.now
        if not self.extra:
            self.text("three",self.titles[2],b.work,187,"white",True)
            self.highlight(b.work,"white",83)
            self.wait(13)
        if self.key in GRIDS:
            self.paint_grid()
        elif n in (1,2,4,7,8,23,25,26,27,49,51,55,56,66,68,69,70):
            slots=[p.icon for p in self.d["inputs"] if p.icon]
            if slots and not self.extra:
                self.highlight(b.work,"input",len(slots)*31)
                for item in slots:
                    self.control(b.work,item,27,filled=item=="enderio:soul_vial")
                    self.wait(31)
            if n in (1,2,4,7):
                self.control((6,2,6),self.d["parts"][0],43)
            if n==1:
                self.wait(47)
                self.control(b.work,None,39,"left")
        if n in (16,19,60):
            if n==60:
                self.entity("minecraft:item_display",[4.5,3.25,4.5],
                            {"item":{"id":"minecraft:crafting_table","count":1},
                             "item_display":"fixed","billboard":"fixed"},"blank")
                self.control(b.work,"mekanism:steel_casing",52,"right")
                self.wait(42)
            self.step("move_section",linkId="head",offset=[0,-0.8,0],duration=15)
            self.wait(18)
            if n==60:
                self.clear("blank")
                self.entity("minecraft:item_display",[4.5,3.25,4.5],
                            {"item":{"id":"mekanism:formulaic_assemblicator","count":1},
                             "item_display":"fixed","billboard":"fixed"},"assembled")
            if n==16:
                self.step("rotate_section",linkId="head",rotX=0,rotY=360,rotZ=0,duration=32)
                self.wait(34)
            self.step("move_section",linkId="head",offset=[0,0.8,0],duration=15)
            self.wait(17)
        if n in (14,18):
            self.highlight(b.work,"fast",60)
        if n==18:
            self.flow((4,5,4),(4,3,4),"item",41,"minecraft:magma_cream")
            self.wait(28)
            self.flow((4,3,4),b.dest,"item",43,"minecraft:blaze_powder","green")
            self.wait(30)
            self.turn(-8,pitch=70)
            self.highlight([3,3,5,5,3,6],"fast",61)
            self.highlight((4,1,4),"green",61)
        if n==17:
            self.flow((4,2,4),(1,2,4),"air",48,"minecraft:feather")
            self.flow((4,2,4),(2,2,2),"air",50,"minecraft:feather")
            self.flow((4,2,4),(2,2,6),"air",50,"minecraft:feather")
        if n==27:
            self.reveal("detail")
            self.control(b.dest,"minecraft:iron_pickaxe",48)
        if n==33 and not self.extra:
            self.reveal("out0")
            self.flow(b.work,b.slot,"fluid",50)
            self.wait(52)
            self.control(b.work,None,37,"right")
            self.wait(42)
        if n==39 and not self.extra:
            self.highlight(b.routes["in0"][1][0],"medium",120)
        if n==54:
            self.control(b.work,None,47,"right")
            self.wait(48)
            self.control(b.dest,None,47,"right")
        if n in (48,53):
            self.highlight([3,1,3,5,1,5],"blue" if n==48 else "input",50)
            self.wait(51)
            self.turn(-29,pitch=19)
            self.highlight(b.work,"white",61)
            if n==48:
                self.control(b.work,self.d["outputs"][0].icon,54)
                self.flow(b.work,b.dest,"fluid",64)
        if n==57:
            self.highlight(b.aux,"fast",43)
            self.control(b.work,"ae2:certus_quartz_crystal",51,"right")
            self.wait(57)
            self.highlight(b.work,"fast",42)
            self.wait(43)
            self.control(b.work,"ae2:charged_certus_quartz_crystal",54,"right")
        if n==66 and not self.extra:
            self.control(b.work,"enderio:basic_capacitor",40)
            self.wait(45)
            self.control(b.work,"minecraft:experience_bottle",40)
            self.highlight(b.work,"red",40)
        if n==88:
            for p in [(3,1,5),(4,1,5),(5,3,5),(4,3,5)]:
                self.highlight(p,"output" if p==(4,3,5) else "input",44)
                self.wait(42)
        if n==96:
            self.control(b.work,"ae2:item_storage_cell_1k",40)
            self.wait(46)
            self.highlight(b.dest,"output",64)
            self.control(b.dest,"ae2:terminal",49)
        if n==102:
            self.control(b.slot,"mekanism_extras:naquadah_hexafluoride_bucket",45)
            self.wait(46)
            self.control(b.work,"mekanism_extras:upgrade_ionic_membrane",51,"right")
            self.wait(54)
            self.control(b.work,"mekanism_extras:rich_naquadah_fuel_bucket",53)
        if n==73:
            self.control(b.work,"minecraft:water_bucket",39)
            self.wait(42)
            self.highlight(b.aux,"red",33)
            self.wait(34)
            self.control(b.work,"mekanism:upgrade_filter",42,"right")
            self.wait(45)
            self.control(b.work,"mekanism:heavy_water_bucket",46)
        if n==65:
            self.control(b.work,"minecraft:shears",30)
            self.wait(31)
            self.control(b.work,"minecraft:iron_axe",30)
        if n==76:
            self.control(b.slot,"mekanism:brine_bucket",45)
            self.wait(46)
            self.control(b.work,"mekanismelements:high_performance_adsorbent",45)
        if n==92:
            self.highlight((4,3,4),"red",34)
            self.wait(39)
            self.hide("cover")
            self.wait(22)
            self.flow((4,4,4),b.work,"air",68)
        if n in (85,86):
            self.hide("window")
            self.highlight(b.ports["power"],"fast",53)
            self.control(b.work,"mekanism:supercharged_coil",43)
            self.wait(56)
            if n==86:
                self.set(b.work,"mek_ex:antimatter_supercharged_coil")
                self.control(b.work,"mek_ex:antimatter_supercharged_coil",45,"right")
            self.highlight(b.work,"green",52)
            self.wait(54)
            self.shown.discard("window")
            self.reveal("window")
            self.flow(b.aux,b.ports["power"],"power",64)
            self.highlight(b.ports["out"],"medium",55)
        if n in (80,81,82):
            self.reveal("detail")
            for point in ((5,2,4),(3,2,4)):
                self.highlight(point,"medium",43)
                self.wait(44)
        if n==101:
            self.highlight([2,1,2,6,3,6],"medium",48)
            self.wait(51)
            self.flow(b.work,b.dest,"power",54)
            self.wait(58)
            self.highlight(b.dest,"fast",50)
        if n==46 and not self.extra:
            self.control(b.work,"mekanism:dust_quartz",35)
            self.wait(38)
            self.control(b.work,"oritech:still_naphtha_bucket",35)
            self.wait(38)
            self.control(b.work,"oritech:still_silicon_wash_bucket",37)
            self.wait(41)
            self.control(b.work,"oritech:carbon_fibre_strands",37)
        if n==62:
            self.control(b.work,"create:mechanical_mixer",47,"right")
        if n==104:
            for _ in range(3):
                self.fly("excessive_utilities:compressed_sand_5",vec(b.slot,1.35),vec(b.work,1.35))
        if n==107:
            for i,p in enumerate([(5,2,2),(7,2,2),(10,2,5),(10,2,7),(7,2,10),(5,2,10),(2,2,7),(2,2,5)]):
                self.control(p,self.d["inputs"][1+i%2].value,20)
                self.highlight(p,"fast",23)
                self.wait(22)
        if n==110:
            self.highlight([1,1,3,3,3,5],"red",65)
            self.wait(64)
            self.clear("mob")
        if n==9:
            self.control(b.work,"mekanism:crafting_formula",32,"right")
        if n==60:
            self.wait(53)
            self.clear("assembled")
        if self.gated and not self.extra:
            self.highlight(b.dest,"red",86)
            self.control(b.work,"minecraft:book",57)
        if self.key in SWITCH:
            source,first=SWITCH[self.key]
            if self.extra:
                self.route("out0")
                self.wait(18)
            if source:
                self.control(b.slot,source,36)
                self.fly(source,vec(b.slot,1.28),vec(b.work,1.28))
            if self.key=="extraterrestrial_alloys":
                self.wait(31)
                self.control((4,2,7),"minecraft:budding_amethyst",43)
            if self.key=="waste_pellets":
                self.highlight((4,2,1),"slow",48)
            self.wait(24)
        if not self.extra:
            self.until(start+199)
            self.turn(-self.angle,pitch=35)
            self.wait(28)
        elif self.angle or self.pitch!=35:
            self.turn(-self.angle,pitch=35)

    def finish(self):
        b,n=self.b,self.n
        start=self.now
        name="c" if self.extra else "four"
        t=158 if self.extra else 182
        self.text(name,self.titles[-1],b.dest,t-10,"red" if self.gated else "output",True)
        if self.gated:
            self.highlight(b.dest,"red",t-8)
            self.control(b.work,"minecraft:book",68)
        else:
            for i,p in enumerate(self.d["outputs"]):
                self.reveal("out"+str(i),"west")
            self.wait(17)
            if self.key in SWITCH:
                self.fly(SWITCH[self.key][1],vec(b.work,1.28),vec(b.dest,1.28))
                self.wait(14)
            for i,p in enumerate(self.d["outputs"]):
                if self.extra and self.key in SWITCH and not i:
                    continue
                self.route("out"+str(i),duration=89)
                self.wait(9)
            if n==11:
                self.control(b.work,"minecraft:brown_mushroom",51)
            if n==55:
                self.control(b.work,"ae2:silicon_press",48)
            if n==96:
                self.control((2,1,4),"ae2:terminal",40)
            if n==104:
                self.wait(24)
                self.control(b.dest,"mekanismsun:artificial_sun_casing",49)
            if n==102:
                self.wait(21)
                self.reveal("downstream")
                self.flow(b.dest,(1,2,2),"chem",48)
                self.wait(46)
                self.flow((1,2,2),(3,2,2),"chem",43)
                self.wait(41)
                self.control((3,2,2),"enderio:rocket_fuel_bucket",43)
            if n==9:
                self.wait(22)
                self.route("out0")
            if n==28:
                self.flow(b.dest,(1,2,4),"item",63,"minecraft:cobblestone")
            if n in (67,109):
                self.wait(39)
                self.clear("mob")
            if self.d["dest"].kind=="icon":
                self.wait(31)
                self.control(b.dest,self.d["dest"].value,49)
            self.step("indicate_success",blockPos=list(b.dest))
            self.highlight(b.dest,"green",54)
        self.until(start+t+16)
        self.until(474 if self.extra else 741)

    def build(self):
        self.opening()
        self.connect()
        self.feed()
        self.work()
        self.finish()
        # Native Ponder input bubbles persist for another ten ticks while fading.
        # Keep sequential item icons separate, including factory comparisons.
        elapsed=0
        previous=None
        for current in self.steps:
            if current["type"] in ("idle","rotate_camera_y"):
                elapsed+=current["duration"]
            if current["type"]=="show_controls":
                if previous is not None:
                    if elapsed < 20:
                        raise ValueError("Controls too close in "+self.key)
                    previous["duration"]=min(previous["duration"],elapsed-10)
                elapsed=0
                previous=current
        title=localized(*self.d["title"])
        scene_id=self.d["id"]
        duration=(440,700) if self.extra else (700,1000)
        if not duration[0]<=self.now<=duration[1]:
            raise ValueError((self.key,self.now,duration))
        return dict(id=scene_id,internalId=scene_id,formatVersion=1,editable=True,
                    title=title,items=self.d["items"],structures=[scene_id],tags=[],
                    scenes=[dict(id=scene_id,title=title,steps=self.steps)])
