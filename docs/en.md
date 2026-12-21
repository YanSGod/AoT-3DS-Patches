[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Attack on Titan · 3DS Emulator Patches

Graphics, text, dialogue and frame rate. Choose your game and check the edition before downloading.

## Choose your game

**For emulators only. Do not install on a 3DS.**

- [Attack on Titan: The Last Wings of Mankind ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-3DS.zip) · `00040000000DF800` · Bright facial artifacts · Text seams (Update) → `Patcher.html`
- [Attack on Titan: The Last Wings of Mankind CHAIN ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-CHAIN-3DS.zip) · `0004000000134500` · Bright facial artifacts · Text seams → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/CHAIN-60FPS.zip)
- [Attack on Titan 2: Future Coordinates ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Future-Coordinates-3DS.zip) · `00040000001AA200` · Black screens · Text seams → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/MNZ-60FPS.zip)
- [Escape from Certain Death ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Escape-from-Certain-Death-3DS.zip) · `00040000001AE100` · Music plays without voices · Invalid GPU addresses at startup → `JFS.html`

**[60 FPS β](../FPS60/README.md)** · Only for the specified Chinese public test builds with built-in graphics fixes. Use at 100% speed.

[JFS.html · Escape from Certain Death · EN / 中文](../JFS/README.md)

## Graphics & text · Patcher.html

[FAQ](#faq) · [Compatibility](#compatibility) · [Removing the patch](#recovery) · [Rendering issues](#rendering) · [Known issues and plans](#roadmap)

## 5× · Citra

High-resolution text fix for CHAIN and Future Coordinates (base and update), and The Last Wings of Mankind (update only). It reduces seams between glyphs across languages. Use one combined IPS.

![5× · Citra](glyphs.png)

At 5× internal resolution, compare the edges above the arrows. The left side shows the original rendering and the right side shows the fix. Font and spacing are unchanged.

- **Attack on Titan: The Last Wings of Mankind** · `00040000000DF800`
- **Attack on Titan: The Last Wings of Mankind CHAIN** · `0004000000134500`
- **Attack on Titan 2: Future Coordinates** · `00040000001AA200`

[Patcher.html](../Patcher.html) · Choose a game and open a decrypted .3ds or .cci file. Save either a patched copy or code.ips.

## IPS

Close the emulator. Put one IPS in the user folder as code.ips. Do not combine it with a patched ROM.

`load/mods/<Title ID>/code.ips`

- Attack on Titan: The Last Wings of Mankind · [Base game](../patches/The-Last-Wings-of-Mankind-Base.ips) / [Update](../patches/The-Last-Wings-of-Mankind-Update.ips)
- Attack on Titan: The Last Wings of Mankind CHAIN · [Base game](../patches/The-Last-Wings-of-Mankind-CHAIN-Base.ips) / [Update](../patches/The-Last-Wings-of-Mankind-CHAIN-Update.ips)
- Attack on Titan 2: Future Coordinates · [Base game](../patches/Attack-on-Titan-2-Future-Coordinates-Base.ips) / [Update](../patches/Attack-on-Titan-2-Future-Coordinates-Update.ips)

<a name="faq"></a>

## FAQ

- Cannot apply this patch. Check your selection and use an unpatched file.
- No visible change? Use one method. For IPS, check `load/mods/<Title ID>/code.ips` in the emulator user folder and look for “patching code.bin” in the log. Boot without a save state.
- Android? No CIA installation is needed. If the browser runs out of memory, make the copy on a computer. IPS requires emulator support.

<a name="compatibility"></a>

## Compatibility

- All three games support the tested Japanese base and update programs. Text and texture translations can share the patch if the executable is unchanged. A separate update can override the ROM’s program.

| 3DS | Title ID | IPS |
|---|---|---|
| Attack on Titan: The Last Wings of Mankind | 00040000000DF800 | Base game / Update |
| Attack on Titan: The Last Wings of Mankind CHAIN | 0004000000134500 | Base game / Update |
| Attack on Titan 2: Future Coordinates | 00040000001AA200 | Base game / Update |

- Opening scenes tested on Windows with Citra Nightly 2104 diagnostic builds and Vulkan. Android, MMJ, Azahar and OpenGL remain unverified. Do not install on a real 3DS.

<a name="recovery"></a>

## Removing the patch

- Close the emulator and back up your saves. For a patched ROM, open the untouched original. Keep the fixed copy until the original loads correctly.
- For IPS, move only the code.ips you added outside the mods folder. Restore any previous file from backup. Cold boot and check your in-game save. Keep the save folder intact.

<a name="rendering"></a>

## Rendering issues

- In the first game and CHAIN, shrinking a glow texture with the wrong filter creates bright blocks on Eren’s face. Linear sampling preserves the glow.
- In Future Coordinates, an auxiliary pass can inherit stale depth data and obscure the scene. The fix clears the depth binding for that pass and restores it for the main scene.

[research.md](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/blob/main/docs/research.md)

<a name="roadmap"></a>

## Known issues and plans

- Strong backlight can still look hazy. Unrecognized emulators may keep the original rendering path. Later missions are unverified.
- Next tests cover Android IPS loading, desktop Azahar, OpenGL and later missions. Report the exact scene, emulator build, GPU, resolution and method. Do not attach games or saves.

[GitHub Issues](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose)
