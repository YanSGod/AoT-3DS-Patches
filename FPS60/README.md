# 60 FPS 测试版 · CHAIN / 未来的坐标

**仅适用于本汉化工程已内置渲染修复的两款公开测试版。仅供模拟器使用，未验证 3DS 实机。** 原版日文程序、另装更新或自行修改的程序可能无法通过版本检查。初代《人类最后之翼》和《死地逃生》不在本次范围内。

| 游戏 | Title ID | 工具 |
|---|---|---|
| 人类最后之翼 CHAIN | 0004000000134500 | CHAIN-60FPS.zip |
| 未来的坐标 | 00040000001AA200 | MNZ-60FPS.zip |

### 使用方法

1. 备份存档，解压对应游戏的 ZIP。用桌面浏览器打开里面的 HTML，选取自己的 .3ds 或 .cci 文件。版本不符时工具会停止。
2. 保存新副本。关闭模拟器，停用外置更新和其他程序补丁。以 **100% 模拟速度** 启动副本，从游戏内读档。请勿读取旧即时存档或分发游戏副本。
3. 想恢复 30 帧时，打开原文件并还原先前的配置即可。

### 实测与限制

补丁移除每帧额外等待的一次屏幕刷新，保留原有的计时计算。目标为 60 FPS，性能不足时会下降。公开包只提供核对游戏编号和程序摘要的离线工具。

Windows Citra Nightly 2104、Vulkan、1× 分辨率下，两作均进入任务并达到 60 FPS。CHAIN 的巨人战倒计时在约 40 秒内从 00:52 走到 00:12。《未来的坐标》的市区倒计时在停止回放输入后约 30 秒内从 09:38 走到 09:08。

部分场景进入时间和初始视角有差异。《未来的坐标》旧输入回放存在传感器失步，移动对照只能作参考。尚未逐项验证技能、碰撞、过场和联机。建议单机测试。若遇到异常，请注明场景、模拟器版本、图形后端、帧率和模拟速度。请勿上传游戏或存档。

### English

**Emulator preview for two specific Chinese public test builds with built-in rendering fixes.** The original Japanese programs are unsupported. No 3DS hardware testing has been performed.

Back up saves. Extract the matching ZIP, open the HTML on desktop and select your own .3ds or .cci. The tool validates the Title ID and executable locally before creating a copy. Cold boot the copy at **100% speed** without separate updates, code overrides or save states. Reopen the original to revert.

The patch removes an extra wait for vertical refresh and retains elapsed-time scaling. Both games reached 60 FPS in missions on Windows Citra Nightly 2104 with Vulkan at 1×. Mission timers advanced at approximately normal speed. Scene timing and camera orientation can vary. Sensor replay drift limits movement comparisons in Future Coordinates. Combat, cutscenes and multiplayer have not been exhaustively tested.
