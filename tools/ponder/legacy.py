"""Prepare a reversible editor *copy* of a guide-based lesson, without touching its JS.

Only declarative calls are represented as native steps. The original guide is the
authoritative renderer and remains byte-identical in releases. Do not export an
unrecognised callback by guessing what it would do.
"""
from __future__ import annotations
import argparse
import json
from pathlib import Path
import re
import subprocess

from spec import HERE, ROOT, ASSETS, SCRIPTS
from emit import paths, bridge, compact, unique
from build import external_asset, sha, LOCALES
from timeline import box, vec

PILOT = "trailblazer:mekanism/iron_4_ingots"
COLORS = {"power":"fast","feed":"input","out":"output","good":"green","bad":"red",
          "blue":"blue","water":"medium","white":"white",None:"white"}


def recorded(instance=ROOT, width=540, height=340, events=False):
    args = ["node", str(HERE/"trace.js"), str(instance), str(width), str(height), "--guide"]
    if events:
        args.append("--events")
    return json.loads(subprocess.check_output(args))


def old(instance=ROOT):
    return {r["id"]:r for r in recorded(instance) if not r["id"].startswith("trailblazer:machines/")}


def dictionaries(instance=ROOT):
    return {lang:json.loads((instance/external_asset(lang)).read_text("utf8"),object_pairs_hook=unique)
            for lang in LOCALES}


class Unsupported(ValueError):
    pass


def model(record, languages):
    name = record["id"]
    path,nbt,prefix = paths(name)
    if record["file"]!=path.as_posix() or record["nbt"]!=name:
        raise Unsupported("Unrecognised script or structure binding")
    code = (ROOT/path).read_bytes()
    guide = (ROOT/SCRIPTS/"00_awt_guide.js").read_bytes()
    events = record["source"]
    if not events or events[0][1]!="guide":
        raise Unsupported("Uses a specialised builder, including dynamic NBT or network rendering")
    forbidden = {e[1] for e in events} & {"modifyBlockEntityNBT","createEntity","entityData","entityPos"}
    if forbidden:
        raise Unsupported("Requires a runtime callback: "+", ".join(sorted(forbidden)))
    steps=[]
    ticks=0
    keyframe=False

    def step(kind, **data):
        nonlocal keyframe
        st = {"id":"step_"+str(len(steps)+1),"type":kind,**data}
        if keyframe:
            st["attachKeyFrame"]=True
            keyframe=False
        steps.append(st)
        return st

    def text(suffix):
        return {lang:languages[lang][prefix+suffix].replace("%%", "%") for lang in LOCALES}

    def wait(t):
        nonlocal ticks
        if t:
            step("idle",duration=t)
            ticks+=t

    def arrow(a,b,color,t):
        cells = [[int(v//1) for v in p] for p in (a,b)]
        lo = [min(x,y) for x,y in zip(*cells)]
        hi = [max(x,y) for x,y in zip(*cells)]
        step("highlight_section",**box(lo+hi),color=COLORS[color],duration=t,
             parameters=dict(source=a,target=b,flow=color))

    def flight(item,a,b):
        link="item_"+str(len(steps))
        step("create_item_entity",item=item,count=1,pos=a,linkId=link,
             motion=[round((y-x)/10.86,5) for x,y in zip(a,b)],
             nbt='{"NoGravity":true}',parameters={"end":b})
        wait(14)
        step("clear_item_entities",linkId=link,fullScene=True)

    for index,(at,op,*args) in enumerate(events):
        if ticks!=at:
            raise Unsupported(f"Unexpected time at {op} in {name}: {ticks} != {at}")
        if op=="guide":
            suffix,size,scale,offset,limits=args
            if suffix!=prefix or index:
                raise Unsupported("Non-standard caption prefix or guide")
            step("show_structure",structure=name,scale=scale,blockPos=[0,0,0],blockPos2=[size-1,0,size-1],
                 parameters=dict(offsetY=offset,limits=limits,sourceHash=sha(code),guideHash=sha(guide),
                                 structureHash=sha((ROOT/nbt).read_bytes())))
            wait(16)
        elif op in ("g.show","g.hide"):
            hide=op=="g.hide"
            step("hide_section" if hide else "show_section_and_merge",direction="up" if hide else "down",
                 duration=15,**box(args[0]))
        elif op=="g.links":
            extra=steps[-1].setdefault("parameters",{})
            extra.setdefault("connections",[]).append(args)
        elif op in ("g.text","g.say"):
            key,p,t,c=args
            payload={"point":vec(p,.8),"placeNearTarget":True} if p else {}
            if p and c:
                step("highlight_section",**box(p),color=COLORS[c],duration=t)
            step("text",text=text(key),id=key,duration=t,color=COLORS[c],**payload)
            if op=="g.say":
                wait(t+11)
        elif op=="g.frame":
            p,c,t=args
            step("highlight_section",color=COLORS[c],duration=t,**box(p))
        elif op=="g.done":
            step("indicate_success",blockPos=args[0])
        elif op=="addKeyframe":
            keyframe=True
        elif op=="idle":
            step("idle",duration=args[0],parameters={"guideCall":index})
            ticks+=args[0]
        elif op in ("g.put","g.fill"):
            p,state=args
            block,_,properties=state.partition("[")
            extra={}
            if properties:
                extra["blockProperties"]=dict(s.split("=") for s in properties.removesuffix("]").split(","))
            step("set_block",block=block,spawnParticles=False,**box(p),**extra)
        elif op=="g.click":
            p,item,t=args
            extra={"item":item} if item else {}
            step("show_controls",point=vec(p,1),action="right",direction="down",duration=t,**extra)
        elif op=="g.turn":
            step("rotate_camera_y",degrees=args[0],duration=0)
        elif op=="g.arrow":
            arrow(*args)
        elif op=="g.fly":
            flight(*args)
        elif op=="g.route":
            route,color,item,t,*rest=args
            lift=(rest or [1.18])[0]
            for u,v in zip(route,route[1:]):
                a,b=vec(u,lift),vec(v,lift)
                arrow(a,b,color,t)
                if item:
                    flight(item,a,b)
                else:
                    wait(7)
        elif op!="markAsFinished" or index!=len(events)-1:
            raise Unsupported("Unmapped instruction "+op)
    if keyframe or ticks!=record["ticks"] or len({s["id"] for s in steps})!=len(steps):
        raise Unsupported("Ambiguous keyframe, length or subtitle key")
    title=text("header")
    return dict(id=name,internalId=name,formatVersion=1,editable=True,title=title,items=record["items"],
                structures=[name],tags=[],scenes=[dict(id=name,title=title,steps=steps)])


def prepare(record, languages, folder):
    data=model(record,languages)
    js,nbt,_=paths(record["id"])
    if (folder/js).exists() or (folder/nbt).exists():
        raise FileExistsError("Use a clean editor directory")
    for f in [js,nbt]:
        (folder/f).parent.mkdir(parents=True,exist_ok=True)
    (folder/js).write_bytes((ROOT/js).read_bytes()+b"\n"+bridge(data).encode())
    (folder/nbt).write_bytes((ROOT/nbt).read_bytes())
    return data


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--id",default=PILOT)
    parser.add_argument("--out",required=True,type=Path)
    a=parser.parse_args()
    if a.out.exists():
        raise FileExistsError("Specify a fresh directory")
    record=old()[a.id]
    data=prepare(record,dictionaries(),a.out)
    print(a.id,len(data["scenes"][0]["steps"]),"steps;",record["ticks"],"ticks")
