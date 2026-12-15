[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# 离线 ROM 修补工具

[常见问题与故障排查](#faq) · [各版本兼容性列表](#compatibility) · [卸载及恢复教程](#recovery) · [渲染故障原理分析](#rendering) · [已知问题与开发路线图](#roadmap)

**仅支持 SHA-256 校验值匹配的文件。仅供模拟器使用，请勿安装到 3DS 实机。**

- **进击的巨人 ～人类最后之翼～** · `00040000000DF800`
- **进击的巨人 ～人类最后之翼～ CHAIN** · `0004000000134500`
- **进击的巨人 2 ～未来的坐标～** · `00040000001AA200`

1. [Patcher.html](../Patcher.html) → **选择 ROM**  (.3ds / .cci)
2. 选择自己的游戏文件。全程在本机处理，另存新副本并保留原文件。
3. 正在校验 → **保存修正版**
4. 直接启动新副本，不要叠加 IPS。恢复时打开原文件。已测 Windows Citra Vulkan，安卓待验证。

## IPS

也可使用外挂。先核对 SHA-256，关闭模拟器后把对应的 IPS 放在用户目录下。两种方式请勿叠加。

`load/mods/<Title ID>/code.ips`

- 进击的巨人 ～人类最后之翼～ · SHA-256 [7a570039](../patches/The-Last-Wings-of-Mankind.ips)
- 进击的巨人 ～人类最后之翼～ CHAIN · SHA-256 [7e3bc306](../patches/The-Last-Wings-of-Mankind-CHAIN.ips)
- 进击的巨人 2 ～未来的坐标～ · SHA-256 [45ed50c9](../patches/Attack-on-Titan-2-Future-Coordinates-45ed50c9.ips) / [e875ec67](../patches/Attack-on-Titan-2-Future-Coordinates-e875ec67.ips)

⚠ 文件不匹配、已修改或已打补丁，请核对具体版本。 读取或校验失败，请改用新版电脑浏览器。

[SHA-256](../README.md#sha-256) · [IPS](../README.md#ips)

<a name="faq"></a>

## 常见问题与故障排查

- 提示文件不匹配？核对原始 .3ds 或 .cci 文件的完整 SHA-256。修正版不能重复打补丁，改扩展名也不能把 CIA 转成 .3ds。
- 画面没变化？只保留一种修复方式。使用 IPS 时，检查模拟器用户目录下的 `load/mods/<Title ID>/code.ips`，再在日志中搜索“patching code.bin”。完全退出后重新启动，别读即时存档。
- 手机要装 CIA 吗？不用。浏览器内存不足时可在电脑上生成修正版再传到手机。使用 IPS 前先确认模拟器支持加载。

<a name="compatibility"></a>

## 各版本兼容性列表

- 下表只显示原文件 SHA-256 的前八位，选择前请核对全部 64 位。即使 Title ID 相同，未列出的文件也未经验证。

| 3DS | SHA-256 | Patcher.html / IPS |
|---|---|---|
| 进击的巨人 ～人类最后之翼～ | 7a570039 | Patcher.html / IPS |
| 进击的巨人 ～人类最后之翼～ CHAIN | 7e3bc306 | Patcher.html / IPS |
| 进击的巨人 2 ～未来的坐标～ | 45ed50c9 | Patcher.html / IPS |
| 进击的巨人 2 ～未来的坐标～ | e875ec67 | 仅限 IPS |

- 已在 Windows 的 Citra Nightly 2104 诊断版上用 Vulkan 测试开场场景。Android、MMJ、Azahar 和 OpenGL 尚未验证。请勿安装到 3DS 实机。

[SHA-256](https://github.com/YanSGod/AoT-3DS-Rendering-Fix#sha-256)

<a name="recovery"></a>

## 卸载及恢复教程

- 完全退出模拟器并备份游戏存档。若使用修正版 ROM，改为打开保留的原文件，确认能正常进入游戏后再处理修正版。
- 若使用 IPS，只把本次添加的 code.ips 移出 mods 目录。如曾替换旧文件，从备份还原。重新启动游戏，在游戏内读取存档确认进度，勿删除存档目录。

<a name="rendering"></a>

## 渲染故障原理分析

- 初代和 CHAIN 在缩小辉光贴图时选错了过滤方式，亮块叠回画面后盖住艾伦的脸和头发。改用线性采样可以保留辉光。
- 《未来的坐标》的辅助绘制可能沿用上一次的深度缓冲，遮挡场景。补丁在辅助绘制时解除深度绑定，回到主画面时恢复。

[research.md](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/blob/main/docs/research.md)

<a name="roadmap"></a>

## 已知问题与开发路线图

- 强逆光下仍可能有雾感。修正版 ROM 无法识别模拟器时会沿用原绘制方式。后续任务尚未全面验证。
- 接下来测试 Android 加载 IPS、电脑版 Azahar、OpenGL 和后续任务。反馈请附具体场景、模拟器版本、显卡、分辨率和修复方式，勿上传游戏或存档。

[GitHub Issues](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose)
