Hey, Listen! - characters

A character is a folder in here. An expression is an image inside it.

  characters/
    herald/
      neutral.png      <- required
      happy.png
      worried.png
      happy_talk.png   <- optional: the mouth-open frame
      character.json   <- optional

A step refers to one as "herald/worried". If that expression is missing the mod
falls back to neutral, then to no portrait at all. A missing image never stops a
tutorial.

If <expression>_talk.png exists it alternates with the base image while the text
types out, then rests on the closed mouth. Two files per expression and the
character is alive.

Formats: png, jpg, jpeg, bmp, tga.
Portraits want PNG. JPEG has no alpha channel, so a JPEG portrait draws with an
opaque rectangle behind it. JPEG is fine for full-screen plates and screenshots.

character.json is optional and only carries what a filename cannot:

  {
    "display_name": "The Herald",
    "name_colour": "#B9924A",
    "blip": "minecraft:block.note_block.bell",
    "blip_pitch": 1.4,
    "scale": 1.0,
    "pivot_y": 0
  }

Run /heylisten characters in game to see what was found and what was wrong with it.
