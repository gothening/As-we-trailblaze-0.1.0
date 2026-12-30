"""Create optional control scenes in an EMPTY folder. Never installed in the pack."""
from pathlib import Path
import argparse

from spec import SCRIPTS, ASSETS
from structures import assemble, dump
from emit import js

TANK = "mekanism:basic_fluid_tank"


def create(out):
    out.mkdir(parents=True, exist_ok=False)
    for shell in (False,True):
        key = "diagnostics/" + ("shell" if shell else "empty")
        cells = {(x,0,z):({"Name":"minecraft:smooth_quartz"},None) for x in range(7)for z in range(7)}
        cells[3,0,5] = ({"Name":"minecraft:red_concrete"},None)
        cells[5,0,3] = ({"Name":"minecraft:blue_concrete"},None)
        cells[1,1,3] = ({"Name":"minecraft:smooth_stone"},None)
        cells[5,1,3] = ({"Name":"minecraft:glass"},None)
        block = {"Name":TANK,"Properties":{"active":"false"}}
        if not shell:
            cells[3,1,3] = block,{"id":TANK}
        nbt = out/ASSETS/"ponder"/(key+".nbt")
        nbt.parent.mkdir(parents=True,exist_ok=True)
        nbt.write_bytes(dump(assemble([7,2,7],cells)))
        script = out/SCRIPTS/(key+".js")
        script.parent.mkdir(parents=True,exist_ok=True)
        display = """    scene.world.createEntity(level => {
      const entity = level.createEntity("minecraft:block_display")
      entity.setPos(3, 1, 3)
      entity.mergeNbt("""+js({"block_state":block})+""")
      return entity
    })
""" if shell else ""
        part = """// TEST ONLY. Do not include this directory in the pack.
Ponder.registry(event => {
  const id = "trailblazer:"""+key+""""
  event.create(["mekanism:basic_fluid_tank"]).scene(id, "Tank comparison / """+key+"""", id, (scene, util) => {
    scene.configureBasePlate(0, 0, 7)
    scene.scaleSceneView(1.1)
    scene.showBasePlate()
    scene.world.showSection([1, 1, 3, 5, 1, 3], Facing.DOWN)
"""+display+"""    scene.rotateCameraY(35)
    scene.idle(100)
    scene.addKeyframe()
    scene.rotateCameraY(-35)
    scene.idle(95)
    scene.addKeyframe()
    scene.rotateCameraY(-70)
    scene.idle(95)
    scene.rotateCameraY(105)
    scene.idle(75)
    scene.markAsFinished()
  })
})
"""
        script.write_text(part, encoding="utf-8", newline="\n")


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("out", type=Path)
    create(parser.parse_args().out)
