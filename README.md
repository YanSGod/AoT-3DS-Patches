# Attack on Titan · 3DS rendering fixes

This patch fixes the black screen in *Future Coordinates* and the bright blocks on Eren’s face in *The Last Wings of Mankind* and *CHAIN*.

[Download Patcher.html](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.1.0-beta/Patcher.html) · [Download ZIP with IPS patches](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.1.0-beta/AoT-IPS.zip) · [Guide in your language](https://yansgod.github.io/AoT-3DS-Rendering-Fix/)

[English](docs/en.md) · [简体中文](docs/zh-Hans.md) · [繁體中文](docs/zh-Hant.md) · [日本語](docs/ja.md) · [한국어](docs/ko.md) · [Español](docs/es.md) · [Português (Brasil)](docs/pt-BR.md) · [Français](docs/fr.md) · [Deutsch](docs/de.md) · [Italiano](docs/it.md) · [Bahasa Indonesia](docs/id.md)

**Emulators only.** Tested in the opening scenes on Windows with Citra Nightly 2104 diagnostic builds and Vulkan. Android, Azahar, MMJ and OpenGL are unverified. Do not install on a 3DS.

![Black screen in the top row and bright facial artifacts in the two lower rows](docs/compare.png)

Left to right — original rendering and patched rendering. Top to bottom — *Future Coordinates*, *The Last Wings of Mankind*, *CHAIN*.

## Patcher.html

1. Back up your save and leave 2 GB free. Open the downloaded HTML file in a browser.
2. Select your original `.3ds` or `.cci`. The browser checks it locally and stops if it doesn’t match.
3. Save the patched copy under a new name. Start it without IPS or a save state. To undo, open the original.

## IPS

Use IPS with the original game only. **Check the full [SHA-256](#sha-256) before downloading.** The links show the first eight characters. Both *Future Coordinates* files share a Title ID, but only `45ed50c9` works with Patcher.html.

| Game | Title ID | IPS by input SHA-256 |
|---|---|---|
| Attack on Titan: The Last Wings of Mankind | `00040000000DF800` | [7a570039](patches/The-Last-Wings-of-Mankind.ips) |
| Attack on Titan: The Last Wings of Mankind CHAIN | `0004000000134500` | [7e3bc306](patches/The-Last-Wings-of-Mankind-CHAIN.ips) |
| Attack on Titan 2: Future Coordinates | `00040000001AA200` | [45ed50c9](patches/Attack-on-Titan-2-Future-Coordinates-45ed50c9.ips) / [e875ec67](patches/Attack-on-Titan-2-Future-Coordinates-e875ec67.ips) |

1. Close the emulator. Rename the matching patch to `code.ips`.
2. Put it in `load/mods/<Title ID>/` under the emulator’s user folder. Don’t overwrite another patch or combine it with an ExeFS override.
3. Restart the game without loading a save state. To undo, close the emulator and move this file out of the folder.

On Android, use the folder selected in the emulator. The build must support IPS. No CIA installation is needed.

## Help

[FAQ](docs/en.md#faq) · [Compatibility](docs/en.md#compatibility) · [Removing the patch](docs/en.md#recovery) · [Rendering issues](docs/en.md#rendering) · [Known issues and plans](docs/en.md#roadmap)

[常见问题](docs/zh-Hans.md#faq) · [兼容性](docs/zh-Hans.md#compatibility) · [卸载与恢复](docs/zh-Hans.md#recovery) · [故障原理](docs/zh-Hans.md#rendering) · [已知问题与后续计划](docs/zh-Hans.md#roadmap)

[Report a problem](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose) · [Technical notes](docs/research.md) · [Game titles](docs/titles.md) · [Release notes](CHANGELOG.md)

## SHA-256

```text
Attack on Titan 2: Future Coordinates
Input   45ed50c92acaedaf48dc9f4804a5c37e2fbabe2e9fa7f5e159193156eea06b05
Output  c52fdbec275ead5424d69a68b83ff04f4785de2937b8e22336ff1109021feaf0

Attack on Titan: The Last Wings of Mankind
Input   7a570039131979ade128d4a5ce9b014790af216b837cc9971fb3441ec64e7980
Output  be65eba08ed274d4497e666ec8664c059dc0fa6af71feb9ea8fc5908a228169b

Attack on Titan: The Last Wings of Mankind CHAIN
Input   7e3bc306ebf9331765c1d1b7dc54f9abade956a543743d067af22976055f69d4
Output  b6a588e1505c05caea2ca047131ad767b0981a677dfd1dc5e8c22ea54984ba41

Attack on Titan 2: Future Coordinates (IPS only)
Input   e875ec676fbb7e159246562e533ba45a7c8ae653e756d147a6548129326400f4
```

## Development

Node.js 22.17+ or 24+. Run from the repository root.

```sh
node tools/build.cjs
node --test tests/test.cjs
node tools/patch.cjs input.3ds
node tools/patch.cjs input.3ds fixed.3ds
```

One argument verifies the file. Two write and verify a new copy. Existing files are never overwritten.

[GPL-2.0-or-later](LICENSE). Citra patches retain upstream terms. No games, saves or keys are included.
