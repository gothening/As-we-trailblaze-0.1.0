"""Compare the release to its editable source and both simulated GUI sizes.

Run only on a trusted checkout. trace.js executes the local Ponder scripts.
The optional backup and in-game reports give stronger release checks.
"""
from __future__ import annotations

import argparse
from collections import Counter
import json
from pathlib import Path
from zipfile import ZipFile

from build import LOCALES, external_asset, generate, row, sha
from editor import diff, incorporate
from emit import decode, langmap, paths
from legacy import dictionaries, recorded
from spec import ASSETS, ROOT, SCRIPTS, designs
from stations import stations
from structures import load, positions
from workspace import catalog


def require(valid, problem):
    if not valid:
        raise ValueError(problem)


def original_files(archive, language):
    with ZipFile(archive) as z:
        require(z.testzip() is None, "Damaged originals archive")
        originals = {}
        for line in z.read("SHA256SUMS").decode().splitlines():
            value, path = line.split("  ", 1)
            p = Path(path)
            require(not p.is_absolute() and ".." not in p.parts and p not in originals, path)
            data = z.read(path)
            require(sha(data) == value, "Backup checksum mismatch " + path)
            originals[p] = value
            if p in map(external_asset, LOCALES):
                now = language[p.stem]
                for key, before in json.loads(data).items():
                    require(now[key].replace("%%", "%") == before.replace("%%", "%"), key)
            else:
                require(sha((ROOT / p).read_bytes()) == value, "Protected file changed " + path)
        require(len(originals) == 137, "Expected the cz_dev pre-migration backup")
        return originals


def trace(width, height):
    records = recorded(ROOT, width, height)
    table = {v["id"]: v for v in records}
    require(len(table) == len(records), "Duplicate scene ID")
    return table


def verify_game(report, bindings, language):
    results = [line.split("\t") for line in report.read_text("utf-8-sig").splitlines()]
    require(all(a[0] != "FAIL" for a in results), "QA failure in " + str(report))
    completed = {(a[1], a[2]) for a in results if a[0] == "TICK" and a[1] == a[3]
                 and int(a[4]) == int(a[5]) > 0 and a[6] == "true"}
    require(not bindings - completed, f"Missing end ticks {list(bindings-completed)[:3]}")
    read = {a[1]: a[2] for a in results if a[0] == "TEXT"}
    for k, v in language.items():
        require(read.get(k) == v.replace("%%", "%").replace("\n", " "), f"Rendered text mismatch {k}")


def check(baseline=None, runtime=None, kit=None, game=None):
    files, binary = generate(baseline=baseline)
    for p, data in files.items():
        require((ROOT / p).read_bytes() == data, "Stale or edited build file " + str(p))
    require(len(files) == 281 and len(binary) == 139, "Unexpected delivery scope")
    if runtime:
        with ZipFile(runtime) as z:
            require(z.testzip() is None and len(z.namelist()) == len(files), "Runtime package")
            for p, b in files.items():
                require(z.read(p.as_posix()) == b, "Package differs " + str(p))
    language = dictionaries()
    if baseline:
        original_files(baseline, language)
    all_rows = list(stations())
    design = {d["id"]: d for d in all_rows}
    require(len(designs()) == 151 and len(design) == len(all_rows) == 139, "Design scope")
    require(Counter(d["stage"] for d in all_rows) == {1:28,2:41,3:45,4:25}, "Stage count")
    main = trace(540, 340)
    narrow = trace(340, 245)
    require(main.keys() == narrow.keys() and len(main) == 201, "Runtime registration mismatch")
    keys, bindings = set(), set()
    for name, r in main.items():
        js, nbt, base = paths(name)
        require(r["file"] == js.as_posix() and r["nbt"] == name, "Path mismatch " + name)
        require(r["items"] and len(set(r["items"])) == len(r["items"]), name)
        bindings.update((name, item) for item in r["items"])
        keys.update([base+"header", *r["captions"]])
        for field in ("items", "file", "ticks", "captions", "nbt"):
            require(r[field] == narrow[name][field], "Viewport changes " + name + " " + field)
        data = load(ROOT / nbt)
        cells = positions(data)
        require(len(cells) == len(data["blocks"]), "Repeated block position " + name)
        for p in cells:
            require(all(0 <= x < bound for x, bound in zip(p, data["size"])), name+" "+str(p))
        if name not in design:
            continue
        d = design[name]
        film, expected = row(d)
        source = decode(ROOT / js)
        require(source == expected and source["items"] == d["items"] == r["items"], "Bridge " + name)
        time = r["ticks"]
        lo, hi = (440, 700) if d["extra"] else (700, 1000)
        require(lo <= time <= hi, f"{name} outside duration range ({time})")
        require(len(r["captions"]) == (3 if d["extra"] else 4), "Shot count " + name)
        for key, pair in langmap(source).items():
            for locale in LOCALES:
                require(language[locale][key] == pair[locale].replace("%", "%%"), key)
    require(len(bindings) == 436, "Expected 436 per-item scene registrations")
    for locale in LOCALES:
        require(keys == set(language[locale]), locale + " orphaned or missing language keys")
        if game and locale in game:
            verify_game(game[locale], bindings, language[locale])
    sources, protected = catalog()
    require(len(sources) == 186 and len(protected) == 15, "Unexpected editability change")
    require(set(sources) | set(protected) == set(main), "Missing migration records")
    if kit:
        for name, (scene, structure, original) in sources.items():
            js, nbt, _ = paths(name)
            incoming = decode(kit / js)
            patch = diff(scene, incoming, original)
            require(not patch["changes"] and incorporate(scene, patch, original) == scene, name)
            require((kit / nbt).read_bytes() == structure, "Authoring structure " + name)
    print(f"OK: {len(main)} scenes, {len(bindings)} bindings, {len(keys)} keys per language, "
          f"{len(sources)} editable, {len(protected)} original only, {len(files)} package files.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for option in ("baseline","runtime","kit","zh_cn","en_us"):
        parser.add_argument("--"+option, type=Path)
    args = parser.parse_args()
    check(args.baseline, args.runtime, args.kit, {k:vars(args)[k] for k in LOCALES if vars(args)[k]})
