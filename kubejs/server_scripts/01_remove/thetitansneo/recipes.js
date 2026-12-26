// TheTitansNeo 1.0.8: Harcadium armor / sword / bow crafting recipes removed on request.
// Targeted by recipe ID so the items stay registered and unrelated recipes are untouched.

const titansNeoHarcadiumRecipeIds = [
  'thetitansneo:harcadium_helmet',
  'thetitansneo:harcadium_chestplate',
  'thetitansneo:harcadium_leggings',
  'thetitansneo:harcadium_boots',
  'thetitansneo:harcadium_sword',
  'thetitansneo:harcadium_bow'
]

// Adminium / Void gear: match by item id only, so custom_data / SolsRelicData is ignored.
const titansNeoGearWithoutRecipes = [
  'thetitansneo:adminium_helmet',
  'thetitansneo:adminium_chestplate',
  'thetitansneo:adminium_leggings',
  'thetitansneo:adminium_boots',
  'thetitansneo:adminium_sword',
  'thetitansneo:adminium_axe',
  'thetitansneo:adminium_pickaxe',
  'thetitansneo:adminium_shovel',
  'thetitansneo:adminium_hoe',
  'thetitansneo:void_helmet',
  'thetitansneo:void_chestplate',
  'thetitansneo:void_leggings',
  'thetitansneo:void_boots',
  'thetitansneo:void_sword',
  'thetitansneo:void_axe',
  'thetitansneo:void_pickaxe',
  'thetitansneo:void_shovel',
  'thetitansneo:void_hoe'
]

ServerEvents.recipes(event => {
  for (const id of titansNeoHarcadiumRecipeIds) {
    event.remove({ id: id })
  }
  for (const output of titansNeoGearWithoutRecipes) {
    event.remove({ output: output })
  }
})
