[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Offline ROM patcher

[FAQ and troubleshooting](#faq) · [Compatibility](#compatibility) · [Removal and recovery](#recovery) · [Why rendering fails](#rendering) · [Known issues and roadmap](#roadmap)

**Only files with a matching SHA-256 are supported. Emulator use only. Never install on a 3DS.**

- **Attack on Titan: The Last Wings of Mankind** · `00040000000DF800`
- **Attack on Titan: The Last Wings of Mankind CHAIN** · `0004000000134500`
- **Attack on Titan 2: Future Coordinates** · `00040000001AA200`

1. [Patcher.html](../Patcher.html) → **Choose ROM**  (.3ds / .cci)
2. Choose your own file. It stays on this device. Save the new copy separately and keep the original.
3. Checking file → **Save patched copy**
4. Start the new copy without IPS. To undo, open the original. Tested on Windows Citra with Vulkan. Android is unverified.

## IPS

Alternatively, close the emulator and place the matching IPS in its user directory. Check the SHA-256 first. Never combine the two methods.

`load/mods/<Title ID>/code.ips`

- Attack on Titan: The Last Wings of Mankind · SHA-256 [7a570039](../patches/The-Last-Wings-of-Mankind.ips)
- Attack on Titan: The Last Wings of Mankind CHAIN · SHA-256 [7e3bc306](../patches/The-Last-Wings-of-Mankind-CHAIN.ips)
- Attack on Titan 2: Future Coordinates · SHA-256 [45ed50c9](../patches/Attack-on-Titan-2-Future-Coordinates-45ed50c9.ips) / [e875ec67](../patches/Attack-on-Titan-2-Future-Coordinates-e875ec67.ips)

⚠ Unknown, modified or already patched file. Check the exact edition. Read or verification failed. Try a current desktop browser.

[SHA-256](../README.md#sha-256) · [IPS](../README.md#ips)

<a name="faq"></a>

## FAQ and troubleshooting

- File rejected? Check the full SHA-256 of the original .3ds or .cci. Do not patch a fixed copy again. Renaming a CIA will not convert it.
- No visible change? Use one method. For IPS, check `load/mods/<Title ID>/code.ips` in the emulator user folder and look for “patching code.bin” in the log. Boot without a save state.
- Android? No CIA installation is needed. If the browser runs out of memory, make the copy on a computer. IPS requires emulator support.

<a name="compatibility"></a>

## Compatibility

- Input SHA-256 prefixes are shown below. Compare all 64 digits before choosing. An unlisted file is unverified even if the Title ID matches.

| 3DS | SHA-256 | Patcher.html / IPS |
|---|---|---|
| Attack on Titan: The Last Wings of Mankind | 7a570039 | Patcher.html / IPS |
| Attack on Titan: The Last Wings of Mankind CHAIN | 7e3bc306 | Patcher.html / IPS |
| Attack on Titan 2: Future Coordinates | 45ed50c9 | Patcher.html / IPS |
| Attack on Titan 2: Future Coordinates | e875ec67 | IPS only |

- Opening scenes tested on Windows with Citra Nightly 2104 diagnostic builds and Vulkan. Android, MMJ, Azahar and OpenGL remain unverified. Do not install on a real 3DS.

[SHA-256](https://github.com/YanSGod/AoT-3DS-Rendering-Fix#sha-256)

<a name="recovery"></a>

## Removal and recovery

- Close the emulator and back up your saves. For a patched ROM, open the untouched original. Keep the fixed copy until the original loads correctly.
- For IPS, move only the code.ips you added outside the mods folder. Restore any previous file from backup. Cold boot and check your in-game save. Keep the save folder intact.

<a name="rendering"></a>

## Why rendering fails

- In the first game and CHAIN, shrinking a glow texture with the wrong filter creates bright blocks on Eren’s face. Linear sampling preserves the glow.
- In Future Coordinates, an auxiliary pass can inherit stale depth data and obscure the scene. The fix clears the depth binding for that pass and restores it for the main scene.

[research.md](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/blob/main/docs/research.md)

<a name="roadmap"></a>

## Known issues and roadmap

- Strong backlight can still look hazy. Unrecognized emulators may keep the original rendering path. Later missions are unverified.
- Next tests cover Android IPS loading, desktop Azahar, OpenGL and later missions. Report the exact scene, emulator build, GPU, resolution and method. Do not attach games or saves.

[GitHub Issues](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose)
