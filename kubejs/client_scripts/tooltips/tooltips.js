// Item tooltip definitions.

// Flame Chase Artifacts Hero items inherit CuriosTootip3Item, which always appends
// .text1/.text2 (missing from lang) and never reads .shift_text. Remove the missing
// lines and show the intended skill details only while Shift is held.
ItemEvents.modifyTooltips(event => {
	if (!Platform.isLoaded('flame_chase_artifacts')) {
		return
	}

	const heroItems = [
		'flame_chase_artifacts:cerces',
		'flame_chase_artifacts:coin_of_whimsy',
		'flame_chase_artifacts:coronal_radiance',
		'flame_chase_artifacts:deepest_dark',
		'flame_chase_artifacts:evernight',
		'flame_chase_artifacts:eye_of_twilight',
		'flame_chase_artifacts:hand_of_shadow',
		'flame_chase_artifacts:janus',
		'flame_chase_artifacts:lance_of_fury',
		'flame_chase_artifacts:mnestia',
		'flame_chase_artifacts:permansor_terrae',
		'flame_chase_artifacts:phagousa',
		'flame_chase_artifacts:talanton'
	]

	for (const id of heroItems) {
		var itemName = id.slice(id.indexOf(':') + 1)
		var text1 = Text.translatable('tooltip.flame_chase_artifacts.' + itemName + '.text1')
		var text2 = Text.translatable('tooltip.flame_chase_artifacts.' + itemName + '.text2')

		event.modify(id, { shift: false }, tooltip => {
			tooltip.removeText(text1)
			tooltip.removeText(text2)
		})

		event.modify(id, { shift: true }, tooltip => {
			tooltip.removeText(text1)
			tooltip.removeText(text2)
			tooltip.add([Text.translatable('tooltip.flame_chase_artifacts.' + itemName + '.shift_text')])
		})
	}
})

ItemEvents.modifyTooltips(event => {
	event.add('minecraft:glow_berries', [Text.of('食用后获得发光 I（5 秒）')])
})
