[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# 離線 ROM 修補工具

**僅支援下列三個漢化版本。僅供模擬器使用，請勿安裝至 3DS 主機。**

- **進擊的巨人 ～人類最後之翼～** — 日版 · 中文化版 · `00040000000DF800`
- **進擊的巨人 ～人類最後之翼～ CHAIN** — 日版 · 中文化版 · `0004000000134500`
- **進擊的巨人 2 ～未來的座標～** — 日版 · 中文化版 · `00040000001AA200`

1. [Patcher.html](../Patcher.html) → **選擇 ROM**  (.3ds / .cci)
2. 選擇自己的遊戲檔案。全程在本機處理，請另存新檔並保留原檔。
3. 正在驗證 → **儲存修正版**
4. 直接執行新檔，請勿再套用 IPS。要還原請開啟原檔。已測試 Windows Citra Vulkan，Android 尚未驗證。

## IPS

也可使用外掛。先核對 SHA-256，關閉模擬器後將相符的 IPS 放入使用者目錄。兩種方式請勿併用。

`load/mods/<Title ID>/code.ips`

- [進擊的巨人 ～人類最後之翼～](../patches/The-Last-Wings-of-Mankind-Chinese.ips) — 日版 · 中文化版 · `00040000000DF800`
- [進擊的巨人 ～人類最後之翼～ CHAIN](../patches/The-Last-Wings-of-Mankind-CHAIN-Chinese.ips) — 日版 · 中文化版 · `0004000000134500`
- [進擊的巨人 2 ～未來的座標～](../patches/Attack-on-Titan-2-Future-Coordinates-Chinese.ips) — 日版 · 中文化版 · `00040000001AA200`
- [進擊的巨人 2 ～未來的座標～](../patches/Attack-on-Titan-2-Future-Coordinates-Japanese.ips) — 日版 · 日文原版 · 僅支援 IPS · `00040000001AA200`

⚠ 檔案不符、已修改或已套用補丁，請核對版本。 讀取或驗證失敗，請改用新版電腦瀏覽器。

[SHA-256](../README.md#sha-256) · [IPS](../README.md#ips)
