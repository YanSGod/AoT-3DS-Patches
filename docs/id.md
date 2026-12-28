[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Attack on Titan · Patch emulator 3DS

Grafis, teks, suara, dan laju bingkai. Periksa gim dan versinya.

## Pilih gim · [v1.1.0](https://github.com/YanSGod/AoT-3DS-Patches/releases/tag/v1.1.0)

**Khusus emulator. Jangan pasang di konsol 3DS.**

- [Shingeki no Kyojin: Jinrui Saigo no Tsubasa ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Wings-3DS.zip) · `00040000000DF800` · Bercak terang pada wajah · Garis antarkarakter (Pembaruan) — Alat kini memeriksa ID gim. Berkas IPS lama tetap dapat digunakan.
- [Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Wings-CHAIN-3DS.zip) · `0004000000134500` · Bercak terang pada wajah · Garis antarkarakter · 60 FPS
- [Attack on Titan 2: Future Coordinates ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Future-Coordinates-3DS.zip) · `00040000001AA200` · Layar hitam · Garis antarkarakter · 60 FPS
- [Escape from Certain Death ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Escape-from-Certain-Death-3DS.zip) · `00040000001AE100` · Dialog dan peringatan GPU saat mulai — ZIP ini sama dengan v1.0.0. Tidak perlu mengunduh lagi.

**60 FPS · Patcher.html** · Video tetap diputar dengan laju asli dalam mode 60 FPS. Penajaman tekstur dan opsi melewati kalibrasi Circle Pad Pro dinonaktifkan secara bawaan. Jalankan salinan pada kecepatan 100% tanpa pembaruan eksternal atau IPS. IPS hanya memperbaiki grafis.

[Escape from Certain Death · Panduan](../AEVJ/README.md)

## Grafis dan teks · Patcher.html

[Pertanyaan dan solusi](#faq) · [Kompatibilitas](#compatibility) · [Menghapus dan memulihkan](#recovery) · [Penyebab gangguan grafis](#rendering) · [Masalah dan rencana pengembangan](#roadmap)

## 5× · Citra

Perbaikan garis antarhuruf pada resolusi tinggi berlaku untuk semua bahasa. Dukungan mencakup CHAIN dan Future Coordinates (gim dasar dan pembaruan) serta gim pertama (hanya pembaruan). Gunakan satu IPS gabungan.

![5× · Citra](glyphs.png)

Kedua gambar memakai resolusi internal 5×. Bandingkan tepi huruf di atas panah sebelum (kiri) dan sesudah (kanan) perbaikan. Fon dan jarak huruf tetap sama.

- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa** · `00040000000DF800`
- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN** · `0004000000134500`
- **Attack on Titan 2: Future Coordinates** · `00040000001AA200`

Wajah bergeser di Future Coordinates? Aktifkan Accurate Multiplication di pengaturan khusus gim ini di Azahar. Hanya diuji di Windows. [Panduan Android](https://yansgod.github.io/AoT-3DS-Patches/azahar.html?lang=id)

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

- Pembukaan diuji di Windows dengan Citra Nightly 2104 dan Vulkan. Di Azahar 2127.1.1 dengan OpenGL, versi pembaruan berbahasa Mandarin untuk CHAIN dan Future Coordinates menunjukkan 30 FPS pada video pembuka dan 60 FPS di menu. Android dan MMJ belum diuji. Khusus emulator.

<a name="recovery"></a>

## Menghapus dan memulihkan

- Tutup emulator dan cadangkan data simpanan. Buka ROM asli dan simpan salinan hasil tambalan sampai berhasil.
- Untuk IPS pindahkan hanya code.ips yang ditambahkan ke luar mods. Pulihkan berkas lama jika ada. Mulai ulang dan muat simpanan dari dalam gim. Jangan hapus folder simpanan.

<a name="rendering"></a>

## Penyebab gangguan grafis

- Pada gim pertama dan CHAIN, filter pengecilan cahaya menghasilkan blok terang di wajah Eren. Filter linear mempertahankan efek cahaya.
- Dalam sekuelnya, buffer kedalaman lama dapat menutupi adegan. Tambalan melepas ikatannya pada tahap tambahan dan memulihkannya pada tahap utama.

[research.md](https://github.com/YanSGod/AoT-3DS-Patches/blob/main/docs/research.md)

<a name="roadmap"></a>

## Masalah dan rencana pengembangan

- Kabut bisa tersisa saat menghadap cahaya. Emulator yang tidak dikenali memakai tampilan asli. Misi berikutnya belum diuji.
- Tempo pertarungan, sinkronisasi audio, dan kalibrasi masih perlu diuji. Cantumkan adegan, versi, GPU, resolusi, dan metode tanpa mengirim gim atau simpanan.

[Laporkan masalah](https://github.com/YanSGod/AoT-3DS-Patches/issues/new/choose)
