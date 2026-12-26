# Agricultural Resource Unification (ARU)

Data for the Gothening modpack's agricultural resource mapping.

## Files

- `resource_map.json` - one entry per ARU resource.
- `aliases.json` - candidate aliases used only for auditing.
- `blacklist.json` - namespaces/items that must never enter strict unification.
- `kubejs/server_scripts/agricultural_unification/` - KubeJS runtime scripts.

## Workflow

1. Add a new agriculture mod.
2. Put confirmed items in `auto`, uncertain candidates in `review`, false positives in `ignore` or blacklist.
3. Start the game or run `/reload`; the KubeJS scripts create tags and write the report.
4. Move confirmed candidates from `review` to `auto` only after in-game verification.

Same item path across different mods (for example `gan_delight_reborn:flour` and
`kaleidoscope_cookery:flour`) is treated as a high-priority equivalence signal.
Resources with `"same_path_auto": true` auto-add every matching agriculture-mod
item with the same path at load time. `flour`, `dough`, `sugar`, `salt`,
`cream`, and `butter` currently use this rule.

## Phase 2 resources

Add after phase 1 is verified in game:

`starch`, `molasses`, `yogurt`, `coffee_beans`, `ground_coffee`, `tea_leaves`, `fermented_food`, `animal_fat`, `vegetable_oil`.

## Tomato canonical PoC

- Canonical: `flavor_immersed_daily:tomato`
- Aliases: `kaleidoscope_cookery:tomato`
- Alias crop loot, chest loot, recipes, item entity drops, and old inventory items are redirected to the canonical item.
- Alias items are hidden from JEI/EMI and creative search; their registry objects remain registered.

## Generic ARU engine

The runtime engine is resource-agnostic:

- `canonical_items/*.json` - canonical/alias/seed/tag definitions
- `alias_items/*.json` - alias lifecycle state
- `recipe_unification/*.json` - recipe removal and re-add rules
- `crop_drop_unification/*.json` - loot source audit
- `display_unification/*.json` - JEI/EMI/creative hiding
- `removal_candidates/*.json` - removal risk classification

Adding a new agricultural resource only requires adding the matching JSON files;
no Tomato-specific JavaScript is needed.
