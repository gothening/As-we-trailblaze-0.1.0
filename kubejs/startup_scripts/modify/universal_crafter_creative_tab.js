// Creative tab visibility tweaks.

// Universal Crafter registers its block item but does not add it to any
// creative tab, so it is not visible in creative inventory or search.
if (Platform.isLoaded('universal_crafter')) {
	StartupEvents.modifyCreativeTab('minecraft:functional_blocks', event => {
		event.add('universal_crafter:universal_crafter')
	})
}

// MekanismSun supernova storage/transmission items are removed from recipes
// and should no longer appear in their creative tab either.
StartupEvents.modifyCreativeTab('mekanismsun:mekanismsun', event => {
	const removedItems = [
		'mekanismsun:supernova_chemical_tank',
		'mekanismsun:supernova_fluid_tank',
		'mekanismsun:supernova_energy_cube',
		'mekanismsun:supernova_bin',
		'mekanismsun:supernova_universal_cable',
		'mekanismsun:supernova_mechanical_pipe',
		'mekanismsun:supernova_pressurized_tube',
		'mekanismsun:supernova_logistical_transporter',
		'mekanismsun:supernova_thermodynamic_conductor'
	]

	for (const id of removedItems) {
		event.remove(id)
		event.removeFromSearch(id)
	}
})
