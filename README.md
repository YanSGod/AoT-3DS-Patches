# Attack on Titan · 3DS Emulator Patches

[简体中文](README.zh-Hans.md) · [Choose your game](https://yansgod.github.io/AoT-3DS-Patches/?lang=en) · [v1.1.0 release notes](https://github.com/YanSGod/AoT-3DS-Patches/releases/tag/v1.1.0)

Fix missing character models, black screens, bright facial artifacts and missing dialogue. CHAIN and Future Coordinates also offer graphics fixes and 60 FPS in one step.

## Downloads and setup

| Game | Fix | v1.1.0 |
|---|---|--- |
| Attack on Titan: The Last Wings of Mankind | Bright facial blocks · text seams on update | [Download ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Wings-3DS.zip) |
| Attack on Titan: The Last Wings of Mankind CHAIN | Bright facial blocks, text seams and 60 FPS | [Download ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Wings-CHAIN-3DS.zip) |
| Attack on Titan 2: Future Coordinates | Missing models, black screens, text seams and 60 FPS | [Download ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Future-Coordinates-3DS.zip) |
| Attack on Titan: Escape from Certain Death | Missing voices and startup GPU errors | [Download ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Escape-from-Certain-Death-3DS.zip) |

### Future Coordinates · Misaligned faces in Azahar

If a character is visible but the face and hair do not line up, enable **Accurate Multiplication** for this game and restart it. If the model is missing or the screen goes black, check the graphics patch first. Skip IPS on a copy that already includes the fix.

On Windows with Azahar 2127.1.1, Vulkan and hardware shaders, the setting fixed misaligned faces in both Japanese and Chinese builds with the graphics patch. Android hardware remains untested. [Android settings and local INI editor](https://yansgod.github.io/AoT-3DS-Patches/azahar.html?lang=en)

### Installation and updates

**Upgrading from v1.0.0**　For 60 FPS in CHAIN or Future Coordinates, make a fresh copy from your unpatched original. The first game now checks the game ID. Existing IPS files and the Escape from Certain Death patch still work.

For emulators only. Back up saves and mods first.

### Choose a patch

Download the ZIP for your game. In CHAIN and Future Coordinates, **Patcher.html** defaults to graphics fixes + 60 FPS. You can also select either option alone. For 60 FPS, run the saved copy at 100% speed without external updates or IPS. IPS files apply graphics fixes only.

**v1.1.0 · CHAIN and Future Coordinates**　60 FPS restores the original wait while the video conversion service is active. Two update entry points read the frame-loop delta. Both extra options start off.

- **Sharper textures** uses the highest detail level. Distant surfaces can shimmer.
- **Skip Circle Pad Pro calibration** returns cancel on recognized emulators. If detection fails, the original calibration routine runs.

These options apply to the saved copy. Clear both and select graphics alone for IPS export. Base and update code was checked offline for both games. In Azahar 2127.1.1, localized update builds of both games showed 30 FPS during opening videos and 60 FPS in menus. One fresh CHAIN run lost its window. Retests with a fresh profile and a test save reached the title screen. Combat timing, audio sync and calibration still need testing.

Use a decrypted .3ds or .cci with uncompressed code. To restore the original frame rate, reopen the original file.

For Escape from Certain Death, open AEVJ.html, select the game file and extract the resulting ZIP into `load/mods/`. Keep it private because it contains game audio.

## Before and after

**Escape from Certain Death · Missing voices**　[▶ Play the 8-second sound comparison](https://yansgod.github.io/AoT-3DS-Patches/?game=aevj&lang=en#opening)

[![Play the Japanese opening before and after the fix](docs/opening.jpg)](https://yansgod.github.io/AoT-3DS-Patches/?game=aevj&lang=en#opening)

Listen for the choir and the explosion. At 4.5 seconds the same scene repeats, this time with the narrator saying “Year 845.” The two audio tracks come from separate emulator runs.

**Future Coordinates · Mission select**　Look at Eren on the left. Both runs use the same game file and HD textures.

| Before · Missing model | After · Model restored |
|---|---|
| ![Before](docs/model-before.png) | ![After](docs/model-after.png) |

**Black screens and facial artifacts**　Compare the street in the first row and the bright blocks around the mouth and hair below. The patched view is on the right.

![Rendering comparison](docs/compare.png)

**Text seams at 5× resolution**

![5×](docs/glyphs.png)

### Escape from Certain Death opening tests

<details><summary>Opening replay logs and decoder details</summary>

Music plays but dialogue is missing. The tool adds ADTS headers to address `Failed to decode AAC buffer`. It also adjusts the startup transfer buffer for `invalid physical address` warnings. Open the HTML once and extract the private output into `load/mods/`. Never share the generated voices.

| Citra 2104 · DSP HLE | Before | After |
|---|---:|---:|
| Failed to decode AAC buffer | 541 / 545 | 0 |
| Invalid physical address | 9 | 0 |
| AAC Shutdown | 14 | 14 |

[Opening replay logs](AEVJ/README.md) · Shutdown warnings count decoder requests, not lost dialogue.

</details>

[FAQ](docs/en.md#faq) · [Compatibility](docs/en.md#compatibility) · [Removing the patch](docs/en.md#recovery) · [Rendering issues](docs/en.md#rendering) · [Known issues and plans](docs/en.md#roadmap)

To edit dialogue, replace text in images or subtitle movies, use [AoT Localization Studio](https://github.com/YanSGod/AoT-3DS-Localization-Tools). Its Japanese location index also covers the first eight episodes of Escape from Certain Death.
