[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# 進撃の巨人 3DS エミュレーター用パッチ

描画・文字・音声・フレームレート。ゲームとバージョンを確認してください。

## ゲームを選択

**エミュレーター専用です。3DS 実機では使用しないでください。**

- [進撃の巨人 ～人類最後の翼～ ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-3DS.zip) · `00040000000DF800` · 顔の光る斑点 · 文字間の縦線 (更新後) → `Patcher.html`
- [進撃の巨人 ～人類最後の翼～ CHAIN ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-CHAIN-3DS.zip) · `0004000000134500` · 顔の光る斑点 · 文字間の縦線 → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/CHAIN-60FPS.zip)
- [進撃の巨人２～未来の座標～ ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Future-Coordinates-3DS.zip) · `00040000001AA200` · 画面の暗転 · 文字間の縦線 → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/MNZ-60FPS.zip)
- [死地からの脱出 ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Escape-from-Certain-Death-3DS.zip) · `00040000001AE100` · 音声抜けと起動時の GPU エラー → `JFS.html`

**[60 FPS β](../FPS60/README.md)** · 描画修正済みの指定中国語テスト版専用。速度は 100% に設定してください。

[JFS.html · 死地からの脱出 · EN / 中文](../JFS/README.md)

## 描画と文字 · Patcher.html

[よくある質問と対処法](#faq) · [対応一覧](#compatibility) · [削除と復元](#recovery) · [描画不具合の原因](#rendering) · [既知の問題と今後の予定](#roadmap)

## 5× · Citra

高解像度で文字の境目に線が出る現象を各言語で軽減します。対象は CHAIN と『未来の座標』の本体・更新版、および初代の更新版です。統合 IPS を 1 つだけ使用してください。

![5× · Citra](glyphs.png)

内部解像度は左右ともに5倍です。矢印の上の文字の境目を比較してください。左が修正前、右が修正後です。フォントと字間は変わりません。

- **進撃の巨人 ～人類最後の翼～** · `00040000000DF800`
- **進撃の巨人 ～人類最後の翼～ CHAIN** · `0004000000134500`
- **進撃の巨人２～未来の座標～** · `00040000001AA200`

[Patcher.html](../Patcher.html) · ゲームを選び、復号済みの .3ds または .cci を開いて修正版か code.ips を保存します。

## IPS

エミュレーターを終了し、IPS を code.ips としてユーザーフォルダーに置きます。修正済み ROM との併用は避けてください。

`load/mods/<Title ID>/code.ips`

- 進撃の巨人 ～人類最後の翼～ · [更新前](../patches/The-Last-Wings-of-Mankind-Base.ips) / [更新後](../patches/The-Last-Wings-of-Mankind-Update.ips)
- 進撃の巨人 ～人類最後の翼～ CHAIN · [更新前](../patches/The-Last-Wings-of-Mankind-CHAIN-Base.ips) / [更新後](../patches/The-Last-Wings-of-Mankind-CHAIN-Update.ips)
- 進撃の巨人２～未来の座標～ · [更新前](../patches/Attack-on-Titan-2-Future-Coordinates-Base.ips) / [更新後](../patches/Attack-on-Titan-2-Future-Coordinates-Update.ips)

<a name="faq"></a>

## よくある質問と対処法

- 適用できません。選択したゲームと未適用のファイルを確認してください。
- 変化がない場合は修正方法を一つに絞ります。IPS はユーザーフォルダー内の `load/mods/<Title ID>/code.ips` とログの「patching code.bin」を確認し、ステートを使わず再起動します。
- Android で CIA のインストールは不要です。メモリ不足なら PC で修正版を作成します。IPS には対応エミュレーターが必要です。

<a name="compatibility"></a>

## 対応一覧

- 3 作品とも日本版の初期版と更新版各 1 種で確認。プログラムが同じなら文章や画像の翻訳版でも共用できます。別途導入した更新が優先される場合はそのプログラム用の IPS を使います。

| 3DS | Title ID | IPS |
|---|---|---|
| 進撃の巨人 ～人類最後の翼～ | 00040000000DF800 | 更新前 / 更新後 |
| 進撃の巨人 ～人類最後の翼～ CHAIN | 0004000000134500 | 更新前 / 更新後 |
| 進撃の巨人２～未来の座標～ | 00040000001AA200 | 更新前 / 更新後 |

- Windows の Citra Nightly 2104 診断版と Vulkan で冒頭を確認。Android、MMJ、Azahar、OpenGL は未確認です。3DS 実機では使用しないでください。

<a name="recovery"></a>

## 削除と復元

- エミュレーターを終了し、セーブデータをバックアップします。ROM の場合は元のファイルを起動し、動作確認まで修正版を残します。
- IPS は今回追加した code.ips だけを mods の外へ移し、以前のファイルがあれば復元します。再起動後、ゲーム内でセーブを読み込みます。セーブフォルダーは削除しないでください。

<a name="rendering"></a>

## 描画不具合の原因

- 初代と CHAIN では光彩の縮小時に不適切なフィルターが使われ、エレンの顔に明るいブロックが重なります。線形補間で光彩を残します。
- 『未来の座標』では補助描画に前の深度バッファが残り、場面が隠れることがあります。補助描画で深度の割り当てを解除し、主描画で戻します。

[research.md](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/blob/main/docs/research.md)

<a name="roadmap"></a>

## 既知の問題と今後の予定

- 強い逆光ではかすみが残ります。未認識のエミュレーターでは元の描画に戻ります。後半の任務は未確認です。
- 今後は Android の IPS 読み込み、PC 版 Azahar、OpenGL、後半の任務を検証します。報告には場面、エミュレーターの版、GPU、解像度、適用方法を記し、ゲームやセーブは添付しないでください。

[GitHub Issues](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose)
