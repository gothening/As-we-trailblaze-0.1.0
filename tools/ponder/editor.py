"""Read an official Ponderer save/export as DATA, validate edits and write a new patch.

A runtime install never includes the editor JSON or .ponderer.js export. The
renderer is project-owned, while the editor owns the accepted step properties.
"""
from __future__ import annotations

import argparse
import copy
import json
import math
import re
from pathlib import Path

from build import LOCALES, external_asset, base_scene, sha
from emit import compact, decode, langmap, paths, unique
from spec import ROOT, HERE
from stations import stations

DEFAULTS = {"requiredCapabilities":[], "exported":False, "customTags":{}}
SUPPORTED = {
    "text":{"text", "duration", "point", "attachKeyFrame"},
    "idle":{"duration"},
    "highlight_section":{"duration","color"},
    "show_controls":{"duration","point","direction","action"},
    "show_section_and_merge":{"direction"},
    "hide_section":{"direction"},
    "rotate_camera_y":{"degrees","degreesX","duration"},
    "rotate_section":{"rotX","rotY","rotZ","duration"},
    "move_section":{"offset","duration"},
    "show_structure":{"scale"},
}


def clean(scene):
    data = copy.deepcopy(scene)
    for name,value in DEFAULTS.items():
        if data.get(name)==value:
            data.pop(name,None)
    return data


def validate(name, value, prev=None):
    if name in ("text","title"):
        if not isinstance(value,dict) or set(value)!=set(LOCALES):
            raise ValueError("Expected both locales")
        for lang,s in value.items():
            if not isinstance(s,str) or not s.strip() or len(s)>250 or any(ord(c)<32 for c in s):
                raise ValueError("Empty or invalid "+lang)
    elif name=="duration":
        if type(value)!=int or not 1<=value<=600:
            raise ValueError("Out-of-range duration")
    elif name=="color":
        if value not in ("white","green","blue","red","input","output","fast","medium","slow"):
            raise ValueError("Unknown palette")
    elif name=="direction":
        if value not in ("north","south","up","down","east","west"):
            raise ValueError("Unknown direction")
    elif name=="action":
        if value not in ("left","right",None):
            raise ValueError("Unknown control")
    elif name=="attachKeyFrame":
        if type(value)!=bool:
            raise ValueError("Keyframe must be a boolean")
    elif name in ("point","offset"):
        if len(value)!=3 or any(type(x) not in (int,float) or not math.isfinite(x) or abs(x)>64 for x in value):
            raise ValueError("Invalid vector")
    elif name in ("degrees","degreesX","rotX","rotY","rotZ","scale"):
        span=(.12,1.25) if name=="scale" else (-720,720)
        if type(value) not in (float,int) or not span[0]<=value<=span[1]:
            raise ValueError("Angle or scale out of bounds")
    else:
        raise ValueError("Unknown field "+name)


def diff(base, incoming, original=False):
    a, b = clean(base), clean(incoming)
    a_seg, = a.pop("scenes")
    b_seg, = b.pop("scenes")
    old_title, new_title = a.pop("title"), b.pop("title")
    if a!=b:
        keys=[k for k in sorted(set(a)|set(b)) if a.get(k)!=b.get(k)]
        raise ValueError("Scene identity, bindings or metadata changed: "+str(keys))
    a_steps, b_steps = a_seg.pop("steps"),b_seg.pop("steps")
    a_title, b_title = a_seg.pop("title"),b_seg.pop("title")
    if a_seg!=b_seg or len(a_steps)!=len(b_steps):
        raise ValueError("Segment changed or steps inserted/deleted. Review in the timeline source.")
    if old_title!=a_title:
        raise ValueError("Source title mismatch")
    if new_title!=old_title and b_title!=a_title and b_title!=new_title:
        raise ValueError("Conflicting story and scene titles")
    edits=[]
    if new_title!=old_title or b_title!=a_title:
        value=new_title if new_title!=old_title else b_title
        validate("title",value)
        edits.append(["@","title",value])
    for i,(x,y) in enumerate(zip(a_steps,b_steps)):
        op=x["type"]
        # The 1.12.3 visual step dialog rebuilds an edited step without opaque
        # parameters. Restore our own extension only at the identical id/type/index.
        # A changed or partially retained extension still fails the comparison.
        if (x.get("parameters") and "parameters" not in y
                and y.get("id")==x["id"] and y.get("type")==op):
            y["parameters"]=x["parameters"]
        allowed=set(SUPPORTED.get(op,set()))
        if i==1 or (i>0 and a_steps[i-1]["type"]=="create_item_entity" and op=="idle"):
            allowed.discard("duration")
        if original:
            allowed={"text"} if op=="text" else set()
            if op=="idle" and "guideCall" in x.get("parameters",{}):
                allowed={"duration"}
            if op=="show_structure":
                allowed={"scale"}
        for k in sorted(set(x)|set(y)):
            if k in x and k in y and x[k]==y[k]:
                continue
            if k not in allowed or k not in y:
                raise ValueError(f"{x['id']} {op}.{k} requires a source change. Nothing installed.")
            if op=="show_controls" and k=="direction":
                if y[k] not in ("up","down","left","right"):
                    raise ValueError("The control bubble uses a screen direction.")
            else:
                validate(k, y[k], x.get(k))
            edits.append([x["id"],k,y[k]])
    return {"scene":base["id"], "source_sha256":sha(compact(base).encode()), "changes":edits}


