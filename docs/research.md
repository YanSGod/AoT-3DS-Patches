# What the patches change

## Attack on Titan: The Last Wings of Mankind / CHAIN

In the opening wall scene, bright rectangles cover Eren's mouth and hair. A 256 × 512 intermediate texture receives five reductions. The last three regions are blended back into the main frame. Removing all three passes hides the defect but also loses bloom. We keep all three.

The Vulkan sampler in the tested build uses maxLod zero for a single level. That selects the magnification filter even on a reduction. [Khronos sampler notes](https://docs.vulkan.org/refpages/latest/refpages/source/VkSamplerCreateInfo.html) describe the 0.25 workaround with nearest mip selection. The game patch instead selects linear filtering for the affected 256 × 512 textures at 0x1802EE00 and 0x1806EE00 when the original filter pair is nearest/linear. Reuse of these buffers elsewhere needs testing. Some haze remains under strong backlight.

At capture group 188 the 264 × 240 RGB region matched the IPS with the automatic build and matched the original with the fallback control for both games. Later groups 206 and 220 differed between runs. These are scene samples, not whole-game equivalence.

## Attack on Titan 2: Future Coordinates

In this scene the auxiliary pass has a null depth pointer, but the emulator can retain the previous depth binding. The original preview-only workaround failed in the city. For the matching auxiliary color target the patch substitutes a zero-depth binding for the secondary render-buffer dimension command. On the matching main target it restores physical depth 0x18300000. The primary size command remains. This depends on emulator behavior.

In the 1× Chinese ROM experiment the auxiliary binding was removed on 5,093 draws. All 301 observed transitions to the target main state restored depth. The control retained the black screen. IPS was also tested on the listed Japanese image and Chinese image at internal 1× and 3×. The capture harness outputs 400 × 480 images for these tests.

## ROM tool and verification

The manifest stores five edits for each tested input. They cover a branch, the routine in existing text-page padding, the ExeFS code hash, the NCCH ExeFS hash and its card-header mirror. No image is bundled. The browser validates every source block plus the modified first block. The rest is a slice of the original. The CLI additionally checks the final file. The three outputs were hashed against the internally tested copies. No signing is performed.

The embedded routines in mauto.s and wauto.s query GetSystemInfo type 0x20000, parameter 0. They require a success result and 64-bit ID 1 or 2. Other returns keep the original commands. See [Azahar](https://github.com/azahar-emu/azahar/blob/master/src/core/hle/kernel/svc.cpp), [MMJ](https://github.com/weihuoya/citra/blob/master/src/core/hle/kernel/svc.cpp) and [Luma3DS](https://github.com/LumaTeam/Luma3DS/blob/master/k11_extension/source/svc/GetSystemInfo.c). Unsupported emulators may show the original fault. Simulating an unsupported return does not establish real hardware compatibility.

## Renderer experiments

The independent patches under emulator target Citra commit 0ff3440232d6bc9226e37c41c05c5aead03f37fd. Start with a matching checkout and its submodules. Check a selected patch with git apply --check, apply with git apply, then build the SDL target with the matching upstream dependencies. Example for the sampler experiment on a configured build host.

```sh
git apply --check /path/to/emulator/vk-base-filter.patch
git apply /path/to/emulator/vk-base-filter.patch
cmake -S . -B build -G Ninja
cmake --build build --target citra
```

Future-Coordinates-Vulkan is title-specific. The sampler and weighted Max SPIR-V experiments match graphics state across titles and need wider regression tests. The latter scales source RGB by source alpha before Max and leaves alpha intact. Neither renderer modification is required for the ROM tool. No Azahar port is claimed.
