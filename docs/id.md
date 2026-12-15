[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Pemasang patch ROM luring

[Pertanyaan dan solusi](#faq) · [Kompatibilitas](#compatibility) · [Menghapus dan memulihkan](#recovery) · [Penyebab gangguan grafis](#rendering) · [Masalah dan rencana pengembangan](#roadmap)

**SHA-256 berkas harus cocok. Khusus emulator. Jangan pasang di konsol 3DS.**

- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa** · `00040000000DF800`
- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN** · `0004000000134500`
- **Attack on Titan 2: Future Coordinates** · `00040000001AA200`

1. [Patcher.html](../Patcher.html) → **Pilih ROM**  (.3ds / .cci)
2. Pilih berkas milik Anda. Semua proses berjalan di perangkat ini. Simpan salinan terpisah dan pertahankan berkas asli.
3. Memeriksa berkas → **Simpan salinan hasil patch**
4. Jalankan salinan tanpa IPS. Untuk membatalkan, buka berkas asli. Diuji di Citra Windows dengan Vulkan. Android belum diuji.

## IPS

Sebagai alternatif, periksa SHA-256, tutup emulator, lalu taruh IPS yang cocok di folder pengguna emulator. Jangan gunakan kedua metode sekaligus.

`load/mods/<Title ID>/code.ips`

- Shingeki no Kyojin: Jinrui Saigo no Tsubasa · SHA-256 [7a570039](../patches/The-Last-Wings-of-Mankind.ips)
- Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN · SHA-256 [7e3bc306](../patches/The-Last-Wings-of-Mankind-CHAIN.ips)
- Attack on Titan 2: Future Coordinates · SHA-256 [45ed50c9](../patches/Attack-on-Titan-2-Future-Coordinates-45ed50c9.ips) / [e875ec67](../patches/Attack-on-Titan-2-Future-Coordinates-e875ec67.ips)

⚠ Berkas tidak cocok, sudah diubah, atau sudah ditambal. Periksa versinya. Gagal membaca atau memverifikasi. Coba peramban desktop terbaru.

[SHA-256](../README.md#sha-256) · [IPS](../README.md#ips)

<a name="faq"></a>

## Pertanyaan dan solusi

- Berkas ditolak? Periksa SHA-256 lengkap dari .3ds atau .cci asli. Jangan tambal dua kali atau mengganti ekstensi CIA.
- Tidak ada perubahan? Gunakan satu metode. Untuk IPS periksa `load/mods/<Title ID>/code.ips` di folder pengguna dan cari “patching code.bin” di log. Mulai ulang tanpa memuat save state.
- Android tidak perlu instalasi CIA. Jika memori kurang, buat salinan di PC. Pastikan emulator mendukung IPS.

<a name="compatibility"></a>

## Kompatibilitas

- Tabel menampilkan 8 karakter pertama SHA-256 asli. Cocokkan semua 64 karakter. Title ID yang sama tidak menjamin dukungan berkas lain.

| 3DS | SHA-256 | Patcher.html / IPS |
|---|---|---|
| Shingeki no Kyojin: Jinrui Saigo no Tsubasa | 7a570039 | Patcher.html / IPS |
| Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN | 7e3bc306 | Patcher.html / IPS |
| Attack on Titan 2: Future Coordinates | 45ed50c9 | Patcher.html / IPS |
| Attack on Titan 2: Future Coordinates | e875ec67 | Hanya IPS |

- Adegan awal diuji di Windows dengan Citra Nightly 2104 diagnostik dan Vulkan. Android, MMJ, Azahar dan OpenGL belum diuji. Jangan pasang di 3DS asli.

[SHA-256](https://github.com/YanSGod/AoT-3DS-Rendering-Fix#sha-256)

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
