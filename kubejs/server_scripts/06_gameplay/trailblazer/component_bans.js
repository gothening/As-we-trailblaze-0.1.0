// Deletes component-carrying items that Item Obliterator cannot match, because
// its NBT list only reads minecraft:custom_data.
//   - L2Complements "Transparent" / "Soul Bound" enchanted books
//   - Excessive Utilities Bag of Holding holding the banned bag id
// They are removed from player inventories, open containers and item entities.

const $EnchantmentHelper = Java.loadClass("net.minecraft.world.item.enchantment.EnchantmentHelper")
const $ModDataComponents = Java.loadClass("dev.aaronhowser.mods.excessive_utilities.registry.ModDataComponents")
const $UUID = Java.loadClass("java.util.UUID")

const bannedEnchantments = ["l2complements:transparent", "l2complements:soul_bound"]
const CHECK_INTERVAL_TICKS = 20
const bannedBagIds = [
    $UUID.fromString("cafceeb8-798b-40df-a698-b62e675939d3"),
    $UUID.fromString("3ed018cb-0e11-4493-b4aa-15c48336da7f")
]
const bagIdComponent = $ModDataComponents.INSTANCE.getBAG_OF_HOLDING_ID().get()

function hasBannedEnchantment(stack) {
    const enchantments = $EnchantmentHelper.getEnchantmentsForCrafting(stack)
    if (!enchantments || enchantments.isEmpty()) return false

    const holders = enchantments.keySet().iterator()
    while (holders.hasNext()) {
        const key = holders.next().unwrapKey()
        if (key.isPresent() && bannedEnchantments.includes(key.get().location().toString())) {
            return true
        }
    }

    return false
}

function isBannedBagOfHolding(stack) {
    const bagId = stack.get(bagIdComponent)
    if (bagId == null) return false

    for (const bannedId of bannedBagIds) {
        if (bagId.equals(bannedId)) return true
    }

    return false
}

function isBannedComponentItem(stack) {
    if (!stack || stack.isEmpty()) return false
    return isBannedBagOfHolding(stack) || hasBannedEnchantment(stack)
}

function purgeStack(stack) {
    if (isBannedComponentItem(stack)) {
        stack.setCount(0)
    }
}

PlayerEvents.tick(event => {
    const player = event.player
    if (player.getServer().getTickCount() % CHECK_INTERVAL_TICKS !== 0) return

    let changed = false
    const inventory = player.getInventory()
    for (let i = 0; i < inventory.getContainerSize(); i++) {
        const stack = inventory.getItem(i)
        if (global.awtFixCompass(stack)) changed = true
        purgeStack(stack)
    }
    if (changed) {
        inventory.setChanged()
        player.containerMenu.broadcastChanges()
    }

    // Covers whatever container the player has open right now.
    const slots = player.containerMenu.slots
    for (let i = 0; i < slots.size(); i++) {
        purgeStack(slots.get(i).getItem())
    }
})

EntityEvents.spawned("minecraft:item", event => {
    const item = event.entity.getItem()
    if (isBannedComponentItem(item)) {
        event.entity.discard()
    }
})
