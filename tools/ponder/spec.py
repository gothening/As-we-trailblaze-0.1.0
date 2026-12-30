"""Read the design tables, preserving the requested identifiers and evidence."""
from __future__ import annotations
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
SCRIPTS = Path("kubejs/client_scripts/ponder")
ASSETS = Path("kubejs/assets/trailblazer")
STAGES = ("基础工业", "化学工业", "核工业", "宇航工业")
CODE = chr(96)
RID = r"[a-z0-9_.-]+:[a-z0-9_./-]+"


def ids(field):
    return list(dict.fromkeys(re.findall(CODE + "(" + RID + ")" + CODE, field)))


def row(line):
    return [p.strip() for p in line.strip().strip("|").split("|")]


def read_recipes(rows):
    found = []
    for line in rows:
        if line.startswith("| 镜头 |"):
            break
        if not line.startswith("| "):
            continue
        parts = row(line)
        if len(parts) != 4 or parts[0] in ("---", "用途或配方 ID", "配方或操作"):
            continue
        label, state, source, fields = parts
        refs = re.findall(r"/(kubejs/[^)>]+?)(?::(\d+))?>", source)
        found.append(dict(ids=ids(label), type=label.strip(CODE), state=state,
                          refs=[p + (":" + n if n else "") for p, n in refs],
                          jars=re.findall(r"mods/([^!]+)!/([^" + CODE + r"]+)", source),
                          fields=fields))
    return found


def parse(path):
    text = path.read_text("utf-8-sig")
    # The appendix is an index of the same work. Do not register a second copy.
    first = text.index('## 5. 基础工业')
    last = text.index('## 10. 已有教程')
    headings = list(re.finditer(r"^### (?:M-(\d{3}) (.+?) / (.+)|\[M-(\d{3})\]\(#m-\d+\) · (.+?) · (\w+))$", text[first:last], re.M))
    lessons = []
    for i, m in enumerate(headings):
        a = first + m.start()
        b = first + headings[i + 1].start() if i+1 < len(headings) else last
        head, *lines = text[a:b].splitlines()
        lines = list(take_body(lines))
        attrs = {p[0]: p[1] for line in lines if line.startswith("| ") and len(p := row(line)) == 2}
        num, cn, en, parent, stage, extra = m.groups()
        shots = []
        for line in lines:
            if not re.match(r"^\| (?:[1-4]|[ABC]) \|", line):
                continue
            p = row(line)
            if len(p) not in (4, 6):
                raise ValueError((head, line))
            shots.append(dict(key=p[0], action=p[2] if len(p) == 6 else p[1],
                              camera=p[3] if len(p) == 6 else "", zh_cn=p[-2], en_us=p[-1]))
        if extra:
            main = lessons[int(parent)-1]
            cn, en, num, op = main["cn"], main["en"], parent, "追加"
            intro = next(line for line in lines if line.startswith("入口 "))
            machine, scene = ids(intro)
            assert main["machine"] == machine
            parts, quests, reuse = main["parts"].copy(), main["quests"], []
            if extra == "ion_thruster":
                parts.append("oritech:ion_thruster")
        else:
            stage, op = attrs["阶段与处理"].split(" · ")[:2]
            machine, = ids(attrs["所属模组与 ID"])
            parts = ids(attrs["组成或共用入口"])
            quests = list(dict.fromkeys(re.findall(r"\[([0-9A-F]{16})\]", attrs["任务锚点"])))
            scene = next(iter(ids(attrs["建议场景 ID"])), "")
            reuse = list(dict.fromkeys(r for line in lines if line.startswith("- ")
                                       for r in (re.findall(r"\[(" + RID + r")\]", line) + ids(line))))
        assert len(shots) == (3 if extra else 0 if op == "明确排除" else 4), head
        lessons.append(dict(n=int(num), extra=extra or "", stage=STAGES.index(stage)+1,
                            line=text.count("\n", 0, a)+1, cn=cn, en=en, op=op, machine=machine,
                            parts=parts, quests=quests, id=scene, recipes=read_recipes(lines),
                            reuse=reuse, shots=shots))
    assert Counter(d["op"] for d in lessons) == {
        "新建":62, "保留":9, "修订":2, "补充":47, "整机合并":1, "明确排除":2, "追加":28}
    assert len({d["id"] for d in lessons if d["id"]}) == 139
    assert [d["n"] for d in lessons[:123]] == list(range(1,124))
    return lessons


def take_body(lines):
    for line in lines:
        if line.startswith('<a id=') or line.startswith("## "):
            break
        yield line


def designs():
    return [json.loads(s) for s in (HERE / "design.jsonl").read_text("utf8").splitlines()]


def ordered(entries):
    return sorted((d for d in entries if d["id"]), key=lambda d: (d["stage"], d["n"], d["line"]))


if __name__ == "__main__":
    import argparse
    cli = argparse.ArgumentParser()
    cli.add_argument("--extract", type=Path, required=True)
    src = parse(cli.parse_args().extract)
    target = HERE / "design.jsonl"
    target.write_text("".join(json.dumps(d, ensure_ascii=False, separators=(",", ":")) + "\n" for d in src),
                      encoding="utf8", newline="\n")
    print(len(src), "designs,", len(ordered(src)), "new storyboards")
