/*
 * Gothening Universal Dye — cross-color dyeing + interaction-compatible
 *
 * Design (see task brief):
 *   1) Dye Family model: a "family" is a set of blocks that share the same
 *      color-series stem (e.g. minecraft:wool) AND an identical block-state
 *      signature (same properties / value domains). Members are keyed by their
 *      DyeColor token (white/red/...). Any member can be converted to any other
 *      member by a dye of the target color — not just white->color.
 *   2) Coverage: families are auto-discovered from the full block registry by
 *      ID color-token normalization + state-signature clustering, validated by
 *      recipe seeding, convention tags, or a broad variant count. No hard-coded
 *      white-list of block types.
 *   3) Right-click: KubeJS BlockEvents.rightClicked maps to NeoForge
 *      PlayerInteractEvent.RightClickBlock, which is posted in
 *      ServerPlayerGameMode.useItemOn BEFORE BlockState.useItemOn runs, and
 *      event.cancel() applies EventResult.applyCancel(...) to that event
 *      (verified by bytecode inspection). So a held dye + valid family mapping
 *      dyes the block FIRST and cancels the original interaction (sitting,
 *      opening, etc.). No Java bridge required.
 *   4) Interactive blocks are classified A/B/C/D instead of being blanket
 *      excluded. Only category A (plain interactive, no BlockEntity/inventory/
 *      container/multiblock) is auto-dyed; B/C/D are reported and excluded
 *      unless explicitly allow-listed.
 */

