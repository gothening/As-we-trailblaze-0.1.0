// 跳过原版「实验性设置」警告。1.21.1 里这类警告有三个来源，三个都必须分开认：
//   建世界  A) ConfirmExperimentalFeaturesScreen —— 选中的数据包要求实验性功能
//   建世界  B) ConfirmScreen(selectWorld.warning.experimental.*) —— WorldOpenFlows.confirmWorldCreation
//   载世界  C) BackupConfirmScreen(selectWorld.backupQuestion.experimental) —— WorldOpenFlows.askForBackup
// 只拦 ScreenEvent.Opening，拦下后替玩家点那个「继续」按钮，不动存档、服务端和语言文件。
//
// 为什么是点按钮而不是反射拿回调（2026-11-14 两次实机报错后的结论）：
//   1. Java.loadClass 返回 NativeJavaClass，只暴露被包装类的 static 成员：xxxClass.isInstance、
//      getDeclaredField、screen.getClass() 全都报 "no public instance field or method"。
//      类型判断只能用 instanceof，日志里也拼不出类名。
//   2. 唯一能在 Java 侧读私有字段的 ObfuscationReflectionHelper 在 net.neoforged.fml 下，
//      而 KubeJS 的 kubejs.classfilter.txt 里写着 "- net.neoforged.fml"，Java.loadClass 直接拒绝。
//      脚本里自己调 Field.setAccessible/get 又会撞 "caller-sensitive method using restricted lookup"。
//   3. 所以走原版自己的公开通道：Screen.init 先建控件，Screen.children 里按翻译键找到按钮，
//      调 Button.onPress()——和玩家鼠标点一下完全等价。
//
// 时序：Opening 里先把界面 init 出来拿到按钮，再取消事件（取消后 setScreen 不会再调 init，
// 界面一帧都不会显示），真正按下放到下一个客户端 tick，避开在 setScreen 里嵌套 runTick。
(function () {
  var screenOpeningClass = Java.loadClass(
    'net.neoforged.neoforge.client.event.ScreenEvent$Opening'
  )

  var clientTickPostClass = Java.loadClass(
    'net.neoforged.neoforge.client.event.ClientTickEvent$Post'
  )

  var confirmExperimentalClass = Java.loadClass(
    'net.minecraft.client.gui.screens.worldselection.ConfirmExperimentalFeaturesScreen'
  )

  var confirmScreenClass = Java.loadClass(
    'net.minecraft.client.gui.screens.ConfirmScreen'
  )

  var backupConfirmClass = Java.loadClass(
    'net.minecraft.client.gui.screens.BackupConfirmScreen'
  )

  var translatableContentsClass = Java.loadClass(
    'net.minecraft.network.chat.contents.TranslatableContents'
  )

  var buttonClass = Java.loadClass('net.minecraft.client.gui.components.Button')

  var minecraftClass = Java.loadClass('net.minecraft.client.Minecraft')

  // 标题键：只比翻译键，不做文本匹配。原版 jar 里这两个键都只有一个调用点。
  var CREATE_EXPERIMENTAL_TITLE = 'selectWorld.warning.experimental.title'
  var LOAD_EXPERIMENTAL_TITLE = 'selectWorld.backupQuestion.experimental'

  // 按钮键：ConfirmScreen 三参构造用的是 gui.yes/gui.no，五参构造可能给 gui.proceed，两个都认。
  var PROCEED_KEYS = ['gui.yes', 'gui.proceed']
  var BACKUP_SKIP_KEYS = ['selectWorld.backupJoinSkipButton']

  // 待按的按钮：Opening 里放进来，下一个客户端 tick 取走
  var pendingButton = null

  function textKey(component) {
    var contents = component.getContents()
    return contents instanceof translatableContentsClass
      ? '' + contents.getKey()
      : ''
  }

  function findButton(screen, keys) {
    var children = screen.children()
    var i
    var j
    var child
    var key

    for (i = 0; i < children.size(); i++) {
      child = children.get(i)
      if (!(child instanceof buttonClass)) continue
      key = textKey(child.getMessage())
      for (j = 0; j < keys.length; j++) {
        if (key === keys[j]) return child
      }
    }
    return null
  }

  function buttonKeysFor(screen) {
    if (screen instanceof confirmExperimentalClass) return PROCEED_KEYS
    if (
      screen instanceof confirmScreenClass &&
      textKey(screen.getTitle()) === CREATE_EXPERIMENTAL_TITLE
    ) {
      // 同一个类还用于数据包校验失败、弃用特性、低磁盘空间等警告，只认这个标题键
      return PROCEED_KEYS
    }
    if (
      screen instanceof backupConfirmClass &&
      textKey(screen.getTitle()) === LOAD_EXPERIMENTAL_TITLE
    ) {
      // 同一个类还用于旧版本世界备份确认和编辑世界「优化世界」，同样只认标题键
      return BACKUP_SKIP_KEYS
    }
    return null
  }

  NativeEvents.onEvent(screenOpeningClass, function (event) {
    try {
      var screen = event.getNewScreen()
      var keys = buttonKeysFor(screen)
      if (keys == null) return

      var button = findButton(screen, keys)
      if (button == null) {
        // 事件取消后 Minecraft.setScreen 不会再调 init，这里补一次，按钮才会存在
        var minecraft = minecraftClass.getInstance()
        screen.init(
          minecraft,
          minecraft.getWindow().getGuiScaledWidth(),
          minecraft.getWindow().getGuiScaledHeight()
        )
        button = findButton(screen, keys)
      }

      if (button == null) {
        // 找不到按钮就放过原版弹窗，别拦下来又什么都不做
        console.warn(
          '[Experimental Warning] button not found, showing the vanilla screen'
        )
        return
      }

      event.setCanceled(true)
      pendingButton = button
      console.info(
        '[Experimental Warning] Skipped one experimental warning screen'
      )
    } catch (err) {
      console.error('[Experimental Warning] not skipped: ' + err)
    }
  })

  // 下一个 tick 才真按：回调里会走 forceSetScreen -> runTick，别在 setScreen 里套一层
  NativeEvents.onEvent(clientTickPostClass, function (event) {
    var button = pendingButton
    if (button == null) return
    pendingButton = null
    try {
      button.onPress()
    } catch (err) {
      console.error('[Experimental Warning] press failed: ' + err)
    }
  })

  console.info(
    '[Experimental Warning] Registered; only the three experimental warnings are skipped'
  )
})()
