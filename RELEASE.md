**v0.3.1-beta** · Updated the Chinese title and symptom guide for JFS. Existing v0.3.0-beta mods still work.
本次更新《死地逃生》的中文标题与故障说明。已用上版生成的补丁无需重做。

Choose one ZIP for your game. Extract it and open **START.md**. Emulators only.
按游戏选一个 ZIP，解压后先看 **START.md**。仅用于模拟器，安装前备份存档。

| Game · 作品 | Fixes · 修复内容 | Download · 下载 |
|---|---|---|
| The Last Wings of Mankind · 人类最后之翼 | Facial artifacts · 面部亮块。Text seams on Update only · 更新版另含字间切线修复 | [Wings ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-3DS.zip) |
| The Last Wings of Mankind CHAIN · 人类最后之翼 CHAIN | Facial artifacts + text seams · 面部亮块、字间切线 | [CHAIN ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-CHAIN-3DS.zip) |
| Future Coordinates · 未来的坐标 | Black screens + text seams · 黑屏、字间切线 | [Coordinates ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Future-Coordinates-3DS.zip) |
| 死地逃生 · JFS | Missing dialogue + startup GPU errors · 对白缺失、开场 GPU 报错 | [Escape ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Escape-from-Certain-Death-3DS.zip) |

### 死地逃生

**有背景音乐，却听不到角色对白。** 在 Citra 2104 的 DSP HLE 模式下，解码器无法直接识别部分游戏语音帧，日志中会出现 `Failed to decode AAC buffer`。工具为语音补齐 ADTS 帧头，保留原始音频数据，音乐不变。

**开场日志连续报 GPU 地址错误。** 游戏启动时把一块画面数据传到普通堆内存，Citra 无法映射目标地址，连续记录 `invalid physical address`。补丁调整这块缓冲区的分配和释放，保留画面传输。尚无证据表明这组报错会导致闪退。

**Music plays but dialogue is missing.** Citra 2104 with DSP HLE can fail to decode the voice frames. The tool adds ADTS headers without re-encoding the voices or changing the music.

**The startup log reports invalid GPU addresses.** Citra cannot map the destination of an opening display transfer. The patch changes how the game allocates and frees that buffer. The transfer still runs. These warnings have not been linked to a confirmed crash.

Open **JFS.html** on desktop. Select your matching decrypted game once and extract the resulting private ZIP to the emulator’s `load/mods/`. Both fixes load together. Never share the generated audio.

在电脑上打开 **JFS.html**，选择匹配的已解密游戏文件。把生成的私人 ZIP 解压到模拟器的 `load/mods/`，两个修复同时生效。发布包不含游戏语音，生成的文件请勿外传。

Opening replay only (Citra, Vulkan, DSP HLE). AAC decode failures and invalid GPU addresses fell to zero. Both runs logged 14 AAC shutdown warnings (command 2), separate from decode failures. Full-game sync unverified.
开场对照中，AAC 解码失败与 GPU 地址错误均降至零。前后各有 14 条解码会话结束警告（命令 2），未验证全程对白同步。

### Wings · CHAIN · Future Coordinates

Each ZIP contains a preselected **Patcher.html** and matching Base / Update IPS files. Apply one method only. With an installed update, use the matching Update IPS. The original Wings base game retains its graphics fix only.

每包已预选游戏。使用修正版或一份对应的 IPS，切勿叠加。另装更新时用 Update.ips。初代未更新本体仅修复面部亮块。

[Guide / 安装指南](https://yansgod.github.io/AoT-3DS-Rendering-Fix/) · [JFS / 死地逃生](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/tree/v0.3.1-beta/JFS) · [Issues / 反馈](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose)
