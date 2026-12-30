"""Stage the incremental files and a reviewable diff. No in-place installs."""
from __future__ import annotations
import argparse
import difflib
import hashlib
import json
from pathlib import Path
import shutil
import zipfile

from emit import compact, decode, langmap, paths, script, unique
from spec import ROOT, HERE, SCRIPTS, ASSETS
from stations import stations
from structures import dump, positions
from timeline import Film

LOCALES = ("zh_cn","en_us")
EVIDENCE = ROOT / "交付/Ponder"
BACKUP = EVIDENCE / "originals-727ef1a.zip"


def sha(data):
    return hashlib.sha256(data).hexdigest()


def external_asset(language):
    return ASSETS/"lang"/(language+".json")


def old_lang(language, baseline=None):
    name = external_asset(language)
    if baseline:
        with zipfile.ZipFile(baseline) as z:
            return z.read(name.as_posix())
    return (ROOT/name).read_bytes()


def update_lang(raw, translations, language):
    src = raw.decode("utf-8")
    current = json.loads(src, object_pairs_hook=unique)
    # Regeneration keeps hand-written keys, the order, and the original file's line endings.
    lines = src.splitlines(keepends=True)
    closing = lines.pop()
    if closing.strip() != "}":
        raise ValueError("Expected multi-line locale object")
    prefix = "trailblazer.ponder.machines/"
    owned = {k for k in current if k.startswith(prefix)}
    if owned - translations.keys():
        raise ValueError("Unknown existing machine keys: "+str(owned - translations.keys()))
    if owned:
        if not all(any(x.startswith('  '+compact(k)+': ') for x in lines[-len(owned):]) for k in owned):
            raise ValueError("Found hand-edited locale layout. Preserve it by choosing a baseline archive.")
        lines = lines[:-len(owned)]
    # I18n.get and translatable components both interpret percent signs. Preserve
    # the displayed value of the one legacy key with an unescaped percent sign.
    legacy = "trailblazer.ponder.draconicevolution/reactor_control.text_10"
    if legacy in current and "99%" in current[legacy] and "99%%" not in current[legacy]:
        old = current[legacy]
        current[legacy] = old.replace("99%", "99%%")
        lines = [line.replace(compact(old), compact(current[legacy])) if compact(legacy) in line else line
                 for line in lines]
    eol = "\r\n" if "\r\n" in src else "\n"
    head = "".join(lines).rstrip().removesuffix(",")
    add = [compact(k)+": "+compact(pair[language].replace("%", "%%")) for k,pair in translations.items()]
    result = head + ","+eol+"  " + (","+eol+"  ").join(add) + eol + closing
    check = json.loads(result, object_pairs_hook=unique)
    if any(check.get(k)!=v for k,v in current.items() if k not in owned):
        raise ValueError("Existing language entry changed")
    return result.encode()


def base_scene(d):
    film = Film(d)
    scene = film.build()
    return film, scene


def row(d, edits=HERE/"edits"):
    film, scene = base_scene(d)
    patch = edits/(d["key"]+".json")
    if patch.exists():
        from editor import incorporate
        scene = incorporate(scene, json.loads(patch.read_text("utf-8"),object_pairs_hook=unique))
        film.b.scale = scene["scenes"][0]["steps"][0]["scale"]
    return film,scene


def generate(edits=HERE/"edits", baseline=None):
    files, translations, binary = {}, {}, {}
    helper = "01_awt_machines.js"
    files[SCRIPTS/helper] = (HERE/helper).read_text("utf-8").encode()
    for i,d in enumerate(stations()):
        film, scene = row(d, edits)
        js, nbt, _ = paths(scene["id"])
        if js in files or nbt in files:
            raise ValueError("Duplicate scene "+str(js))
        data = film.b.nbt()
        files[js] = script(d,scene,film.b,i).encode()
        files[nbt] = dump(data)
        binary[nbt] = data
        for key,pair in langmap(scene).items():
            if key in translations:
                raise ValueError("Duplicate caption "+key)
            translations[key] = pair
    for lang in LOCALES:
        files[external_asset(lang)] = update_lang(old_lang(lang,baseline),translations,lang)
    return files,binary


def overview(files, binary, baseline=None):
    paths = ["file\tlines_or_blocks\tbytes\tsha256"]
    diff,nbts = [], []
    for p,v in files.items():
        name = p.as_posix()
        if p in binary:
            structure = binary[p]
            count = len(structure["blocks"])
            nbts.append(name+" | size "+compact(structure["size"]))
            for i,(pos,(block,tag)) in enumerate(positions(structure).items()):
                nbts.append(f"{i+1:04d} {compact(pos)} {compact(block)}"+(" "+compact(tag) if tag else ""))
        else:
            text = v.decode().splitlines()
            prev = old_lang(p.stem,baseline).decode().splitlines() if p.suffix==".json" else []
            count = len(text)
            diff.extend(difflib.unified_diff(prev,text,"a/"+name if prev else "/dev/null","b/"+name,lineterm=""))
        paths.append("\t".join([name,str(count),str(len(v)),sha(v)]))
    return {"paths.tsv":paths, "changes.diff":diff, "structures.txt":nbts}


def stage(out, edits=HERE/"edits", baseline=None, review=None):
    if out.exists() or (review and review.exists()):
        raise FileExistsError("Use new, separate staging and review paths")
    files,binary = generate(edits,baseline)
    out.mkdir(parents=True)
    for p,value in files.items():
        (out/p).parent.mkdir(parents=True,exist_ok=True)
        (out/p).write_bytes(value)
    if review:
        review.mkdir(parents=True)
        for name,lines in overview(files,binary,baseline).items():
            (review/name).write_text("\n".join(lines)+"\n",encoding="utf-8",newline="\n")
    print(len(binary),"scenes /",len(files),"files /",sum(len(v)for v in files.values()),"bytes")


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out",type=Path,required=True,help="new directory for incremental contents")
    parser.add_argument("--review",type=Path,help="new directory for the manifest, line diff and structure dump")
    parser.add_argument("--baseline",type=Path,help="explicit originals archive for the language files")
    parser.add_argument("--edits",type=Path,default=HERE/"edits")
    args=parser.parse_args()
    stage(args.out,args.edits,args.baseline,args.review)
