# 进击的巨人 3DS 系列模拟器补丁

[English](README.md)

修复角色模型缺失、城镇黑屏、面部亮块和对白缺失。《人类最后之翼 CHAIN》和《未来的坐标》支持一键开启渲染修复与 60 帧。

### 《未来的坐标》任务选择画面

| 修复前 · 角色只剩零碎轮廓 | 修复后 · 角色完整显示 |
|---|---|
| ![模型缺失](docs/model-before.png) | ![模型恢复](docs/model-after.png) |

两次回放使用同一游戏文件和高清贴图。看画面左侧的艾伦。

[打开补丁下载页](https://yansgod.github.io/AoT-3DS-Patches/?lang=zh-Hans)

| 作品 | 修复内容 | 正式版 | 单独工具 |
|---|---|---|---|
| 人类最后之翼 | 面部亮块，更新版另修复字间切线 | [下载](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.0.0/Wings-3DS.zip) | — |
| 人类最后之翼 CHAIN | 面部亮块、字间切线 | [下载](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.0.0/Wings-CHAIN-3DS.zip) | [60 帧](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/fps60-beta.2/CHAIN-60FPS.zip) |
| 未来的坐标 | 模型缺失、黑屏、字间切线 | [下载](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.0.0/Future-Coordinates-3DS.zip) | [60 帧](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/fps60-beta.2/MNZ-60FPS.zip) |
| 逃出死地 | 对白缺失、启动时图形地址报错 | [下载](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.0.0/Escape-from-Certain-Death-3DS.zip) | — |

### 选择补丁

下载对应游戏的正式版。CHAIN 和《未来的坐标》打开 **Patcher.html** 默认同时应用两项，也可选「仅渲染修复」或「仅 60 帧」。含 60 帧时启动新副本，模拟速度设为 100%，停用外部更新和 IPS。单独工具只调整帧率，无需叠加。IPS 只修复画面。

### 城镇黑屏与面部亮块

![Before and after](docs/compare.png)

## 逃出死地

有背景音乐却没有对白时，日志可能显示 `Failed to decode AAC buffer`。工具会补齐语音帧头。开场出现 `invalid physical address` 时，同一个工具也会调整图形缓冲区。打开包内网页，选择一次游戏文件，再把生成的压缩包解压到 `load/mods/`。生成包含个人游戏语音，请勿分享。

| Citra 2104 · DSP HLE | 修复前 | 修复后 |
|---|---:|---:|
| Failed to decode AAC buffer | 541 / 545 | 0 |
| Invalid physical address | 9 | 0 |
| AAC Shutdown | 14 | 14 |

[开场回放记录](AEVJ/README.md) · 关闭警告不等于丢失对白。

## 五倍分辨率下的字间切线

![5×](docs/glyphs.png)

[常见问题](docs/zh-Hans.md#faq) · [兼容性](docs/zh-Hans.md#compatibility) · [卸载与恢复](docs/zh-Hans.md#recovery) · [故障原理](docs/zh-Hans.md#rendering) · [已知问题与后续计划](docs/zh-Hans.md#roadmap)

需要修改对白、替换文字贴图或制作影片字幕时，可使用 [AoT Localization Studio 翻译器](https://github.com/YanSGod/AoT-3DS-Localization-Tools/blob/main/README.zh-CN.md)。配套的日版定位索引也收录了《逃出死地》前八篇追加剧情。
