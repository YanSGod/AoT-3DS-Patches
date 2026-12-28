# 进击的巨人 3DS 系列模拟器补丁

[English](README.md) · [按游戏选补丁](https://yansgod.github.io/AoT-3DS-Patches/?lang=zh-Hans) · [v1.1.0 更新说明](https://github.com/YanSGod/AoT-3DS-Patches/releases/tag/v1.1.0)

修复角色模型缺失、城镇黑屏、面部亮块和对白缺失。《人类最后之翼 CHAIN》和《未来的坐标》支持一键开启渲染修复与 60 帧。

## 下载与使用

| 作品 | 修复内容 | v1.1.0 |
|---|---|--- |
| 人类最后之翼 | 面部亮块，更新版另修复字间切线 | [下载 ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Wings-3DS.zip) |
| 人类最后之翼 CHAIN | 面部亮块、字间切线、60 帧 | [下载 ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Wings-CHAIN-3DS.zip) |
| 未来的坐标 | 模型缺失、黑屏、字间切线、60 帧 | [下载 ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Future-Coordinates-3DS.zip) |
| 逃出死地 | 对白缺失、启动时图形地址报错 | [下载 ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Escape-from-Certain-Death-3DS.zip) |

### 《未来的坐标》在 Azahar 里脸部错位怎么办？

人物能完整显示，但脸和头发对不上时，在本作的图形设置里打开 **精确乘法（Accurate Multiplication）**，退出游戏后重新启动。人物缺块或黑屏时，先检查画面修复是否生效。已内置修复的版本请勿叠加 IPS。

Windows 版 Azahar 2127.1.1 开启 Vulkan 硬件着色器时，已打画面补丁的日版和汉化版都能复现错位，开启精确乘法后恢复。安卓设备尚未实测。[安卓单游戏配置说明与本地编辑工具](https://yansgod.github.io/AoT-3DS-Patches/azahar.html?lang=zh-Hans)

### 版本与安装

**从 v1.0.0 升级**　CHAIN 和《未来的坐标》的 60 帧用户请用未打补丁的原文件重新生成副本。初代《人类最后之翼》新增游戏编号检查。已有的 IPS 和《逃出死地》补丁均可沿用。

仅供模拟器使用。请先备份存档和补丁。

### 选择补丁

下载对应游戏的正式版。CHAIN 和《未来的坐标》打开 **Patcher.html** 默认同时应用两项，也可选「仅渲染修复」或「仅 60 帧」。含 60 帧时启动新副本，模拟速度设为 100%，停用外部更新和 IPS。IPS 只修复画面。

**v1.1.0 · CHAIN 和《未来的坐标》**　60 帧模式在游戏使用视频转换服务时恢复原版等待，两处更新入口读取主循环步长。另有两个可选项，默认关闭。

- **纹理锐化**　优先使用最高细节贴图，远景可能闪烁。对比后再决定是否保留。
- **跳过右滑垫校准**　在识别到支持的模拟器时返回取消，保留其他操作。检测失败时仍启动原校准流程。

这两项只写入游戏副本。导出 IPS 时请取消勾选并选择渲染修复。已核对两作本体和更新程序的代码，两作汉化更新版在 Azahar 2127.1.1 上的开场片采样为 30 帧，菜单采样为 60 帧。CHAIN 一次空档启动时失去窗口，换新空档和测试存档复查都到达标题画面。战斗时序、音画同步和校准界面仍待实测。

使用已解密、程序未压缩的 .3ds 或 .cci 文件。恢复原帧率时直接打开原文件。

《逃出死地》打开 AEVJ.html，选择游戏文件，把生成的压缩包解压到 `load/mods/`。生成包包含游戏语音，请勿分享。

## 修复前后

**《逃出死地》开场语音**　[▶ 播放 8 秒原声对比](https://yansgod.github.io/AoT-3DS-Patches/?game=aevj&lang=zh-Hans#opening)

[![日版开场，点击播放修复前后的原声](docs/opening.jpg)](https://yansgod.github.io/AoT-3DS-Patches/?game=aevj&lang=zh-Hans#opening)

先听合唱和爆炸声。第 4.5 秒起重放同一画面，能听到旁白念出“845 年”。两段声音分别取自修复前后的模拟器回放。

**《未来的坐标》任务选择**　看左侧的艾伦。两次回放使用同一游戏文件和高清贴图。

| 修复前 · 模型缺失 | 修复后 · 模型完整 |
|---|---|
| ![修复前](docs/model-before.png) | ![修复后](docs/model-after.png) |

**城镇黑屏与面部亮块**　左列为修复前，右列为修复后。第一排看街道，后两排看嘴角和头发。

![画面对比](docs/compare.png)

**五倍分辨率下的字间切线**

![5×](docs/glyphs.png)

### 《逃出死地》开场测试

<details><summary>开场回放日志与解码说明</summary>

有背景音乐却没有对白时，日志可能显示 `Failed to decode AAC buffer`。工具会补齐语音帧头。开场出现 `invalid physical address` 时，同一个工具也会调整图形缓冲区。打开包内网页，选择一次游戏文件，再把生成的压缩包解压到 `load/mods/`。生成包含个人游戏语音，请勿分享。

| Citra 2104 · DSP HLE | 修复前 | 修复后 |
|---|---:|---:|
| Failed to decode AAC buffer | 541 / 545 | 0 |
| Invalid physical address | 9 | 0 |
| AAC Shutdown | 14 | 14 |

[开场回放记录](AEVJ/README.md) · 关闭警告不等于丢失对白。

</details>

[常见问题](docs/zh-Hans.md#faq) · [兼容性](docs/zh-Hans.md#compatibility) · [卸载与恢复](docs/zh-Hans.md#recovery) · [故障原理](docs/zh-Hans.md#rendering) · [已知问题与后续计划](docs/zh-Hans.md#roadmap)

需要修改对白、替换文字贴图或制作影片字幕时，可使用 [AoT Localization Studio 翻译器](https://github.com/YanSGod/AoT-3DS-Localization-Tools/blob/main/README.zh-CN.md)。配套的日版定位索引也收录了《逃出死地》前八篇追加剧情。
