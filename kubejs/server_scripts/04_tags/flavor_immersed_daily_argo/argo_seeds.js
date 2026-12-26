// 啤酒花种子补进 c:seeds：argo 自己的 c:seeds 只写了 shepherds_purse_seeds，按 c:seeds 判定的任务与配方会漏掉啤酒花
ServerEvents.tags('item', event => {
    event.add('c:seeds', 'flavor_immersed_daily_argo:hop_seed')
})
