// Explorer's Compass stores BlockPos.UNKNOWN_Y (Integer.MIN_VALUE) in
// explorerscompass:prev_positions when a located structure has no known height.
// BlockPos network encoding keeps only the low 12 bits of Y, so -2147483648
// reaches the client as 0. Endless Inventory matches items by exact component
// equality (ItemKey), so server and client disagree and the compass cannot be
// taken out of the end inventory. Normalising the sentinel to 0 before the
// stack is stored keeps both sides equal.

const $ItemUtils = Java.loadClass('com.chaosthedude.explorerscompass.util.ItemUtils')
const $BlockPos = Java.loadClass('net.minecraft.core.BlockPos')
const $ArrayList = Java.loadClass('java.util.ArrayList')

const COMPASS_ID = 'explorerscompass:explorerscompass'
const UNKNOWN_Y = -2147483648

function fixPrevPos(stack) {
    const prev = $ItemUtils.getPrevPos(stack)
    if (prev.isEmpty()) return false

    let dirty = false
    for (let i = 0; i < prev.size(); i++) {
        if (prev.get(i).getY() === UNKNOWN_Y) {
            dirty = true
            break
        }
    }
    if (!dirty) return false

    const fixed = new $ArrayList()
    for (let i = 0; i < prev.size(); i++) {
        const pos = prev.get(i)
        fixed.add(pos.getY() === UNKNOWN_Y ? new $BlockPos(pos.getX(), 0, pos.getZ()) : pos)
    }
    $ItemUtils.setPrevPos(stack, fixed)
    return true
}

PlayerEvents.tick(event => {
    if (event.player.getServer().getTickCount() % 20 !== 0) return
    const player = event.player
    const inventory = player.getInventory()
    let changed = false
    for (let i = 0; i < inventory.getContainerSize(); i++) {
        const stack = inventory.getItem(i)
        if (stack.isEmpty() || stack.id !== COMPASS_ID) continue
        if (fixPrevPos(stack)) changed = true
    }
    if (changed) {
        inventory.setChanged()
        player.containerMenu.broadcastChanges()
    }
})
