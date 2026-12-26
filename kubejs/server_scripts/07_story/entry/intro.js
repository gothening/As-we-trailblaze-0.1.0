// L0 entry-world intro trigger.
const L0Component = Java.loadClass('net.minecraft.network.chat.Component');
const L0ChatFormatting = Java.loadClass('net.minecraft.ChatFormatting');
const L0TitlePacket = Java.loadClass('net.minecraft.network.protocol.game.ClientboundSetTitleTextPacket');
const L0SubtitlePacket = Java.loadClass('net.minecraft.network.protocol.game.ClientboundSetSubtitleTextPacket');

const L0_FLAG = 'gothening_l0_spawned';
const L0_STAGE_1 = 'gothening_l0_stage_1';

function ensureL0Intro(player) {
    if (player.persistentData.getBoolean(L0_FLAG)) return;

    player.persistentData.putBoolean(L0_FLAG, true);
    player.stages.add(L0_STAGE_1);
    player.stages.sync();

    player.connection.send(new L0TitlePacket(
        L0Component.literal('进入Minecraft世界').withStyle(L0ChatFormatting.GOLD, L0ChatFormatting.BOLD)
    ));
    player.connection.send(new L0SubtitlePacket(
        L0Component.literal('接收频道...星穹列车...成功！').withStyle(L0ChatFormatting.WHITE, L0ChatFormatting.BOLD)
    ));
    player.displayClientMessage(
        L0Component.literal('欢迎来到Minecraft世界'),
        false
    );

    console.info('L0 intro shown for ' + player.getGameProfile().getName());
}

PlayerEvents.loggedIn(event => {
    ensureL0Intro(event.player);
});

let L0_catchUpChecked = false;
ServerEvents.tick(event => {
    if (L0_catchUpChecked) return;
    L0_catchUpChecked = true;

    event.server.players.forEach(player => {
        ensureL0Intro(player);
    });
});
