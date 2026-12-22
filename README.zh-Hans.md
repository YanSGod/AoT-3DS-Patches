# 进击的巨人 3DS 系列模拟器补丁

[English](README.md)

![进击的巨人三作模拟器补丁](docs/cover.png)

[打开补丁下载页](https://yansgod.github.io/AoT-3DS-Patches/?lang=zh-Hans)

选择游戏，下载对应的离线工具。

需要修改对白、替换文字贴图或制作影片字幕时，可使用 [AoT Localization Studio 翻译器](https://github.com/YanSGod/AoT-3DS-Localization-Tools/blob/main/README.zh-CN.md)。配套的日版定位索引也收录了《逃出死地》前八篇追加剧情。

日版本体产品码为《人类最后之翼 CHAIN》 **BG2J**、《未来的坐标》 **AKPJ**、《逃出死地》 **AEVJ**。旧附件和源码中的 CHAIN、MNZ、JFS 是工程标识。初版《人类最后之翼》与 CHAIN 的补丁分开使用。

| 作品 | 修复内容 | 普通补丁 | 帧率补丁 |
|---|---|---|---|
| 人类最后之翼 | 面部亮块，更新版另修复字间切线 | [下载](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v0.3.1-beta/Wings-3DS.zip) | — |
| 人类最后之翼 CHAIN | 面部亮块、字间切线 | [下载](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v0.3.1-beta/Wings-CHAIN-3DS.zip) | [60 帧测试版](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/fps60-beta.2/CHAIN-60FPS.zip) |
| 未来的坐标 | 黑屏、字间切线 | [下载](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v0.3.1-beta/Future-Coordinates-3DS.zip) | [60 帧测试版](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/fps60-beta.2/MNZ-60FPS.zip) |
| 逃出死地 | 对白缺失、启动时图形地址报错 | [下载](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v0.3.1-beta/Escape-from-Certain-Death-3DS.zip) | — |

## 修复前后对比

左侧是原画面，右侧是修复后。第一排看《未来的坐标》的城镇黑屏，下面两排看《人类最后之翼》和 CHAIN 中艾伦嘴角、头发上的亮块。

![Before and after](docs/compare.png)

## 怎样选版本？

画面异常选普通补丁，想提高帧率选 60 帧。工具会自动核对程序版本。

## 逃出死地

有背景音乐却没有对白时，日志可能显示 `Failed to decode AAC buffer`。工具会补齐语音帧头。开场出现 `invalid physical address` 时，同一个工具也会调整图形缓冲区。打开包内网页，选择一次游戏文件，再把生成的压缩包解压到 `load/mods/`。生成包含个人游戏语音，请勿分享。

| Citra 2104 · DSP HLE | 修复前 | 修复后 |
|---|---:|---:|
| Failed to decode AAC buffer | 541 / 545 | 0 |
| Invalid physical address | 9 | 0 |
| AAC Shutdown | 14 | 14 |

[开场回放记录](JFS/README.md) · 关闭警告不等于丢失对白。

## 五倍分辨率下的字间切线

![5×](docs/glyphs.png)

[常见问题](docs/zh-Hans.md#faq) · [兼容性](docs/zh-Hans.md#compatibility) · [卸载与恢复](docs/zh-Hans.md#recovery) · [故障原理](docs/zh-Hans.md#rendering) · [已知问题与后续计划](docs/zh-Hans.md#roadmap)
