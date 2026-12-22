# Attack on Titan · 3DS Emulator Patches

[简体中文](README.zh-Hans.md)

![Attack on Titan · 3DS Emulator Patches](docs/cover.png)

[Choose your game](https://yansgod.github.io/AoT-3DS-Patches/?lang=en)

Choose your game and download the matching offline tool.

To edit dialogue, replace text in images or subtitle movies, use [AoT Localization Studio](https://github.com/YanSGod/AoT-3DS-Localization-Tools). Its Japanese location index also covers the first eight episodes of Escape from Certain Death.

Japanese base game product codes are **BG2J** for The Last Wings of Mankind CHAIN, **AKPJ** for Future Coordinates and **AEVJ** for Escape from Certain Death. CHAIN, MNZ and JFS are legacy project keys. The original Last Wings release has a separate patch.

| Game | Fix | Download | Frame rate |
|---|---|---|---|
| Attack on Titan: The Last Wings of Mankind | Bright facial blocks · text seams on update | [Download](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v0.3.1-beta/Wings-3DS.zip) | — |
| Attack on Titan: The Last Wings of Mankind CHAIN | Bright facial blocks and text seams | [Download](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v0.3.1-beta/Wings-CHAIN-3DS.zip) | [60 FPS preview](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/fps60-beta.2/CHAIN-60FPS.zip) |
| Attack on Titan 2: Future Coordinates | Black screens and text seams | [Download](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v0.3.1-beta/Future-Coordinates-3DS.zip) | [60 FPS preview](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/fps60-beta.2/MNZ-60FPS.zip) |
| Attack on Titan: Escape from Certain Death | Missing voices and startup GPU errors | [Download](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v0.3.1-beta/Escape-from-Certain-Death-3DS.zip) | — |

## Before and after

Original on the left, patched on the right. The top row shows the black city screen in Future Coordinates. In the next two rows, look for bright blocks around Eren’s mouth and hair in The Last Wings of Mankind and CHAIN.

![Before and after](docs/compare.png)

## Which package fits?

Choose the graphics fix for visual problems or the 60 FPS tool for a higher frame rate. The tool checks program compatibility.

## Attack on Titan: Escape from Certain Death

Music plays but dialogue is missing. The tool adds ADTS headers to address `Failed to decode AAC buffer`. It also adjusts the startup transfer buffer for `invalid physical address` warnings. Open the HTML once and extract the private output into `load/mods/`. Never share the generated voices.

| Citra 2104 · DSP HLE | Before | After |
|---|---:|---:|
| Failed to decode AAC buffer | 541 / 545 | 0 |
| Invalid physical address | 9 | 0 |
| AAC Shutdown | 14 | 14 |

[Opening replay logs](JFS/README.md) · Shutdown warnings count decoder requests, not lost dialogue.

## Text at 5× resolution

![5×](docs/glyphs.png)

[FAQ](docs/en.md#faq) · [Compatibility](docs/en.md#compatibility) · [Removing the patch](docs/en.md#recovery) · [Rendering issues](docs/en.md#rendering) · [Known issues and plans](docs/en.md#roadmap)
