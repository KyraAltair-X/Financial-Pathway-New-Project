# A0d — Perbaikan pembuka: peringatan setiap kali & tanpa lompatan sebelum video

Laporan pemilik, 10 Des 2026:
1. Setelah logo studio, layar peringatan tidak muncul. Ini sesuai rancangan A0 (peringatan hanya di kunjungan pertama, berikutnya hanya bila opsi "Tampilkan peringatan setiap kali" menyala), tetapi pemilik ingin peringatan tampil setiap kali game dibuka.
2. Sebelum video diam Satya/Aruna diputar, tampil `scene.png` yang terlihat terpotong. Penyebabnya: `scene.png` dipasang sebagai poster, padahal komposisinya sedikit berbeda dari bingkai pertama video (lebih dekat), lalu video menggantikannya, sehingga gambarnya tampak melompat.

Claude sudah menambahkan `public/video/hero/satya-idle-poster.jpg` dan `aruna-idle-poster.jpg`, yaitu bingkai pertama video diam masing-masing.

```
Tugas AIS-A0d: dua perbaikan kecil di urutan pembuka. Jangan ubah yang lain. Save 'taxpro_story_v2' dan ?parity tetap utuh.

1. LAYAR PERINGATAN SETIAP KALI (src/intro/prefs.js, logic.js, modals.js)
   - Tampilkan layar peringatan setiap kali game dibuka: sesudah logo studio, sebelum logo game. Bawaan "Tampilkan peringatan setiap kali" kini MENYALA.
   - Prefs lama di localStorage 'll_intro_prefs' menyimpan alwaysWarn:false karena bawaan lama, bukan pilihan pemain. Tambahkan versi prefs (mis. v:2): prefs tanpa versi dianggap alwaysWarn = true. Bila pemain mematikan opsi itu sesudah perubahan ini, pilihannya dihormati.
   - Aturan lain tetap: 1,5 detik pertama tidak bisa dilewati; "Lewati pembuka" (skipIntro) tetap melewati semuanya.
   - Perbarui unit test logic.test.js.

2. TANPA LOMPATAN SEBELUM VIDEO DIAM (src/hero/startHero.js, mode 'video')
   - Jangan lagi memakai scene.png sebagai poster bila video diam ada.
   - Urutan poster: (a) public/video/hero/<id>-idle-poster.jpg bila ada; (b) bila tidak ada, bingkai pertama video itu sendiri: siapkan video, tunggu 'loadeddata', tampilkan di detik 0, baru putar. Selama menunggu, latar gelap polos, lalu pudar masuk 250 ms.
   - Poster dan video harus berukuran dan berposisi sama persis (object-fit dan object-position sama), supaya pergantian poster → video tidak terlihat.
   - scene.png tetap dipakai bila video tidak ada (mode 'scene'), dan oleh animasi Lanjutkan seperti sekarang.
   - Pemindai aset (src/hero/assets.js) ikut mencari <id>-idle-poster.jpg/.webp.

Uji:
- Buka game dua kali berturut-turut: peringatan muncul dua-duanya. Matikan opsinya di ⚙️, buka lagi: tidak muncul.
- Layar mulai Satya: dari gelap langsung ke bingkai yang sama dengan video, tanpa lompatan. Uji juga dengan jaringan lambat (DevTools Slow 4G).
- Mode tanpa video (ganti nama video sementara): scene.png tetap tampil.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md "AIS-A0d", commit & push "AIS-A0d: perbaikan pembuka", lalu ringkasan sederhana untuk pemilik.
```

Catatan (10 Des): video diam desain baru Satya dan Aruna sudah dipasang di `public/video/hero/`, posternya dibuat ulang dari bingkai pertamanya. Bila video diam diganti lagi, buat ulang posternya juga: `ffmpeg -i <id>-idle.mp4 -frames:v 1 <id>-idle-poster.jpg` (atau minta Claude) supaya poster selalu sama dengan video.
