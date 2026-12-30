"""Render an editable Ponderer scene as a single KubeJS registration.

The official bridge lives at EOF. It is independent of the Rhino body. Never run
an editor export as code, and never silently omit a step the compiler cannot map.
"""
from __future__ import annotations
import base64
import json
import math
import re
from collections import defaultdict

from spec import ASSETS, SCRIPTS


def compact(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"), allow_nan=False)


def js(obj):
    return compact(obj).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")


def bridge(scene):
    payload = base64.b64encode(compact(scene).encode()).decode("ascii")
    return "// PONDERER_BRIDGE_ID " + scene["id"] + "\n// PONDERER_BRIDGE_JSON_BASE64 " + payload + "\n"


def unique(pairs):
    obj = dict(pairs)
    if len(obj) != len(pairs):
        raise ValueError("Duplicate key in JSON")
    return obj


def decode(path):
    src = path.read_text("utf-8-sig")
    if path.suffix == ".json":
        return json.loads(src, object_pairs_hook=unique)
    if path.suffix != ".js":
        raise ValueError("Expected a Ponderer JSON or PonderJS bridge file")
    names = re.findall(r"^// PONDERER_BRIDGE_ID (.+)$", src, re.M)
    encoded = re.findall(r"^// PONDERER_BRIDGE_JSON_BASE64 (.+)$", src, re.M)
    if len(names) != 1 or len(encoded) != 1:
        raise ValueError("Missing or duplicate Ponderer bridge")
    data = json.loads(base64.b64decode(encoded[0].strip(), validate=True), object_pairs_hook=unique)
    if data["id"] != names[0].strip():
        raise ValueError("Bridge id disagrees with JSON")
    return data


def paths(scene_id):
    mod, part = scene_id.split(":")
    if mod != "trailblazer" or not re.fullmatch(r"[a-z0-9_-]+(?:/[a-z0-9_-]+)+", part):
        raise ValueError(scene_id)
    return SCRIPTS/(part+".js"), ASSETS/"ponder"/(part+".nbt"), mod+".ponder."+part+"."


def langmap(scene):
    key = paths(scene["id"])[2]
    segment, = scene["scenes"]
    text = {key+"header": segment["title"]}
    for s in segment["steps"]:
        if s["type"] != "text":
            continue
        name = s["id"]
        if not re.fullmatch(r"[a-z0-9_]+", name) or key+name in text:
            raise ValueError("Caption key collision in "+scene["id"])
        text[key+name] = s["text"]
    for name, pair in text.items():
        if not all(isinstance(pair.get(lang), str) and pair[lang].strip() for lang in ("en_us", "zh_cn")):
            raise ValueError("Incomplete translation "+name)
    return text


def rect(s):
    p = s["blockPos"]
    dest = s.get("blockPos2", p)
    return p+dest if p != dest else p


def spin(s):
    direction = s["direction"].upper()
    if direction not in ("EAST","WEST","UP","DOWN","NORTH","SOUTH"):
        raise ValueError(direction)
    return "Facing."+direction


def center(s):
    p = s["blockPos"]
    return [(x+y+1)/2 for x,y in zip(p, s.get("blockPos2",p))]


def limits(board, steps):
    """Measure the rotating occupied bounds and base plate in Ponder's GUI space."""
    lo, hi, rim = 0, 0, 0
    scale = board.scale*30
    yaw, slope = 145, 35
    angles = {(yaw,slope)}
    for s in steps:
        if s["type"] == "rotate_camera_y":
            a = s["degrees"]
            dx = s.get("degreesX",0)
            angles.update((yaw+a*t/6,slope-dx*t/6) for t in range(1,7))
            yaw += a
            slope -= dx
            if not 5 <= slope <= 89:
                raise ValueError("Pitch must stay above the plate")
    for angle, tilt in angles:
        pitch = math.radians(tilt)
        xz = math.radians(angle)
        ax, az = -math.sin(xz), math.cos(xz)
        half = board.size/2
        rim = max(rim, scale*(half*(abs(ax)+abs(az))*math.sin(pitch)+(1-board.y_offset)*math.cos(pitch)))
        for x,y,z in board.cells:
            if y == 0:
                continue
            depth = (x+.5-half)*ax + (z+.5-half)*az
            mid = scale*(depth*math.sin(pitch) - (y-.5+board.y_offset)*math.cos(pitch))
            span = scale*(.5*(abs(ax)+abs(az))*math.sin(pitch) + .5*math.cos(pitch))
            lo, hi = min(lo,mid-span), max(hi,mid+span)
    return [math.floor(lo)-6, math.ceil(hi)+4, math.ceil(rim)]


def script(d, scene, board, index):
    key = paths(scene["id"])[2]
    segment, = scene["scenes"]
    steps = segment["steps"]
    if steps[0]["type"] != "show_structure" or steps[1]["type"] != "idle" or steps[1]["duration"] != 16:
        raise ValueError("The shared guide includes a 16-tick opening")
    ref = ", ".join(d["primary"]) or "mechanic / verification stop"
    chapters = sum(s["type"]=="text" for s in steps)
    lines = [
        f"// priority: {-300-index}",
        f"// {d['key']} | {ref}",
        "// Generated with tools/ponder. Edit the Ponderer scene and import its bridge before rebuilding.",
        "Ponder.registry(event => {",
        f"  const id = {js(scene['id'])}",
        f"  if (!Item.exists({js(d['machine'])})) return",
        f"  const entries = {js(scene['items'])}.filter(item => Item.exists(item))",
        f"  event.create(entries).scene(id, {js(segment['title']['en_us'])}, id, (scene, util) => {{",
        f"    const g = awtMachineGuide(scene, {js(key)}, {board.size}, {board.scale}, {board.y_offset}, {js(limits(board,steps))}, {chapters})",
    ]
    def line(s):
        lines.append("    "+s)

    def entity(kind, pos, nbt, label):
        line(f"const {label} = scene.world.createEntity(level => {{")
        line(f"  const e = level.createEntity({js(kind)})")
        line("  e.setPos("+", ".join(map(js,pos))+")")
        line(f"  e.mergeNbt({js(nbt)})")
        line("  return e")
        line("})")

    moving, entities = {}, defaultdict(list)
    palette = {"input":"feed","output":"out","green":"good","red":"bad","fast":"power",
               "medium":"water","slow":"water","blue":"blue","white":"white"}
    skip = 0
    for i,s in enumerate(steps):
        if i < 2 or i < skip:
            continue
        t = s["type"]
        attr = s.get("parameters", {})
        duration = s.get("duration")
        link = s.get("linkId")
        if t == "show_section_and_merge":
            if link:
                if link in moving:
                    raise ValueError("Duplicate link "+link)
                moving[link] = var = "part"+str(i)
                line(f"const {var} = scene.world.showIndependentSection({js(rect(s))}, {spin(s)})")
                line(f"scene.world.configureCenterOfRotation({var}, {js(center(s))})")
            else:
                line(f"g.show({js(rect(s))}, {spin(s)})")
            if attr.get("renderConnections"):
                line(f"g.links({js(attr['renderConnections'])})")
        elif t == "hide_section":
            line(f"scene.world.hideSection({js(rect(s))}, {spin(s)})")
        elif t == "idle":
            line(f"scene.idle({duration})")
        elif t == "rotate_camera_y":
            line(f"g.turn({js(s['degrees'])}, {js(s.get('degreesX',0))}, {duration})")
            line(f"scene.idle({duration})")
        elif t == "text":
            lines.append("")
            if s.get("attachKeyFrame"):
                line("scene.addKeyframe()")
            p = s.get("point")
            anchor = [round(a-b,4) for a,b in zip(p,[.5,.8,.5])] if p else None
            line(f"g.text({js(s['id'])}, {js(anchor)}, {duration})")
        elif t == "highlight_section":
            color = s["color"]
            if color not in palette:
                raise ValueError(color)
            if attr.get("flow"):
                line(f"g.arrow({js(attr['source'])}, {js(attr['target'])}, {js(palette[color])}, {duration})")
            elif color == "slow":
                line(f'scene.overlay.showOutline(PonderPalette.SLOW, "tb_{i}", {js(rect(s))}, {duration})')
            else:
                line(f"g.frame({js(rect(s))}, {js(palette[color])}, {duration})")
        elif t == "create_item_entity":
            wait, end = steps[i+1:i+3]
            if (wait["type"] != "idle" or wait["duration"] != 14 or end["type"] != "clear_item_entities"
                or end["linkId"] != link or "end" not in attr):
                raise ValueError("Expected the complete 14-tick flight")
            line(f"g.fly({js(s['item'])}, {js(s['pos'])}, {js(attr['end'])})")
            skip = i+3
        elif t == "show_controls":
            action = {"left":".leftClick()", "right":".rightClick()", None:""}[s.get("action")]
            components = ", "+js(attr["components"]) if attr.get("components") else ""
            item = f".withItem(Item.of({js(s['item'])}{components}))" if s.get("item") else ""
            line(f"g.control({duration}, {js(s['point'])}, {js(s['direction'])}){action}{item}")
        elif t == "create_entity":
            var = "entity"+str(i)
            entity(s["entity"], s["pos"], json.loads(s["nbt"]), var)
            entities[link].append(var)
        elif t == "clear_entities":
            if not entities[link]:
                raise ValueError("Unknown entity link")
            for var in entities.pop(link):
                line(f"scene.world.removeEntity({var})")
        elif t == "move_section":
            line(f"scene.world.moveSection({moving[link]}, {js(s['offset'])}, {duration})")
        elif t == "rotate_section":
            angles = ", ".join(js(s["rot"+a]) for a in "XYZ")
            line(f"scene.world.rotateSection({moving[link]}, {angles}, {duration})")
        elif t == "set_block":
            line(f"g.put({js(s['blockPos'])}, {js(s['block'])})")
        elif t == "indicate_success":
            line(f"g.done({js(s['blockPos'])})")
        else:
            raise ValueError(f"Unsupported step {t} in {scene['id']}")
    lines.extend(["    scene.markAsFinished()", "  })", "})", "", bridge(scene)])
    return "\n".join(lines)
