# AoT 3DS Rendering Fix

**[🌐 Open the guide in your language · 自动选择语言](https://yansgod.github.io/AoT-3DS-Rendering-Fix/)**

[English](docs/en.md) · [简体中文](docs/zh-Hans.md) · [繁體中文](docs/zh-Hant.md) · [日本語](docs/ja.md) · [한국어](docs/ko.md) · [Español](docs/es.md) · [Português (Brasil)](docs/pt-BR.md) · [Français](docs/fr.md) · [Deutsch](docs/de.md) · [Italiano](docs/it.md) · [Bahasa Indonesia](docs/id.md)

Offline tools for the first mission rendering problems in three Attack on Titan games. **Emulator preview · v0.1.0-beta**. Bring your own game file. No ROMs, translations, keys or saves are distributed.

## Start here

[Download the offline patcher](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.1.0-beta/Patcher.html) · [Source archive](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/archive/refs/heads/main.zip) · [Technical notes](docs/research.md)

1. Download **Patcher.html** or extract it from the archive. Open the saved file in a modern browser. If the download opens as text, save the file with its HTML extension.
2. Choose your own matching .3ds or .cci file. Every 16 MiB block is checked locally with SHA-256. No network requests. A mismatch stops processing. The file name alone does not establish compatibility.
3. Save the fixed copy under a new name, keeping the original. Allow at least 2 GB free. Start from a cold boot without other patches. To roll back, open the original. Keep a separate backup of your save.

**The interface language does not change the game language.** Only the three listed Chinese translations of Japanese builds are supported by the ROM tool. The original Japanese edition of *Attack on Titan 2: Future Coordinates* has a separate IPS option. Neither US nor European Humanity in Chains has been verified.

[Game names and regional references](docs/titles.md)

| Game | Edition | Title ID | External patch |
|---|---|---|---|
| Attack on Titan: The Last Wings of Mankind | Japanese release · Chinese fan translation | `00040000000DF800` | [IPS](patches/The-Last-Wings-of-Mankind-Chinese.ips) |
| Attack on Titan: The Last Wings of Mankind CHAIN | Japanese release · Chinese fan translation | `0004000000134500` | [IPS](patches/The-Last-Wings-of-Mankind-CHAIN-Chinese.ips) |
| Attack on Titan 2: Future Coordinates | Japanese release · Chinese fan translation | `00040000001AA200` | [IPS](patches/Attack-on-Titan-2-Future-Coordinates-Chinese.ips) |
| Attack on Titan 2: Future Coordinates | Japanese release · Original Japanese | `00040000001AA200` | [IPS](patches/Attack-on-Titan-2-Future-Coordinates-Japanese.ips) |

![Left column shows fallback and right column shows automatic correction. From top to bottom Future Coordinates, The Last Wings of Mankind and CHAIN.](docs/compare.png)

Left shows the fallback control. Right shows the automatic patch. Images are game captures for comparison. From top to bottom, Future Coordinates, The Last Wings of Mankind and CHAIN.

## IPS

Use **one method only**. IPS is a separate emulator modification. It does not check your version or include the automatic environment check. Match the entire input hash below. The two Future Coordinates editions share an ID but require different patches.

- **PC** — Close the emulator. In the emulator user directory, put the matching IPS at `load/mods/<Title ID>/code.ips`. Rename the downloaded patch to `code.ips`. Do not overwrite existing code patches or combine with an ExeFS override.
- **Android** — Use the emulator's selected user folder if the build supports IPS. Create the same relative path. Restart normally without a save state. No CIA installation. If the mobile browser cannot handle a large copy, patch on desktop first. Android loading and rendering still need device testing.
- **Undo** — Close the game and remove only the IPS you added. Restart. Check the emulator log for `patching code.bin` if nothing changes.

Tested on Windows with local Citra Nightly 2104 diagnostic builds using Vulkan. The automatic fix requires a supported emulator ID. Azahar and MMJ have not been device-tested. Real hardware, OpenGL, other regions, updates and later missions remain unverified. **Do not install on real 3DS hardware or Luma.** Avoid stacking custom renderer fixes.

## SHA-256

```text
Attack on Titan 2: Future Coordinates — Japanese release · Chinese fan translation
Input   45ed50c92acaedaf48dc9f4804a5c37e2fbabe2e9fa7f5e159193156eea06b05
Output  c52fdbec275ead5424d69a68b83ff04f4785de2937b8e22336ff1109021feaf0

Attack on Titan: The Last Wings of Mankind — Japanese release · Chinese fan translation
Input   7a570039131979ade128d4a5ce9b014790af216b837cc9971fb3441ec64e7980
Output  be65eba08ed274d4497e666ec8664c059dc0fa6af71feb9ea8fc5908a228169b

Attack on Titan: The Last Wings of Mankind CHAIN — Japanese release · Chinese fan translation
Input   7e3bc306ebf9331765c1d1b7dc54f9abade956a543743d067af22976055f69d4
Output  b6a588e1505c05caea2ca047131ad767b0981a677dfd1dc5e8c22ea54984ba41

Attack on Titan 2: Future Coordinates — Japanese release · Original Japanese (IPS only)
Input   e875ec676fbb7e159246562e533ba45a7c8ae653e756d147a6548129326400f4
```

## Development

Node.js 22.17+ or 24+, no npm packages. Run from the project root.

```sh
node tools/build.cjs
node --test tests/test.cjs
node tools/patch.cjs input.3ds
node tools/patch.cjs input.3ds fixed.3ds
```

The one-argument command verifies the input. The two-argument command refuses existing destinations and checks the saved output. If writing fails, discard the incomplete output. [Report a problem](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose) with the version, renderer and scene. Never attach a game, save or key.

[Changes and roadmap](CHANGELOG.md) · [License](LICENSE). Original code is available under GPL-2.0-or-later. Citra patches retain upstream terms. Game imagery and trademarks belong to their respective owners. Unofficial project.
