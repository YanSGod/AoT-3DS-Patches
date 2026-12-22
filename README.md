# Attack on Titan · 3DS Emulator Patches

[简体中文](README.zh-Hans.md)

Fix missing character models, black screens, bright facial artifacts and missing dialogue. CHAIN and Future Coordinates also offer graphics fixes and 60 FPS in one step.

### Future Coordinates · Mission select

| Before · Missing model | After · Model restored |
|---|---|
| ![Missing model](docs/model-before.png) | ![Restored model](docs/model-after.png) |

Look at Eren on the left. Both Citra replays use the same game file and HD textures.

[Choose your game](https://yansgod.github.io/AoT-3DS-Patches/?lang=en)

| Game | Fix | v1.0.0 | Standalone |
|---|---|---|---|
| Attack on Titan: The Last Wings of Mankind | Bright facial blocks · text seams on update | [Download](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.0.0/Wings-3DS.zip) | — |
| Attack on Titan: The Last Wings of Mankind CHAIN | Bright facial blocks and text seams | [Download](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.0.0/Wings-CHAIN-3DS.zip) | [60 FPS](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/fps60-beta.2/CHAIN-60FPS.zip) |
| Attack on Titan 2: Future Coordinates | Missing models, black screens and text seams | [Download](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.0.0/Future-Coordinates-3DS.zip) | [60 FPS](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/fps60-beta.2/MNZ-60FPS.zip) |
| Attack on Titan: Escape from Certain Death | Missing voices and startup GPU errors | [Download](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.0.0/Escape-from-Certain-Death-3DS.zip) | — |

### Choose a patch

Download the ZIP for your game. In CHAIN and Future Coordinates, **Patcher.html** defaults to graphics fixes + 60 FPS. You can also select either option alone. For 60 FPS, run the saved copy at 100% speed without external updates or IPS. The standalone tool changes frame rate only. IPS files apply graphics fixes only.

### Black screens and facial artifacts

![Before and after](docs/compare.png)

## Attack on Titan: Escape from Certain Death

Music plays but dialogue is missing. The tool adds ADTS headers to address `Failed to decode AAC buffer`. It also adjusts the startup transfer buffer for `invalid physical address` warnings. Open the HTML once and extract the private output into `load/mods/`. Never share the generated voices.

| Citra 2104 · DSP HLE | Before | After |
|---|---:|---:|
| Failed to decode AAC buffer | 541 / 545 | 0 |
| Invalid physical address | 9 | 0 |
| AAC Shutdown | 14 | 14 |

[Opening replay logs](AEVJ/README.md) · Shutdown warnings count decoder requests, not lost dialogue.

## Text at 5× resolution

![5×](docs/glyphs.png)

[FAQ](docs/en.md#faq) · [Compatibility](docs/en.md#compatibility) · [Removing the patch](docs/en.md#recovery) · [Rendering issues](docs/en.md#rendering) · [Known issues and plans](docs/en.md#roadmap)

To edit dialogue, replace text in images or subtitle movies, use [AoT Localization Studio](https://github.com/YanSGod/AoT-3DS-Localization-Tools). Its Japanese location index also covers the first eight episodes of Escape from Certain Death.
