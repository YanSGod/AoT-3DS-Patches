# Attack on Titan · 3DS rendering fixes

This patch fixes the black screen in *Future Coordinates* and the bright blocks on Eren’s face in *The Last Wings of Mankind* and *CHAIN*.

[Download Patcher.html](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.1.0-beta/Patcher.html) · [Download ZIP with IPS patches](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.1.0-beta/AoT-IPS.zip) · [Guide in your language](https://yansgod.github.io/AoT-3DS-Rendering-Fix/)

[English](docs/en.md) · [简体中文](docs/zh-Hans.md) · [繁體中文](docs/zh-Hant.md) · [日本語](docs/ja.md) · [한국어](docs/ko.md) · [Español](docs/es.md) · [Português (Brasil)](docs/pt-BR.md) · [Français](docs/fr.md) · [Deutsch](docs/de.md) · [Italiano](docs/it.md) · [Bahasa Indonesia](docs/id.md)

**Emulators only.** Tested in the opening scenes on Windows with Citra Nightly 2104 diagnostic builds and Vulkan. Android, Azahar, MMJ and OpenGL are unverified. Do not install on a 3DS.

![Black screen in the top row and bright facial artifacts in the two lower rows](docs/compare.png)

Left to right — original rendering and patched rendering. Top to bottom — *Future Coordinates*, *The Last Wings of Mankind*, *CHAIN*.

## Patcher.html

1. Back up your save and leave 2 GB free. Open the downloaded HTML file in a browser.
2. Choose the game by name, then open your .3ds or .cci file. For *Future Coordinates* with the original executable, use the Original IPS instead.
3. Save the patched copy under a new name. Start it without IPS or a save state. To undo, open the original.

## IPS

Use just one patch. For *Future Coordinates*, choose **Original** for the stock executable or **Modified** for the tested modified executable. Other modifications may be incompatible.

| Game | Title ID | IPS |
|---|---|---|
| Attack on Titan: The Last Wings of Mankind | `00040000000DF800` | [IPS](patches/The-Last-Wings-of-Mankind.ips) |
| Attack on Titan: The Last Wings of Mankind CHAIN | `0004000000134500` | [IPS](patches/The-Last-Wings-of-Mankind-CHAIN.ips) |
| Attack on Titan 2: Future Coordinates | `00040000001AA200` | [Original](patches/Attack-on-Titan-2-Future-Coordinates-Original.ips) / [Modified](patches/Attack-on-Titan-2-Future-Coordinates-Modified.ips) |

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
```

Choose `wings`, `chain` or `coordinates`. The tool writes a new file and refuses to overwrite existing files.

[GPL-2.0-or-later](LICENSE). Citra patches retain upstream terms. No games, saves or keys are included.
