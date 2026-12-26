// create_recycle_everything 的 create:scrap_cobblestone_small 把深板岩圆石也算作废料，
// 和「深板岩圆石 -> 粉碎深板岩」的 create:crushing 抢同一输入（同输入只有一条生效，谁赢不确定）。
// 这里只摘这一项，其余 15 个回收项照旧。石头不用摘：矿砂配方已改成砂砾输入。
ServerEvents.tags('item', event => {
  event.remove('create:scrap_cobblestone_small', ['minecraft:cobbled_deepslate'])
})
