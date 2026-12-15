# Citra Vulkan experiments

These source patches are for Citra developers. Players can use [Patcher.html or IPS](../README.md) without rebuilding Citra.

| Patch | Effect |
|---|---|
| Future-Coordinates-Vulkan.patch | Changes depth handling for Future Coordinates. |
| vk-base-filter.patch | Changes filter selection for single-level textures. |
| vk-weighted-max.patch | Multiplies source RGB by source alpha before Max blending. Alpha stays unchanged. |

The last two can affect other games. Test each separately.

Use Citra commit `0ff3440232d6bc9226e37c41c05c5aead03f37fd` with its submodules and build dependencies. From the Citra source directory, adjust the patch path and run

```sh
git apply --check /path/to/emulator/vk-base-filter.patch
git apply /path/to/emulator/vk-base-filter.patch
cmake -S . -B build -G Ninja
cmake --build build --target citra
```
