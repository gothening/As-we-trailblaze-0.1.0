// ProjectE 宝石套：9x9 终末工作台（tier 4）。图案结构照搬 Re:Avaritia 无尽套装四件，
// 键位与无尽套的 I/N/X/C 一一对应：N=星云宝石(中子锭框) R=炽热玛瑙宝石(原 ATO 红宝石)
// S=澄晶宝石(原 ATO 蓝宝石)：ATO 移除后四宝石无矿源，功能性配方改用原神宝石
// S=蓝宝石(晶体基质) H=猪巫妖之心(催化剂，每件 ≤2)
ServerEvents.recipes(event => {
    const { avaritia } = event.recipes;

    avaritia.shaped_table(4, 'projecte:gem_helmet', [
        '  NNNNN  ',
        ' NRRRRRN ',
        ' N HRH N ',
        ' NRRRRRN ',
        ' NRRRRRN ',
        ' NR R RN ',
        '         ',
        '         ',
        '         '
    ], {
        N: 'enderscape:nebulite', R: 'primogemcraft:agnidus_agate_gemstone', H: 'allthemodium:piglich_heart'
    }).id('kubejs:gem_helmet_extreme');

    avaritia.shaped_table(4, 'projecte:gem_chestplate', [
        ' NN   NN ',
        'NNN   NNN',
        'NNN   NNN',
        ' NRRRRRN ',
        ' NRRHRRN ',
        ' NRRRRRN ',
        ' NRRRRRN ',
        ' NRRRRRN ',
        '  NNNNN  '
    ], {
        N: 'enderscape:nebulite', R: 'primogemcraft:agnidus_agate_gemstone', H: 'allthemodium:piglich_heart'
    }).id('kubejs:gem_chestplate_extreme');

    avaritia.shaped_table(4, 'projecte:gem_leggings', [
        'NNNNNNNNN',
        'NRRRHRRRN',
        'NRNNHNNRN',
        'NRN   NRN',
        'NSN   NSN',
        'NRN   NRN',
        'NRN   NRN',
        'NRN   NRN',
        'NNN   NNN'
    ], {
        N: 'enderscape:nebulite', R: 'primogemcraft:agnidus_agate_gemstone', S: 'primogemcraft:varunada_lazurite_gemstone', H: 'allthemodium:piglich_heart'
    }).id('kubejs:gem_leggings_extreme');

    avaritia.shaped_table(4, 'projecte:gem_boots', [
        '         ',
        '         ',
        '         ',
        ' NNN NNN ',
        ' NHN NHN ',
        ' NRN NRN ',
        'NNRN NRNN',
        'NRRN NRRN',
        'NNNN NNNN'
    ], {
        N: 'enderscape:nebulite', R: 'primogemcraft:agnidus_agate_gemstone', H: 'allthemodium:piglich_heart'
    }).id('kubejs:gem_boots_extreme');
});
