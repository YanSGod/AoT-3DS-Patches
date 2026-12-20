# 进击的巨人 绝境逢生 · 3DS 显示传输兼容补丁

YanSGod · 实验版 0.1 · 日版 Title ID `00040000001AE100` · Citra Nightly 2104

[下载 code.ips](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/raw/refs/heads/main/JFS/code.ips)（26 字节）。仅处理开场一次 GPU 传输产生的无效地址日志。没有证据证明该日志导致黑屏、闪退或角色失声。没有这些问题的玩家可以保持原设置。

## English · Escape from Certain Death

Emulators only. Close Citra, right-click the Japanese game and open its Mods folder. Verify the Title ID above. Place [code.ips](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/raw/refs/heads/main/JFS/code.ips) alongside romfs. Back up any existing patch first. Remove this file to undo. Do not install on hardware.

A 128×128 startup transfer targeted ordinary heap memory. The patch changes both allocation and release to use the game’s graphics memory path. We observed nine invalid physical address messages before the change and none in a patched opening replay on Citra Nightly 2104 with OpenGL. This does not establish a fix for crashes, missing voices or black screens. Other builds and extended play remain unverified.

## 安装与撤销

仅供模拟器测试，勿安装到真机。此独立补丁未收录在旧版 Patcher.html 和 ZIP 中。

1. 关闭游戏。在 Citra 游戏列表右击对应游戏，打开 Mods 目录。核对目录末尾的 Title ID。
2. 把仓库根目录的 code.ips 直接放进该目录，与 romfs 文件夹同级。如已有同名文件，请先备份并核对冲突，勿覆盖其他补丁。仅在匹配的程序版本上试用。
3. 启动游戏，确认日志包含 code.ips patching code.bin。对比相同开场的上下屏和日志。撤销时移走本文件，恢复原来的配置。

## 问题与定位

在日版启动阶段，GPU 队列第三条命令是 DisplayTransfer，源地址 0x1F5F8000，目标 0x0802C970，输入和输出都是 128×128，标志 0x4400。该版本 GPU::VirtualToPhysicalAddress 无法映射这个普通堆地址，记录 Unknown virtual address 后原值返回。随后出现 0x0802C000 至 0x08034000 九页无效物理地址。日志里的 PC 0x0017D454 是提交系统调用后的状态检查。直接跳过这里会影响其他命令。

在队列写入点 0x001E52A0 比较命令参数并回查调用栈，定位到启动缓冲区的分配与释放。将两处 ARM 指令 mov r1, #0x100 改为 mov r1, #0x104，使用程序已有的另一条分配路径。按解压后 .code 起点计算，偏移为 0x1F8DC 和 0x1FBBC。修改后观测到的目标为 0x30010220，地址由程序分配，未写死。源地址、尺寸、格式和传输操作保留。

## 复现和边界

用 Python 3 运行 `python build.py` 可生成或比对 IPS。运行 `python build.py path/to/decompressed.code` 还会检查两处原始指令。此检查不保证所有版本兼容。补丁 SHA-256 为 `780eca7bff5bb045a3207ec0fa8e79f6e08816903973bdef47424bf213774939`。

日版调试对照验证了传输地址改变。旧汉化测试构建 44894 在 OpenGL、LLE、Cubeb 下挂载补丁完成开场回放，未出现上述九条错误。两项测试条件不同，不能据此断言全游戏兼容。尚未验证真机、其他模拟器、长时间运行或反复释放。反馈请注明版本、图形后端、场景和启用前后的日志片段，去掉姓名与本机路径。

## 如果能听见音乐却没有对白

该问题单独测试。日版和汉化版在 HLE 下均出现 FAAD2 解码失败。可先在音频设置中尝试 DSP LLE，重启后查看 Audio_Emulation 是否实际为 LLE。本仓库不含任何游戏文件、语音数据或汉化文本。

