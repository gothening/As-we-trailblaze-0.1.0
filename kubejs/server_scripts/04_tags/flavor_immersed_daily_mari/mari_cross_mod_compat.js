// Mari 跨模组生食标签兼容：仅追加已核实为同类生鲜食材的物品。
// naturalist:clam_meat / crab_meat 属 c:foods/raw_meat，对应 Mari 标签均为多物种生食标签。
if (Platform.isLoaded('naturalist')) {
    ServerEvents.tags('item', event => {
        event.add('flavor_immersed_daily_mari:foods/raw_clams', 'naturalist:clam_meat')
        event.add('flavor_immersed_daily_mari:foods/raw_crabs', 'naturalist:crab_meat')
    })
}
