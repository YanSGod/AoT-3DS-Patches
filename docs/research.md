# What the patches change

## Attack on Titan: The Last Wings of Mankind / CHAIN

In the opening wall scene, bright rectangles cover Eren's mouth and hair. A 256 × 512 intermediate texture receives five reductions. The last three regions are blended back into the main frame. Removing all three passes hides the defect but also loses bloom. We keep all three.

The Vulkan sampler in the tested build uses maxLod zero for a single level. That selects the magnification filter even on a reduction. [Khronos sampler notes](https://docs.vulkan.org/refpages/latest/refpages/source/VkSamplerCreateInfo.html) describe the 0.25 workaround with nearest mip selection. The game patch instead selects linear filtering for the affected 256 × 512 textures at 0x1802EE00 and 0x1806EE00 when the original filter pair is nearest/linear. Reuse of these buffers elsewhere needs testing. Some haze remains under strong backlight.

At capture group 188 the 264 × 240 RGB region matched the IPS with the automatic build and matched the original with the fallback control for both games. Later groups 206 and 220 differed between runs. These are scene samples, not whole-game equivalence.

## Attack on Titan 2: Future Coordinates

In this scene the auxiliary pass has a null depth pointer, but the emulator can retain the previous depth binding. The original preview-only workaround failed in the city. For the matching auxiliary color target the patch substitutes a zero-depth binding for the secondary render-buffer dimension command. On the matching main target it restores physical depth 0x18300000. The primary size command remains. This depends on emulator behavior.

In the 1× ROM experiment the auxiliary binding was removed on 5,093 draws. All 301 observed transitions to the target main state restored depth. The control retained the black screen. IPS was also tested on both listed inputs at internal 1× and 3×. The capture harness outputs 400 × 480 images for these tests.

## Program layouts

For all three titles the executable in the tested translation was byte-for-byte identical to the extracted Japanese update. The original cartridge program differed in all three cases. These are local samples, not a list of every released update.

| Game | Base hook | Update hook | Base text end | Update text end |
|---|---|---|---|---|
| The Last Wings of Mankind | 0x45438 | 0x4D22C | 0x22B61C | 0x38194C |
| CHAIN | 0x4C618 | 0x4C690 | 0x37CC2C | 0x37D6D4 |
| Future Coordinates | 0x22C38 | 0x22E88 | 0x4AA264 | 0x4AA58C |

Offsets are relative to the uncompressed program. Each hook was located by a unique 64-byte sequence shared by the corresponding pair. In the first game the update patch places its routine beyond the base executable. In CHAIN that space is already occupied. The base-game patches use their own offsets.

The tested Citra loader selects the update program when available, then applies IPS. Check which program runs, including updates bundled with a translation. A shared Title ID alone is insufficient. The embedded ROM tool also depends on the container layout.

## ROM tool

After manual game selection, the tool reads the text length from the extended header to locate the command and available padding. It checks the instruction and space before writing. It rebuilds the ExeFS code digest, the NCCH header digest for ExeFS and its card mirror in the output. It does not hash the entire input. The original file stays untouched. A modified executable with a similar layout can still be incompatible. No signing is performed. Compressed code and encrypted containers are unsupported.

The embedded routines in mauto.s and wauto.s query GetSystemInfo type 0x20000, parameter 0. They require a success result and 64-bit ID 1 or 2. Other returns keep the original commands. See [Azahar](https://github.com/azahar-emu/azahar/blob/master/src/core/hle/kernel/svc.cpp), [MMJ](https://github.com/weihuoya/citra/blob/master/src/core/hle/kernel/svc.cpp) and [Luma3DS](https://github.com/LumaTeam/Luma3DS/blob/master/k11_extension/source/svc/GetSystemInfo.c). Unsupported emulators may show the original fault. Simulating an unsupported return does not establish real hardware compatibility.

## Base-game tests

The first two base games were rebuilt locally from extracted Japanese assets and unchanged executables. The three columns show the opening wall scene with no patch, the embedded fix and IPS at 4× in a Windows Citra Vulkan diagnostic build. Top row is The Last Wings of Mankind, bottom row is CHAIN. Capture group 188 is not frame-synchronized across all runs.

![Facial glow before and after both patches](base-comparison.png)

![The unupdated game shows a city street and a playable character](base-city.png)

The unupdated Future Coordinates image ran for 90 seconds at 3× with the embedded fix and no IPS. The city and character appeared. The log showed 364 observed auxiliary-to-main transitions with no missing depth restoration. Updated ROM outputs matched the previously tested copies byte for byte. A separately installed update was not tested.

[Citra Vulkan experiments and build instructions](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/tree/main/emulator)
