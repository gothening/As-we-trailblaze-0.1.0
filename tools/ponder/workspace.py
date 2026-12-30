"""Prepare an isolated authoring pack for Ponderer's official from_ponderjs importer.

These JS files are inert comment-only bridge carriers. Never overlay this tree
on a playable instance. Use a fresh installation or a throwaway profile.
"""
from __future__ import annotations
import argparse
from pathlib import Path
from spec import HERE, ROOT
from legacy import dictionaries, model, old, Unsupported
from editor import diff, incorporate
from build import row, sha
from emit import bridge, compact, decode, paths
from structures import dump
from stations import stations


def catalog(edits=HERE/"edits"):
    language = dictionaries()
    blocked = {}
    sources = {}
    for name, record in sorted(old().items()):
        try:
            data = model(record, language)
        except Unsupported as ex:
            blocked[name] = str(ex)
            continue
        sources[name] = (data, (ROOT/paths(name)[1]).read_bytes(), True)
    for station in stations():
        film, data = row(station, edits)
        name = data["id"]
        if name in sources or name in blocked:
            raise ValueError("Duplicate scene "+name)
        sources[name] = (data, dump(film.b.nbt()), False)
    slugs = [name.replace("/", "_") for name in sources]
    if len(set(slugs)) != len(slugs):
        raise ValueError("Ponderer would flatten multiple paths to the same export filename.")
    return sources, blocked


def write(folder, edits=HERE/"edits", only=None):
    if folder.exists():
        raise FileExistsError("Use a fresh, separate destination")
    sources, blocked = catalog(edits)
    if only:
        if only not in sources:
            raise ValueError(blocked.get(only, "Unknown scene "+only))
        sources = {only:sources[only]}
    folder.mkdir(parents=True)
    manifest = ["scene_id\tkind\titems\tsteps\tsource_sha256\tnbt_sha256"]
    for name,(data,structure,legacy) in sources.items():
        js, nbt, _ = paths(name)
        for p in [js,nbt]:
            (folder/p).parent.mkdir(parents=True,exist_ok=True)
        payload = "// EDITOR ONLY - import this bridge in a disposable authoring profile.\n"+bridge(data)
        (folder/js).write_bytes(payload.encode())
        (folder/nbt).write_bytes(structure)
        check = decode(folder/js)
        patch = diff(data, check, legacy)
        if patch["changes"] or incorporate(data,patch,legacy)!=data:
            raise ValueError("Authoring round trip failed in "+name)
        manifest.append("\t".join([name,"original" if legacy else "machine",",".join(data["items"]),
                                   str(len(data["scenes"][0]["steps"])),sha(compact(data).encode()),sha(structure)]))
    (folder/"authoring.tsv").write_bytes(("\n".join(manifest)+"\n").encode())
    (folder/"仅供独立编辑副本使用.txt").write_bytes((
        "禁止覆盖游玩实例。这里只放可导入的注释和结构，不注册教程。\n"
        "在空白编辑副本中使用 /ponderer convert from_ponderjs all，随后检查编辑器清单。\n"
        "导出后立即移出 *.ponderer.js，用项目 tools/ponder/editor.py 审核并回写。\n"
        "请先阅读项目 docs/ponder 中的维护流程。\n").encode())
    print(len(sources), "authoring copies.", len(blocked), "protected runtime-only scenes.")


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out",type=Path,required=True)
    parser.add_argument("--edits",type=Path,default=HERE/"edits")
    parser.add_argument("--id",help="one complete scene id")
    args=parser.parse_args()
    write(args.out,args.edits,args.id)
