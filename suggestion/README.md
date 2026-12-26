# 《开拓者日志》0.1.0 优化建议报告

**评估基线**　`c9f36d5` · `feature/cz_dev` · Minecraft 1.21.1 / NeoForge / KubeJS 7

**适用对象**　整合包维护、脚本与模组开发、玩法策划、美术、测试和服主

**执行入口**　[下一阶段 TODO](./TODO.md) · [封测条件](./TODO.md#gate-a) · [发行条件](./TODO.md#gate-b)

## 本轮应该交付什么

建议下一个可玩版本先达成一个目标。**一位新玩家和一位带旧档的玩家，能在同一台独立服上安全加入，分队推进，完成一条真实生产链，并在一次升级或回退后保留进度。** 这条路径会同时检验物品、任务、配方、资源、权限和存档。完成它之后，再依据测试结果安排大规模调参或增加内容。

| 顺序 | 本轮决策 | 为什么现在做 | 对应工作 |
|---|---|---|---|
| 先保护存档 | 暂停无条件清背包和无恢复手段的整栈删除，先演练回档 | 老玩家升级和打开共用箱子都可能触发 | T02–T04 |
| 同步打通主线 | 先修铂粉、重名配方、饺子，再扩展到材料体系 | 铂处理沿显式依赖可到达 88 个后续节点，含火箭路线 | T05–T07、T13–T15 |
| 建一个可复现的独立服 | 锁定双端依赖，分开个人、团队和世界规则 | 单人运行无法验证物理分端、远程同步和跨队影响 | T01、T08–T12、T16 |
| 拿到真实负载数据 | 先录基线，再分别测探索、工厂、脚本、登录和大图鉴 | 平均 TPS、客户端 FPS、包体大小不能互相替代 | T17–T24 |
| 让开局和回流更清楚 | 先完善铁锭后的四条支线、图鉴计数和任务状态，再做少量玩法实验 | 现有内容足够丰富，玩家需要知道当前可做什么、付出什么、能得到什么 | T25–T35 |
| 让每个版本可支持 | 给玩家和服主分别准备升级说明、已知限制和可复现的问题模板 | 可以把下一轮修复与真实场景关联起来 | T36 |

**建议保留**四条起步路线、角色分工、图鉴里程碑、忘却之庭队伍首通、机器分类脚本和现有美术主题。优先修复这些系统互相衔接时的损失与误导。暂缓全量更换性能模组、削减全部图鉴奖励、删除高清原图或重写整套任务。

[存档与联机](#safety) · [工艺与终局](#craft) · [引导与玩法](#play) · [数值与经济](#balance) · [美术与使用体验](#art) · [独立服](#server) · [性能与测试](#perf) · [工程与发行](#release) · [验证方法](#method)

### 怎么读这份报告

基线包含 5,276 个 Git 跟踪文件，约 397.56 MiB。核对了 251 个 KubeJS 脚本、`kubejs/data` 下 730 个 JSON 和 82 个 FTB Quests SNBT 文件，抽查了实际图片、界面布局和相关配置。任务书有 30 章、3,583 个节点、4,248 个目标。下文的数量以此提交的工作树为准，不含本建议目录。

- **已确认**表示能在文件、引用关系或资源本身复核。配置之间冲突，不等于已在游戏中复现故障。
- **待验证**表示需要完整实例、模组版本、日志或真实玩家。仓库未包含对应的完整模组 JAR、版本锁、可复测存档和运行采样。本轮没有启动游戏、部署专服或测量帧率、内存和承载人数。
- **建议或试验值**用于设计下一轮对照，不能直接当成正式配置。优先级、测试人数和开发顺序也均为建议。正文链接指向项目内相对路径，行号适用于这次基线。

<a id="safety"></a>

## 1　保护玩家数据，明确多人规则

### 1.1　先消除不可逆损失　T02–T04

| 已确认的路径 | 可能影响 | 建议改动与最小复测 |
|---|---|---|
| [开局赠品第 4–31 行](../kubejs/server_scripts/06_gameplay/trailblazer/starter_kit.js)在登录后延迟 1 tick，缺少 `gothening_starter_kit_done` 时可进入 `player.inventory.clear()` | 旧玩家首次装上这段脚本，也可能没有标记 | 取消全量清空，其他模组赠品优先在来源关闭。按玩家 UUID 和赠品版本去重。新档、旧档缺标记、满包和立即断开各测一次，比较物品 ID、数量、附魔和组件 |
| [组件限制第 19–77 行](../kubejs/server_scripts/06_gameplay/trailblazer/component_bans.js)每 20 tick 检查背包和已打开的菜单格，命中可将整栈置零，另有掉落实体处理 | 本想限制某种附魔时，可能连装备、公共库存或其他组件一起损失 | 先仅统计类型与来源。区分禁书、禁附魔、禁物品，按设计选择最小处置范围。共用箱、装备、复合附魔、虚拟槽与重复物理槽都要试。无法确定来源的物品保留 |
| [实验性世界提示](../kubejs/client_scripts/main_menu_toggle/hide_experimental_warning.js)对特定提示选择跳过备份 | 迁移前最后一次手动保护机会可能消失 | 旧档恢复确认选项。发布升级包前从一份停服快照实际恢复，不能只看备份文件存在 |

### 1.2　把一次性规则放到合适的位置　T08–T10、T16

[欢迎章](../config/ftbquests/quests/chapters/368c4ce56e4f20bc.snbt)首任务自动引用[含 7 条命令的奖励表](../config/ftbquests/quests/reward_tables/071a21ead881da3e.snbt)。另有计分板和幻翼规则。[FTB 的全表奖励](https://docs.feed-the-beast.com/mod-docs/1.21.1/mods/suite/Quests/Developer/Quests/Rewards/All_Table_Reward/)会尝试发出表内奖励，[命令执行受权限影响](https://docs.feed-the-beast.com/mod-docs/1.21.1/mods/suite/Quests/Developer/Quests/Rewards/Command_Reward/)。普通玩家加入时是否改写世界规则要通过真实非 OP 账号确认。

| 归属 | 应保留的行为 | 需要防止的结果 |
|---|---|---|
| 世界 | 服主选择死亡掉落、生物破坏、岩浆源、幻翼和 AE2 频道策略。仅新世界执行版本化初始化，已有世界显式迁移 | 第二队领取任务后覆盖服主设置。初始化只完成一半却写成成功 |
| 团队 | 保留[忘却之庭第 432–503 行](../kubejs/server_scripts/06_gameplay/gateways/forgotten_hall.js)在开门和结算时核对队伍与前层的做法 | 玩家退队、断开或两队同时开门时串队结算。首通进度与可重复掉落混算 |
| 个人 | 饰品槽、补给、个人说明绑定明确的领取者。[武装箱第 67–80 行](../kubejs/server_scripts/06_gameplay/trailblazer/armory_chest.js)先扣箱，2 tick 后发物，要有可恢复的领取记录 | 最近玩家替别人领到物品，满包或重启导致有扣无发，重连重复获奖 |
| 公共空间 | 收紧[32 格内掉落物删除和传送奖励](../config/ftbquests/quests/reward_tables/09cdefe099c7d4ee.snbt)。普通玩家仅处理归属明确且允许处理的目标 | 队友、陌生人、自动化工厂或归属不明的掉落物被误收、误删 |

三个容易被忽略的状态问题也应进入联测。[进度授予](../kubejs/server_scripts/08_advancements/_awt_grant.js)先写标记再执行命令，应以实际达成为准。[结构探索第 99–128 行](../kubejs/server_scripts/08_advancements/awt_trailblaze.js)仅按区块 X、Z 比较，需补维度并复测同区块边缘进入结构。[采矿维度飞行](../kubejs/server_scripts/06_gameplay/allthemodium/flight_mining.js)只应回收自身授予的能力，要和饰品、光锥、重生及跨维度一起测试。

<a id="craft"></a>

## 2　保证从原料到任务都能完成

### 2.1　三个可以现在着手的修复　T05–T07

**铂处理。** [科技章第 944–974 行](../config/ftbquests/quests/chapters/4a8d4426bf9c8151.snbt)的 `704E264ABDA69FBA` 需要 16 个 `moremekanismprocessing:dust_platinum`。同一 ID 出现在[禁用表第 835 行](../config/item_obliterator.json5)，[OEI 第 203–207 行](../kubejs/data/oei/replacements/elementarium_to_mmp.json)又把别的铂粉导向它。[Create 粉碎](../kubejs/data/awt_migration/recipe/create/crushing/raw_platinum_block.json)与[Oritech 湿法离心](../kubejs/data/awt_migration/recipe/oritech/centrifuge/wet/dirty_platinum.json)都写出了 `oritech:platinum_dust`，适合先验证这个候选。

先从真实矿源加工，确认最终 ID、可持有性和后续消耗。再决定统一到单个有效 ID，还是使用只接受允许成员的过滤器。保留原任务和目标 ID。用两条工艺分别取得 16 份，满足其余三项目标，再看后继节点是否解锁。沿显式依赖可到 88 个节点，通向星穹火箭的一条路径有 14 个节点。[依赖判定与可选项](https://docs.feed-the-beast.com/mod-docs/1.21.1/mods/suite/Quests/Developer/Quests/Settings/)决定实际阻塞范围，不能把 88 个都计为已坏任务。

**重名配方。** 在 749 处显式配方 ID 调用中发现两组重名。[高炉第 6、10 行](../kubejs/server_scripts/03_recipes/minecraft/blasting.js)的自然银与磷灰石共用 `kubejs:raw_native_silver_to_silver_ingot_blasting`。[富集第 79、93 行](../kubejs/server_scripts/03_recipes/mekanism/enriching.js)的纸浆和锰粉共用 `kubejs:cardboard_from_pulp`。为磷灰石和锰粉分配独立 ID，查找旧 ID 的引用，保留原本语义。冷启动、重载后各查四条配方并实际加工。[KubeJS 配方说明](https://kubejs.com/wiki/tutorials/recipes/)

**饺子。** [美食第 1287 行](../config/ftbquests/quests/chapters/7b0037de7acb254d.snbt)中 `1DC8FC1603AF348B` 指定 `kaleidoscope_cookery:dumpling`，同 ID 在禁用表第 434 行。优先映射到可制作的保留品。若策划决定移出收集范围，需同时更新图鉴分母、里程碑和旧进度。该节点没有显式后继，风险集中在全收集体验。

### 2.2　阻止同类冲突再次出现　T12–T15

建议先给锌、镍、铂各做一行材料记录，再扩展铝、铱、银。字段包括形态、代表 ID、允许别名、统一标签、来源、产物、JEI 可见性、任务 ID、旧物品迁移办法。将 OEI、Almost Unified、禁用表与手工隐藏脚本逐项对齐。

| 交叉核对发现 | 下一步 |
|---|---|
| 923 个字面禁用 ID。62 条 OEI 规则的 61 个不同目标中，锌锭、镍粉、铂粉进入禁用表，另有 25 个目标在隐藏或移除脚本中出现 | 查询实际标签与配方输出，验证镍锭与铂锭的两段映射。[Deeper_Replace](../config/oei/common.json) 为 false。优先让别名直达最终代表，脚本里出现不能证明已被隐藏 |
| [30 条浆液候选](../kubejs/startup_scripts/registry/chemicals/slurry_routes.js)中铝、铱、镍、铂、锌晶体与禁用表交叉。[统一优先级](../config/almostunified/unification/materials.json)与[旧注释](../kubejs/server_scripts/02_materials/_awt_elementarium_tags.js)也有差异 | 按 [Almost Unified 调试说明](https://docs.almostreliable.com/almostunified/config/debug.html)导出标签、统一与重复项。测矿石到晶体、粉、锭全链，记录倍率和副产物 |
| [六种女仆护符](../kubejs/server_scripts/03_recipes/minecraft/crafting_shapeless.js)仍被添加为产物。[终局编辑器](../config/avaritia_tweak/visual_editor/workspace.json)的 108 项中有 5 项涉及禁用 ID | 核实护符是否淘汰。`neutron_mk2` 已有[移除代码](../kubejs/server_scripts/98_remove_after_additions/avaritia_integration/factory_recipes.js)。另外实测 `demon_drum`、`electronic_core`、`enderio_inf`、`eu_energy`。改源工作区后重生成，核对[生成文件](../kubejs/server_scripts/avaritia_tweak_generated.js)和任务 |
| [ProjectE 的 86 条显式记录](../config/ProjectE/custom_emc.json)含 10 条标签记录。[合成光锥](../config/trailblazer/gacha/light_cones/crafting.json)另有额外产出参数 | 在相同投入下依次测方块拆装、矿物增产、资源鸡、回收和 EMC 兑换，分别有无光锥。扣除耗材、能量、时间与概率后复算，区分有成本的增产和可无成本反复循环。尚未证明有无限复制 |

`kubejs/data` 下 369 个配方路径文件中有大量条件加载内容，281 个迁移配方带模组条件，7 个 Gateways 占位通过 `neoforge:false` 停用。按[加载条件](https://docs.neoforged.net/docs/1.21.1/resources/server/conditions/)和实装清单求值，避免把所有候选都当成生效配方。

<a id="play"></a>

## 3　引导、玩法变化与长期目标

### 3.1　用铁锭后的四条路检验首小时　T25、T27

[初识世界](../config/ftbquests/quests/chapters/51d361ee9eb8d4d4.snbt)中，铁锭节点 `31320B9CE61A7177` 连到生存、农牧、探索、科技四条线。建议这里提供四个可返回的入口，每个入口只解释眼前动作、开启的能力、卡住时去哪查。保留自由切换，避免误以为选了一个就不能玩别的。

| 路线 | 建议给新玩家的第一步 | 可选的下一次实作 |
|---|---|---|
| 生存 | 先做盾，列清剩余铁甲要求 | 让玩家在低风险场景试一次格挡，再提示挑战准备与撤离方式 |
| 农牧 | 将当前可满足的作物或食材条件与收集总目标分开 | 种植、收获、烹饪一餐。允许同标签的合法替代，缺作物时给出来源 |
| 探索 | 分清定位结构与寻找方块、生物或容器的两类指南针 | 用一次定位找到目标，命中失败时显示维度及范围限制，给出返程建议 |
| 科技 | 红石发电机是任务目标，基础通用线缆标为可选。另列阶段条件和章节前置 | 让玩家给第一台机器供电并取走一次产物，提供无电、面配置和材料被替换三种排查提示 |

把“我需要交什么、会不会消耗、谁能领、完成后有什么变化”固定放在任务第一页。长背景故事、角色对白和配方变体可折叠。利用[已有的追踪卡、段落标记和可见性缓存](../config/quest_clusters_editor-client.toml)，让回流玩家能找到上次目标、剩余材料和下一个入口。参考 [Xbox 目标和进度指引](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/109)。

**试验范围。** 3,442 / 4,248 个目标为 `item`。2,819 / 3,583 个节点只含物品目标。即使排除带 `atlas` 标签的节点，仍有 923 / 1,329 个只含物品目标，约 69.5%。其中包含智能过滤器，不能据此认定全是重复劳动。先在科技与农牧各试一个可选实作，采用能可靠检测的进度或服务端事件。无法稳定检测时改成演示与自检，先不作为主线前置。核验自动化、队友代办和老档已有设备的完成方式。

**试玩办法。** 第一轮邀请 3–5 名未参与开发的玩家，各自选一条路线。记录找到任务书、选定目标、做出第一个有用物品、首次迷路与主动求助的时间。离开后重进，观察能否自行找到下一步。若两人卡在同一处，优先修提示和导航，下一轮再看通关时间。小样本只用来定位具体障碍。

### 3.2　把图鉴做成玩家随时能继续的收藏册　T26、T34

- 2,254 个节点带 `atlas` 标签，占 62.9%。家具与美食两章共 1,149 个节点。默认只显示当前进度、下一档差额、最近发现和少量可获得目标。提供“只看缺失”“按来源”“已完成折叠”和恢复全图入口。保留手动固定少量目标的能力。[FTB 任务书操作建议](https://docs.feed-the-beast.com/mod-docs/1.21.1/mods/suite/Quests/Player/Questbook/Tips_Tricks/)
- [家具章](../config/ftbquests/quests/chapters/6af7121900000001.snbt)有 498 个图鉴标签，[中文标题第 3075–3085、3163 行](../config/ftbquests/quests/lang/zh_cn.snbt)显示 513，最高门槛 410。核对 `trailblazer:atlas_milestone` 的真实计数来源，再统一文案与进度。仅凭分母差异不能断定最后一档无法达成。
- 35 个 `custom` 目标中，12 个忘却之庭和 21 个宠物目标可以对应本包脚本。另两个是[委托目标 2657182A8CE6210C](../config/ftbquests/quests/chapters/0563469a3e2cbbc1.snbt)与[任务图标介绍 76837F3FCD1F94DB](../config/ftbquests/quests/chapters/368c4ce56e4f20bc.snbt)。仓库 JS 未直写它们的 ID。先检查配套模组和实际触发，纯说明页应允许读完退出，不能挡住章节。为“星轨同行（待补充）”标清已开放内容、未完成项与入口。
- 中后期在每章结尾明确得到的新能力，例如自动供料、跨维运输或挑战资格。给已完成火箭路线的玩家提供可选目标，如稳定运行一条全自动产线、展示一套收藏或不依赖重复抽取的挑战。先在现有章节中串联，避免再加一整页物品清单。

<a id="balance"></a>

## 4　数值设计、成长节奏与多人公平

### 4.1　先给奖励分账，再讨论增减　T28

按每个直接物品奖励领取一次计算，424 个节点明写 5,815 枚星琼。73 个图鉴里程碑有 68 个直接给星琼，共 3,660 枚，占 62.9%。图鉴节点占比与星琼占比接近是两次独立计算。这里不含随机表、战利品、重复挑战、共享方式和其他币种，不能把它当作一个玩家的实际总收入。

| 可以复核的分布 | 可能造成的体验 | 建议先做的对照 |
|---|---|---|
| 家具、美食的七档门槛均为 30、50、100、180、260、330、410，各档星琼为 5、10、20、40、80、160、320。每章最后两档占该章里程碑星琼 480 / 635，约 75.6% | 喜欢全收集的玩家在后期获得大额回报。只做前几档的玩家感受不同 | 先记录到达各档的有效时长。若多数玩家在中段放弃，试把末档 40 枚前移至第 3、4 档各 20 枚，保持总额 635。对照同阶段继续收集比例及末档吸引力 |
| [唱片五档](../config/ftbquests/quests/chapters/6cf86a95f45ea89f.snbt)直接给 8 张通票和 8 张专票。全任务节点直接给这两类票分别为 10 和 11 张 | 只看星琼会遗漏一条重要供给线。唱片可获得性和团队共享方式会放大差异 | 复测最稀有唱片的获得方式、多人归属与补领。两种票单列，不假设与星琼存在固定汇率 |
| 丹恒勘察建议直接给 865 枚，科技发展建议直接给 0 枚，同时存在奖励表、材料和生产能力收益 | 科技发展可能回报较晚，也可能通过自动化节省大量时间 | 对同进度玩家比较首次有用奖励、解锁能力、单件工时和可选路线。没有对照前不按章节均分货币 |
| [战利品注入第 28–35 行](../kubejs/server_scripts/05_loot/trailblazer/template_chest_loot.js)给命中规则的表增加 1–5 枚，文件头仍写 1–3。任务文案称大世界宝箱必出 | 具体结构、包装战利品表和 Lootr 的独立结算可能改变探索收入 | 分结构抽样首次开箱、同人二次打开、异队打开和重载后新箱。按有奖励箱数 / 有效新箱数记录，不先承诺全覆盖 |

建议以相同阶段、相同时长分别记录独行和组队。**每人每小时净星琼 = 全组实际取得星琼减去全组消耗，再除以全员有效游玩小时之和。** 同表另列通票、专票、材料、失败成本、挂机时间和自动化产量。首通与复刷分组，团队共享奖励仅计实际发放份数。优先排查某条低成本重复路线长期挤压其他玩法的情况。若只在开局偏慢，先改善第一次回报。

### 4.2　核对委托、跃迁和光锥的真实规则　T29–T30

| 系统 | 现状与方案 | 验证边界 |
|---|---|---|
| [委托](../config/trailblazer/commissions.json) | 34 项启用，上限 4 项。25 项单产物，9 项双产物。奖励字段 `per_hour` 与任务文案“每个游戏日”需要核对。把下一次结算、库存上限、离线规则写进界面 | 比较游戏内睡觉、自然跨日、在线一小时、退出重进、无人专服、重启。检查第 5 项、取消再接、背包满和重复领取。按材料用途与替代成本比较，不能只看产物件数 |
| [流光定影](../config/trailblazer/gacha/pools/light_cone_event_warp.json)、[与你同行](../config/trailblazer/gacha/pools/maid_invitation.json) | 两池蓝、紫、金的基础字段均为 0.926、0.066、0.008。说明另称 50 抽保底、当期目标概率 75% 或必得。分开展示消耗票种、基础概率、保底计数、当期规则和切池继承 | 读配套版本实现，用测试存档覆盖第 49、50 次、提前出金后重置、切池、重登和版本升级。边界测试与大量抽取分开。不能由 0.008 推导实际保底或当期命中率 |
| [12 个光锥配置](../config/trailblazer/gacha/light_cones/) | 三星 8 个、四星 2 个、五星 2 个。分别使用 `base/step` 为 0.04/0.02、0.06/0.03、0.10/0.05。额外产出、折扣、挖矿和飞行的实际效益没有统一量纲 | 固定装备、产线和时长，逐级记录产量、最低价格、飞行来源和伤害。先确认各效果如何读取参数。必需能力保留不靠随机抽取的获得方式 |

注意同名物品的命名空间。任务奖励使用 `trailblazer:star_rail_special_pass`，[移除脚本第 78–80 行](../kubejs/server_scripts/98_remove_after_additions/removed_items/recipes.js)针对 `primogemcraft:star_rail_special_pass`。不要据此报告“全部专票被删除”。实测每个入口实际扣除的 ID、数量和失败时返还情况。

### 4.3　让战斗失败可以学习，复刷收益可以解释　T31

[忘却之庭](../kubejs/server_scripts/06_gameplay/gateways/forgotten_hall.js)共 12 层，前八层公共奖励默认 20 枚，后四层 40 枚，失败配置含爆炸和虚弱。[历战回响](../kubejs/server_scripts/06_gameplay/gateways/echo_of_war.js)10 种战斗每次成功配置 10 枚，[任务入口](../config/ftbquests/quests/chapters/1fc1572336ce6160.snbt)需消耗记忆气泡。公共奖励、队伍首通、个人领奖需分别统计。

先测第 1、8、9、12 层的单人和组队，记录装备阶段、波次、耗时、失败原因、消耗、复战等待和实际归属。重点检查第 8 到 9 层的难度与回报变化。开门前提示范围、代价、失败后果与领地限制。失败后给出原因、补给建议和重新取得入场物的路径。若卡点来自材料断供，优先修复重试路径。若来自特定波次，再单独调整怪物组合、时间或场地。参考 [Xbox 难度设计指南](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/108)。

<a id="art"></a>

## 5　美术、界面、声音与本地化

### 5.1　保留两种有分工的视觉语言　T32、T35

本节查看了实际资源文件。菜单控件的最终落点、叠层对比度和操作手感还需要游戏截图和试玩验证。

| 场景 | 当前可见的设计 | 美术与开发可以共同交付的改进 |
|---|---|---|
| 启动器图标 | [512 方形图标](../icon.png)将横向标题图放在中间，上下是模糊延展。缩小时列车和两行文字都要争夺很小的空间 | 保留现版作为对照，另试列车车头剪影配一处金色标记，或只保留一个高辨识度字形。导出 32、64、128 像素对照，在明暗两种启动器列表中辨认 |
| 标题与加载 | [1280×720 标题图](../resourcepacks/Gothening_awt/assets/gothening/textures/gui/title/as_we_trailblaze.png)上半部是金紫像素字，列车从左下向右上穿过。[菜单布局](../config/fancymenu/customization/title_screen_layout.txt)将它作为背景 | 让按钮区有独立的深色衬底和键盘焦点。为 16:9、16:10、21:9 标出标题、车头和按钮的安全区，测试窄窗口和长翻译。保留静态加载画面与可读的错误出口 |
| 任务书 | [深色轨道底图](../resourcepacks/Gothening_awt/assets/awt/textures/gui/quest_theme/archive_background.png)与[图鉴金色页眉](../resourcepacks/Gothening_awt/assets/awt/textures/atlas/header_7b0037de7acb254d.png)适合承载长时间阅读 | 任务正文沿用暖白，奖励用金色，行动提示用浅蓝。亮色装饰留给重要节点。状态用图标、边框和文字共同表达。锁定时说清缺少哪个前置，完成与待领奖要能区分 |
| 教程插图 | 两张地形背景为 1600×2400，[Mekanism 工艺图](../kubejs/assets/_trailblazer/textures/quests/mekanism_process/21.png)等有 2560×1280 的横图。家具插图有宽幅和普通横幅两种比例 | 首屏用缩略图与编号步骤，保留点击查看原图和可复制的材料名。将操作步骤与插画分开维护。高分辨率源图保留在制作端，按最终显示尺寸导出 |

**先确定主题的唯一维护来源。** [主题 v1](../kubejs/assets/ftbquests/ftb_quests_theme.txt)与[主题 v2](../resourcepacks/Gothening_awt/assets/ftbquests/ftb_quests_theme.txt)使用相同资源路径。v2 增加形状、锁、勾和连线。节点显式写入 `awt_circle` 181 次、`awt_diamond` 109 次、`awt_hexagon` 1 次。两个版本都引用 `awt` 背景，单独保留 v1 仍要确认背景提供方。建议将必需图标和背景放到保证加载的资源层，按 [NeoForge 资源规则](https://docs.neoforged.net/docs/1.21.1/resources/)验证默认、关闭可选包和 F3+T 三种状态。为形状写一页图例，先清查现有用途，再统一语义。

### 5.2　读得清、按得准，也能关闭干扰　T33

- **可读性。** 1366×768 与 1920×1080 至少各测两种可用 GUI 缩放，再检查宽屏。覆盖锁定任务、预览、图鉴、物品提示、队伍页和断线提示。在最终截图上测重要普通文字与合成背景对比度，建议目标 4.5:1，大字 3:1。半透明贴图不能直接用配置色值判断。[Xbox 对比度指南](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/102)
- **HUD 和输入。** [路线追踪卡](../config/quest_clusters_editor-client.toml)、[装备信息](../config/inventoryhud-client.toml)、小地图、指南针与[按键提示](../config/smartkeyprompts-client.toml)会争用屏幕边缘。分别测徒步、战斗、箱子和高缩放界面。允许关闭或移动次要信息。文案中的 F2、F6 以实际绑定为准，给重绑和没有独立功能键的玩家保留菜单入口。
- **声音与动态效果。** `tlm_custom_pack` 内有 435 个 OGG 文件，文件数不能代表同时播放量。抽听多名同伴、机器密集、战斗倒计时与奖励提示同时出现时的遮蔽和重复频率。重要警报同时给图标与文字，静音时仍能理解。给非必要过场、循环运动和闪烁提供简化或静态选项，跳过动画不重复结算。[多感官提示](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/103)和[动态干扰控制](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/117)

### 5.3　把规则变化和文案更新放在同一次变更里　T34

[AE2 第 9 行](../config/ae2-common.toml)设置无限频道，任务文案第 839 行仍写 8 频道。保留本包规则，把[标准频道机制](https://guide.appliedenergistics.org/1.21.1/ae2-mechanics/channels/)移到扩展说明。同步复查委托时间、宝箱范围、票种、卡池保底和图鉴分母。新手排障统一用“缺少前置”“背包未检测”“物品已替换”三种具体提示。

[中文表](../config/ftbquests/quests/lang/zh_cn.snbt)含 3,250 个顶层键，[英文表](../config/ftbquests/quests/lang/en_us.snbt)只有 28 个，且有中文内容。键数不能直接换算翻译覆盖率。建议下一版明确标注主支持语言。英文优先补安装错误、不可逆操作、关键任务和进服提示。中文表按对象类型和 ID 比对，有 285 个任务、26 个目标、13 个奖励的文案 ID 未命中当前对象。先核对历史映射与外部来源，禁止批量删除。两份资源中的 7 个异文键集中在 `kaleidoscope_nether`，需在实际资源顺序下核对药效含义。

<a id="server"></a>

## 6　从单人整合包到能维护的独立服

### 6.1　开服能力的边界　T01、T10–T11、T23

已有[领地和强加载设置](../config/ftbchunks-world.snbt)、[任务异步写入](../config/quest_clusters_editor-common.toml)、[自动备份](../config/ftbbackups3-server.snbt)和[性能采样配置](../config/spark/config.json)。这些是可复用的基础，部分可能由模组生成。未见可复建的独立服发行流程、双端版本锁、多人长测或恢复记录。无法从这些文件确认外部测试环境的情况。[NeoForge 的物理端说明](https://docs.neoforged.net/docs/1.21.1/concepts/sides/)解释了单人游戏能用、专服仍可能缺类的原因。

1. **依赖清单。** 从完整实例记录精确的 Minecraft、NeoForge、Java 21、KubeJS、Rhino、FTB、Trailblazer 等版本，逐项记录来源、校验值、依赖、适用端和再分发方式。可用 [packwiz 端标记](https://packwiz.infra.link/reference/pack-format/mod-toml/)与[专服安装模式](https://packwiz.infra.link/tutorials/installing/packwiz-installer/)。自动分类后人工核对。比如 [FTB Backups 3 的 1.21.1 说明](https://docs.feed-the-beast.com/mod-docs/1.21.1/mods/suite/Backups-3/)要求双端安装。
2. **脚本与资源。** 207 个服务端、13 个启动和 31 个客户端脚本中，前两类有 28 个文件直接引用 Java 类或原生事件名。优先核实[Mekanism 注册](../kubejs/startup_scripts/registry/chemicals/brine_line.js)、[探索者指南针修复](../kubejs/server_scripts/06_gameplay/minecraft/compass_prevpos_fix.js)、Excessive Utilities、LootJS、FTB 和 Gateways。支持单人的客户端保留服务端逻辑。双方保留所需的启动注册、数据和任务。根目录 `quest_clusters/view_state.json` 与 `config/ftbquests/quests/quest_clusters` 内的任务定义分开处理。
3. **目录和覆盖。** 按 [NeoForge 配置类型](https://docs.neoforged.net/docs/1.21.1/misc/config/)核对不自动同步的公共配置。服主保管本机参数、名单、密钥与世界覆盖。[Essentials 默认文件](../defaultconfigs/ftbessentials-server.snbt)有效内容为空，[实例配置](../config/ftbessentials.snbt)含多项选项。将正式推荐值放进对应版本支持的默认层，重启核对。保留 [FTB Chunks 世界覆盖](https://docs.feed-the-beast.com/mod-docs/1.21.1/mods/suite/Chunks/config/)和服主已改的规则。
4. **可复建验收。** 按 [NeoForge 服务器安装流程](https://docs.neoforged.net/user/docs/server/)在空目录使用锁定安装器和 `--installServer`，由服主阅读并接受 EULA。提供 Windows、Linux 和托管面板的工作目录、启动和正常停服说明。直连封测开启身份验证和白名单，管理权限与普通账号分开，无需求保持远程控制关闭。[Java 版服务器属性](https://minecraft.wiki/w/Server.properties)
5. **联机同步。** 两个普通玩家同时进服、切维度、打开大图鉴、领任务和重连，再试较高延迟。分开记录加入至可操作、任务同步和首帧绘制。任务目录约 1.98 MiB，磁盘大小不能代替网络数据量。[NeoForge 自定义载荷限制](https://docs.neoforged.net/docs/1.21.1/networking/payload/)针对单条消息，排查时先确定实际通道、编码和分片。[宠物目标第 27–57 行](../kubejs/server_scripts/06_gameplay/trailblazer/danheng_pets.js)会接收客户端通知，能影响奖励的事实应在服务端复核。

### 6.2　先解决探索和离线工厂的成本　T17–T19

| 场景 | 项目证据 | 建议对照及必须保留的功能 |
|---|---|---|
| 新世界 | [自动预生成](../config/gothening_chunky_autogen.json)关闭，主世界方形预设中心 `(-650,-640)`、半径 512。[已取消的旧任务](../config/chunky/tasks/minecraft/overworld.properties)中心 `(-64,16)`、半径 128。[脚本第 30–54、139–165 行](../kubejs/server_scripts/06_gameplay/chunky/autogen.js)向世界目录上溯两级，合法零坐标会回退，启动或已有任务即可写初始化标志 | 在单人、独立服、自定义世界名与零坐标测试。分别识别未开始、进行中、取消和完成。发行排除开发机旧任务，升级保留服主任务。按[预生成指南](https://github.com/pop4959/Chunky/wiki/Pregeneration)先小范围记录每千区块耗时和磁盘增量 |
| 随机传送 | [第 260–305 行](../config/ftbessentials.snbt)允许 500–25,000 格、最多尝试 100 次、冷却 600 秒，黑名单仅末地，注释提示未考虑领地 | 先测实际出生点、维度和受保护落点。将可用范围收在已生成区域并给视距留余量。核验稀有结构、维度资源和返程可达。不要直接预生成整个 25,000 格范围 |
| 离线工厂 | FTB Chunks 认领 500、强加载 25，团队取成员最大值。硬上限 0 表示无附加上限，闲置回收 0 表示不自动回收。默认离线加载看权限。[Mekanism](../config/Mekanism/general.toml)允许锚升级和稳定器。AE2 空间锚允许随机刻与实体生成 | 25 不能当全服上限。A 组保留现状，B 组试每队 9 个区块与同值硬上限，另测 `never` 要求至少一名队员在线。逐个停用设备，比较下线、全空、重启及上线时的区块、物流与产量。[任务第 684 行](../config/ftbquests/quests/chapters/32774c8bd3a4c086.snbt)需要空间锚，不直接删物品 |
| 指南针 | [Explorer’s Compass](../config/explorerscompass-common.toml)半径上限 32,767，结构异步关闭，主线程预算每刻 20 ms。[Traveler’s Compass](../config/travelerscompass-common.toml)全服每刻扫描 8 次，允许生成或加载 2 块，可查玩家背包、容器和 Lootr | 20 ms 是上限。先单独试 10 ms，再单测禁止搜索未生成区块。记录多人同搜的命中率、用时、慢刻与隐私边界。对陌生队私人库存默认建议不提供定位 |
| 连锁采集和领地 | [连锁上限 256、冷却 0 tick](../config/ftbultimine-server.snbt)。FTB Chunks 的领地 PvP 为 `always`，模拟玩家为 `check` | 分开比较上限 64 和增加冷却。核对收益、耐久、满背包、领地边界、管道、模拟玩家和传送命令。与服主的合作或对战规则一致。配置本身不能证明保护失效 |

### 6.3　备份必须能够恢复　T02、T24、T36

现有计划间隔 60 分钟，最多 12 份、总量 50 GB，附加文件为空，关服不强制备份。按仓库注释，仅在线或上次备份后有人上线才计入自动备份条件。若离线工厂持续运转，无人时可能缺少新恢复点。容量限制也会影响实际保留份数。[FTB Backups 3 配置](https://docs.feed-the-beast.com/mod-docs/1.21.1/mods/suite/Backups-3/config/)

**演练顺序**　正常停服并等待异步写入结束 → 备份完整世界、玩家、团队、领地、相关实例文件和匹配的旧版清单 → 隔离目录用旧版恢复并验账 → 另一份副本升级 → 失败时恢复旧版文件与升级前快照。禁止旧版直接写入唯一的已迁移存档。保留隔离副本，记录最近可恢复进度和恢复到能进服所需时间。

<a id="perf"></a>

## 7　性能优化按实际开销排队

### 7.1　先建立能复现的对照　T20、T23–T24

建议记录同一版本、同一存档快照、固定路线、相同启动参数与硬件。记清 Java 版本、CPU 和实际核数限制、堆上限、总内存、磁盘、分辨率、视距、模拟距离、玩家数与实体密度。每组先预热 2 分钟，再采样 5 分钟，交替跑三轮。冷启动、进服和重载单测。每轮只改一个变量，差异小于同组波动时不宣称优化成功。

| 性能问题 | 最有效的对照 | 判断结果需要的记录 |
|---|---|---|
| 进菜单慢、重载失败 | 完整资源与精简候选，冷启动与二次启动 | 到菜单秒数、资源报错、峰值内存、重试次数 |
| 大图鉴、战斗时卡顿 | 空白小章与家具章，折叠与展开，追踪开关、粒子密集场景 | P95 帧时间、最长卡顿、界面可操作时间和客户端采样 |
| 多人新区域卡顿 | 同一已生成路线与新区域，玩家同行与分散 | 各维度区块增量、生成耗时、主线程热点、上传流量、进服与传送耗时 |
| 空服仍慢 | 同一工厂在线、下线、撤除强加载、备份中与重启后 | 加载区块、实体、方块实体、产量、磁盘写入、GC 暂停与回收后内存走势 |

按无人、2、5、10 人逐档测试，到目标人数或首次不达标为止。可先以稳定游玩阶段 P95 MSPT ≤ 40 ms、P99 ≤ 50 ms 作为试验目标。根据 [spark 对 TPS 和 MSPT 的说明](https://spark.lucko.me/docs/guides/TPS-and-MSPT)，20 TPS 的平均每刻预算为 50 ms。分位数是本项目建议，缺逐刻数据时标未测，不从均值推算。单列每分钟超过 50 ms 的次数、备份尖峰、最慢一刻和恢复时间。视距 8、模拟距离 6 可分别作为对照，复查刷怪、农场与机器范围。

在安装版支持时，用 `/spark tps` 看概况。先 `/spark profiler start` 走完路线，以 `/spark profiler stop --save-to-file` 保存本地。再用 `/spark profiler start --only-ticks-over 50` 单独采慢刻并同样停止。客户端使用 `/sparkc`。命令以[安装版帮助与文档](https://spark.lucko.me/docs/Command-Usage)为准。最后至少运行一次 6 小时中后期混合负载，并另测跨日与备份。只公布通过测试的机器、阶段、人数和规则组合。

### 7.2　优先看哪些脚本　T21

| 优先路径 | 为什么测 | 有采样支持后再改 |
|---|---|---|
| [生态刷怪第 34–68、118–136 行](../kubejs/server_scripts/06_gameplay/flavor_immersed_daily_argo/fida_spawning.js) | 每 400 tick 水陆两组，每位合格玩家每组最多 8 次候选。8 人最多 128 次进入范围检查，许多候选会提前退出 | 计候选、访问实体数和耗时。按维度在当轮复用区块计数，成功生成即更新。保留水平距离、水陆与区块密度上限 |
| [村民就职](../kubejs/server_scripts/06_gameplay/minecraft/mob_modify/villager_force_job.js) | 每 100 tick 按玩家扫描约 192×96×192 范围。多人可能覆盖同一交易大厅 | 按维度和村民去重，分批找工作站。验证占用、补货、卸载与重进 |
| [营火治疗](../kubejs/server_scripts/06_gameplay/minecraft/healing_campfire.js)和背包轮询 | 营火已有 `getChunkNow` 与区块去重。多个物品检查集中在 20 tick 的倍数 | 保留去重，先快速判断物品类型，再错开低频扫描。复测熄灭、拆除、边缘治疗、钠遇水和指南针修复 |
| 任务存档与并发 | 异步写入仍需主线程采集数据。[Lithium](../config/lithium.properties)关闭两项优化，[ModernFix](../config/modernfix-mixins.properties)启用跳过冗余保存，[FastSuite](../config/fastsuite.cfg)给工作台保留单线程 | 查安装版本与兼容原因。录整点存档、频繁领奖和正常停机。不要同时打开多项并行选项掩盖数据一致性问题 |

### 7.3　菜单资源和发行大小分开处理　T22、T35

[FancyMenu 预载](../config/fancymenu/options.txt)与[额外预载脚本](../kubejs/client_scripts/main_menu_toggle/fancymenu_texture_preload.js)都列出同三张图。`_trailblazer:textures/gui/loading/world_loading.png` 在本仓库展开文件和随附 ZIP 中未找到，外部模组可能提供。缺图时仍可能在渲染前重试。先查实际绑定日志。三图齐全时比较只用原生预载的效果。缺图时逐张缓存成功状态，限制失败重试，仅记录一次错误并显示后备图，资源重载后再查。[FancyMenu 预载说明](https://docs.fancymenu.net/docs/en-US/preload-layouts)

FancyMenu 的 6 个 MJPG 与 1 个 MP4 共约 256.83 MiB，占当前跟踪文件约 64.6%。在所查文本中未直接匹配到文件名，仍可能由模组按约定访问。先核对片头、过场、跃迁、回顾和退出行为，再考虑可选高清资源。菜单、资源包、客户端资产、键位及根目录视图状态合计约 331.43 MiB，已包含上述媒体。另有约 38.19 MiB 的女仆自定义包要核对服务端需求。候选体积不代表可删除量、压缩包节省量或显存收益。[纹理尺寸与显示建议](https://docs.fancymenu.net/docs/en-US/optimizing-textures)

<a id="release"></a>

## 8　工程维护、发行和玩家支持　T01、T11–T12、T36

| 现在能定位的维护成本 | 建议形成的交付物 |
|---|---|
| [仓库说明](../README.md)很短。[BCC](../config/bcc-common.toml)有 `CHANGE_ME`，[更新检查](../config/modpack-update-checker/config.json)有示例名称与 `1.0.0`，仓库标识为 `0.1.0` | 让一份版本记录生成或核对更新显示、兼容提示、发行名称和校验清单。没启用的检查器不展示假版本。锁定非公开依赖获取方式 |
| [数据包目录](../datapacks/datapacks_for_trailblazers/pack.mcmeta)和[同名 ZIP](../datapacks/datapacks_for_trailblazers.zip)各有 42 个文件，换行规范化后 41 个相同。目录版另过滤 `avaritia` 和 `projecte` 进度 | 选择目录为维护源，生成单份发行物，结合[OpenLoader](../config/openloader/options.json)和游戏启用列表验证过滤效果。注明有意差异及回退办法 |
| [来源提示](../kubejs/client_scripts/starrail/starrail_item_sources.js)、[物品说明](../kubejs/client_scripts/starrail/starrail_item_tooltips.js)指向未随库提供的生成器。[农业说明](../kubejs/data/agricultural_unification/readme.md)提到已不存在的脚本目录 | 对生成物登记源文件、生成工具、命令与手工例外。优先保证同一输入能再次生成相同结果。材料、任务 ID 与注册项变化带迁移表 |
| 仓库跟踪了 JEI 本地世界数据、编辑器状态、开发机任务和指纹。`kubejs/config/web_server.json` 服务虽已关闭，认证字段非空 | 发行白名单排除本机状态、密钥、日志、测试存档和本建议目录。配置示例留空。若认证值曾生效并被共享，先撤销或轮换，按[敏感信息处置指引](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)评估后续措施 |
| [LFS 规则](../.gitattributes)仅覆盖 `idle.mjpg`。第三方模组、模型、音效和贴图来源不由顶层许可统一说明 | 用已取回对象的工作区构建并校验，避免[源码归档只带指针](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/managing-git-lfs-objects-in-archives-of-your-repository)。维护来源、版本、作者、许可与允许的分发方式。发布到相应平台前分别查 [Modrinth](https://support.modrinth.com/en/articles/8797527-obtaining-modpack-permissions) 或 [CurseForge](https://support.curseforge.com/support/solutions/articles/9000197908-exporting-a-modpack-for-curseforge-project-submission) 的要求 |

**建议的检查顺序。** 每次改动先检查语法、必需任务引用、显式重名、禁用物品交集和发行文件。对已知例外写清理由及适用版本。模组加载后再核对注册表、配方与标签。常规脚本重载、任务重载、资源重载各执行两轮，涉及注册的变更完整重启。最后在旧档副本验证数据迁移。可参考 [KubeJS 重载说明](https://kubejs.com/wiki/other/homepage)、[FTB Quests 命令](https://docs.feed-the-beast.com/mod-docs/1.21.1/mods/suite/Quests/Developer/Commands/)与 [NeoForge Game Tests](https://docs.neoforged.net/docs/1.21.1/misc/gametest/)。

**让反馈能直接进入开发。** 发布页分开写给新玩家、升级玩家和服主。每版列出兼容范围、已知限制、回退步骤和本轮实测场景。缺陷表收集版本、平台、单人或专服、世界来源、队伍与权限、复现步骤、期望和实际结果、脱敏日志。美术问题追加分辨率、GUI 缩放、资源顺序和截图。性能问题追加世界阶段、人数与采样。可按 [GitHub 问题表单](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms)组织，不要求玩家上传完整存档或身份信息。

<a id="method"></a>

## 9　复核方法与交接

在仓库根目录可以先用 Git 定位最重要的几组证据。下列命令只读，查到结果后需结合上下文判定。

~~~powershell
git rev-parse --short HEAD
git grep -n -F 'player.inventory.clear()' -- kubejs/server_scripts
git grep -n -F 'moremekanismprocessing:dust_platinum' -- config/ftbquests config/item_obliterator.json5 kubejs/data/oei
git grep -n -E 'cardboard_from_pulp|raw_native_silver_to_silver_ingot_blasting' -- kubejs/server_scripts
git grep -n -E 'force_load_mode|max_force_loaded_chunks|allowChunkloading|spatialAnchorEnableRandomTicks' -- config/ftbchunks-world.snbt config/Mekanism/general.toml config/ae2-common.toml
~~~

任务统计按 SNBT 对象读取，保留长整数和 16 位十六进制 ID。沿依赖边去重计数，不把可达节点当作必经节点。当前 1,204 条任务依赖、29 条章节前置、11 个链接、1,532 个集群成员引用、200 次奖励表引用均能找到对应目标。字面扫描不执行 KubeJS，不展开动态配方、正则禁用项或 JAR 内逻辑。图鉴目标按标签与自定义目标类型分别计数。文本键按对象类型和 ID 比对。文件体积按工作树文件字节计算，换行与 LFS 取回状态会影响结果。

**交接时请把“确认有声明”“运行时复现”“修复后回归”分开记录。** 任务、数值、视觉和部署的具体放行条件见[开发清单](./TODO.md)。
