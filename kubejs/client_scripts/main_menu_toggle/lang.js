// Restore vanilla difficulty names overridden by TheTitansNeo.
// Namespace must be thetitansneo: KubeJS lang defaults to the kubejs namespace,
// and a different namespace is merged later by the mod's own lang file, so it loses.
ClientEvents.lang('zh_cn', event => {
	event.add('thetitansneo', 'options.difficulty.peaceful', '和平')
	event.add('thetitansneo', 'options.difficulty.easy', '简单')
	event.add('thetitansneo', 'options.difficulty.normal', '普通')
	event.add('thetitansneo', 'options.difficulty.hard', '困难')
	event.add('thetitansneo', 'options.difficulty.hardcore', '极限')
	// 修复 quark:crab 中文名被运行时注入成「猪」的问题：用 quark 命名空间在 KubeJS LAST 虚拟包（资源栈最高优先级）覆盖。
	event.add('quark', 'entity.quark.crab', '螃蟹')
})

ClientEvents.lang('en_us', event => {
	event.add('thetitansneo', 'options.difficulty.peaceful', 'Peaceful')
	event.add('thetitansneo', 'options.difficulty.easy', 'Easy')
	event.add('thetitansneo', 'options.difficulty.normal', 'Normal')
	event.add('thetitansneo', 'options.difficulty.hard', 'Hard')
	event.add('thetitansneo', 'options.difficulty.hardcore', 'Hardcore')
})
