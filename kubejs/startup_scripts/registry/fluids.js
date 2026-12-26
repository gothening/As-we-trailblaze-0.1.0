// Startup fluid registrations.
StartupEvents.registry('fluid', event => {
    event.create('mekanismelements:californium')
        .displayName('锎')
        .tint(0xC2185B)
        .stillTexture('mekanismelements:block/liquid/liquid')
        .flowingTexture('mekanismelements:block/liquid/liquid_flow')
        .noBlock()
        .noBucket()
})
