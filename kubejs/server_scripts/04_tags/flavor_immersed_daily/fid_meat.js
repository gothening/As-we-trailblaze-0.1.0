// Raw meat tags: organize uncooked meat items by animal species.

// Raw chicken and chicken parts.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily:raw_meats/chickens', [
        'flavor_immersed_daily:rawchickenneck',
        'flavor_immersed_daily:rawchickenwing',
        'flavor_immersed_daily:rawchickenwingtip',
        'flavor_immersed_daily:rawhalfofchickenleg',
        'flavor_immersed_daily:rawchickenlean',
        'flavor_immersed_daily:rawchickenhead',
        'flavor_immersed_daily:rawchickenleg',
        'flavor_immersed_daily:rawchickenass',
        'flavor_immersed_daily:rawchickenfeet',
        'flavor_immersed_daily:rawchickenbreast',
        'minecraft:chicken',
        'flavor_immersed_daily:rawchickenfork'
    ])
})

// Raw sheep meat and sheep parts.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily:raw_meats/sheep', [
        'minecraft:mutton',
        'flavor_immersed_daily:rawdicedsheepmeat',
        'flavor_immersed_daily:rawsheepface',
        'flavor_immersed_daily:rawsheeptail',
        'flavor_immersed_daily:rawsheeptailfat',
        'flavor_immersed_daily:rawsheepeye',
        'flavor_immersed_daily:rawsheepstomach',
        'flavor_immersed_daily:rawsheepliver',
        'flavor_immersed_daily:rawsheepintestine',
        'flavor_immersed_daily:rawsheepkidney',
        'flavor_immersed_daily:rawsheepheart',
        'flavor_immersed_daily:rawsheepsparerib',
        'flavor_immersed_daily:rawsheepspine',
        'flavor_immersed_daily:rawsheepfeet',
        'flavor_immersed_daily:rawsheepleg',
        'flavor_immersed_daily:rawsheepfat',
        'flavor_immersed_daily:rawsheepoffal',
        'flavor_immersed_daily:lambroll'
    ])
})

// Raw cattle meat and cattle parts.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily:raw_meats/cattle', [
        'flavor_immersed_daily:rawcattleface',
        'flavor_immersed_daily:rawcattlejoint',
        'flavor_immersed_daily:rawcattlestomach',
        'flavor_immersed_daily:rawcattlelung',
        'flavor_immersed_daily:rawcattlelung',
        'flavor_immersed_daily:rawcattleintestine',
        'flavor_immersed_daily:rawcattleheart',
        'flavor_immersed_daily:rawcattlefat',
        'flavor_immersed_daily:rawdicedcattlemeat',
        'flavor_immersed_daily:rawsnowflakebeef',
        'minecraft:beef',
        'flavor_immersed_daily:rawcattleleg',
        'flavor_immersed_daily:rawcattlefeet',
        'flavor_immersed_daily:rawcattletendon',
        'flavor_immersed_daily:bullhorn',
        'flavor_immersed_daily:bovinebone'
    ])
})

// Raw pig meat and pig parts.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily:raw_meats/pig', [
        'flavor_immersed_daily:rawdicedpigmeat',
        'flavor_immersed_daily:rawdicedpigmeat_2',
        'flavor_immersed_daily:rawpighead',
        'flavor_immersed_daily:rawpigear',
        'flavor_immersed_daily:rawpignose',
        'flavor_immersed_daily:rawpigtail',
        'flavor_immersed_daily:rawpigskin',
        'flavor_immersed_daily:rawpigstreakypork',
        'flavor_immersed_daily:rawpigtenderloin',
        'flavor_immersed_daily:rawpigsparerib',
        'flavor_immersed_daily:rawpigleg',
        'flavor_immersed_daily:rawpigfeet',
        'flavor_immersed_daily:rawpigfat',
        'flavor_immersed_daily:rawpigstomach',
        'flavor_immersed_daily:rawpiglung',
        'flavor_immersed_daily:rawpigliver',
        'flavor_immersed_daily:rawpigkidney',
        'flavor_immersed_daily:rawpigheart',
        'flavor_immersed_daily:rawpigintestine',
        'flavor_immersed_daily:rawpigcerebrum',
        'flavor_immersed_daily:raw_pigoffal',
        'flavor_immersed_daily:rawpigear',
        'minecraft:porkchop'
    ])
})


// Cooked meat tags: organize cooked meat items by animal species.

// Cooked sheep meat and sheep parts.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily:cooked_meats/sheep', [
        'flavor_immersed_daily:cookeddicedsheepmeat',
        'flavor_immersed_daily:cookedsheepface',
        'flavor_immersed_daily:cookedsheepeye',
        'flavor_immersed_daily:cookedsheeptail',
        'flavor_immersed_daily:cookedsheepstomach',
        'flavor_immersed_daily:cookedsheepliver',
        'flavor_immersed_daily:cookedsheepintestine',
        'flavor_immersed_daily:cookedsheepkidney',
        'flavor_immersed_daily:cookedsheepheart',
        'flavor_immersed_daily:cookedsheepsparerlip',
        'flavor_immersed_daily:cookedsheepspine',
        'flavor_immersed_daily:cookedsheepfeet',
        'flavor_immersed_daily:cookedsheepleg',
        'flavor_immersed_daily:cookedsheepfat'
    ])
})

