// Evidence and catalog: external audit_mmp_cleanup_20261205/audit.json.
// Functional disablement only; Chemical registry entries are retained for save compatibility.
;(() => {
    var items = [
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
    var chemicals = [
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
            items.push('moremekanismprocessing:' + prefix + material)
        });
        ['dirty_', 'clean_'].forEach(prefix => {
            chemicals.push('moremekanismprocessing:' + prefix + material)
        })
    })
    var extraReferences = new RegExp('"(?:moremekanismprocessing:(?:crystal|shard|clump|dirty_dust|dirty|clean)_|c:(?:crystals|shards|clumps|dirty_dusts)/)(?:' + extraMaterials.join('|') + ')"')
    var chain = /^moremekanismprocessing:processing\/(azure_silver|bort|crimson_iron|dilithium|electrotine|green_sapphire|antimony|bismuth|niter|palladium|thorium)\//
    var references = /moremekanismprocessing:(?:[^"\s]*_)?(?:azure_silver|bort|crimson_iron|dilithium|electrotine|green_sapphire|antimony|bismuth|niter|palladium|thorium)(?:_ingot|_nugget)?(?=["\s]|$)|c:(?:[^"\s]*\/)(?:azure_silver|bort|crimson_iron|dilithium|electrotine|green_sapphire)(?=["\s]|$)/
    ServerEvents.recipes(event => {
        var removed = 0
        event.forEachRecipe({}, recipe => {
            if (String(recipe.id).startsWith('moremekanismprocessing:') && (chain.test(String(recipe.id)) || references.test(String(recipe.json)) || extraReferences.test(String(recipe.json)))) {
                console.info('[mmp_cleanup] remove=' + recipe.id)
                recipe.remove()
                removed++
            }
        })
        console.info('[mmp_cleanup] supplemental_removed=' + removed)
    })
    ServerEvents.tags('item', event => {
        items.forEach(id => event.removeAllTagsFrom(id))
    })
    ServerEvents.tags('mekanism:chemical', event => {
        chemicals.forEach(id => event.removeAllTagsFrom(id))
    })
})()
