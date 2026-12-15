[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# オフライン ROM パッチャー

[よくある質問と対処法](#faq) · [対応一覧](#compatibility) · [削除と復元](#recovery) · [描画不具合の原因](#rendering) · [既知の問題と今後の予定](#roadmap)

**SHA-256 が一致するファイルのみ対応。エミュレーター専用です。3DS 実機では使用しないでください。**

- **進撃の巨人 ～人類最後の翼～** · `00040000000DF800`
- **進撃の巨人 ～人類最後の翼～ CHAIN** · `0004000000134500`
- **進撃の巨人２～未来の座標～** · `00040000001AA200`

1. [Patcher.html](../Patcher.html) → **ROM を選択**  (.3ds / .cci)
2. お手持ちのファイルを選択します。処理は端末内で完結します。元のファイルを残して別名で保存してください。
3. 照合中 → **修正版を保存**
4. IPS を併用せずに修正版を起動します。元に戻すには元のファイルを起動します。Windows 版 Citra の Vulkan で確認済み。Android は未検証です。

## IPS

代わりに IPS も使えます。SHA-256 を照合し、エミュレーターを終了してから、対応する IPS をユーザーフォルダーに配置してください。併用は避けてください。

`load/mods/<Title ID>/code.ips`

- 進撃の巨人 ～人類最後の翼～ · SHA-256 [7a570039](../patches/The-Last-Wings-of-Mankind.ips)
- 進撃の巨人 ～人類最後の翼～ CHAIN · SHA-256 [7e3bc306](../patches/The-Last-Wings-of-Mankind-CHAIN.ips)
- 進撃の巨人２～未来の座標～ · SHA-256 [45ed50c9](../patches/Attack-on-Titan-2-Future-Coordinates-45ed50c9.ips) / [e875ec67](../patches/Attack-on-Titan-2-Future-Coordinates-e875ec67.ips)

⚠ 未対応の版、変更済み、または適用済みのファイルです。 読み込みまたは照合に失敗しました。最新の PC ブラウザーをお試しください。

[SHA-256](../README.md#sha-256) · [IPS](../README.md#ips)

<a name="faq"></a>

## よくある質問と対処法

- ファイルが一致しない場合は元の .3ds または .cci の SHA-256 を確認してください。二重適用や CIA の拡張子変更は避けてください。
- 変化がない場合は修正方法を一つに絞ります。IPS はユーザーフォルダー内の `load/mods/<Title ID>/code.ips` とログの「patching code.bin」を確認し、ステートを使わず再起動します。
- Android で CIA のインストールは不要です。メモリ不足なら PC で修正版を作成します。IPS には対応エミュレーターが必要です。

<a name="compatibility"></a>

## 対応一覧

- 表は元ファイルの SHA-256 の先頭 8 桁です。全 64 桁を照合してください。Title ID が同じでも表にないファイルは未確認です。

| 3DS | SHA-256 | Patcher.html / IPS |
|---|---|---|
| 進撃の巨人 ～人類最後の翼～ | 7a570039 | Patcher.html / IPS |
| 進撃の巨人 ～人類最後の翼～ CHAIN | 7e3bc306 | Patcher.html / IPS |
| 進撃の巨人２～未来の座標～ | 45ed50c9 | Patcher.html / IPS |
| 進撃の巨人２～未来の座標～ | e875ec67 | IPS のみ |

- Windows の Citra Nightly 2104 診断版と Vulkan で冒頭を確認。Android、MMJ、Azahar、OpenGL は未確認です。3DS 実機では使用しないでください。

[SHA-256](https://github.com/YanSGod/AoT-3DS-Rendering-Fix#sha-256)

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
