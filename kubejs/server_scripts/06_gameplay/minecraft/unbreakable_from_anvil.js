// 两件同种、满耐久、无附魔的装备在铁砧融合
// 输出：左侧物品完整副本（遗物数值/稀有度/等级/经验全部沿用左侧）
//       + minecraft:unbreakable；右侧消耗 1 件
//
// 匹配规则（依据 0.0.7 实例 2026-11-25 审计）：
//   两个 Sol 模组都写在 minecraft:custom_data 内，内容每件独立随机：
//   SolsRelicData / SolsItemRarity / SolsUtilityPerks{,,Rolled,Version}
//   这些允许两边不同（含稀有度不同），但遗物数据的有无必须一致；
//   custom_data 其余键与其它全部组件（enchantments、custom_name 等）仍须相同；
//   damage=0 的显式零值、repair_cost 只影响铁砧花费，不参与比较。

const $ItemStack = Java.loadClass(
    'net.minecraft.world.item.ItemStack'
)
const $DataComponents = Java.loadClass(
    'net.minecraft.core.component.DataComponents'
)
const $Unbreakable = Java.loadClass(
    'net.minecraft.world.item.component.Unbreakable'
)
const $CustomData = Java.loadClass(
    'net.minecraft.world.item.component.CustomData'
)
const $Component = Java.loadClass(
    'net.minecraft.network.chat.Component'
)

// 每件物品独立随机生成，允许不同（只在比较副本上剥离）
const AWT_ANVIL_FREE_KEYS = [
    'SolsRelicData',
    'SolsItemRarity',
    'SolsUtilityPerks',
    'SolsUtilityPerksRolled',
    'SolsUtilityPerksVersion'
]

function awtAnvilTag(stack) {
    const data = stack.get($DataComponents.CUSTOM_DATA)
    return data == null ? null : data.copyTag()
}

function awtAnvilHasRelicData(stack) {
    const tag = awtAnvilTag(stack)
    return tag != null && tag.contains('SolsRelicData')
}

// 比较用副本：剥掉每件独立生成的键与纯成本项，其余数据原样保留
function awtAnvilStripped(stack) {
    const copy = stack.copy()
    copy.remove($DataComponents.DAMAGE)
    copy.remove($DataComponents.REPAIR_COST)
    const tag = awtAnvilTag(copy)
    if (tag != null) {
        AWT_ANVIL_FREE_KEYS.forEach(key => tag.remove(key))
        if (tag.isEmpty()) {
            copy.remove($DataComponents.CUSTOM_DATA)
        } else {
            copy.set($DataComponents.CUSTOM_DATA, $CustomData.of(tag))
        }
    }
    return copy
}

NativeEvents.onEvent(
    'net.neoforged.neoforge.event.AnvilUpdateEvent',
    event => {
        const left = event.getLeft()
        const right = event.getRight()

        // 左右槽都必须有物品
        if (left.isEmpty() || right.isEmpty()) return

        // 每个槽位恰好一件装备
        if (left.getCount() !== 1 || right.getCount() !== 1) return

        // 必须是能够损耗耐久的物品
        if (!left.isDamageableItem() ||
            !right.isDamageableItem()) return

        // 两件都必须满耐久
        if (left.getDamageValue() !== 0 ||
            right.getDamageValue() !== 0) return

        // 两件都不能有附魔
        if (left.isEnchanted() || right.isEnchanted()) return

        // 遗物与非遗物不能凑一对
        if (awtAnvilHasRelicData(left) !==
            awtAnvilHasRelicData(right)) return

        // 剥掉独立随机数据后，其余组件与 custom_data 必须完全相同
        if (!$ItemStack.isSameItemSameComponents(
                awtAnvilStripped(left),
                awtAnvilStripped(right))) return

        // 输出 = 左侧副本，不重算遗物数值、不重掷词条
        const output = left.copy()

        // 添加原版不可破坏组件
        output.set(
            $DataComponents.UNBREAKABLE,
            new $Unbreakable(true)
        )

        // 保留铁砧重命名功能
        const rename = event.getName()
        if (rename !== null) {
            if (rename.length > 0) {
                output.set(
                    $DataComponents.CUSTOM_NAME,
                    $Component.literal(rename)
                )
            } else {
                output.remove($DataComponents.CUSTOM_NAME)
            }
        }

        // 设置输出；覆盖原版铁砧计算结果，消耗 20 级经验和右侧 1 件装备
        event.setOutput(output)
        event.setCost(20)
        event.setMaterialCost(1)
    }
)
