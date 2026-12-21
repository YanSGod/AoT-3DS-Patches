[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# 进击的巨人 3DS 系列模拟器补丁

按游戏选择画面、文字、语音或帧率补丁，下载前请核对版本。

## 选择你的游戏

**仅供模拟器使用，请勿安装到 3DS 实机。**

- [进击的巨人 ～人类最后之翼～ ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-3DS.zip) · `00040000000DF800` · 面部亮块 · 字间切线 (更新版) → `Patcher.html`
- [进击的巨人 ～人类最后之翼～ CHAIN ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-CHAIN-3DS.zip) · `0004000000134500` · 面部亮块 · 字间切线 → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/CHAIN-60FPS.zip)
- [进击的巨人 2 ～未来的坐标～ ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Future-Coordinates-3DS.zip) · `00040000001AA200` · 黑屏 · 字间切线 → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/MNZ-60FPS.zip)
- [死地逃生 ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Escape-from-Certain-Death-3DS.zip) · `00040000001AE100` · 音乐正常但没有对白 · 开场 GPU 地址报错 → `JFS.html`

**[60 FPS β](../FPS60/README.md)** · 仅限指定的中文公开测试版，已含画面修复。模拟速度保持 100%，无需叠加。

[JFS.html · 死地逃生 · EN / 中文](../JFS/README.md)

## 画面与文字 · Patcher.html

[常见问题](#faq) · [兼容性](#compatibility) · [卸载与恢复](#recovery) · [故障原理](#rendering) · [已知问题与后续计划](#roadmap)

## 5× · Citra

高分辨率下的字间切线修复适用于 CHAIN 和《未来的坐标》的本体及更新版，以及初代的更新版。各语言共用此修复。只加载一份合并 IPS。

![5× · Citra](glyphs.png)

两侧均为 5 倍内部分辨率。看箭头上方的字边，左图是修复前，右图是修复后。字体、字重和字距保持不变。

- **进击的巨人 ～人类最后之翼～** · `00040000000DF800`
- **进击的巨人 ～人类最后之翼～ CHAIN** · `0004000000134500`
- **进击的巨人 2 ～未来的坐标～** · `00040000001AA200`

[Patcher.html](../Patcher.html) · 选好游戏，打开已解密的 .3ds 或 .cci 文件，另存修正版或导出 code.ips。

## IPS

关闭模拟器，把对应的 IPS 改名为 code.ips，按下方路径放入用户目录。不要与修正版 ROM 叠加。

`load/mods/<Title ID>/code.ips`

- 进击的巨人 ～人类最后之翼～ · [未更新本体](../patches/The-Last-Wings-of-Mankind-Base.ips) / [更新版](../patches/The-Last-Wings-of-Mankind-Update.ips)
- 进击的巨人 ～人类最后之翼～ CHAIN · [未更新本体](../patches/The-Last-Wings-of-Mankind-CHAIN-Base.ips) / [更新版](../patches/The-Last-Wings-of-Mankind-CHAIN-Update.ips)
- 进击的巨人 2 ～未来的坐标～ · [未更新本体](../patches/Attack-on-Titan-2-Future-Coordinates-Base.ips) / [更新版](../patches/Attack-on-Titan-2-Future-Coordinates-Update.ips)

<a name="faq"></a>

## 常见问题

- 无法应用补丁。请确认游戏选对了，且文件没打过补丁。
- 画面没变？先确认启动的是修正版。若用 IPS，请检查补丁路径，在日志中搜索“patching code.bin”，再重启游戏，不要读取即时存档。
- 安卓需要装 CIA 吗？不用。模拟器支持 IPS 就能按上面的路径安装。浏览器内存不足时，可在电脑上打好补丁再传到手机。

<a name="compatibility"></a>

## 兼容性

- 三作均已测试日版未更新本体和一套更新程序。只改文本和贴图、程序不变的翻译版可以共用补丁。模拟器另装的更新可能覆盖 ROM 里的程序，使用 IPS 时请以实际加载的程序为准。

| 3DS | Title ID | IPS |
|---|---|---|
| 进击的巨人 ～人类最后之翼～ | 00040000000DF800 | 未更新本体 / 更新版 |
| 进击的巨人 ～人类最后之翼～ CHAIN | 0004000000134500 | 未更新本体 / 更新版 |
| 进击的巨人 2 ～未来的坐标～ | 00040000001AA200 | 未更新本体 / 更新版 |

- 已在 Windows 上用 Citra Nightly 2104 诊断版和 Vulkan 测试开场。Android、MMJ、Azahar 和 OpenGL 尚未验证。

<a name="recovery"></a>

## 卸载与恢复

- 退出模拟器，备份存档。如果用的是修正版 ROM，重新打开原文件即可。
- 如果用的是 IPS，把这次添加的 code.ips 移出 mods 目录。如有旧补丁，从备份还原。重启后在游戏内读档，确认进度。

<a name="rendering"></a>

## 故障原理

- 初代和 CHAIN 缩小辉光贴图时用了错误的过滤方式，导致艾伦的脸和头发上出现亮块。补丁改用线性过滤，保留辉光。
- 《未来的坐标》绘制辅助画面时可能沿用上一轮的深度缓冲，导致场景被遮住。补丁在这一步解除深度绑定，绘制主画面时再恢复。

[research.md](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/blob/main/docs/research.md)

<a name="roadmap"></a>

## 已知问题与后续计划

- 强逆光下仍可能有雾感。修正版 ROM 遇到无法识别的模拟器，会沿用原来的绘制方式。
- 后续计划测试安卓 IPS 加载、电脑版 Azahar、OpenGL 和更多任务。反馈时请注明场景、模拟器版本、显卡、分辨率和补丁类型。请勿上传游戏或存档。

[GitHub Issues](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose)
