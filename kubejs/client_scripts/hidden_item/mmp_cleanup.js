// JEI 19.44 Internal.getOptionalJeiRuntime and Mekanism 10.7 TYPE_CHEMICAL.
// Removes viewer ingredients; does not unregister Chemicals.
;(() => {
    var removedItems = [
    "moremekanismprocessing:antimony_ingot",
    "moremekanismprocessing:antimony_nugget",
    "moremekanismprocessing:azure_silver_ingot",
    "moremekanismprocessing:azure_silver_nugget",
    "moremekanismprocessing:bismuth_ingot",
    "moremekanismprocessing:bismuth_nugget",
    "moremekanismprocessing:clump_antimony",
    "moremekanismprocessing:clump_azure_silver",
    "moremekanismprocessing:clump_bismuth",
    "moremekanismprocessing:clump_bort",
    "moremekanismprocessing:clump_crimson_iron",
    "moremekanismprocessing:clump_dilithium",
    "moremekanismprocessing:clump_electrotine",
    "moremekanismprocessing:clump_green_sapphire",
    "moremekanismprocessing:clump_niter",
    "moremekanismprocessing:clump_palladium",
    "moremekanismprocessing:clump_thorium",
    "moremekanismprocessing:crimson_iron_ingot",
    "moremekanismprocessing:crimson_iron_nugget",
    "moremekanismprocessing:crystal_antimony",
    "moremekanismprocessing:crystal_azure_silver",
    "moremekanismprocessing:crystal_bismuth",
    "moremekanismprocessing:crystal_bort",
    "moremekanismprocessing:crystal_crimson_iron",
    "moremekanismprocessing:crystal_dilithium",
    "moremekanismprocessing:crystal_electrotine",
    "moremekanismprocessing:crystal_green_sapphire",
    "moremekanismprocessing:crystal_niter",
    "moremekanismprocessing:crystal_palladium",
    "moremekanismprocessing:crystal_thorium",
    "moremekanismprocessing:dirty_dust_antimony",
    "moremekanismprocessing:dirty_dust_azure_silver",
    "moremekanismprocessing:dirty_dust_bismuth",
    "moremekanismprocessing:dirty_dust_bort",
    "moremekanismprocessing:dirty_dust_crimson_iron",
    "moremekanismprocessing:dirty_dust_dilithium",
    "moremekanismprocessing:dirty_dust_electrotine",
    "moremekanismprocessing:dirty_dust_green_sapphire",
    "moremekanismprocessing:dirty_dust_niter",
    "moremekanismprocessing:dirty_dust_palladium",
    "moremekanismprocessing:dirty_dust_thorium",
    "moremekanismprocessing:dust_antimony",
    "moremekanismprocessing:dust_azure_silver",
    "moremekanismprocessing:dust_bismuth",
    "moremekanismprocessing:dust_bort",
    "moremekanismprocessing:dust_crimson_iron",
    "moremekanismprocessing:dust_dilithium",
    "moremekanismprocessing:dust_electrotine",
    "moremekanismprocessing:dust_green_sapphire",
    "moremekanismprocessing:dust_niter",
    "moremekanismprocessing:dust_palladium",
    "moremekanismprocessing:dust_thorium",
    "moremekanismprocessing:gem_bort",
    "moremekanismprocessing:gem_dilithium",
    "moremekanismprocessing:gem_green_sapphire",
    "moremekanismprocessing:gem_niter",
    "moremekanismprocessing:palladium_ingot",
    "moremekanismprocessing:palladium_nugget",
    "moremekanismprocessing:shard_antimony",
    "moremekanismprocessing:shard_azure_silver",
    "moremekanismprocessing:shard_bismuth",
    "moremekanismprocessing:shard_bort",
    "moremekanismprocessing:shard_crimson_iron",
    "moremekanismprocessing:shard_dilithium",
    "moremekanismprocessing:shard_electrotine",
    "moremekanismprocessing:shard_green_sapphire",
    "moremekanismprocessing:shard_niter",
    "moremekanismprocessing:shard_palladium",
    "moremekanismprocessing:shard_thorium",
    "moremekanismprocessing:thorium_ingot",
    "moremekanismprocessing:thorium_nugget"
]
    var removedChemicals = [
    "moremekanismprocessing:dirty_azure_silver",
    "moremekanismprocessing:clean_azure_silver",
    "moremekanismprocessing:dirty_bort",
    "moremekanismprocessing:clean_bort",
    "moremekanismprocessing:dirty_crimson_iron",
    "moremekanismprocessing:clean_crimson_iron",
    "moremekanismprocessing:dirty_dilithium",
    "moremekanismprocessing:clean_dilithium",
    "moremekanismprocessing:dirty_electrotine",
    "moremekanismprocessing:clean_electrotine",
    "moremekanismprocessing:dirty_green_sapphire",
    "moremekanismprocessing:clean_green_sapphire",
    "moremekanismprocessing:dirty_antimony",
    "moremekanismprocessing:clean_antimony",
    "moremekanismprocessing:dirty_bismuth",
    "moremekanismprocessing:clean_bismuth",
    "moremekanismprocessing:dirty_niter",
    "moremekanismprocessing:clean_niter",
    "moremekanismprocessing:dirty_palladium",
    "moremekanismprocessing:clean_palladium",
    "moremekanismprocessing:dirty_thorium",
    "moremekanismprocessing:clean_thorium"
]
    var extraMaterials = ['amethyst', 'peridot', 'sapphire', 'quartz', 'lapis', 'diamond', 'redstone', 'emerald', 'coal']
    extraMaterials.forEach(material => {
        ['crystal_', 'clump_', 'shard_', 'dirty_dust_'].forEach(prefix => {
            removedItems.push('moremekanismprocessing:' + prefix + material)
        });
        ['dirty_', 'clean_'].forEach(prefix => {
            removedChemicals.push('moremekanismprocessing:' + prefix + material)
        })
    })
    RecipeViewerEvents.removeEntriesCompletely('item', event => {
        removedItems.forEach(id => event.remove(id))
    })
    var Internal = Java.loadClass('mezz.jei.common.Internal')
    var MekanismJEI = Java.loadClass('mekanism.client.recipe_viewer.jei.MekanismJEI')
    var ArrayList = Java.loadClass('java.util.ArrayList')
    var jeiCleanupDone = false
    var jeiCleanupDeadline = 0
    ClientEvents.loggedIn(() => {
        if (jeiCleanupDone) return
        jeiCleanupDeadline = Date.now() + 20000
    })
    ClientEvents.tick(() => {
        if (jeiCleanupDone || Date.now() > jeiCleanupDeadline) return
        var optional = Internal.getOptionalJeiRuntime()
        if (!optional.isPresent()) return
        jeiCleanupDone = true
        var runtime = optional.get()
        var manager = runtime.getIngredientManager()
        var type = MekanismJEI.TYPE_CHEMICAL
        var removed = new ArrayList()
        manager.getAllIngredients(type).forEach(stack => {
            if (removedChemicals.indexOf(String(stack.getTypeRegistryName())) >= 0) removed.add(stack)
        })
        manager.removeIngredientsAtRuntime(type, removed)
        console.info('[mmp_cleanup] jei_chemicals_removed=' + removed.size())
    })
})()
