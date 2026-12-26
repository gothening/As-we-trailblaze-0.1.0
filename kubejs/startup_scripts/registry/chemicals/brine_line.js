// NeoForge 1.21.1 / KubeJS 2101.7 / Mekanism 10.7
// Independent brineline namespace; no dependency on Generic Compounds.
(() => {
  StartupEvents.registry('item', event => {
    event.create('brineline:sodium').texture('brineline:item/sodium')
      .displayName('钠').tooltip('化学性质非常活泼的元素');
  });
  StartupEvents.registry('fluid', event => {
    [['molten_sodium_chloride', 0xE4D8AA, 1074], ['sodium_hydroxide_solution', 0xD5EBEE, 300]].forEach(spec => {
      const f = event.create('brineline:' + spec[0]);
      f.stillTexture('minecraft:block/water_still').flowingTexture('minecraft:block/water_flow')
        .tint(spec[1]).translucent().type(t => t.temperature(spec[2]).density(1250).viscosity(1400)
          .descriptionId('fluid.brineline.' + spec[0]));
      f.displayName(spec[0] === 'molten_sodium_chloride' ? '熔融氯化钠' : '氢氧化钠溶液');
    });
  });
  const API = Java.loadClass('mekanism.api.MekanismAPI');
  const Chemical = Java.loadClass('mekanism.api.chemical.Chemical');
  const Builder = Java.loadClass('mekanism.api.chemical.ChemicalBuilder');
  const RL = Java.loadClass('net.minecraft.resources.ResourceLocation');
  NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.registries.RegisterEvent'), event => {
    if (event.getRegistryKey().location().toString() === 'mekanism:chemical') {
      event.register(API.CHEMICAL_REGISTRY_NAME, RL.parse('brineline:sodium_hydroxide'),
        () => new Chemical(Builder.builder().tint(0xD5EBEE)));
    }
  });

  const Registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
  const LiquidBlock = Java.loadClass('net.minecraft.world.level.block.LiquidBlock');
  const FluidTags = Java.loadClass('net.minecraft.tags.FluidTags');
  const Explosion = Java.loadClass('net.minecraft.world.level.Level$ExplosionInteraction');
  const EntityItem = Java.loadClass('net.minecraft.world.entity.item.ItemEntity');
  const cfgPath = 'kubejs/config/brine_line.json';
  const cfg = JsonIO.read(cfgPath) || { sodiumReactions: true, explosionPower: 2,
    cooldownTicks: 20, blockDamage: true, affectCreative: true };
  const power = Math.max(0, Math.min(10, Number(cfg.explosionPower) || 2));
  const cooldown = Math.max(1, Math.floor(Number(cfg.cooldownTicks) || 20));
  function isSodium(stack) {
    return !stack.isEmpty() && String(Registries.ITEM.getKey(stack.getItem())) === 'brineline:sodium';
  }
  function waterAt(level, pos) {
    return level.getBlockState(pos).getBlock() instanceof LiquidBlock && level.getFluidState(pos).is(FluidTags.WATER);
  }
  function react(entity, stack, cause) {
    const level = entity.level;
    if (level.isClientSide || cfg.sodiumReactions === false || !entity.isInWater() || !isSodium(stack)) return;
    const persistent = entity.getPersistentData();
    const now = level.getGameTime();
    if (persistent.contains('brineline_next') && now < persistent.getLong('brineline_next')) return;
    const pos = entity.blockPosition();
    const choices = [pos, pos.below(), pos.above()];
    let target = null;
    for (let i = 0; i < choices.length; i++) { if (waterAt(level, choices[i])) { target = choices[i]; break; } }
    if (target === null) return; // Never replace waterlogged machines/containers.
    persistent.putLong('brineline_next', now + cooldown);
    stack.shrink(1);
    level.explode(cause, target.getX() + 0.5, target.getY() + 0.5, target.getZ() + 0.5,
      power, cfg.blockDamage === false ? Explosion.NONE : Explosion.TNT);
    if (waterAt(level, target)) {
      level.setBlock(target, Registries.BLOCK.get(RL.parse('brineline:sodium_hydroxide_solution')).defaultBlockState(), 3);
    }
  }
  NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.event.tick.EntityTickEvent$Post'), event => {
    const entity = event.getEntity();
    if (entity instanceof EntityItem) react(entity, entity.getItem(), entity);
  });
  NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.event.tick.PlayerTickEvent$Post'), event => {
    const player = event.getEntity();
    if (player.level.isClientSide || cfg.sodiumReactions === false || !player.isInWater() ||
        (cfg.affectCreative === false && player.isCreative()) || player.isSpectator()) return;
    const inventory = player.getInventory();
    for (let slot = 0; slot < inventory.getContainerSize(); slot++) {
      const stack = inventory.getItem(slot);
      if (isSodium(stack)) { react(player, stack, null); inventory.setChanged(); break; }
    }
  });
})();
