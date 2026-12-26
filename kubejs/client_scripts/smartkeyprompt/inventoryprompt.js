// 背包悬浮提示：由事件驱动（屏幕开/关 + 鼠标移动/点击）触发，去掉每帧反射。
// 只在相关屏幕且鼠标/槽位状态变化时计算 hover，平时零开销。

var skpInventoryPromptItems = [
    ['key.mouse.left', '拿取全部'],
    ['key.mouse.right', '拿取一半'],
    ['key.mouse.middle', '整理物品栏'],
    ['key.mouse.wheel', '快速填充'],
    ['key.keyboard.left.control', '查看描述'],
    ['key.keyboard.r', '查看配方'],
    ['key.keyboard.u', '查看用途'],
    ['key.keyboard.a', '添加书签'],
    ['key.keyboard.k', '压缩一组'],
    ['key.keyboard.left.shift', '操作整组'],
    ['key.keyboard.tab', '长按查看百科']
];

var skpInventoryPromptLastError = '';
var skpPromptActive = false;
var skpLastMouseKey = '';

function skpMouseKey() {
    try {
        return Client.mouseHandler.xpos() + ',' + Client.mouseHandler.ypos();
    } catch (error) {
        return '';
    }
}

function skpInventoryPromptLogError(context, error) {
    var currentErrorText = context + ': ' + String(error);

    if (currentErrorText !== skpInventoryPromptLastError) {
        console.info('[SKP背包提示] ' + currentErrorText);

        skpInventoryPromptLastError = currentErrorText;
    }
}

function skpEndlessInventoryHoveredItem(screen) {
    var page = screen.getFrameWork().getDisplayingPage();

    if (page == null) {
        return null;
    }

    var minecraftWindow = Client.getWindow();
    var screenWidth = minecraftWindow.getScreenWidth();
    var screenHeight = minecraftWindow.getScreenHeight();
    var guiWidth = minecraftWindow.getGuiScaledWidth();
    var guiHeight = minecraftWindow.getGuiScaledHeight();

    if (
        screenWidth <= 0 ||
        screenHeight <= 0 ||
        guiWidth <= 0 ||
        guiHeight <= 0
    ) {
        return null;
    }

    // Endless Inventory 的公开 API 接收 GUI 缩放后的屏幕坐标。
    var mouseX =
        Client.mouseHandler.xpos() *
        guiWidth /
        screenWidth;
    var mouseY =
        Client.mouseHandler.ypos() *
        guiHeight /
        screenHeight;

    return page.getHoveredOrClickedItem(mouseX, mouseY);
}

function skpIsRelevantScreen() {
    var currentScreen = Client.screen;
    var screenName = currentScreen
        ? String(currentScreen).split('@')[0]
        : '';

    if (
        screenName ===
        'net.minecraft.client.gui.screens.inventory.InventoryScreen'
    ) {
        return true;
    }

    if (
        screenName ===
        'net.minecraft.client.gui.screens.inventory.CreativeModeInventoryScreen'
    ) {
        try {
            return currentScreen.isInventoryOpen();
        } catch (error) {
            return false;
        }
    }

    return (
        screenName ===
        'com.kwwsyk.endinv.common.client.gui.EndlessInventoryScreen'
    );
}

function skpComputeHover() {
    if (!skpIsRelevantScreen()) {
        if (skpPromptActive) {
            skpPromptActive = false;
            SkpUtils.promptUtils.disablePromptByGroup('inventory_hover');
        }
        return;
    }

    skpPromptActive = true;

    var currentScreen = Client.screen;
    var isEndlessInventory =
        String(currentScreen).split('@')[0] ===
        'com.kwwsyk.endinv.common.client.gui.EndlessInventoryScreen';

    var hoveringItem = false;
    var inventoryPromptReadFailed = false;

    try {
        var hoveredInventorySlot = currentScreen.getSlotUnderMouse();

        hoveringItem =
            hoveredInventorySlot != null &&
            !hoveredInventorySlot.getItem().isEmpty();
    } catch (error) {
        inventoryPromptReadFailed = true;
        skpInventoryPromptLogError('读取容器槽位失败', error);
    }

    if (isEndlessInventory && !hoveringItem) {
        try {
            var hoveredPageItem =
                skpEndlessInventoryHoveredItem(currentScreen);

            hoveringItem =
                hoveredPageItem != null &&
                !hoveredPageItem.isEmpty();
        } catch (error) {
            inventoryPromptReadFailed = true;
            skpInventoryPromptLogError(
                '读取 Endless Inventory 页面物品失败',
                error
            );
        }
    }

    if (!inventoryPromptReadFailed) {
        skpInventoryPromptLastError = '';
    }

    if (hoveringItem) {
        SkpUtils.promptUtils.enablePromptByGroup('inventory_hover');
    } else {
        SkpUtils.promptUtils.disablePromptByGroup('inventory_hover');
    }
}

// HUD.tick() 每帧末尾都会 KeyPromptCache.clear()，
// 所以 custom() 必须每帧重新注册；只在脚本加载时注册一次的话，
// 第一帧就被清掉，之后一条都不会显示。
// hover 计算仍只在「鼠标位置变化」时做，平时不做反射调用。
ClientEvents.tick(function (event) {
    if (!event.player) {
        return;
    }

    if (!skpIsRelevantScreen()) {
        if (skpPromptActive) {
            skpPromptActive = false;
            SkpUtils.promptUtils.disablePromptByGroup('inventory_hover');
        }

        skpLastMouseKey = '';
        return;
    }

    skpInventoryPromptItems.forEach(([key, label]) => {
        SkpUtils.promptUtils.custom(
            'inventory_hover',
            key,
            label
        );
    });

    var mouseKey = skpMouseKey();

    if (mouseKey === skpLastMouseKey) {
        return;
    }

    skpLastMouseKey = mouseKey;
    skpComputeHover();
});

// 点击会改变槽位内容但鼠标没动，强制下一帧重算一次。
// 注意：NeoForge 1.21.1 没有 ScreenEvent$MouseMoved，也没有 $Open / $Close，
// 正确名字是 $Opening / $Closing，鼠标移动只能靠每帧比对坐标。
var ScreenEvent = 'net.neoforged.neoforge.client.event.ScreenEvent';

function skpLoadEvent(name) {
    try {
        return Java.loadClass(ScreenEvent + '$' + name);
    } catch (error) {
        console.warn('[SKP背包提示] 事件类缺失，跳过注册: ' + name);
        return null;
    }
}

var EvMousePressed = skpLoadEvent('MouseButtonPressed$Pre');

if (EvMousePressed) {
    NativeEvents.onEvent(EvMousePressed, function (event) {
        skpLastMouseKey = '';
    });
}
