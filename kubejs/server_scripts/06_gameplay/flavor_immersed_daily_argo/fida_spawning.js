;(() => {
    const BlockPos = Java.loadClass('net.minecraft.core.BlockPos')
    const Heightmap = Java.loadClass('net.minecraft.world.level.levelgen.Heightmap$Types')
    const BlockTags = Java.loadClass('net.minecraft.tags.BlockTags')
    const BiomeTags = Java.loadClass('net.minecraft.tags.BiomeTags')
    const FluidTags = Java.loadClass('net.minecraft.tags.FluidTags')
    const GameRules = Java.loadClass('net.minecraft.world.level.GameRules')
    const Registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')

    const namespace = 'flavor_immersed_daily_argo:'
    const poultry = ['duck', 'goose', 'quail', 'pigeon', 'turkey']
    const land = poultry.concat(['bullfrog', 'bamboorat'])
    const fresh = [
        'bass', 'bighead_carp', 'black_carp', 'black_fish', 'catfish',
        'chinese_carp', 'crucian_carp', 'goby', 'grass_carp',
        'hairy_crab', 'loach', 'mandarin_fish', 'mud_crab', 'pleco',
        'prawn', 'rectum', 'redfin', 'silver_carp', 'swimming_crab',
        'tench', 'tilapia', 'turtle'
    ]
    const salt = [
        'anglerfish', 'brown_crab', 'chinese_mackerel', 'eel',
        'grouper', 'hairtail', 'japanese_halfbeak', 'king_crab',
        'lobster', 'pacific_saury', 'sardine', 'silvery_pomfret',
        'swordfish', 'tuna'
    ]
    const bottomDwellers = ['anglerfish', 'brown_crab', 'eel', 'grouper', 'king_crab', 'lobster']
    const landIds = land.map(name => namespace + name)
    const waterIds = fresh.concat(salt).map(name => namespace + name)

    function pick(list, random) {
        return list[random.nextInt(list.length)]
    }

    function track(index, entity) {
        if (!entity.isAlive() || entity.isRemoved()) return
        const id = String(Registries.ENTITY_TYPE.getKey(entity.getType()))
        const buckets = waterIds.indexOf(id) >= 0 ? index.water :
            landIds.indexOf(id) >= 0 ? index.land : null
        if (!buckets) return
        const key = Math.floor(entity.getX() / 16) + ',' + Math.floor(entity.getZ() / 16)
        if (!buckets[key]) buckets[key] = []
        buckets[key].push(entity)
    }

    function hasRoom(level, pos, aquatic, index) {
        if (!index.ready) {
            for (const entity of level.getAllEntities()) track(index, entity)
            index.ready = true
        }
        const buckets = aquatic ? index.water : index.land
        const cx = Math.floor(pos.getX() / 16)
        const cz = Math.floor(pos.getZ() / 16)
        let area = 0
        let chunk = 0
        for (let x = cx - 4; x <= cx + 4; x++) {
            for (let z = cz - 4; z <= cz + 4; z++) {
                const bucket = buckets[x + ',' + z]
                if (!bucket) continue
                for (const entity of bucket) {
                    if (!entity.isAlive() || entity.isRemoved()) continue
                    if (x === cx && z === cz && ++chunk >= (aquatic ? 4 : 2)) return false
                    const dx = entity.getX() - pos.getX()
                    const dz = entity.getZ() - pos.getZ()
                    if (dx * dx + dz * dz <= 4096 && ++area >= (aquatic ? 24 : 12)) return false
                }
            }
        }
        return true
    }

    function isWater(level, pos) {
        return level.getFluidState(pos).getTags().toList().contains(FluidTags.WATER)
    }

    function attempt(level, player, aquatic, index) {
        const random = level.getRandom()
        for (let i = 0; i < 8; i++) {
            const angle = random.nextDouble() * Math.PI * 2
            const distance = 24 + random.nextDouble() * 24
            const column = new BlockPos(
                Math.floor(player.getX() + Math.cos(angle) * distance),
                level.getMinBuildHeight(),
                Math.floor(player.getZ() + Math.sin(angle) * distance)
            )
            if (!level.isLoaded(column)) continue

            let pos = level.getHeightmapPos(
                aquatic ? Heightmap.OCEAN_FLOOR : Heightmap.MOTION_BLOCKING_NO_LEAVES,
                column
            )
            if (!level.isLoaded(pos)) continue
            const biomeHolder = level.getBiome(pos)
            const biome = String(biomeHolder.getKey().location().getPath())
            let candidates

            if (aquatic) {
                candidates = biomeHolder.tags().toList().contains(BiomeTags.IS_OCEAN) ? salt : fresh
            } else {
                const ground = level.getBlockState(pos.below())
                const groundId = String(Registries.BLOCK.getKey(ground.getBlock()))
                if (
                    !ground.getTags().toList().contains(BlockTags.DIRT) &&
                    !ground.getTags().toList().contains(BlockTags.SAND) &&
                    groundId !== 'minecraft:gravel' && groundId !== 'minecraft:mud'
                ) continue
                if (!level.getBlockState(pos).isAir()) continue
                if (!level.getBlockState(pos.above()).isAir()) continue
                if (level.getMaxLocalRawBrightness(pos) < 9) continue

                candidates = biome.indexOf('bamboo_jungle') >= 0
                    ? ['bamboorat']
                    : biome.indexOf('swamp') >= 0 || biome.indexOf('mangrove') >= 0
                        ? ['bullfrog']
                        : biome.indexOf('river') >= 0 || biome.indexOf('beach') >= 0
                            ? ['duck']
                            : poultry
            }

            const species = pick(candidates, random)
            if (aquatic) {
                if (candidates === salt && bottomDwellers.indexOf(species) < 0) {
                    const top = level.getHeightmapPos(Heightmap.MOTION_BLOCKING_NO_LEAVES, column)
                    const depth = top.getY() - pos.getY()
                    if (depth < 2) continue
                    pos = pos.above(random.nextInt(depth - 1))
                }
                if (!isWater(level, pos) || !isWater(level, pos.above())) continue
            }
            if (!hasRoom(level, pos, aquatic, index)) continue
            const entity = level.createEntity(namespace + species)
            if (entity == null) continue
            entity.setPos(pos.getX() + 0.5, pos.getY() + (aquatic ? 0.2 : 0), pos.getZ() + 0.5)
            entity.spawn()
            const added = level.getEntity(entity.getUUID())
            if (added != null) track(index, added)
            return
        }
    }

    ServerEvents.tick(event => {
        if (event.server.getTickCount() % 400 !== 0) return
        const level = event.server.overworld()
        if (!level.getGameRules().getBoolean(GameRules.RULE_DOMOBSPAWNING)) return

        const index = { ready: false, water: {}, land: {} }
        for (const player of level.players) {
            if (player.isSpectator()) continue
            // FIDA already schedules land herds. Keep only the aquatic supplement here.
            if (level.getRandom().nextFloat() < 0.5) attempt(level, player, true, index)
        }
    })
})()
