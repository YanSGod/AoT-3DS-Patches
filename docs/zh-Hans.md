[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# 离线 ROM 补丁工具

[常见问题](#faq) · [兼容性](#compatibility) · [卸载与恢复](#recovery) · [故障原理](#rendering) · [已知问题与后续计划](#roadmap)

**仅供模拟器使用，请勿安装到 3DS 实机。**

- **进击的巨人 ～人类最后之翼～** · `00040000000DF800`
- **进击的巨人 ～人类最后之翼～ CHAIN** · `0004000000134500`
- **进击的巨人 2 ～未来的坐标～** · `00040000001AA200`

用浏览器打开 [Patcher.html](../Patcher.html)，选择原始 .3ds 或 .cci 文件，校验通过后另存修正版。

## IPS

IPS 只适用于未打补丁的 ROM。核对完整 SHA-256，下载对应补丁。关闭模拟器，把补丁改名为 code.ips，按下方路径放进模拟器用户目录。

`load/mods/<Title ID>/code.ips`

- 进击的巨人 ～人类最后之翼～ · SHA-256 [7a570039](../patches/The-Last-Wings-of-Mankind.ips)
- 进击的巨人 ～人类最后之翼～ CHAIN · SHA-256 [7e3bc306](../patches/The-Last-Wings-of-Mankind-CHAIN.ips)
- 进击的巨人 2 ～未来的坐标～ · SHA-256 [45ed50c9](../patches/Attack-on-Titan-2-Future-Coordinates-45ed50c9.ips) / [e875ec67](../patches/Attack-on-Titan-2-Future-Coordinates-e875ec67.ips)

[SHA-256](../README.md#sha-256) · [IPS](../README.md#ips)

<a name="faq"></a>

## 常见问题

- 文件不匹配？请检查原文件的 SHA-256。已经打过补丁的文件无法再次使用。改后缀也不能把 CIA 转成 .3ds。
- 画面没变？先确认启动的是修正版。若用 IPS，请检查补丁路径，在日志中搜索“patching code.bin”，再重启游戏，不要读取即时存档。
- 安卓需要装 CIA 吗？不用。模拟器支持 IPS 就能按上面的路径安装。浏览器内存不足时，可在电脑上打好补丁再传到手机。

<a name="compatibility"></a>

## 兼容性

- 表中只列 SHA-256 前八位。下载前请核对完整的 64 位校验值，不能只看 Title ID。

| 3DS | SHA-256 | ROM / IPS |
|---|---|---|
| 进击的巨人 ～人类最后之翼～ | 7a570039 | Patcher.html / IPS |
| 进击的巨人 ～人类最后之翼～ CHAIN | 7e3bc306 | Patcher.html / IPS |
| 进击的巨人 2 ～未来的坐标～ | 45ed50c9 | Patcher.html / IPS |
| 进击的巨人 2 ～未来的坐标～ | e875ec67 | 仅限 IPS |

- 已在 Windows 上用 Citra Nightly 2104 诊断版和 Vulkan 测试开场。Android、MMJ、Azahar 和 OpenGL 尚未验证。

[SHA-256](https://github.com/YanSGod/AoT-3DS-Rendering-Fix#sha-256)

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
