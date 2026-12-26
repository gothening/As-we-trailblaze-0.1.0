ServerEvents.recipes(event => {
    const removedIds = [
    'fidworkblock:jar/vinegar2',
    'fidworkblock:mortar/corn_0',
    'fidworkblock:mortar/kaolianggarin',
    'fidworkblock:mortar/landplaster_two',
    'fidworkblock:mortar/milletgrain',
    'fidworkblock:mortar/wheatflour_four',
    'fidworkblock:mortar/wheatflour_two',
    'fidworkblock:pot/pot_chinesecabbageinsoup',
    'fidworkblock:pot/pot_currystewedchicken',
    'fidworkblock:pressurecooker/congeewith_minced_porkand_preserved_egg',
    'fidworkblock:pressurecooker/stewedporkoffal',
    'fidworkblock:squeezingmachine/oil1',
    'fidworkblock:squeezingmachine/oil2',
    'fidworkblock:steambox/meatflourrool',
    'fidworkblock:wok/reducefatsnack',
    'fidworkblock:wok/spicypeanut',
    ]
    for (const id of removedIds) {
        event.remove({ id: id })
    }
})
