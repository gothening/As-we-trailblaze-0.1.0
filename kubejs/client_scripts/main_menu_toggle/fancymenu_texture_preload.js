const $Minecraft = Java.loadClass('net.minecraft.client.Minecraft');
const $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');
const $LayerHandler = Java.loadClass(
    'de.keksuccino.fancymenu.customization.layer.ScreenCustomizationLayerHandler'
);
const $ScreenInitPost = Java.loadClass(
    'net.neoforged.neoforge.client.event.ScreenEvent$Init$Post'
);
const $ScreenRenderPre = Java.loadClass(
    'net.neoforged.neoforge.client.event.ScreenEvent$Render$Pre'
);

const fancyMenuBackgroundTextures = [
    'gothening:textures/gui/title/as_we_trailblaze.png',
    'gothening:textures/gui/loading/loading_steve_with_english.png',
    '_trailblazer:textures/gui/loading/world_loading.png'
];

let fancyMenuBackgroundBound = false;
let fancyMenuBackgroundPreloadErrorLogged = false;
let fancyMenuBackgroundFirstTickLogged = false;
let fancyMenuBackgroundAvailabilityState = null;

function preloadFancyMenuBackgrounds(force) {
    if (!fancyMenuBackgroundFirstTickLogged) {
        fancyMenuBackgroundFirstTickLogged = true;
        console.info('[FancyMenuPreload] Preload listener active');
    }

    if ($LayerHandler.isMinecraftCurrentlyReloading()) {
        fancyMenuBackgroundBound = false;
        return;
    }

    if (force) fancyMenuBackgroundBound = false;
    if (fancyMenuBackgroundBound) return;

    try {
        var mc = $Minecraft.getInstance();
        var resourceManager = mc.getResourceManager();

        var resourceLocations = fancyMenuBackgroundTextures.map(path =>
            $ResourceLocation.parse(path)
        );

        var resourceAvailability = resourceLocations.map(location =>
            resourceManager.getResource(location).isPresent()
        );

        var availabilityState = resourceAvailability.join(',');

        if (availabilityState !== fancyMenuBackgroundAvailabilityState) {
            fancyMenuBackgroundAvailabilityState = availabilityState;
            console.info(
                '[FancyMenuPreload] Resource availability: ' +
                availabilityState
            );
        }

        var resourcesAvailable = resourceAvailability.every(Boolean);
        if (!resourcesAvailable) return;

        resourceLocations.forEach(location =>
            mc.getTextureManager().bindForSetup(location)
        );

        fancyMenuBackgroundBound = true;
        console.info('[FancyMenuPreload] Bound menu background textures');
    } catch (error) {
        if (!fancyMenuBackgroundPreloadErrorLogged) {
            fancyMenuBackgroundPreloadErrorLogged = true;
            console.warn('[FancyMenuPreload] Texture preload failed: ' + error);
        }
    }
}

ClientEvents.loggedIn(() => preloadFancyMenuBackgrounds(true));
NativeEvents.onEvent(
    $ScreenInitPost,
    event => preloadFancyMenuBackgrounds(true)
);
NativeEvents.onEvent($ScreenRenderPre, event => preloadFancyMenuBackgrounds());
