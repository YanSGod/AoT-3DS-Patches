[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# 進擊的巨人 3DS 系列模擬器補丁

依遊戲選擇畫面、文字、語音或幀率補丁，下載前請核對版本。

## 選擇你的遊戲 · [v1.1.0](https://github.com/YanSGod/AoT-3DS-Patches/releases/tag/v1.1.0)

**僅供模擬器使用，請勿安裝至 3DS 主機。**

- [進擊的巨人 ～人類最後之翼～ ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Wings-3DS.zip) · `00040000000DF800` · 臉部亮塊 · 字間切線 (更新版) — 新版工具會核對遊戲編號。已使用 IPS 的玩家可沿用原檔案。
- [進擊的巨人 ～人類最後之翼～ CHAIN ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Wings-CHAIN-3DS.zip) · `0004000000134500` · 臉部亮塊 · 字間切線 · 60 FPS
- [進擊的巨人 2 ～未來的座標～ ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Future-Coordinates-3DS.zip) · `00040000001AA200` · 黑畫面 · 字間切線 · 60 FPS
- [逃出死地 ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Escape-from-Certain-Death-3DS.zip) · `00040000001AE100` · 音樂正常但沒有對白 · 開場 GPU 位址錯誤 — 壓縮檔與 v1.0.0 相同，已下載的玩家無需更新。

**60 FPS · Patcher.html** · 啟用 60 幀後，播放影片時恢復原幀率。材質銳化和略過右滑墊校正可分別開啟，預設關閉。 啟動另存的遊戲副本，模擬速度設為 100%，停用外部更新和 IPS。IPS 只修正畫面。

[逃出死地 · 使用指南](../AEVJ/README.md)

## 畫面與文字 · Patcher.html

[常見問題與疑難排解](#faq) · [各版本相容性列表](#compatibility) · [移除與還原教學](#recovery) · [畫面異常的成因](#rendering) · [已知問題與開發計畫](#roadmap)

## 5× · Citra

高解析度下的字間切線修正適用於 CHAIN 和《未來的座標》的本體及更新版，以及初代的更新版。各語言共用此修正。只載入一份整合 IPS。

![5× · Citra](glyphs.png)

兩側皆為 5 倍內部解析度。請看箭頭上方的字緣，左圖為修正前，右圖為修正後。字型、字重與字距保持不變。

- **進擊的巨人 ～人類最後之翼～** · `00040000000DF800`
- **進擊的巨人 ～人類最後之翼～ CHAIN** · `0004000000134500`
- **進擊的巨人 2 ～未來的座標～** · `00040000001AA200`

《未來的座標》臉部錯位？在 Azahar 的個別遊戲設定中開啟「精確乘法」。僅在 Windows 實測。 [查看 Android 設定方式](https://yansgod.github.io/AoT-3DS-Patches/azahar.html?lang=zh-Hant)

[Patcher.html](../Patcher.html) · 選擇遊戲，開啟已解密的 .3ds 或 .cci 檔，另存修正版或匯出 code.ips。

## IPS

關閉模擬器，將 IPS 改名為 code.ips，依下方路徑放入使用者目錄。請勿與修正版 ROM 併用。

`load/mods/<Title ID>/code.ips`

- 進擊的巨人 ～人類最後之翼～ · [未更新本體](../patches/The-Last-Wings-of-Mankind-Base.ips) / [更新版](../patches/The-Last-Wings-of-Mankind-Update.ips)
- 進擊的巨人 ～人類最後之翼～ CHAIN · [未更新本體](../patches/The-Last-Wings-of-Mankind-CHAIN-Base.ips) / [更新版](../patches/The-Last-Wings-of-Mankind-CHAIN-Update.ips)
- 進擊的巨人 2 ～未來的座標～ · [未更新本體](../patches/Attack-on-Titan-2-Future-Coordinates-Base.ips) / [更新版](../patches/Attack-on-Titan-2-Future-Coordinates-Update.ips)

<a name="faq"></a>

## 常見問題與疑難排解

- 無法套用。請確認遊戲選擇正確，且檔案尚未修補。
- 畫面沒變？只選一種修補方式。使用 IPS 時，檢查模擬器使用者目錄下的 `load/mods/<Title ID>/code.ips`，在日誌搜尋「patching code.bin」。完全關閉後重開，別讀取即時存檔。
- 手機需要安裝 CIA 嗎？不用。瀏覽器記憶體不足時，可在電腦產生修正版再傳到手機。使用 IPS 前請確認模擬器支援載入。

<a name="compatibility"></a>

## 各版本相容性列表

- 三款遊戲均已測試日版初版和一組更新程式。只改文字與貼圖而程式不變的翻譯版可共用補丁。另裝的更新可能優先於 ROM 內的程式，請依實際載入的程式使用 IPS。

| 3DS | Title ID | IPS |
|---|---|---|
| 進擊的巨人 ～人類最後之翼～ | 00040000000DF800 | 未更新本體 / 更新版 |
| 進擊的巨人 ～人類最後之翼～ CHAIN | 0004000000134500 | 未更新本體 / 更新版 |
| 進擊的巨人 2 ～未來的座標～ | 00040000001AA200 | 未更新本體 / 更新版 |

- 已在 Windows 上使用 Citra Nightly 2104 和 Vulkan 測試開場。使用 Azahar 2127.1.1 和 OpenGL 時，CHAIN 與《未來的座標》中文更新版的片頭取樣為 30 幀，選單為 60 幀。Android 和 MMJ 尚未驗證。僅供模擬器使用。

<a name="recovery"></a>

## 移除與還原教學

- 完全關閉模擬器並備份遊戲存檔。若使用修正版 ROM，請開啟保留的原始檔案，確認能正常進入遊戲後再處理修正版。
- 若使用 IPS，僅將這次新增的 code.ips 移出 mods 目錄。若曾取代舊檔，請從備份還原。重新啟動並在遊戲內讀取存檔確認進度，勿刪除存檔目錄。

<a name="rendering"></a>

## 畫面異常的成因

- 初代與 CHAIN 縮小光暈貼圖時選錯了濾鏡，亮塊疊回畫面後遮住艾連的臉與頭髮。線性取樣能保留光暈。
- 《未來的座標》的輔助繪製可能沿用先前的深度緩衝，遮住場景。修補程式在輔助繪製時解除深度綁定，回到主畫面時恢復。

[research.md](https://github.com/YanSGod/AoT-3DS-Patches/blob/main/docs/research.md)

<a name="roadmap"></a>

## 已知問題與開發計畫

- 強烈逆光下仍可能有霧感。修正版 ROM 無法辨識模擬器時會沿用原繪製方式。後續任務尚未全面驗證。
- 戰鬥節奏、影音同步和校正介面仍待實測。回報請附場景、模擬器版本、顯示卡、解析度及修補方式。勿上傳遊戲或存檔。

[回報問題](https://github.com/YanSGod/AoT-3DS-Patches/issues/new/choose)