def incorporate(base, patch, original=False):
    out=copy.deepcopy(base)
    seg, = out["scenes"]
    index={s["id"]:s for s in seg["steps"]}
    for key, prop, val in patch["changes"]:
        if key=="@" and prop=="title":
            seg["title"]=out["title"]=val
        else:
            index[key][prop]=val
    if diff(base, out, original)!=patch:
        raise ValueError("Incompatible source hash, scene id or repeated edit. Re-export the current source first.")
    if not original:
        extra=len([s for s in seg["steps"] if s["type"]=="text"])==3
        t=sum(s["duration"] for s in seg["steps"] if s["type"] in ("idle","rotate_camera_y"))
        if not ((440<=t<=700) if extra else (700<=t<=1000)):
            raise ValueError("Edited duration no longer meets the design")
    langmap(out)
    return out


def legacy_files(record, base, patch):
    """Minimally splice changed strings or unambiguous direct idle() calls in a copy."""
    updated=incorporate(base,patch,original=True)
    files={}
    old, new=langmap(base),langmap(updated)
    js,_,_=paths(base["id"])
    src=(ROOT/js).read_bytes().decode()
    prev=src
    for lang in LOCALES:
        path=external_asset(lang)
        raw=(ROOT/path).read_bytes().decode()
        for key,pair in new.items():
            value=pair[lang]
            if old[key][lang]==value:
                continue
            before=compact(key)+": "+compact(old[key][lang].replace("%","%%"))
            if raw.count(before)!=1:
                raise ValueError("Cannot target locale line safely: "+key)
            raw=raw.replace(before,compact(key)+": "+compact(value.replace("%","%%")))
        if raw.encode()!=(ROOT/path).read_bytes():
            files[path]=raw.encode()
    direct=[(i,e[2]) for i,e in enumerate(record["source"]) if e[1]=="idle"]
    steps={s["id"]:s for s in base["scenes"][0]["steps"]}
    replacements={}
    for key,prop,value in patch["changes"]:
        if prop=="duration":
            position=steps[key]["parameters"]["guideCall"]
            replacements[position]=value
        if prop=="scale":
            search=r"(awtPonderGuide\([^\r\n]*?,\s*\d+,\s*)([0-9.]+)(,)"
            m=re.search(search,src)
            if not m or float(m.group(2))!=float(steps[key]["scale"]):
                raise ValueError("Cannot edit computed guide scale")
            src=src[:m.start(2)]+str(value)+src[m.end(2):]
    if replacements:
        matches=list(re.finditer(r"(?m)^\s*scene\.idle\((\d+)\)\s*$",src))
        if [int(m[1])for m in matches]!=[v for i,v in direct]:
            raise ValueError("Computed timing. Change it manually in the authoring source.")
        for (i,v),m in reversed(list(zip(direct,matches))):
            if i in replacements:
                src=src[:m.start(1)]+str(replacements[i])+src[m.end(1):]
    if src!=prev:
        files[js]=src.encode()
    return files


def receive(source, target):
    if target.exists():
        raise FileExistsError("Destination must be new")
    data=decode(source)
    scene_id=data["id"]
    candidates={d["id"]:d for d in stations()}
    if scene_id in candidates:
        d=candidates[scene_id]
        _,base=base_scene(d)
        changes=diff(base,data)
        incorporate(base,changes)
        key=d["key"]
        files={Path("edits")/(key+".json"):(json.dumps(changes,ensure_ascii=False,indent=2)+"\n").encode()}
    else:
        from legacy import dictionaries,model,old
        record=old()[scene_id]
        base=model(record,dictionaries())
        changes=diff(base,data,original=True)
        files=legacy_files(record,base,changes)
        files[Path("changes.json")]=(json.dumps(changes,ensure_ascii=False,indent=2)+"\n").encode()
    target.mkdir(parents=True)
    for path,value in files.items():
        (target/path).parent.mkdir(parents=True,exist_ok=True)
        (target/path).write_bytes(value)
    print(scene_id, len(changes["changes"]), "edits accepted.", "Review",target)


if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("source",type=Path)
    p.add_argument("--out",type=Path,required=True)
    a=p.parse_args()
    receive(a.source,a.out)
