# v1.1.0

- CHAIN and Future Coordinates restore the original wait during Y2R activity and use the frame-loop step at two update entry points.
- Optional texture sharpening and Circle Pad Pro calibration cancellation for saved emulator copies. Both start off.
- Validate the title ID also in graphics-only mode. Validate each new patch site before writing. Existing IPS files and the Escape from Certain Death tool are unchanged.
- Checked offline against base and update programs. Opening videos and menus sampled at 30 and 60 FPS respectively on localized update builds in Azahar 2127.1.1. See the README for limitations.

# v0.3.1-beta

- Updated the Chinese title for Attack on Titan: Escape from Certain Death and explained the missing dialogue and startup GPU warnings. Existing mods need no reinstall.

# v0.3.0-beta

- Four per-game ZIPs with offline tools, installation and rollback instructions.
- Escape from Certain Death now combines the dialogue and startup GPU fixes in one locally generated mod. [Test results](JFS/README.md).
- Wings and CHAIN retain the facial artifact fix. Future Coordinates retains the black screen fix. Five program layouts now include text seam reduction. Wings base remains graphics-only.

# v0.2.0-beta

- **The Last Wings of Mankind and CHAIN** — Fix bright blocks on Eren’s face while preserving bloom.
- **Future Coordinates** — Fix the black screen in the mission preview and city scene.

All three games now support the Japanese base game and one update. Open **Patcher.html** and select the game to save a patched copy or export **code.ips**. If the emulator loads an update separately, use the corresponding Update IPS from **AoT-IPS.zip**.

Tested on Windows with Citra and Vulkan. Android is unverified. Do not install on a 3DS.

[Installation guide](https://yansgod.github.io/AoT-3DS-Patches/) · [Compatibility](https://github.com/YanSGod/AoT-3DS-Patches/blob/main/docs/en.md#compatibility) · [Known issues and planned tests](https://github.com/YanSGod/AoT-3DS-Patches/blob/main/docs/en.md#roadmap)
