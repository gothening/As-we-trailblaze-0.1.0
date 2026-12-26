// Removals from the 2026-09-17 Oritech alloy audit.
// Keep these targeted by recipe ID so unrelated Oritech and mod recipes stay intact.

const oritechDirectSteelRecipeIds = [
  'oritech:foundry/alloy/steel',
  'oritech:crafting/alloy/steel',
  'oritech:compat/enderio/alloy/steel',
  'oritech:mixing/compat/create/steel'
]

const oritechHighRiskAlloyRecipeIds = [
  'oritech:foundry/alloy/compat/create/brass',
  'oritech:foundry/alloy/compat/mekanism/atomic_alloy',
  'oritech:foundry/alloy/compat/mekanism/reinforced_alloy'
]

ServerEvents.recipes(event => {
  const recipeIdsToRemove = oritechDirectSteelRecipeIds.concat(
    oritechHighRiskAlloyRecipeIds
  )

  for (const id of recipeIdsToRemove) {
    event.remove({ id: id })
  }
})

ServerEvents.recipes(event => {
    const removedIds = [
    'oritech:centrifuge/fluid/biofuel',
    'oritech:/mekanism_generated/plastic_sheet_from_smelting_polymer_resin',
    'oritech:plastic_sheet_from_smelting_polymer_resin',
    'oritech:plastic_sheet_from_blasting_polymer_resin',
    ]
    for (const id of removedIds) {
        event.remove({ id: id })
    }
})
