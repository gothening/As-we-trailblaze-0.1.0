// Remove Ad Astra recipes for the specified items.
ServerEvents.recipes(event => {
    const outputs = [
        'ad_astra:calorite_tank',
        'ad_astra:rocket_nose_cone',
        'ad_astra:rocket_fin',
        'ad_astra:compressor',
        'ad_astra:desh_engine',
        'ad_astra:ostrum_engine',
        'ad_astra:calorite_engine',
        'ad_astra:gas_tank',
        'ad_astra:steel_tank',
        'ad_astra:desh_tank',
        'ad_astra:ostrum_tank',
        'ad_astra:nasa_workbench',
        'ad_astra:launch_pad',
        'ad_astra:engine_frame',
        'ad_astra:steel_engine',
        'ad_astra:fan',
        'ad_astra:steel_rod',
        'ad_astra:etrionic_capacitor',
        'ad_astra:steel_plate',
        'ad_astra:desh_plate',
        'ad_astra:ostrum_plate',
        'ad_astra:calorite_plate',
        'ad_astra:oxygen_sensor'
    ]

    for (const output of outputs) {
        event.remove({ output: output })
    }
})

ServerEvents.recipes(event => {
    const removedIds = [
    'ad_astra:fuel_bucket',
    'ad_astra:cryo_fuel_bucket',
    ]
    for (const id of removedIds) {
        event.remove({ id: id })
    }

    const removedOutputs = [
    'ad_astra:fuel_bucket',
    'ad_astra:cryo_fuel_bucket',
    ]
    for (const output of removedOutputs) {
        event.remove({ output: output })
    }

    const removedInputs = [
    'ad_astra:fuel_bucket',
    'ad_astra:cryo_fuel_bucket',
    ]
    for (const input of removedInputs) {
        event.remove({ input: input })
    }
})