// IMPORTANT: wrapped in an IIFE so no top-level declaration leaks into the
// shared KubeJS server-script global scope. KubeJS evaluates every
// server_scripts file in ONE scope, and this pack already declares
// `const $ItemStack` (06_gameplay/minecraft/unbreakable_from_anvil.js) and
// `$ResourceLocation` elsewhere. Without this wrapper KubeJS aborts with
// "TypeError: redeclaration of const $ItemStack" and the whole file — including
// the BlockEvents.rightClicked registration — silently fails to load.
// ---- Cross-script lookup published for bleach.js ---------------------------
// server_scripts 共用同一作用域；global 在 server_scripts 是只读包装，故用顶层 var。
var GotheningDyeLookup = null
;(function () {

var DRY_RUN = false

var LOG_PREFIX = '[Gothening][UniversalDye]'
var DEBUG_LOG_INTERVAL_MS = 5000
var MAX_MAPPING_SAMPLES = 20
var MAX_REASON_SAMPLES = 8
var MAX_CONFLICT_SAMPLES = 10

var BROAD_MIN_VARIANTS = 3

// ---- Manual, data-driven configuration ------------------------------------
// Add confirmed mod families here if auto-detection fails but you know the
// blocks are genuine color variants:
//   MANUAL_FAMILIES['examplemod:chair'] = { signature: '', variants: { red:'examplemod:red_chair', blue:'examplemod:blue_chair' } }
var MANUAL_FAMILIES = {}
// Exclude a whole family stem or a specific block id from auto-detection:
var MANUAL_EXCLUSIONS = []
// Allow specific BlockEntity blocks to be dyed despite having a BlockEntity
// (only if you have verified data compatibility / migration):
var MANUAL_BE_ALLOW = []

var RECIPE_TYPES = [
    'minecraft:crafting_shaped',
    'minecraft:crafting_shapeless',
    'kubejs:shaped',
    'kubejs:shapeless'
]

// Runtime diagnostic focus (blocks). Mirrors the old recipe-level diagnostic.
var DEBUG_BLOCK_IDS = new Set([
    'minecraft:white_wool',
    'minecraft:red_wool',
    'create:cushion',
    'mcwfurnitures:couch'
])

// ---- Dye colors (derived from the registry enum, authoritative) ----------
var $DyeColor = Java.loadClass('net.minecraft.world.item.DyeColor')
// NOTE: Java arrays returned by Enum.values() do NOT expose JS Array methods
// such as .map() in KubeJS/Rhino, so build the list with an explicit loop.
var DYE_COLORS = []
var UD_DYE_VALUES = null
try {
    UD_DYE_VALUES = $DyeColor.values()
} catch (e) {}
if (UD_DYE_VALUES) {
    for (var i = 0; i < UD_DYE_VALUES.length; i++) {
        try {
            DYE_COLORS.push(String(UD_DYE_VALUES[i].getName()))
        } catch (e) {}
    }
}
if (DYE_COLORS.length === 0) {
    // Fallback: canonical 16 DyeColor names (stable since 1.12).
    DYE_COLORS.push(
        'white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray',
        'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black'
    )
}
var COLOR_NAMES_LONGEST_FIRST = DYE_COLORS.slice().sort((a, b) => b.length - a.length)

var BLOCK_INFO_CACHE = new Map()
var LAST_DEBUG_LOGS = new Map()

// Runtime lookups built during afterRecipes.
var FAMILIES = new Map()              // familyKey -> family object
var FAMILY_BY_BLOCK_ID = new Map()    // blockId -> { familyKey, color, variants, source }
var RECIPE_SEEDED_STEMS = new Set()   // stems proven to be dye families by a recipe
var RECIPE_RULE_FALLBACK = new Map()  // blockId|dyeColor -> { id, block } (precise recipe-rule safety net)
var BUILD_STATS = null

var $EntityBlock = Java.loadClass('net.minecraft.world.level.block.EntityBlock')
var $Container = Java.loadClass('net.minecraft.world.Container')
var $DoorBlock = Java.loadClass('net.minecraft.world.level.block.DoorBlock')
var $BedBlock = Java.loadClass('net.minecraft.world.level.block.BedBlock')
var $DoublePlantBlock = Java.loadClass('net.minecraft.world.level.block.DoublePlantBlock')
var $BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
var $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
// 注意：KubeJS 的 server_scripts 共用同一个顶层作用域，
// 这里的常量名不能与其它脚本重复（unbreakable_from_anvil.js 已占用 $ItemStack）
var $UDItemStack = Java.loadClass('net.minecraft.world.item.ItemStack')

// ===========================================================================
// Generic helpers (kept from the previous version — verified correct)
// ===========================================================================
function increment(counter, key) {
    counter[key] = (counter[key] || 0) + 1
}

function addSample(samples, key, value) {
    var list = samples[key]
    if (!list) {
        list = []
        samples[key] = list
    }
    if (list.length < MAX_REASON_SAMPLES) {
        list.push(value)
    }
}

function stackId(stack) {
    return String(stack.id)
}

function normalizeRecipeId(value) {
    if (value === null || value === undefined || typeof value === 'function') {
        return null
    }
    var normalized = String(value)
    return normalized.length === 0 ? null : normalized
}

function recipeId(recipe) {
    var accessor = recipe.id
    var value = typeof accessor === 'function' ? recipe.id() : accessor
    return normalizeRecipeId(value)
}

function objectType(value) {
    try {
        return String(value.getClass().getName())
    } catch (error) {
        return typeof value
    }
}

function addRecipeIdSample(samples, recipe, id) {
    if (samples.length >= 5) {
        return
    }
    var rawId
    var rawType
    try {
        rawId = recipe.id
        rawType = typeof rawId
    } catch (error) {
        rawId = null
        rawType = 'unreadable'
    }
    samples.push({
        objectType: objectType(recipe),
        rawType: rawType,
        rawValue: typeof rawId === 'function' ? '<function>' : (rawId === null || rawId === undefined ? 'null' : String(rawId)),
        normalizedId: id || 'null'
    })
}

function formatRecipeIdSamples(samples) {
    if (samples.length === 0) {
        return 'none'
    }
    return samples.map(sample =>
        'object=' + sample.objectType +
        ', raw=' + sample.rawValue + ' (' + sample.rawType + ')' +
        ', key=' + sample.normalizedId
    ).join(' | ')
}

function truncateText(value, limit) {
    var text = String(value)
    return text.length > limit ? text.substring(0, limit) + '...' : text
}

function errorSummary(error) {
    if (!error) {
        return 'none'
    }
    try {
        return truncateText(String(error) + (error.stack ? ' | stack=' + String(error.stack) : ''), 500)
    } catch (summaryError) {
        return '<unprintable error>'
    }
}

function valueSummary(value) {
    if (value === null) {
        return 'type=null, class=null, string=null, normalized=null'
    }
    if (value === undefined) {
        return 'type=undefined, class=undefined, string=undefined, normalized=null'
    }
    var type = typeof value
    var className = 'unknown'
    try {
        className = String(value.getClass().getName())
    } catch (error) {
        className = '<unavailable: ' + errorSummary(error) + '>'
    }
    var text = '<unprintable>'
    try {
        text = truncateText(String(value), 200)
    } catch (error) {
        text = '<unprintable: ' + errorSummary(error) + '>'
    }
    return 'type=' + type + ', class=' + className + ', string=' + text +
        ', normalized=' + String(normalizeRecipeId(value))
}

function diagnoseRecipeIdAccess(recipe, phase, ordinal) {
    var parts = []
    var recoveredId = null
    try {
        parts.push('recipeTypeof=' + typeof recipe)
    } catch (error) {
        parts.push('recipeTypeof=<error: ' + errorSummary(error) + '>')
    }
    try {
        parts.push('recipeClass=' + String(recipe.getClass().getName()))
    } catch (error) {
        parts.push('recipeClass=<error: ' + errorSummary(error) + '>')
    }
    try {
        parts.push('objectTag=' + Object.prototype.toString.call(recipe))
    } catch (error) {
        parts.push('objectTag=<error: ' + errorSummary(error) + '>')
    }
    try {
        parts.push('recipeString=' + truncateText(String(recipe), 300))
    } catch (error) {
        parts.push('recipeString=<error: ' + errorSummary(error) + '>')
    }
    var accessors = ['id', 'getId', 'getOrCreateId', 'kjs$getOrCreateId']
    var accessorNormalized = null
    var accessorResult = null
    for (var accessor of accessors) {
        var member
        var memberType
        try {
            member = recipe[accessor]
            memberType = typeof member
        } catch (error) {
            parts.push(accessor + '=<property error: ' + errorSummary(error) + '>')
            continue
        }
        parts.push(accessor + 'Typeof=' + memberType)
        if (memberType !== 'function') {
            parts.push(accessor + 'Value={' + valueSummary(member) + '}')
            accessorNormalized = normalizeRecipeId(member)
            if (!recoveredId && accessorNormalized) {
                recoveredId = accessorNormalized
            }
            continue
        }
        try {
            accessorResult = recipe[accessor]()
            parts.push(accessor + '()={' + valueSummary(accessorResult) + '}')
            accessorNormalized = normalizeRecipeId(accessorResult)
            if (!recoveredId && accessorNormalized) {
                recoveredId = accessorNormalized
            }
        } catch (error) {
            parts.push(accessor + '()=<error: ' + errorSummary(error) + '>')
        }
    }
    console.warn(
        LOG_PREFIX + ' ID access diagnostic [' + phase + ' #' + ordinal + ']: ' +
        parts.join('; ') + '; recovered=' + String(recoveredId)
    )
    return recoveredId
}

function hasCustomComponents(stack) {
    try {
        return !stack.getComponentsPatch().isEmpty()
    } catch (error) {
        return true
    }
}

function tagsFor(stack, prefix, colors) {
    var matches = []
    for (var color of colors) {
        if (stack.hasTag(prefix + color)) {
            matches.push(color)
        }
    }
    return matches
}

// Strip a single DyeColor token from an id to obtain the family stem.
function normalizeColorFamily(itemId) {
    var split = itemId.split(':', 2)
    var namespace = split[0]
    var path = split.length > 1 ? split[1] : split[0]

    for (var color of COLOR_NAMES_LONGEST_FIRST) {
        var middleToken = '_' + color + '_'
        if (path === color) {
            path = ''
        } else if (path.startsWith(color + '_')) {
            path = path.substring(color.length + 1)
        } else if (path.endsWith('_' + color)) {
            path = path.substring(0, path.length - color.length - 1)
        } else if (path.includes(middleToken)) {
            path = path.split(middleToken).join('_')
        }
    }
    path = path.replace(/_+/g, '_').replace(/^_+|_+$/g, '')
    return namespace + ':' + path
}

// Extract the single valid color token from an id (prefix/suffix/middle), or null.
function extractColorToken(id) {
    var idx = id.indexOf(':')
    var path = idx >= 0 ? id.substring(idx + 1) : id
    for (var color of COLOR_NAMES_LONGEST_FIRST) {
        if (path === color) return color
        if (path.startsWith(color + '_')) return color
        if (path.endsWith('_' + color)) return color
        if (path.indexOf('_' + color + '_') >= 0) return color
    }
    return null
}

// ---- State-signature helpers (iterator-based, works on raw Java BlockState)
function propertyList(state) {
    var arr = []
    try {
        var it = state.getProperties().iterator()
        while (it.hasNext()) arr.push(it.next())
    } catch (e) {}
    return arr
}

function possibleValueList(property) {
    var arr = []
    try {
        var it = property.getPossibleValues().iterator()
        while (it.hasNext()) arr.push(it.next())
    } catch (e) {}
    return arr
}

function statePropertySignature(state) {
    var signature = []
    for (var property of propertyList(state)) {
        var values = []
        for (var v of possibleValueList(property)) {
            try {
                values.push(String(property.getName(v)))
            } catch (e) {
                values.push(String(v))
            }
        }
        values.sort()
        var cls = ''
        try {
            cls = String(property.getValueClass().getName())
        } catch (e) {}
        var pname = ''
        try {
            pname = String(property.getName())
        } catch (e) {}
        signature.push(pname + ':' + cls + '{' + values.join(',') + '}')
    }
    signature.sort()
    return signature.join('|')
}

function unsafeBlockReason(block, state) {
    if (block instanceof $DoorBlock || block instanceof $BedBlock || block instanceof $DoublePlantBlock) {
        return 'multiBlock'
    }
    if (block instanceof $Container) {
        return 'container'
    }
    if (state.hasBlockEntity() || block instanceof $EntityBlock) {
        return 'blockEntity'
    }
    var multiBlockProperty = false
    for (var property of propertyList(state)) {
        var name = String(property.getName())
        if (name === 'part' || name === 'hinge') {
            multiBlockProperty = true
        }
    }
    if (multiBlockProperty) {
        return 'multiBlock'
    }
    return null
}

function blockInfo(block) {
    var id = String(block.id)
    var info = BLOCK_INFO_CACHE.get(id)
    if (info) {
        return info
    }
    var state = block.defaultBlockState()
    info = {
        id: id,
        family: normalizeColorFamily(id),
        signature: statePropertySignature(state),
        unsafe: unsafeBlockReason(block, state)
    }
    BLOCK_INFO_CACHE.set(id, info)
    return info
}

function ingredientStacks(ingredient) {
    if (typeof ingredient.getStackArray !== 'function') {
        throw new Error('IngredientKJS.getStackArray() is unavailable')
    }
    var stacks = ingredient.getStackArray()
    if (!stacks) {
        throw new Error('IngredientKJS.getStackArray() returned ' + String(stacks))
    }
    return stacks
}

// ===========================================================================
// Dye color detection (priority: DyeColor.getColor, then convention tags)
// ===========================================================================
function rawItemStackOf(item) {
    if (!item) return null
    // In KubeJS, event.item / recipe results are usually the raw
    // net.minecraft.world.item.ItemStack, augmented by ItemStackMixin.
    try {
        if (item instanceof $UDItemStack) return item
    } catch (e) {}
    try {
        if (typeof item.kjs$self === 'function') {
            var s = item.kjs$self()
            if (s) return s
        }
    } catch (e) {}
    try {
        if (typeof item.getItem === 'function') {
            var it = item.getItem()
            if (it) return new $UDItemStack(it, 1)
        }
    } catch (e) {}
    return null
}

// Returns a DyeColor object (authoritative) or null.
function dyeColorOf(item) {
    if (!item || item.isEmpty()) return null
    var raw = rawItemStackOf(item)
    if (raw) {
        try {
            var c = $DyeColor.getColor(raw)
            if (c) return c
        } catch (e) {}
    }
    // Convention tag fallback for mod dyes that register c:dyes/<color>
    // but do not implement DyeItem.
    for (var color of DYE_COLORS) {
        if (item.hasTag('c:dyes/' + color)) {
            return $DyeColor.byName(color, null)
        }
    }
    return null
}

function dyeColorName(color) {
    return color ? String(color.getName()) : null
}

// Color of a (block) ItemStack, used for recipe seeding.
function blockColorOf(stack) {
    if (!stack || stack.isEmpty()) return null
    var raw = rawItemStackOf(stack)
    if (raw) {
        try {
            var c = $DyeColor.getColor(raw)
            if (c) return String(c.getName())
        } catch (e) {}
    }
    for (var color of DYE_COLORS) {
        if (stack.hasTag('c:dyed/' + color)) return color
    }
    return extractColorToken(String(stack.id))
}

function isCustomIngredient(ingredient) {
    try {
        return ingredient.isCustom()
    } catch (error) {
        return true
    }
}

// ===========================================================================
// Recipe scan — seeds proven dye families + keeps skip statistics
// ===========================================================================
function skip(stats, reason, recipeId) {
    increment(stats.skipped, reason)
    addSample(stats.skippedSamples, reason, recipeId)
}

function recipeIdMap(recipeId) {
    var ids = {}
    ids[recipeId] = true
    return ids
}

function analyzeDyeIngredient(ingredient) {
    var stacks = ingredientStacks(ingredient)
    if (!stacks || stacks.length === 0) {
        return { kind: 'unknown' }
    }
    var colors = {}
    var ids = {}
    var sawItem = false
    var sawNonDye = false
    for (var i = 0; i < stacks.length; i++) {
        var stack = stacks[i]
        if (!stack || stack.isEmpty()) continue
        sawItem = true
        if (hasCustomComponents(stack)) return { kind: 'unknown' }
        var c = dyeColorOf(stack)
        if (c) {
            colors[dyeColorName(c)] = true
        } else {
            sawNonDye = true
        }
        ids[stackId(stack)] = true
    }
    if (!sawItem) return { kind: 'unknown' }
    var colorNames = Object.keys(colors)
    if (sawNonDye) {
        return { kind: colorNames.length > 0 ? 'ambiguous' : 'notDye' }
    }
    if (colorNames.length !== 1) {
        return { kind: 'ambiguous', reason: colorNames.length === 0 ? 'uncoloredDye' : 'multiColorDye' }
    }
    return { kind: 'dye', color: colorNames[0], ids: Object.keys(ids) }
}

function finalRecipeData(recipe) {
    var rawRecipe = null
    try {
        if (typeof recipe.value === 'function') {
            rawRecipe = recipe.value()
        } else if (typeof recipe.getRecipe === 'function') {
            rawRecipe = recipe.getRecipe()
        } else if (typeof recipe['kjs$getRecipe'] === 'function') {
            rawRecipe = recipe['kjs$getRecipe']()
        }
    } catch (error) {
        throw new Error('failed to obtain raw recipe: ' + errorSummary(error))
    }
    if (!rawRecipe) {
        throw new Error('raw recipe accessor returned null')
    }
    var ingredients
    var result
    try {
        ingredients = rawRecipe.getIngredients()
    } catch (error) {
        throw new Error('failed to read ingredients: ' + errorSummary(error))
    }
    try {
        result = rawRecipe.getResultItem(null)
    } catch (error) {
        throw new Error('failed to read result item: ' + errorSummary(error))
    }
    return { ingredients: ingredients, result: result }
}

// Seeds RECIPE_SEEDED_STEMS and records conflict diagnostics.
function processRecipeForSeed(snapshot, stats) {
    var result = snapshot.result
    if (!result || result.isEmpty()) {
        skip(stats, 'dynamicOrEmptyOutput', snapshot.id)
        return
    }
    if (result.count !== 1) {
        skip(stats, 'outputCountNotOne', snapshot.id)
        return
    }
    if (hasCustomComponents(result)) {
        skip(stats, 'outputComponents', snapshot.id)
        return
    }
    var targetBlock = result.block
    if (!targetBlock) {
        skip(stats, 'nonBlockOutput', snapshot.id)
        return
    }
    var resultColor = blockColorOf(result)
    if (!resultColor) {
        skip(stats, 'outputColorUnknown', snapshot.id)
        return
    }
    var targetInfo = blockInfo(targetBlock)
    if (targetInfo.unsafe) {
        skip(stats, targetInfo.unsafe, snapshot.id)
        return
    }

    var ingredients = []
    snapshot.ingredients.forEach(ingredient => {
        if (ingredient && !ingredient.isEmpty()) ingredients.push(ingredient)
    })
    if (ingredients.length !== 2) {
        skip(stats, 'inputSlotCountNotTwo', snapshot.id)
        return
    }
    if (isCustomIngredient(ingredients[0]) || isCustomIngredient(ingredients[1])) {
        skip(stats, 'customIngredient', snapshot.id)
        return
    }
    var first = analyzeDyeIngredient(ingredients[0])
    var second = analyzeDyeIngredient(ingredients[1])
    if (first.kind === 'ambiguous' || second.kind === 'ambiguous') {
        skip(stats, 'ambiguousDyeInput', snapshot.id)
        return
    }
    var dyeInfo
    var sourceIngredient
    if (first.kind === 'dye' && second.kind === 'dye') {
        skip(stats, 'multipleDyeInputs', snapshot.id)
        return
    } else if (first.kind === 'dye') {
        dyeInfo = first
        sourceIngredient = ingredients[1]
    } else if (second.kind === 'dye') {
        dyeInfo = second
        sourceIngredient = ingredients[0]
    } else {
        skip(stats, 'noDyeInput', snapshot.id)
        return
    }
    if (dyeInfo.color !== resultColor) {
        skip(stats, 'dyeOutputColorMismatch', snapshot.id)
        return
    }

    var stacks = ingredientStacks(sourceIngredient)
    var seeded = false
    for (var i = 0; i < stacks.length; i++) {
        var stack = stacks[i]
        if (!stack || stack.isEmpty()) continue
        var sourceBlock = stack.block
        if (!sourceBlock) {
            skip(stats, 'nonBlockSource', snapshot.id)
            continue
        }
        if (hasCustomComponents(stack)) {
            skip(stats, 'sourceComponents', snapshot.id)
            continue
        }
        var sourceColor = blockColorOf(stack)
        if (!sourceColor) {
            skip(stats, 'sourceColorUnknown', snapshot.id)
            continue
        }
        var info = blockInfo(sourceBlock)
        if (info.unsafe) {
            skip(stats, info.unsafe, snapshot.id)
            continue
        }
        if (info.signature !== targetInfo.signature) {
            skip(stats, 'incompatibleState', snapshot.id)
            continue
        }
        // Seed both the source and target stems as proven dye families.
        RECIPE_SEEDED_STEMS.add(info.family)
        RECIPE_SEEDED_STEMS.add(targetInfo.family)
        seeded = true
        // Safety net: record the exact recipe rule too. This restores the
        // classic white-block + dye behaviour even if registry enumeration or
        // family clustering ever fails.
        try {
            if (sourceColor !== resultColor) {
                RECIPE_RULE_FALLBACK.set(info.id + '|' + dyeInfo.color, {
                    id: targetInfo.id,
                    block: targetBlock
                })
            }
        } catch (e) {}
        // Conflict check: same (stem, dye) must map to a single result color.
        var key = info.family + '|' + dyeInfo.color
        var prev = stats.seenMappings[key]
        if (prev && prev !== resultColor) {
            stats.colorConflicts[key] = stats.colorConflicts[key] || new Set()
            stats.colorConflicts[key].add(prev)
            stats.colorConflicts[key].add(resultColor)
        }
        stats.seenMappings[key] = resultColor
    }
    if (seeded) {
        stats.recognizedRecipes++
    }
}

// ===========================================================================
// Family construction from the full block registry
// ===========================================================================
function buildFamiliesFromRegistry() {
    var grouped = new Map() // groupKey(stem|signature) -> { stem, signature, variants:Map<color,{id,block}>, conflict }
    var scannedBlocks = 0

    function consider(block) {
        scannedBlocks++
        var id = null
        try {
            id = String($BuiltInRegistries.BLOCK.getKey(block))
        } catch (e) {
            return
        }
        try {
            var color = extractColorToken(id)
            if (!color) return
            var stem = normalizeColorFamily(id)
            var signature = statePropertySignature(block.defaultBlockState())
            var groupKey = stem + '|' + signature
            var g = grouped.get(groupKey)
            if (!g) {
                g = { stem: stem, signature: signature, variants: new Map(), conflict: false }
                grouped.set(groupKey, g)
            }
            if (g.variants.has(color)) {
                g.conflict = true
                return
            }
            g.variants.set(color, { id: id, block: block })
        } catch (e) {
            // A single exotic block must never abort the whole registry scan.
        }
    }

    // Registry enumeration: try Stream first, then entrySet as a fallback.
    // Logged explicitly so a failure here is never silent.
    var enumerated = false
    try {
        var iter = $BuiltInRegistries.BLOCK.stream().iterator()
        while (iter.hasNext()) consider(iter.next())
        enumerated = true
    } catch (e) {
        console.warn(LOG_PREFIX + ' registry stream() enumeration failed: ' + errorSummary(e))
    }
    if (!enumerated) {
        try {
            var it2 = $BuiltInRegistries.BLOCK.entrySet().iterator()
            while (it2.hasNext()) consider(it2.next().getValue())
            enumerated = true
        } catch (e) {
            console.warn(LOG_PREFIX + ' registry entrySet() enumeration failed: ' + errorSummary(e))
        }
    }
    console.info(LOG_PREFIX + ' Registry scan: blocks=' + scannedBlocks + ', stemGroups=' + grouped.size)

    var excluded = BUILD_STATS.excluded
    var excludedSamples = BUILD_STATS.excludedSamples
    for (var [groupKey, g] of grouped) {
        if (g.conflict) {
            increment(excluded, 'incompatibleColorConflict')
            addSample(excludedSamples, 'incompatibleColorConflict', groupKey)
            continue
        }
        if (g.variants.size < 2) {
            increment(excluded, 'tooFewVariants')
            addSample(excludedSamples, 'tooFewVariants', g.stem)
            continue
        }
        var seeded = RECIPE_SEEDED_STEMS.has(g.stem)
        var broad = g.variants.size >= BROAD_MIN_VARIANTS
        var source
        if (seeded) source = 'recipe'
        else if (broad) source = 'broad'
        else {
            increment(excluded, 'noSeedEvidence')
            addSample(excludedSamples, 'noSeedEvidence', g.stem)
            continue
        }

        if (MANUAL_EXCLUSIONS.includes(g.stem) || MANUAL_EXCLUSIONS.includes(groupKey)) {
            increment(excluded, 'manualExcluded')
            addSample(excludedSamples, 'manualExcluded', g.stem)
            continue
        }

        // Category safety: a genuinely safe family must not contain any
        // BlockEntity / container / multiblock member.
        var unsafe = false
        for (var v of g.variants.values()) {
            var st = v.block.defaultBlockState()
            if (st.hasBlockEntity() || v.block instanceof $EntityBlock ||
                v.block instanceof $Container ||
                v.block instanceof $DoorBlock || v.block instanceof $BedBlock ||
                v.block instanceof $DoublePlantBlock) {
                unsafe = true
                break
            }
        }
        var familyKey = g.stem
        if (unsafe) {
            increment(excluded, 'categoryUnsafe')
            addSample(excludedSamples, 'categoryUnsafe', familyKey)
            // Record the family (so reports are complete) but do not expose it
            // to runtime dyeing.
            FAMILIES.set(familyKey, {
                key: familyKey, stem: g.stem, signature: g.signature,
                source: source, variants: g.variants, safe: false
            })
            continue
        }

        FAMILIES.set(familyKey, {
            key: familyKey, stem: g.stem, signature: g.signature,
            source: source, variants: g.variants, safe: true
        })
        increment(BUILD_STATS.bySource, source)
        BUILD_STATS.familiesBuilt++
        BUILD_STATS.variantTotal += g.variants.size
    }

    // Build the runtime block -> family lookup for safe families only.
    for (var fam of FAMILIES.values()) {
        if (!fam.safe) continue
        for (var [color, v] of fam.variants) {
            FAMILY_BY_BLOCK_ID.set(v.id, {
                familyKey: fam.key, color: color, variants: fam.variants, source: fam.source
            })
        }
    }

    // Manual families (data-driven override / addition).
    for (var key of Object.keys(MANUAL_FAMILIES)) {
        var cfg = MANUAL_FAMILIES[key]
        var variants = new Map()
        for (var color of Object.keys(cfg.variants || {})) {
            var bid = cfg.variants[color]
            var block = null
            try {
                block = $BuiltInRegistries.BLOCK.get($ResourceLocation.parse(bid))
            } catch (e) {}
            variants.set(color, { id: bid, block: block })
        }
        if (variants.size === 0) continue
        FAMILIES.set(key, {
            key: key, stem: key, signature: cfg.signature || '',
            source: 'manual', variants: variants, safe: true
        })
        for (var [color, v] of variants) {
            FAMILY_BY_BLOCK_ID.set(v.id, { familyKey: key, color: color, variants: variants, source: 'manual' })
        }
        increment(BUILD_STATS.bySource, 'manual')
        BUILD_STATS.familiesBuilt++
        BUILD_STATS.variantTotal += variants.size
    }
}

// ===========================================================================
// Build report (family construction + exclusions + interaction diagnostics)
// ===========================================================================
function formatCounts(counts) {
    var parts = []
    for (var key of Object.keys(counts).sort()) {
        if (counts[key] > 0) parts.push(key + '=' + counts[key])
    }
    return parts.length === 0 ? 'none' : parts.join(', ')
}

function logBuildReport() {
    console.info(
        LOG_PREFIX + ' Build complete [DRY_RUN=' + DRY_RUN + ']' +
        ': families=' + BUILD_STATS.familiesBuilt +
        ', variants=' + BUILD_STATS.variantTotal +
        ', blockMappings=' + FAMILY_BY_BLOCK_ID.size +
        ', recipeSeededStems=' + RECIPE_SEEDED_STEMS.size +
        ', recognizedDyeRecipes=' + BUILD_STATS.recognizedRecipes
    )
    console.info(LOG_PREFIX + ' Families by source: ' + formatCounts(BUILD_STATS.bySource))
    console.info(LOG_PREFIX + ' Exclusions: ' + formatCounts(BUILD_STATS.excluded))
    for (var reason of Object.keys(BUILD_STATS.excludedSamples).sort()) {
        var samples = BUILD_STATS.excludedSamples[reason]
        if (samples.length > 0) {
            console.info(LOG_PREFIX + ' Exclude samples [' + reason + ']: ' + samples.slice(0, MAX_REASON_SAMPLES).join(', '))
        }
    }

    var conflictKeys = Object.keys(BUILD_STATS.colorConflicts)
    if (conflictKeys.length > 0) {
        console.warn(LOG_PREFIX + ' Recipe color conflicts: ' + conflictKeys.length)
        for (var k of conflictKeys.slice(0, MAX_CONFLICT_SAMPLES)) {
            console.warn(LOG_PREFIX + '   ' + k + ' -> [' + Array.from(BUILD_STATS.colorConflicts[k]).join(', ') + ']')
        }
    }

    console.info(LOG_PREFIX + ' --- Dye families ---')
    var keys = Array.from(FAMILIES.keys()).sort()
    var shown = 0
    for (var key of keys) {
        if (shown >= MAX_MAPPING_SAMPLES) break
        var fam = FAMILIES.get(key)
        var variantIds = []
        for (var [color, v] of fam.variants) variantIds.push(color + ':' + v.id)
        console.info(
            LOG_PREFIX + ' family=' + key +
            ' source=' + fam.source +
            ' safe=' + fam.safe +
            ' variants(' + fam.variants.size + ')=' + variantIds.slice(0, 6).join(' ') +
            (variantIds.length > 6 ? ' ...' : '')
        )
        shown++
    }
    if (keys.length > shown) {
        console.info(LOG_PREFIX + ' ' + (keys.length - shown) + ' additional families not shown.')
    }
}

// ===========================================================================
// afterRecipes — build families
// ===========================================================================
ServerEvents.afterRecipes(event => {
    var startedAt = Date.now()
    console.info(LOG_PREFIX + ' afterRecipes fired — building dye families')
    BUILD_STATS = {
        scanned: 0,
        scannedTypes: {},
        readableRecipes: 0,
        recipeReadFailures: 0,
        recognizedRecipes: 0,
        familiesBuilt: 0,
        variantTotal: 0,
        bySource: {},
        seenMappings: {},
        colorConflicts: {},
        skipped: {
            unreadableFinalRecipeId: 0,
            finalRecipeReadFailure: 0,
            dynamicOrEmptyOutput: 0,
            outputCountNotOne: 0,
            outputComponents: 0,
            nonBlockOutput: 0,
            outputColorUnknown: 0,
            multiBlock: 0,
            container: 0,
            blockEntity: 0,
            inputSlotCountNotTwo: 0,
            customIngredient: 0,
            ambiguousDyeInput: 0,
            multipleDyeInputs: 0,
            noDyeInput: 0,
            dyeOutputColorMismatch: 0,
            sourceComponents: 0,
            nonBlockSource: 0,
            incompatibleState: 0,
            sourceColorUnknown: 0,
            other: 0
        },
        excluded: {
            tooFewVariants: 0,
            noSeedEvidence: 0,
            manualExcluded: 0,
            categoryUnsafe: 0,
            incompatibleColorConflict: 0
        },
        excludedSamples: {},
        skippedSamples: {}
    }
    RECIPE_SEEDED_STEMS = new Set()
    FAMILIES = new Map()
    FAMILY_BY_BLOCK_ID = new Map()
    RECIPE_RULE_FALLBACK = new Map()

    try {
        BLOCK_INFO_CACHE.clear()
        console.info(LOG_PREFIX + ' Mapping source: block registry (family model) + recipe seeding')

        // Pass 1: seed proven dye families from recipes.
        for (var type of RECIPE_TYPES) {
            BUILD_STATS.scannedTypes[type] = 0
            event.forEachRecipe({ type: type }, recipe => {
                BUILD_STATS.scanned++
                BUILD_STATS.scannedTypes[type]++
                var id = null
                try {
                    id = recipeId(recipe)
                } catch (error) {
                    if (BUILD_STATS.skipped.unreadableFinalRecipeId < 5) {
                        console.warn(LOG_PREFIX + ' Recipe ID extraction error: ' + errorSummary(error))
                    }
                }
                if (!id) {
                    BUILD_STATS.skipped.unreadableFinalRecipeId++
                    return
                }
                var data = null
                try {
                    data = finalRecipeData(recipe)
                    BUILD_STATS.readableRecipes++
                } catch (error) {
                    BUILD_STATS.recipeReadFailures++
                    BUILD_STATS.skipped.finalRecipeReadFailure++
                    return
                }
                try {
                    processRecipeForSeed({
                        id: id, type: type, ingredients: data.ingredients, result: data.result
                    }, BUILD_STATS)
                } catch (error) {
                    BUILD_STATS.skipped.other++
                    if (BUILD_STATS.skipped.other <= 5) {
                        console.warn(LOG_PREFIX + ' Recipe processing error ' + id + ': ' + errorSummary(error))
                    }
                }
            })
        }

        // Pass 2: build families from the full registry.
        buildFamiliesFromRegistry()

        logBuildReport()
        console.info(LOG_PREFIX + ' Rebuild finished in ' + (Date.now() - startedAt) + ' ms.')
    } catch (error) {
        FAMILIES = new Map()
        FAMILY_BY_BLOCK_ID = new Map()
        console.error(LOG_PREFIX + ' Fatal rebuild failure; families cleared: ' + String(error))
    }
})

// ===========================================================================
// Interaction classification (A/B/C/D)
// ===========================================================================
function shouldLogDebug(key) {
    var now = Date.now()
    var previous = LAST_DEBUG_LOGS.get(key) || 0
    if (now - previous < DEBUG_LOG_INTERVAL_MS) return false
    if (LAST_DEBUG_LOGS.size > 512) LAST_DEBUG_LOGS.clear()
    LAST_DEBUG_LOGS.set(key, now)
    return true
}

// Returns 'A' (plain interactive, dyeable) | 'B' (BlockEntity) |
// 'C' (container/inventory) | 'D' (multiblock).
function blockCategory(lb) {
    try {
        if (lb.getEntity()) return 'B'
    } catch (e) {}
    try {
        if (lb.getInventory()) return 'C'
    } catch (e) {}
    try {
        var block = lb.getBlockState().getBlock()
        if (block instanceof $DoorBlock || block instanceof $BedBlock || block instanceof $DoublePlantBlock) return 'D'
    } catch (e) {}
    try {
        var props = lb.getProperties()
        for (var k in props) {
            if (k === 'part' || k === 'hinge') return 'D'
        }
    } catch (e) {}
    return 'A'
}

// ===========================================================================
// Right-click handler — priority dyeing, cancel original on success
// ===========================================================================
BlockEvents.rightClicked(event => {
    if (event.block.level.isClientSide()) return

    // Fail-loud diagnostic: if the family build produced nothing, say so once
    // instead of silently doing nothing on every right-click.
    if (FAMILY_BY_BLOCK_ID.size === 0 && shouldLogDebug('empty-families')) {
        console.warn(LOG_PREFIX + ' right-click with 0 dye families — afterRecipes did not build any families (check earlier build log)')
    }

    var item = event.item
    var player = event.player
    if (!item || item.isEmpty() || !player || player.isSpectator()) return

    var sourceId = String(event.block.id)

    // 1) Determine held dye color (authoritative DyeColor API first).
    var dyeColor = dyeColorOf(item)
    if (!dyeColor) return // not a dye -> keep original interaction
    var dyeName = dyeColorName(dyeColor)

    // 2) Resolve the target: Dye Family first, then exact recipe-rule fallback.
    var entry = FAMILY_BY_BLOCK_ID.get(sourceId)
    var sourceColor = entry ? entry.color : null
    var target = null

    if (entry) {
        // 3) Same color -> no-op, do NOT consume, do NOT cancel.
        if (entry.color === dyeName) {
            if (DEBUG_BLOCK_IDS.has(sourceId) && shouldLogDebug('same|' + sourceId + '|' + dyeName)) {
                console.info(LOG_PREFIX + ' [diag] same-color no-op ' + sourceId + ' + ' + dyeName + ' (no consume, original interaction preserved)')
            }
            return
        }
        target = entry.variants.get(dyeName)
    }
    if (!target) {
        // Safety net: exact recipe rule (e.g. white_wool + red_dye -> red_wool).
        target = RECIPE_RULE_FALLBACK.get(sourceId + '|' + dyeName) || null
        if (target && target.id === sourceId) target = null // no-op safety
    }
    if (!target) return // not dyeable / family lacks this color -> keep original interaction

    // 4) Category classification — only plain interactive (A) is auto-dyed.
    var category = blockCategory(event.block)
    if (category !== 'A' && !MANUAL_BE_ALLOW.includes(sourceId)) {
        if (shouldLogDebug('cat|' + sourceId + '|' + category)) {
            console.info(LOG_PREFIX + ' [diag] skip dye (category ' + category + '): ' + sourceId + ' + ' + dyeName + ' -> ' + target.id)
        }
        return
    }

    var debugKey = String(player.username) + '|' + sourceId + '|' + dyeName + '|' +
        event.block.x + ',' + event.block.y + ',' + event.block.z

    if (DRY_RUN) {
        if (shouldLogDebug(debugKey)) {
            console.info(
                LOG_PREFIX + ' [DRY_RUN] ' + player.username + ' at ' +
                event.block.x + ',' + event.block.y + ',' + event.block.z +
                ': ' + sourceId + ' + ' + dyeName + ' -> ' + target.id
            )
        }
        return
    }

    if (DEBUG_BLOCK_IDS.has(sourceId) && shouldLogDebug('pre|' + debugKey)) {
        console.info(
            LOG_PREFIX + ' [diag] dye attempt ' + sourceId + '(' + String(sourceColor) + ') + ' + dyeName +
            ' -> ' + target.id + ' category=' + category + ' props=' + JSON.stringify(event.block.properties)
        )
    }

    // 5) Perform the dyeing. Because families are clustered by identical state
    //    signature, the source properties are valid for the target block.
    var replaced = false
    var replacementError = null
    try {
        event.block.set(target.block, event.block.properties, 3)
        replaced = String(event.block.id) === target.id
    } catch (error) {
        replacementError = error
        try {
            replaced = String(event.block.id) === target.id
        } catch (e) {}
    }

    if (!replaced) {
        if (shouldLogDebug('error|' + debugKey)) {
            console.warn(
                LOG_PREFIX + ' Replacement failed: ' + sourceId + ' + ' + dyeName +
                ' -> ' + target.id +
                (replacementError ? '; error=' + String(replacementError) : '')
            )
        }
        return
    }

    if (!player.isCreative()) {
        item.shrink(1)
    }
    // 6) Cancel the original interaction (sitting, opening GUI, etc.).
    if (DEBUG_BLOCK_IDS.has(sourceId) && shouldLogDebug('ok|' + debugKey)) {
        console.info(LOG_PREFIX + ' [diag] dyed ' + sourceId + ' -> ' + target.id + ' (creative=' + player.isCreative() + ', canceled=true)')
    }
    event.cancel()
})

// ---- Publish the family lookup for bleach.js (read-only) -------------------
GotheningDyeLookup = {
    // blockId 的白色变体 { id, block }；非安全 family 或本来就是白色时返回 null
    whiteTargetFor: function (blockId) {
        var entry = FAMILY_BY_BLOCK_ID.get(String(blockId))
        if (!entry || entry.color === 'white') return null
        var target = entry.variants.get('white')
        return target ? { id: target.id, block: target.block } : null
    }
}

console.info(LOG_PREFIX + ' script loaded: right-click dye handler registered')

})()
