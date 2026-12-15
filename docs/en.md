[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Offline ROM patcher

[FAQ](#faq) · [Compatibility](#compatibility) · [Removing the patch](#recovery) · [Rendering issues](#rendering) · [Known issues and plans](#roadmap)

**For emulators only. Do not install on a 3DS.**

- **Attack on Titan: The Last Wings of Mankind** · `00040000000DF800`
- **Attack on Titan: The Last Wings of Mankind CHAIN** · `0004000000134500`
- **Attack on Titan 2: Future Coordinates** · `00040000001AA200`

[Patcher.html](../Patcher.html) · Select the game, then open the ROM and save a new copy.

## IPS

Close the emulator. Put one IPS in the user folder as code.ips. Do not combine it with a patched ROM.

`load/mods/<Title ID>/code.ips`

- Attack on Titan: The Last Wings of Mankind · [Update](../patches/The-Last-Wings-of-Mankind.ips)
- Attack on Titan: The Last Wings of Mankind CHAIN · [Update](../patches/The-Last-Wings-of-Mankind-CHAIN.ips)
- Attack on Titan 2: Future Coordinates · [Base game](../patches/Attack-on-Titan-2-Future-Coordinates-Base.ips) / [Update](../patches/Attack-on-Titan-2-Future-Coordinates-Update.ips)

<a name="faq"></a>

## FAQ

- Cannot apply this patch. Check your selection and use an unpatched file.
- No visible change? Use one method. For IPS, check `load/mods/<Title ID>/code.ips` in the emulator user folder and look for “patching code.bin” in the log. Boot without a save state.
- Android? No CIA installation is needed. If the browser runs out of memory, make the copy on a computer. IPS requires emulator support.

<a name="compatibility"></a>

## Compatibility

- Choose by the program the emulator loads. Text and texture translations can share an IPS if the executable is unchanged. Only Future Coordinates has a base-game IPS. The ROM tool needs the tested integrated update layout. A separately installed update can override it.

| 3DS | Title ID | IPS |
|---|---|---|
| Attack on Titan: The Last Wings of Mankind | 00040000000DF800 | Update |
| Attack on Titan: The Last Wings of Mankind CHAIN | 0004000000134500 | Update |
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
