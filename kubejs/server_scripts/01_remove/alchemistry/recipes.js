// The nine fission/fusion reactor machine items above are removed without a replacement;
// client_scripts/removed_alchemistry_reactors.js hides them in recipe viewers too.

ServerEvents.recipes(event => {
    const removedOutputs = [
    'alchemistry:fission_chamber_controller',
    'alchemistry:fusion_chamber_controller',
    'alchemistry:fission_core',
    'alchemistry:fusion_core',
    'alchemistry:reactor_casing',
    'alchemistry:reactor_glass',
    'alchemistry:reactor_energy',
    'alchemistry:reactor_input',
    'alchemistry:reactor_output',
    ]
    for (const output of removedOutputs) {
        event.remove({ output: output })
    }
})
