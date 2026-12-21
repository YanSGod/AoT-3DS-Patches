# 进击的巨人 3DS 系列模拟器补丁

[English](https://github.com/YanSGod/AoT-3DS-Patches/blob/main/README.en.md)

![城墙暮色](https://github.com/YanSGod/AoT-3DS-Patches/blob/main/docs/wall.svg)

[打开补丁下载页](https://yansgod.github.io/AoT-3DS-Patches/?lang=zh-Hans)

选择游戏，下载对应的离线工具。

| 作品 | 修复内容 | 普通补丁 | 帧率补丁 |
|---|---|---|---|
| 人类最后之翼 | 面部亮块，更新版另修复字间切线 | [下载](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v0.3.1-beta/Wings-3DS.zip) | — |
| 人类最后之翼 CHAIN | 面部亮块、字间切线 | [下载](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v0.3.1-beta/Wings-CHAIN-3DS.zip) | [60 帧测试版](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/fps60-beta.2/CHAIN-60FPS.zip) |
| 未来的坐标 | 黑屏、字间切线 | [下载](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v0.3.1-beta/Future-Coordinates-3DS.zip) | [60 帧测试版](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/fps60-beta.2/MNZ-60FPS.zip) |
| 死地逃生 | 对白缺失、启动时图形地址报错 | [下载](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v0.3.1-beta/Escape-from-Certain-Death-3DS.zip) | — |

## 怎样选版本？

画面异常选普通补丁，想提高帧率选 60 帧。工具会自动核对程序版本。

## 死地逃生

有背景音乐却没有对白时，日志可能显示 `Failed to decode AAC buffer`。工具会补齐语音帧头。开场出现 `invalid physical address` 时，同一个工具也会调整图形缓冲区。打开包内网页，选择一次游戏文件，再把生成的压缩包解压到 `load/mods/`。生成包含个人游戏语音，请勿分享。

## 五倍分辨率下的字间切线

![5×](https://github.com/YanSGod/AoT-3DS-Patches/blob/main/docs/glyphs.png)

[常见问题](https://github.com/YanSGod/AoT-3DS-Patches/blob/main/docs/zh-Hans.md#faq) · [兼容性](https://github.com/YanSGod/AoT-3DS-Patches/blob/main/docs/zh-Hans.md#compatibility) · [卸载与恢复](https://github.com/YanSGod/AoT-3DS-Patches/blob/main/docs/zh-Hans.md#recovery) · [故障原理](https://github.com/YanSGod/AoT-3DS-Patches/blob/main/docs/zh-Hans.md#rendering) · [已知问题与后续计划](https://github.com/YanSGod/AoT-3DS-Patches/blob/main/docs/zh-Hans.md#roadmap)
