[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# 离线 ROM 修补工具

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
