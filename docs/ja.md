[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# オフライン ROM パッチャー

**下記の中国語化版 3 種のみ対応。エミュレーター専用です。3DS 実機では使用しないでください。**

- **進撃の巨人 ～人類最後の翼～** — 日本版・有志による中国語訳 · `00040000000DF800`
- **進撃の巨人 ～人類最後の翼～ CHAIN** — 日本版・有志による中国語訳 · `0004000000134500`
- **進撃の巨人２～未来の座標～** — 日本版・有志による中国語訳 · `00040000001AA200`

1. [Patcher.html](../Patcher.html) → **ROM を選択**  (.3ds / .cci)
2. お手持ちのファイルを選択します。処理は端末内で完結します。元のファイルを残して別名で保存してください。
3. 照合中 → **修正版を保存**
4. IPS を併用せずに修正版を起動します。元に戻すには元のファイルを起動します。Windows 版 Citra の Vulkan で確認済み。Android は未検証です。

## IPS

代わりに IPS も使えます。SHA-256 を照合し、エミュレーターを終了してから、対応する IPS をユーザーフォルダーに配置してください。併用は避けてください。

`load/mods/<Title ID>/code.ips`

- [進撃の巨人 ～人類最後の翼～](../patches/The-Last-Wings-of-Mankind-Chinese.ips) — 日本版・有志による中国語訳 · `00040000000DF800`
- [進撃の巨人 ～人類最後の翼～ CHAIN](../patches/The-Last-Wings-of-Mankind-CHAIN-Chinese.ips) — 日本版・有志による中国語訳 · `0004000000134500`
- [進撃の巨人２～未来の座標～](../patches/Attack-on-Titan-2-Future-Coordinates-Chinese.ips) — 日本版・有志による中国語訳 · `00040000001AA200`
- [進撃の巨人２～未来の座標～](../patches/Attack-on-Titan-2-Future-Coordinates-Japanese.ips) — 日本版・日本語オリジナル · IPS のみ · `00040000001AA200`

⚠ 未対応の版、変更済み、または適用済みのファイルです。 読み込みまたは照合に失敗しました。最新の PC ブラウザーをお試しください。

[SHA-256](../README.md#sha-256) · [IPS](../README.md#ips)
