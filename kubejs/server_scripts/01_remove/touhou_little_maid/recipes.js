// Retires every Touhou Little Maid altar recipe. Their outputs are rebuilt as
// vanilla workbench recipes in 03_recipes/minecraft/crafting_shaped.js + crafting_shapeless.js, where the
// hidden Power-attachment cost is paid with physical P-point items instead.
// New-maid acquisition stays on the Primogem Craft bridge; note that the
// lightning-bolt altar recipe cannot be rebuilt on a workbench (entity output).
if (Platform.isLoaded('touhou_little_maid')) {
    ServerEvents.recipes(event => {
        event.remove({ type: 'touhou_little_maid:altar_recipe_serializers' })
    })
}
