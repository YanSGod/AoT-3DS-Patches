# Attack on Titan · 3DS rendering fixes

Emulator patches for the Japanese 3DS games. Fixes include black screens in *Future Coordinates*, bright blocks on faces in *Wings* and *CHAIN*, and vertical lines between characters at high internal resolutions.

**[Download the latest Patcher.html](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/raw/refs/heads/main/Patcher.html)** · [Combined IPS files](#combined-ips-files) · [Installation guide](https://yansgod.github.io/AoT-3DS-Rendering-Fix/) · [Separate experimental patch for Escape from Certain Death](JFS/README.md)

[English](docs/en.md) · [简体中文](docs/zh-Hans.md) · [繁體中文](docs/zh-Hant.md) · [日本語](docs/ja.md) · [한국어](docs/ko.md) · [Español](docs/es.md) · [Português (Brasil)](docs/pt-BR.md) · [Français](docs/fr.md) · [Deutsch](docs/de.md) · [Italiano](docs/it.md) · [Bahasa Indonesia](docs/id.md)

**For emulators only. Do not install on a 3DS.**

## New · Smoother text at high resolutions

At 5× internal resolution, a thin vertical line can appear where one character ends and the next begins. The fix gives each glyph a transparent edge for filtering and compensates for it when drawing. The original font, weight, spacing and text position stay the same.

![Before and after the fix at 5× in Citra. Arrows mark seams between Japanese characters, Latin letters, digits and Chinese characters.](docs/glyphs.png)

Compare the edges above the arrows, especially between 拔 and 出 in the bottom row. Both columns use the same internal resolution. The middle row uses a test string. The effect is most visible where strokes reach the edge of a character. Text baked into images is unaffected.

| Game | Base game | Update |
|---|---|---|
| The Last Wings of Mankind | Original graphics fix only | Graphics + text |
| The Last Wings of Mankind CHAIN | Graphics + text | Graphics + text |
| Future Coordinates | Graphics + text | Graphics + text |

The current **main** downloads combine both fixes where supported. Apply one matching patch to an unpatched copy. If your ROM already has an embedded rendering fix, start from a clean backup. The [v0.2.0-beta archive](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/tag/v0.2.0-beta) predates the text fix.

Tested on Windows with Citra Nightly 2104 and OpenGL using the CHAIN and Future Coordinates update programs. Three other text layouts passed static checks. [Measurements and test coverage](docs/research.md#glyph-sampling)

## Black screens and facial artifacts

![Black screen in the top row and bright facial artifacts in the two lower rows](docs/compare.png)

Left to right — original rendering and patched rendering. Top to bottom — *Future Coordinates*, *The Last Wings of Mankind*, *CHAIN*.

Opening scenes tested on Windows with Citra Nightly 2104 diagnostic builds and Vulkan. Android, Azahar and MMJ remain unverified.

## Escape from Certain Death · 绝境逢生 (experimental)

[Standalone IPS and test notes / 独立补丁与测试说明](JFS/README.md) · [Download code.ips](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/raw/refs/heads/main/JFS/code.ips)

For the Japanese 3DS version (00040000001AE100). Changes one startup display transfer buffer allocation and its release. Tested on Citra Nightly 2104. This targets invalid GPU address reports only. The v0.2.0 patcher and ZIP do not include it.

## Using Patcher.html

1. Back up your save and leave 2 GB free. Open the downloaded HTML file in a browser.
2. Select your game and open a decrypted, uncompressed `.3ds` or `.cci` file in a current desktop browser.
3. Save **either** a patched copy **or** `code.ips`. Start the copy without IPS or a save state. To undo, open the original. For IPS, follow the steps below.

## Combined IPS files

If a separate update is installed, it can override the program inside the ROM. Use the **Update** IPS for that program instead of exporting from the base game. A translation that changes only text or textures can use the same IPS. If it also changes the executable, compatibility is unverified. Use one patch at a time.

| Game | Title ID | IPS |
|---|---|---|
| Attack on Titan: The Last Wings of Mankind | `00040000000DF800` | [Base game](patches/The-Last-Wings-of-Mankind-Base.ips) / [Update](patches/The-Last-Wings-of-Mankind-Update.ips) |
| Attack on Titan: The Last Wings of Mankind CHAIN | `0004000000134500` | [Base game](patches/The-Last-Wings-of-Mankind-CHAIN-Base.ips) / [Update](patches/The-Last-Wings-of-Mankind-CHAIN-Update.ips) |
| Attack on Titan 2: Future Coordinates | `00040000001AA200` | [Base game](patches/Attack-on-Titan-2-Future-Coordinates-Base.ips) / [Update](patches/Attack-on-Titan-2-Future-Coordinates-Update.ips) |

All three games in the bundle have patches for the Japanese base game and one tested update. [How the layouts differ](docs/research.md#program-layouts)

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
node --test tests/test.cjs
node tools/patch.cjs wings input.3ds fixed.3ds
node tools/patch.cjs wings input.3ds code.ips
```

For Escape from Certain Death, use [JFS/build.py](JFS/build.py). For the bundle, choose `wings`, `chain` or `coordinates`. The output extension selects ROM or IPS. Existing files are never overwritten.

[GPL-2.0-or-later](LICENSE). Citra patches retain upstream terms. No games, saves or keys are included.
