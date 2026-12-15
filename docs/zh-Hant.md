[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# 離線 ROM 修補工具

[常見問題與疑難排解](#faq) · [各版本相容性列表](#compatibility) · [移除與還原教學](#recovery) · [畫面異常的成因](#rendering) · [已知問題與開發計畫](#roadmap)

**僅支援 SHA-256 校驗值相符的檔案。僅供模擬器使用，請勿安裝至 3DS 主機。**

- **進擊的巨人 ～人類最後之翼～** · `00040000000DF800`
- **進擊的巨人 ～人類最後之翼～ CHAIN** · `0004000000134500`
- **進擊的巨人 2 ～未來的座標～** · `00040000001AA200`

1. [Patcher.html](../Patcher.html) → **選擇 ROM**  (.3ds / .cci)
2. 選擇自己的遊戲檔案。全程在本機處理，請另存新檔並保留原檔。
3. 正在驗證 → **儲存修正版**
4. 直接執行新檔，請勿再套用 IPS。要還原請開啟原檔。已測試 Windows Citra Vulkan，Android 尚未驗證。

## IPS

也可使用外掛。先核對 SHA-256，關閉模擬器後將相符的 IPS 放入使用者目錄。兩種方式請勿併用。

`load/mods/<Title ID>/code.ips`

- 進擊的巨人 ～人類最後之翼～ · SHA-256 [7a570039](../patches/The-Last-Wings-of-Mankind.ips)
- 進擊的巨人 ～人類最後之翼～ CHAIN · SHA-256 [7e3bc306](../patches/The-Last-Wings-of-Mankind-CHAIN.ips)
- 進擊的巨人 2 ～未來的座標～ · SHA-256 [45ed50c9](../patches/Attack-on-Titan-2-Future-Coordinates-45ed50c9.ips) / [e875ec67](../patches/Attack-on-Titan-2-Future-Coordinates-e875ec67.ips)

⚠ 檔案不符、已修改或已套用補丁，請核對版本。 讀取或驗證失敗，請改用新版電腦瀏覽器。

[SHA-256](../README.md#sha-256) · [IPS](../README.md#ips)

<a name="faq"></a>

## 常見問題與疑難排解

- 檔案不符？請核對原始 .3ds 或 .cci 的完整 SHA-256。請勿重複套用修補程式，改副檔名也無法將 CIA 轉成 .3ds。
- 畫面沒變？只選一種修補方式。使用 IPS 時，檢查模擬器使用者目錄下的 `load/mods/<Title ID>/code.ips`，在日誌搜尋「patching code.bin」。完全關閉後重開，別讀取即時存檔。
- 手機需要安裝 CIA 嗎？不用。瀏覽器記憶體不足時，可在電腦產生修正版再傳到手機。使用 IPS 前請確認模擬器支援載入。

<a name="compatibility"></a>

## 各版本相容性列表

- 下表僅列原始檔案 SHA-256 的前八碼，選擇前請比對完整 64 碼。即使 Title ID 相同，未列出的檔案仍未驗證。

| 3DS | SHA-256 | Patcher.html / IPS |
|---|---|---|
| 進擊的巨人 ～人類最後之翼～ | 7a570039 | Patcher.html / IPS |
| 進擊的巨人 ～人類最後之翼～ CHAIN | 7e3bc306 | Patcher.html / IPS |
| 進擊的巨人 2 ～未來的座標～ | 45ed50c9 | Patcher.html / IPS |
| 進擊的巨人 2 ～未來的座標～ | e875ec67 | 僅支援 IPS |

- 已在 Windows 的 Citra Nightly 2104 診斷版使用 Vulkan 測試開場。Android、MMJ、Azahar 和 OpenGL 尚未驗證。請勿安裝到 3DS 主機。

[SHA-256](https://github.com/YanSGod/AoT-3DS-Rendering-Fix#sha-256)

<a name="recovery"></a>

## 移除與還原教學

- 完全關閉模擬器並備份遊戲存檔。若使用修正版 ROM，請開啟保留的原始檔案，確認能正常進入遊戲後再處理修正版。
- 若使用 IPS，僅將這次新增的 code.ips 移出 mods 目錄。若曾取代舊檔，請從備份還原。重新啟動並在遊戲內讀取存檔確認進度，勿刪除存檔目錄。

<a name="rendering"></a>

## 畫面異常的成因

- 初代與 CHAIN 縮小光暈貼圖時選錯了濾鏡，亮塊疊回畫面後遮住艾連的臉與頭髮。線性取樣能保留光暈。
- 《未來的座標》的輔助繪製可能沿用先前的深度緩衝，遮住場景。修補程式在輔助繪製時解除深度綁定，回到主畫面時恢復。

[research.md](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/blob/main/docs/research.md)

<a name="roadmap"></a>

## 已知問題與開發計畫

- 強烈逆光下仍可能有霧感。修正版 ROM 無法辨識模擬器時會沿用原繪製方式。後續任務尚未全面驗證。
- 接下來測試 Android 載入 IPS、電腦版 Azahar、OpenGL 和後續任務。回報請附場景、模擬器版本、顯示卡、解析度及修補方式，勿上傳遊戲或存檔。

[GitHub Issues](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose)
