// Re:Avaritia 1.4.1 ships an incorrect KubeJS schema for avaritia:extreme_smithing.
// Its serializer uses Ingredient for template/base/addition, but the schema declares ItemStack.
// This override makes KubeJS parse those recipes without falling back to vanilla.
const $RecipeSchema = Java.loadClass("dev.latvian.mods.kubejs.recipe.schema.RecipeSchema");
const $IngredientComponent = Java.loadClass("dev.latvian.mods.kubejs.recipe.component.IngredientComponent");
const $ItemStackComponent = Java.loadClass("dev.latvian.mods.kubejs.recipe.component.ItemStackComponent");

ServerEvents.recipeSchemaRegistry(event => {
	event.namespace("avaritia").register("extreme_smithing", new $RecipeSchema(
		$ItemStackComponent.ITEM_STACK.outputKey("result"),
		$IngredientComponent.INGREDIENT.inputKey("template"),
		$IngredientComponent.INGREDIENT.inputKey("base"),
		$IngredientComponent.INGREDIENT.inputKey("addition")
	));
});
