[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Attack on Titan · Patch emulator 3DS

Grafis, teks, suara, dan laju bingkai. Periksa gim dan versinya.

## Pilih gim

**Khusus emulator. Jangan pasang di konsol 3DS.**

- [Shingeki no Kyojin: Jinrui Saigo no Tsubasa ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-3DS.zip) · `00040000000DF800` · Bercak terang pada wajah · Garis antarkarakter (Pembaruan) → `Patcher.html`
- [Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-CHAIN-3DS.zip) · `0004000000134500` · Bercak terang pada wajah · Garis antarkarakter → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/CHAIN-60FPS.zip)
- [Attack on Titan 2: Future Coordinates ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Future-Coordinates-3DS.zip) · `00040000001AA200` · Layar hitam · Garis antarkarakter → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/MNZ-60FPS.zip)
- [Escape from Certain Death ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Escape-from-Certain-Death-3DS.zip) · `00040000001AE100` · Dialog dan peringatan GPU saat mulai → `JFS.html`

**[60 FPS β](../FPS60/README.md)** · Khusus versi uji bahasa Mandarin yang tercantum dengan perbaikan grafis bawaan. Gunakan kecepatan 100%.

[JFS.html · Escape from Certain Death · EN / 中文](../JFS/README.md)

## Grafis dan teks · Patcher.html

[Pertanyaan dan solusi](#faq) · [Kompatibilitas](#compatibility) · [Menghapus dan memulihkan](#recovery) · [Penyebab gangguan grafis](#rendering) · [Masalah dan rencana pengembangan](#roadmap)

## 5× · Citra

Perbaikan garis antarhuruf pada resolusi tinggi berlaku untuk semua bahasa. Dukungan mencakup CHAIN dan Future Coordinates (gim dasar dan pembaruan) serta gim pertama (hanya pembaruan). Gunakan satu IPS gabungan.

![5× · Citra](glyphs.png)

Kedua gambar memakai resolusi internal 5×. Bandingkan tepi huruf di atas panah sebelum (kiri) dan sesudah (kanan) perbaikan. Fon dan jarak huruf tetap sama.

- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa** · `00040000000DF800`
- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN** · `0004000000134500`
- **Attack on Titan 2: Future Coordinates** · `00040000001AA200`

[Patcher.html](../Patcher.html) · Pilih gim dan buka .3ds atau .cci yang telah didekripsi. Simpan salinan hasil tambalan atau code.ips.

## IPS

Tutup emulator dan simpan satu IPS sebagai code.ips di folder pengguna. Jangan gabungkan dengan ROM hasil tambalan.

`load/mods/<Title ID>/code.ips`

- Shingeki no Kyojin: Jinrui Saigo no Tsubasa · [Gim dasar](../patches/The-Last-Wings-of-Mankind-Base.ips) / [Pembaruan](../patches/The-Last-Wings-of-Mankind-Update.ips)
- Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN · [Gim dasar](../patches/The-Last-Wings-of-Mankind-CHAIN-Base.ips) / [Pembaruan](../patches/The-Last-Wings-of-Mankind-CHAIN-Update.ips)
- Attack on Titan 2: Future Coordinates · [Gim dasar](../patches/Attack-on-Titan-2-Future-Coordinates-Base.ips) / [Pembaruan](../patches/Attack-on-Titan-2-Future-Coordinates-Update.ips)

<a name="faq"></a>

## Pertanyaan dan solusi

- Periksa pilihan gim dan gunakan berkas yang belum ditambal.
- Tidak ada perubahan? Gunakan satu metode. Untuk IPS periksa `load/mods/<Title ID>/code.ips` di folder pengguna dan cari “patching code.bin” di log. Mulai ulang tanpa memuat save state.
- Android tidak perlu instalasi CIA. Jika memori kurang, buat salinan di PC. Pastikan emulator mendukung IPS.

<a name="compatibility"></a>

## Kompatibilitas

- Gim dasar Jepang dan satu pembaruan tiap judul sudah diuji. Terjemahan dengan program yang sama bisa memakai IPS yang sama. Pembaruan terpisah bisa diutamakan. Pakai IPS sesuai program yang dimuat.

| 3DS | Title ID | IPS |
|---|---|---|
| Shingeki no Kyojin: Jinrui Saigo no Tsubasa | 00040000000DF800 | Gim dasar / Pembaruan |
| Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN | 0004000000134500 | Gim dasar / Pembaruan |
| Attack on Titan 2: Future Coordinates | 00040000001AA200 | Gim dasar / Pembaruan |

- Adegan awal diuji di Windows dengan Citra Nightly 2104 diagnostik dan Vulkan. Android, MMJ, Azahar dan OpenGL belum diuji. Jangan pasang di 3DS asli.

<a name="recovery"></a>

## Menghapus dan memulihkan

- Tutup emulator dan cadangkan data simpanan. Buka ROM asli dan simpan salinan hasil tambalan sampai berhasil.
- Untuk IPS pindahkan hanya code.ips yang ditambahkan ke luar mods. Pulihkan berkas lama jika ada. Mulai ulang dan muat simpanan dari dalam gim. Jangan hapus folder simpanan.

<a name="rendering"></a>

## Penyebab gangguan grafis

- Pada gim pertama dan CHAIN, filter pengecilan cahaya menghasilkan blok terang di wajah Eren. Filter linear mempertahankan efek cahaya.
- Dalam sekuelnya, buffer kedalaman lama dapat menutupi adegan. Tambalan melepas ikatannya pada tahap tambahan dan memulihkannya pada tahap utama.

[research.md](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/blob/main/docs/research.md)

<a name="roadmap"></a>

## Masalah dan rencana pengembangan

- Kabut bisa tersisa saat menghadap cahaya. Emulator yang tidak dikenali memakai tampilan asli. Misi berikutnya belum diuji.
- Pengujian berikutnya mencakup IPS di Android, Azahar di PC, OpenGL dan misi lanjutan. Laporkan adegan, versi, GPU, resolusi dan metode tanpa mengirim gim atau simpanan.

[GitHub Issues](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose)