// Cooked pig meat and pig parts.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily:cooked_meats/pig', [
        'minecraft:cooked_porkchop',
        'flavor_immersed_daily:cookedpigstreakmeat',
        'flavor_immersed_daily:cookeddicedpigmeat',
        'flavor_immersed_daily:cookedpigshreds',
        'flavor_immersed_daily:cookedpigtenderloin',
        'flavor_immersed_daily:cookedpignose',
        'flavor_immersed_daily:cookedpigtail',
        'flavor_immersed_daily:cookedpigskin',
        'flavor_immersed_daily:cookedpigstreakypork',
        'flavor_immersed_daily:cookedpigtenderloin',
        'flavor_immersed_daily:cookedpigsparerib',
        'flavor_immersed_daily:cookedpigleg',
        'flavor_immersed_daily:cookedpigfeet',
        'flavor_immersed_daily:cookedpigfat',
        'flavor_immersed_daily:cookedpigstomach',
        'flavor_immersed_daily:cookedpigintestine',
        'flavor_immersed_daily:cookedpigliver',
        'flavor_immersed_daily:cookedpigkidney',
        'flavor_immersed_daily:cookedpigheart',
        'flavor_immersed_daily:cookedpigcerebrum',
        'flavor_immersed_daily:cookedpigintestine',
        'flavor_immersed_daily:cookedpigface',
        'flavor_immersed_daily:cookedpigear'
    ])
})

// Cooked chicken meat and chicken parts.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily:cooked_meats/chicken', [
        'flavor_immersed_daily:cookedchickendiced',
        'flavor_immersed_daily:cookedchickenpiecepiece',
        'flavor_immersed_daily:cookedchickenhead',
        'flavor_immersed_daily:cookedchickenneck',
        'flavor_immersed_daily:cookedchickenwing',
        'flavor_immersed_daily:cookedchickenwingtip',
        'flavor_immersed_daily:cookedchickenfeet',
        'flavor_immersed_daily:cookedchickenlegwithleg',
        'flavor_immersed_daily:cookedchickenleg',
        'flavor_immersed_daily:cookedchickenpiece',
        'flavor_immersed_daily:cookedchickensteak',
        'flavor_immersed_daily:cookedchickenfork',
        'flavor_immersed_daily:cookedchickenass',
        'flavor_immersed_daily:cookedchickenheart',
        'flavor_immersed_daily:cookedchickenliver',
        'flavor_immersed_daily:roastchickenfork',
        'flavor_immersed_daily:cookedchickengizzard',
        'flavor_immersed_daily:cookedchickenbreast',
        'flavor_immersed_daily:cookedchickenlean',
        'flavor_immersed_daily:cookedhalfofchcikenleg',
        'flavor_immersed_daily:somkedchickenbreast'
    ])
})

// Cooked cattle meat and cattle parts.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily:cooked_meats/cattle', [
        'minecraft:cooked_beef',
        'flavor_immersed_daily:cookedcattleheart',
        'flavor_immersed_daily:cookedcattlejoint',
        'flavor_immersed_daily:cookedcattlestomach',
        'flavor_immersed_daily:cookedcattlelung',
        'flavor_immersed_daily:cookedcattleliver',
        'flavor_immersed_daily:cookedcattleintestine',
        'flavor_immersed_daily:cookeddicedcattle',
        'flavor_immersed_daily:cookedcattleface',
        'flavor_immersed_daily:cookedcattlemarbledbeef',
        'flavor_immersed_daily:cookedcattleleg',
        'flavor_immersed_daily:cookedcattlefeet',
        'flavor_immersed_daily:cookedcattletendon',
        'flavor_immersed_daily:cookedflakebeef',
        'kaleidoscope_cookery:cooked_cow_offal'
    ])
})


// Stewed meat tags: organize stewed meat items.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily:stewed_meats', [
        'flavor_immersed_daily:stewedchickenlivers',
        'flavor_immersed_daily:stewedchickenheart',
        'flavor_immersed_daily:stewedhalfchickenleg',
        'flavor_immersed_daily:stewedchickenleg',
        'flavor_immersed_daily:saucingbeef',
        'flavor_immersed_daily:stewedpigleg'
    ])
})

// Fried chicken tags: organize fried chicken items.
ServerEvents.tags('item', event => {
    event.add('flavor_immersed_daily:fries/chicken', [
        'flavor_immersed_daily:friedchickenleg',
        'flavor_immersed_daily:crispypistolleg',
        'flavor_immersed_daily:friedchickenwing',
        'flavor_immersed_daily:friedchickencorn',
        'flavor_immersed_daily:friedchickenchop',
        'flavor_immersed_daily:colonelchickennuggets'
    ])
})