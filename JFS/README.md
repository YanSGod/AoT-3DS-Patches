# 进击的巨人 ～逃出死地～

**00040000001AE100 · v0.3.1-beta · 实验版 / Experimental**

## 这个补丁解决什么问题？

**有背景音乐，却听不到角色对白。** 在 Citra 2104 的 DSP HLE 模式下，解码器无法直接识别部分游戏语音帧，日志中会出现 `Failed to decode AAC buffer`。工具为语音补齐 ADTS 帧头，保留原始音频数据，音乐不变。

**开场日志连续报 GPU 地址错误。** 游戏启动时把一块画面数据传到普通堆内存，Citra 无法映射目标地址，连续记录 `invalid physical address`。补丁调整这块缓冲区的分配和释放，保留画面传输。尚无证据表明这组报错会导致闪退。

## 安装与撤销

两项修复一起安装。仅限支持 IPS 和 LayeredFS 的模拟器。

1. 在电脑浏览器打开发行包里的 **JFS.html**。选择自己的完整、已解密日版或匹配汉化版（.3ds / .cci / .app）。预留约 1 GB 可用内存。文件在本机处理。
2. 保存生成的 **JFS-00040000001AE100.zip**。程序或语音版本不匹配时会停止，不会只生成一半补丁。请保留原件，勿分享含语音的输出包。
3. 关闭模拟器，备份存档和同名文件。移出旧版补丁及冲突的 ExeFS 覆盖。把生成包里的 **00040000001AE100** 文件夹放进用户目录的 **load/mods/**。已有同名目录时保留无关文件，避免多套一层目录。
4. 选 DSP HLE，重新启动，别读即时存档。听开场对白并检查日志。要撤销，关闭模拟器，仅移走下列两个文件并恢复备份。

```text
load/mods/00040000001AE100/
├── code.ips
└── romfs/Sound/data/VOICE.g1l
```

## English · Escape from Certain Death

**Music plays but dialogue is missing.** Citra 2104 with DSP HLE can fail to decode the voice frames. The tool adds ADTS headers without re-encoding the voices or changing the music.

**The startup log reports invalid GPU addresses.** Citra cannot map the destination of an opening display transfer. The patch changes how the game allocates and frees that buffer. The transfer still runs. These warnings have not been linked to a confirmed crash.

For missing voices with working music or startup GPU address warnings, use **JFS.html** once. A desktop browser with about 1 GB of free memory and an emulator supporting IPS and LayeredFS are required.

1. Open the HTML from the release ZIP. Select your complete decrypted Japanese game or a compatible translation (.3ds / .cci / .app). Both the executable and original voice archive must match. Processing stays local.
2. Save the generated ZIP privately. It contains audio from your game. Close the emulator and back up saves and conflicting mods. Remove older overrides before installing.
3. Extract the Title ID folder into the emulator user directory under **load/mods/** as shown above. Preserve unrelated files. Cold boot with DSP HLE and check the opening dialogue and log. To undo, remove only the two added files and restore backups.

## 开场对照 / Opening replay

Citra Nightly 2104 · Windows · Vulkan · DSP HLE · Chinese public test build

| Log event / 日志 | Original / 原样 | Combined / 整合包 |
|---|---:|---:|
| Failed to decode AAC buffer | 541 / 545 | 0 |
| Invalid physical address | 9 | 0 |
| AAC Shutdown warning (command 2) | 14 | 14 |

Command 2 ends a decoder session. Citra 2104 logs a warning and returns success without resetting FAAD2. This count does not measure missing lines of dialogue. The game still sends the original shutdown requests.

命令 2 用于结束解码会话。Citra 2104 记录警告并返回成功，未重置 FAAD2。这 14 条不能用来推算丢失了多少句对白。补丁保留游戏原有的结束请求。

The replay finished and both files loaded. Log counts can vary between runs. Dialogue quality, full-game sync, other emulators and 3DS hardware remain unverified.

两轮对照均完成开场回放。整合包的 IPS 和语音替换均有加载记录。日志计数随回放可能波动，未逐句听验，也未验证全程同步、其他模拟器或实机。

## 实现记录 / Implementation

The tool rebuilds headers for 709,226 AAC frames across 8,569 KTAC entries, retaining the encoded audio. The embedded IPS changes the allocation and release of a startup transfer buffer. No audio is distributed.

语音处理保留编码数据，补齐 ADTS 帧头并重算偏移。输出归档 257,158,953 字节，写入 ZIP 前再次校验。GPU 修改只针对已定位的开场传输。

在日版启动阶段，GPU 队列第三条命令是 DisplayTransfer，源地址 0x1F5F8000，目标 0x0802C970，输入和输出都是 128×128，标志 0x4400。该版本 GPU::VirtualToPhysicalAddress 无法映射这个普通堆地址，记录 Unknown virtual address 后原值返回。随后出现 0x0802C000 至 0x08034000 九页无效物理地址。日志里的 PC 0x0017D454 是提交系统调用后的状态检查。直接跳过这里会影响其他命令。

在队列写入点 0x001E52A0 比较命令参数并回查调用栈，定位到启动缓冲区的分配与释放。将两处 ARM 指令 mov r1, #0x100 改为 mov r1, #0x104，使用程序已有的另一条分配路径。按解压后 .code 起点计算，偏移为 0x1F8DC 和 0x1FBBC。修改后观测到的目标为 0x30010220，地址由程序分配，未写死。源地址、尺寸、格式和传输操作保留。
