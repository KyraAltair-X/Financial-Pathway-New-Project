# B2 — Pasang potret & latar dari aplikasi Gemini

Kerjakan setelah kamu mengunggah gambar ke `public/art/portraits/<id>/` dan `public/art/bg/` (lihat PROMPT_ASET_GEMINI.md dan UNGGAH_KE_GITHUB.md), lalu menarik perubahan GitHub ke AI Studio. Boleh dijalankan lagi setiap kali gambar baru ditambahkan.

```
Tugas AIS-B2: pasang potret dan latar yang diunggah pemilik ke public/art/. Gambar dibuat di aplikasi Gemini, berupa .png/.jpg/.webp.

Aturan berkas:
- Potret: public/art/portraits/<idTokoh>/<ekspresi>.<ext>, idTokoh = id di ICS atau SPECIALS (mis. raka, nadia, elena), ekspresi: neutral, smile, talk, shock, angry, sad, blink (kadang juga smirk, think). Sejak 9 Des 2026 setiap ekspresi adalah POSE PENUH (mimik + bahasa tubuh sesuai watak tokoh; kolom gest di docs/desain/karakter_ikonik.json), kecuali blink yang berpose sama dengan neutral. Latar potret berwarna polos HIJAU (#00FF00), MAGENTA (#FF00FF), atau BIRU (#0000FF) untuk dihapus otomatis. Tokoh mencakup 24 Karakter Penting (ICS) DAN 90 Karakter Spesial (SPECIALS) — idTokoh = id mesin; Karakter Spesial biasanya hanya punya neutral, smile, talk, blink. Daftar lengkap & palet: docs/desain/karakter_ikonik.json. Di mesin, Karakter Spesial tampil sebagai w='sp_<id>' (lihat approachSpecial) — petakan ke folder portraits/<id>/.
- Latar: public/art/bg/<kunci>.<ext>: kantor, sidang, rapat, lobi, kampus, kafe, serta kunci LOC_BG (tokobuku, gym, jazz, lounge, catur, kebun, golf, arcade, pasar, mall).

Yang dibuat (src/art/, membungkus mesin, tanpa mengubah logikanya):
1. Daftar aset otomatis: skrip scripts/make-art-manifest.mjs yang dijalankan sebelum dev/build (predev/prebuild di package.json) memindai public/art/ dan menulis public/art/manifest.json. Bila manifest tidak ada atau kosong, semua tetap SVG.
2. Penghapus latar: saat dimuat, gambar potret diproses di canvas memakai modul bersama src/art/chroma.js (difference keyer + hapus rembesan + buang gumpalan kecil seperti tanda ✦ Gemini; dibuat di B5 — bila belum ada, buat dengan spesifikasi B5); gambar yang pojoknya sudah transparan dilewati; potong area kosong; perkecil ke tinggi maks. 1024 px; semua ekspresi satu tokoh memakai kotak potong dan skala yang SAMA — kotak GABUNGAN semua ekspresinya, karena kepala dan badan bergeser antarpose — supaya pergantian ekspresi tidak melompat dan tidak ada bagian kepala yang terpotong; simpan hasil di cache (Map + IndexedDB 'll_art_cache') supaya tidak diproses ulang.
3. Bungkus portrait(look, expr, opts): bila tokohnya punya gambar, kembalikan <img> (kelas sama, object-fit contain, rata bawah) untuk ekspresi itu; ekspresi yang tidak ada → think ke neutral, smirk ke smile, lainnya ke neutral; tokoh tanpa gambar → SVG asli. Kenali tokoh dari data-w di setChars dan dari L.w di say() (say() saat ini tidak menulis data-w: tambahkan lewat pembungkus). Pemain ('me') tetap SVG dari look simpanan — gambar pemain diatur oleh B5 (protagonis ikonik Satya/Aruna); jangan memetakan pemain ke folder portraits di tugas ini.
4. Potret hidup (menyatu dengan A3 bila sudah ada): ganti ekspresi dengan crossfade 180 ms, rata bawah-tengah; kedip memakai frame blink HANYA saat ekspresi aktif = neutral; bicara TIDAK bergantian frame (setiap ekspresi pose sendiri) — pakai ayunan halus seirama ketikan; napas halus.
5. Latar: bungkus locScene(id) dan pemanggil setBg/room/homeScene yang relevan — bila ada gambar untuk lokasi itu, tampilkan <img> penuh (object-fit cover) dengan lapisan gelap tipis agar teks terbaca; bila tidak, SVG asli. Kantor/rapat/sidang/lobi/kampus dipetakan ke adegan kerja, perundingan APA/MAP, sidang/keberatan, lobby, dan pendidikan.
6. Pramuat latar berikutnya; lazy-load potret; tampilkan placeholder SVG selama gambar diproses.
7. Laporan ke pemilik: daftar tokoh/latar yang sudah bergambar, berkas yang namanya salah (mis. "Smile.PNG" di folder yang keliru), dan gambar yang latarnya tidak terhapus bersih.

Uji: lobby, dialog dengan Raka & Nadia, sidang, perundingan, ganti ekspresi cepat (tanpa lompatan posisi), mode tanpa gambar (hapus manifest sementara) tetap jalan.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, commit & push "AIS-B2: ilustrasi", lalu ringkasan sederhana untuk pemilik.
```
