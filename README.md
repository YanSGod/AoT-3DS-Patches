# Attack on Titan · 3DS Emulator Patches
## 进击的巨人 3DS 系列模拟器补丁

选择游戏，再根据版本下载。日版画面与文字修复、中文测试版 60 帧工具及《死地逃生》的语音与 GPU 整合补丁均可离线使用。

Choose your game and edition. Offline tools for graphics, text, dialogue and frame rate. **Emulators only.** Back up saves first.

[安装指南 / Guide](https://yansgod.github.io/AoT-3DS-Rendering-Fix/) · [发行记录 / Releases](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/)

| 游戏 · Game | 解决的问题 · Symptoms | 修复工具 · Fixes | 中文测试版 · 60 FPS β |
|---|---|---|---|
| The Last Wings of Mankind · 人类最后之翼 | Facial artifacts · 面部亮块。Text seams on Update only · 更新版另含字间切线修复 | [Wings ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-3DS.zip) | — |
| The Last Wings of Mankind CHAIN · 人类最后之翼 CHAIN | Facial artifacts + text seams · 面部亮块、字间切线 | [CHAIN ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-CHAIN-3DS.zip) | [↓ CHAIN 60 FPS](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/CHAIN-60FPS.zip) |
| Future Coordinates · 未来的坐标 | Black screens + text seams · 黑屏、字间切线 | [Coordinates ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Future-Coordinates-3DS.zip) | [↓ MNZ 60 FPS](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/MNZ-60FPS.zip) |
| 死地逃生 · JFS | Missing dialogue + startup GPU errors · 对白缺失、开场 GPU 报错 | [Escape ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Escape-from-Certain-Death-3DS.zip) | — |

**[60 FPS β · 适用版本与实测 / Compatibility](FPS60/README.md)**

仅限指定的 CHAIN 和《未来的坐标》中文公开测试版，已含画面修复。只用 60 帧工具，模拟速度保持 100%。For the two supported Chinese builds, use the FPS tool alone at 100% speed.

**[画面与语音修复 / Game fixes](RELEASE.md)**

普通修复包解压后看 START.md。60 帧包请看 README.md。Read START.md for regular fixes or README.md for 60 FPS. No games or voices are included.

[English](docs/en.md) · [简体中文](docs/zh-Hans.md) · [繁體中文](docs/zh-Hant.md) · [日本語](docs/ja.md) · [한국어](docs/ko.md) · [Español](docs/es.md) · [Português (Brasil)](docs/pt-BR.md) · [Français](docs/fr.md) · [Deutsch](docs/de.md) · [Italiano](docs/it.md) · [Bahasa Indonesia](docs/id.md)

**For emulators only. Do not install on a 3DS.**

## Smoother text at high resolutions

At 5× internal resolution, a thin vertical line can appear where one character ends and the next begins. The fix gives each glyph a transparent edge for filtering and compensates for it when drawing. The original font, weight, spacing and text position stay the same.

![Before and after the fix at 5× in Citra. Arrows mark seams between Japanese characters, Latin letters, digits and Chinese characters.](docs/glyphs.png)

Compare the edges above the arrows, especially between 拔 and 出 in the bottom row. Both columns use the same internal resolution. The middle row uses a test string. The effect is most visible where strokes reach the edge of a character. Text baked into images is unaffected.

| Game | Base game | Update |
|---|---|---|
| The Last Wings of Mankind | Original graphics fix only | Graphics + text |
| The Last Wings of Mankind CHAIN | Graphics + text | Graphics + text |
| Future Coordinates | Graphics + text | Graphics + text |

The **v0.3.1-beta** downloads combine both fixes where supported. Apply one matching patch to an unpatched copy. If your ROM already has an embedded rendering fix, start from a clean backup. The [v0.2.0-beta archive](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/tag/v0.2.0-beta) predates the text fix.

Tested on Windows with Citra Nightly 2104 and OpenGL using the CHAIN and Future Coordinates update programs. Three other text layouts passed static checks. [Measurements and test coverage](docs/research.md#glyph-sampling)

## Black screens and facial artifacts

![Black screen in the top row and bright facial artifacts in the two lower rows](docs/compare.png)

Left to right — original rendering and patched rendering. Top to bottom — *Future Coordinates*, *The Last Wings of Mankind*, *CHAIN*.

Opening scenes tested on Windows with Citra Nightly 2104 diagnostic builds and Vulkan. Android, Azahar and MMJ remain unverified.

## 死地逃生

**有背景音乐，却听不到角色对白。** 在 Citra 2104 的 DSP HLE 模式下，解码器无法直接识别部分游戏语音帧，日志中会出现 `Failed to decode AAC buffer`。工具为语音补齐 ADTS 帧头，保留原始音频数据，音乐不变。

**开场日志连续报 GPU 地址错误。** 游戏启动时把一块画面数据传到普通堆内存，Citra 无法映射目标地址，连续记录 `invalid physical address`。补丁调整这块缓冲区的分配和释放，保留画面传输。尚无证据表明这组报错会导致闪退。

**Music plays but dialogue is missing.** Citra 2104 with DSP HLE can fail to decode the voice frames. The tool adds ADTS headers without re-encoding the voices or changing the music.

**The startup log reports invalid GPU addresses.** Citra cannot map the destination of an opening display transfer. The patch changes how the game allocates and frees that buffer. The transfer still runs. These warnings have not been linked to a confirmed crash.

**[Installation and replay results / 安装与回放对照](JFS/README.md)**

Open **JFS.html** on desktop and select your game once. It checks the executable and original voices, then builds a single private mod ZIP. The opening replay showed zero AAC decode failures and zero invalid GPU addresses. Both configurations logged 14 AAC shutdown warnings. Full-game sync is unverified.

在电脑上打开 **JFS.html**，选一次完整游戏文件。将生成包里的游戏编号文件夹放进模拟器用户目录的 `load/mods/`，语音和 GPU 修复一起加载。生成的 ZIP 含有游戏语音，请勿分享。

## Wings · CHAIN · Future Coordinates — Patcher.html

1. Back up your save and leave 2 GB free. Open the downloaded HTML file in a browser.
2. The ZIP preselects your game. Open a decrypted, uncompressed `.3ds` or `.cci` file in a current desktop browser.
3. Save **either** a patched copy **or** `code.ips`. Start the copy without IPS or a save state. To undo, open the original. For IPS, follow the steps below.

## Combined IPS files

If a separate update is installed, it can override the program inside the ROM. Use the **Update** IPS for that program instead of exporting from the base game. A translation that changes only text or textures can use the same IPS. If it also changes the executable, compatibility is unverified. Use one patch at a time.

| Game | Title ID | IPS |
|---|---|---|
| Attack on Titan: The Last Wings of Mankind | `00040000000DF800` | [Base game](patches/The-Last-Wings-of-Mankind-Base.ips) / [Update](patches/The-Last-Wings-of-Mankind-Update.ips) |
| Attack on Titan: The Last Wings of Mankind CHAIN | `0004000000134500` | [Base game](patches/The-Last-Wings-of-Mankind-CHAIN-Base.ips) / [Update](patches/The-Last-Wings-of-Mankind-CHAIN-Update.ips) |
| Attack on Titan 2: Future Coordinates | `00040000001AA200` | [Base game](patches/Attack-on-Titan-2-Future-Coordinates-Base.ips) / [Update](patches/Attack-on-Titan-2-Future-Coordinates-Update.ips) |

All three games above have patches for the Japanese base game and one tested update. [How the layouts differ](docs/research.md#program-layouts)

1. Close the emulator. Rename the matching patch to `code.ips`.
2. Put it in `load/mods/<Title ID>/` under the emulator’s user folder. Don’t overwrite another patch or combine it with an ExeFS override.
3. Restart the game without loading a save state. To undo, close the emulator and move this file out of the folder.

On Android, use the folder selected in the emulator. The build must support IPS. No CIA installation is needed.

## Help

[FAQ](docs/en.md#faq) · [Compatibility](docs/en.md#compatibility) · [Removing the patch](docs/en.md#recovery) · [Rendering issues](docs/en.md#rendering) · [Known issues and plans](docs/en.md#roadmap)

[常见问题](docs/zh-Hans.md#faq) · [兼容性](docs/zh-Hans.md#compatibility) · [卸载与恢复](docs/zh-Hans.md#recovery) · [故障原理](docs/zh-Hans.md#rendering) · [已知问题与后续计划](docs/zh-Hans.md#roadmap)

[Report a problem](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose) · [Technical notes](docs/research.md) · [Game titles](docs/titles.md) · [Release notes](CHANGELOG.md)

## Development

Node.js 22.17+ or 24+. Run from the repository root.

```sh
node tools/build.cjs
python JFS/build.py
node tools/build-jfs.cjs
node --test tests/test.cjs tests/jfs.cjs
python tools/package.py
node tools/patch.cjs wings input.3ds fixed.3ds
node tools/patch.cjs wings input.3ds code.ips
```

The combination tool is built from [JFS](JFS/). For the rendering CLI, choose `wings`, `chain` or `coordinates`. The output extension selects ROM or IPS. Existing files are never overwritten.

[GPL-2.0-or-later](LICENSE). Citra patches retain upstream terms. No games, saves or keys are included.
