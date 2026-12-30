"""Generate the source inventory. Game evidence is a separate, dated snapshot."""
from __future__ import annotations
import argparse
from csv import writer
from pathlib import Path
from build import sha
from emit import paths
from legacy import recorded, dictionaries
from spec import ROOT, STAGES, designs
from stations import stations
from workspace import catalog


def table(path, header, rows):
    path.parent.mkdir(exist_ok=True, parents=True)
    with path.open("w", encoding="utf-8-sig", newline="") as fp:
        out = writer(fp, delimiter="\t", lineterminator="\n")
        out.writerow(header.split())
        for row in rows:
            if len(row) != len(header.split()):
                raise ValueError(row[:2])
            out.writerow(row)


def join(values):
    return " | ".join(dict.fromkeys(map(str, values)))


def reason(message):
    if "modifyBlockEntityNBT" in message:
        return "依赖 modifyBlockEntityNBT 回调更新方块实体"
    if "createEntity" in message:
        return "依赖 createEntity、entityData、entityPos 等实体回调"
    if "specialised" in message:
        return "自定义 AE2 网络、动态方块实体或专用渲染逻辑"
    return message


def inventory(dst):
    languages = dictionaries()
    def tr(key, language):
        return languages[language][key].replace("%%", "%")
    sources, protected = catalog()
    records = {v["id"]:v for v in recorded()}
    stations_by_id = {d["id"]:d for d in stations()}
    register, editable, no, words, mapping, shots = [], [], [], [], [], []
    for name,r in sorted(records.items()):
        js, nbt, prefix = paths(name)
        titles = [tr(prefix+"header", c) for c in ("zh_cn","en_us")]
        original = name not in stations_by_id
        labels = [prefix+"header",*r["captions"]]
        for index, key in enumerate(labels):
            words.append([name,index,key,tr(key,"zh_cn"),tr(key,"en_us")])
        why = reason(protected[name]) if name in protected else ""
        status = "保留原脚本" if why else "受保护的编辑副本" if original else "内嵌官方桥接数据"
        if why:
            no.append([name,titles[0],js.as_posix(),nbt.as_posix(),join(r["items"]),why,protected[name]])
        else:
            source = sources[name][0]
            steps = source["scenes"][0]["steps"]
            editable.append([name, titles[0], "旧" if original else "新", len(steps),len(source["items"]),
                             join(s["type"] for s in steps),js.as_posix(),nbt.as_posix()])
        register.append([name,*titles,"旧" if original else "新",join(r["items"]),js.as_posix(),nbt.as_posix(),
                         prefix,len(labels)-1,r["ticks"],"原始解析为零分段" if original else "可读桥接",
                         status,"不可直接替换","保留源文件" if why else "校验差异后回写",why,
                         join(r["calls"]),sha((ROOT/js).read_bytes()),sha((ROOT/nbt).read_bytes())])
    for d in designs():
        index = f"M-{d['n']:03}"
        name = d["id"]
        if d["n"] == 95:
            name = next(k for k,v in stations_by_id.items() if v["key"]=="ion_thruster")
        active = stations_by_id.get(name)
        actual = [k for k,v in records.items() if d["machine"] in v["items"]]
        mapping.append([index,d["extra"],STAGES[d["stage"]-1],d["op"],d["cn"],d["machine"],join(d["parts"]),
                        name,join(actual),join(d["reuse"]),join(d["quests"]),d["line"],
                        join(active["primary"]) if active else "", join(active["references"]) if active else ""])
        for shot in d["shots"]:
            shots.append([index,d["extra"],name,shot["key"],shot["action"],shot["camera"]])
    head = "场景ID 中文名 英文名 来源 绑定物品 脚本 结构 字幕键前缀 正文条数 时长刻 官方读取 维护方式 官方JS直接往返 变更接收 限制 运行调用 脚本SHA256 结构SHA256"
    table(dst/"兼容性矩阵.tsv",head,register)
    table(dst/"旧教程迁移清单.tsv",head,[r for r in register if r[3]=="旧"])
    table(dst/"可编辑场景.tsv","场景ID 中文名 来源 步数 入口数 编辑器步骤 脚本 结构",editable)
    table(dst/"保留原实现.tsv","场景ID 中文名 脚本 结构 入口 原因 检测结果",no)
    table(dst/"双语字幕.tsv","场景ID 序号 字幕键 中文 英文",words)
    table(dst/"设计覆盖.tsv","编号 追加用途 阶段 处理 设备 主物品 组成与共用入口 交付场景 同物品脚本 规格复用项 任务ID 规格行号 本镜配方 引用及下游",mapping)
    table(dst/"分镜索引.tsv","编号 追加用途 场景ID 镜号 规格动作 规格机位",shots)
    print(len(register),"scenes,",len(editable),"editable,",len(no),"protected,",len(words),"translations")


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--out", required=True, type=Path)
    a = p.parse_args()
    if a.out.exists():
        p.error("Choose an empty new path")
    inventory(a.out)
