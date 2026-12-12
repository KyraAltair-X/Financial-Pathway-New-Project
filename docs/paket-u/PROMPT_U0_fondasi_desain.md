# U0 — Fondasi sistem desain & hapus ciri doodle secara global

Paket U: rombak total UI/UX oleh AI Studio (10 Des 2026). Baca `docs/paket-u/README.md` untuk urutan dan alasannya.

Langkah pertama: sistem desain dan penggantian global (huruf, warna, tombol, panel, ikon pengganti emoji). Sesudah ini seluruh game sudah berganti wajah walau tata letak per layar belum dirombak.

Sebelum menempel: tab **GitHub** → **Pull**.

```
Tugas AIS-U0: fondasi sistem desain baru dan penghapusan ciri "doodle" secara global. Ini langkah pertama Paket U (rombak total UI/UX); layar per layar dirombak di U1–U5. Pemilik menyerahkan desainnya kepadamu: jadilah lead UI/UX designer game ini.

ARAH VISUAL (detailnya kamu yang memutuskan)
Game ini kini memakai ilustrasi anime berkualitas tinggi. Buka dan pelajari dulu: public/art/hero/satya/key.png, public/art/hero/aruna/key.png, public/art/hero/satya/scene.png, public/art/hero/aruna/scene.png, public/art/brand/logo-emblem.png, docs/desain/pratinjau-logo-komposisi.jpg, docs/desain/EKSPRESI.md. Antarmukanya harus setara dengan ilustrasi itu: rasa game gacha anime papan atas, dunia Jakarta masa kini, para profesional keuangan & pajak yang elegan.

Ciri "game doodle" vektor yang harus HILANG:
1. Gambar ruangan/lokasi SVG yang datar: art.js (room, homeScene, courtBG), game_v3.js (locScene), game_ui.js (setBg).
2. Tokoh chibi/SVG: art.js (portrait), game_v34_art.js (chibi), di dialog, daftar, tim, dan lobby.
3. Emoji sebagai ikon: sekitar 1.270 pemakaian emoji (212 jenis) di public/engine/*.js untuk tombol, menu, status, dan notifikasi.
4. Huruf membulat "M PLUS Rounded 1c", tombol dan panel datar membulat ala aplikasi anak, warna pastel acak per modul.
5. Kartu dan panel tanpa kedalaman, jarak tidak konsisten, animasi kartun.

Yang harus ADA:
- Satu sistem desain: permukaan gelap berlapis (biru malam ke indigo) dengan kaca buram, garis tipis bersudut, aksen emas, motif bintang empat sudut dan "jalur" dari logo. Warna khas Satya (merah tua & emas) dan Aruna (biru langit & ungu) menjadi aksen tokoh.
- Tipografi tegas dan modern: misalnya Plus Jakarta Sans untuk teks dan angka, huruf display yang tajam untuk judul, dan serif Jepang (mis. Shippori Mincho) untuk kanji. Boleh memilih yang lain asal terbaca dan berkarakter.
- Ikon: satu set konsisten dari @mdi/js (sudah terpasang), bukan emoji.
- Hierarki jelas, ruang bernapas, angka besar yang mudah dibaca, rarity dengan warna dan kilau yang konsisten.

ATURAN TETAP PAKET U (berlaku di setiap tugas U0–U5)
- Yang dirombak hanya tampilan dan cara berinteraksi. Aturan main, angka (uang, XP, peluang), teks soal, fakta, dan peraturan TIDAK berubah. Semua fitur yang sudah ada tetap berjalan: urutan pembuka A0–A0d, logo A0c, tokoh utama & video B5/B5b, lobby & Ponsel Karier A1, Rival C1–C3.
- Save 'taxpro_story_v2' dan ?parity tetap utuh; save lama tetap bisa Lanjutkan.
- Tanpa panggilan AI/API saat game dimainkan. Tanpa pustaka UI berat; animasi memakai transform dan opacity.
- Kode baru di src/ui/ (modul ES, membungkus fungsi mesin seperti src/layout, src/hero, dan src/rival). public/engine/ hanya diubah bila benar-benar perlu; catat setiap perubahannya di CHANGELOG.
- Landscape. Uji di 1280×720 dan 844×390. Ukuran teks minimum A0b tetap berlaku (paragraf ≥14 px nyata, label ≥12 px); target sentuh ≥44 px; kontras teks ≥4,5:1; prefers-reduced-motion dan pengaturan "Animasi hemat" mengecilkan animasi besar.
- Jangan meniru tampilan game tertentu; buat bahasa visual sendiri untuk game ini.
- Ikuti sistem desain di docs/ui/README.md dan src/ui/tokens.css (dibuat di U0). Bila menemukan hal yang belum diatur, putuskan sendiri secara konsisten lalu tambahkan ke docs/ui/README.md.

YANG DIBUAT
1. Audit: tulis docs/ui/AUDIT.md — daftar semua layar, menu (MENUS: asset, books, car, edu, gear, holding, hr, inv, itr, jobs, kodeks, proj, quest, rel, shop, sim, stat, trophy, dan lainnya), modal, dan komponen. Untuk tiap layar catat ciri doodle yang ditemukan dan di tugas mana (U1–U5) ia dirombak.
2. Token desain di src/ui/tokens.css: warna (permukaan 3 tingkat, teks 3 tingkat, aksen emas, warna Satya dan Aruna, sukses/peringatan/bahaya, warna rarity yang sudah dipakai mesin dari Common sampai Mythic), tipografi (skala, ketebalan, tracking), radius (kecil, bersudut), bayangan & glow, blur kaca, jarak (kelipatan 4), durasi & easing gerak. Muat huruf baru dan ganti "M PLUS Rounded 1c" di seluruh game.
3. Komponen dasar (CSS + helper JS di src/ui/components/): tombol (utama, kedua, hantu, bahaya, ikon), panel/kartu kaca, tab, item daftar, lencana & chip rarity, bar stat/progres, pil sumber daya (uang, energi, reputasi), modal, toast, tooltip, kepala bagian, keadaan kosong. Status hover, tekan, fokus, dan nonaktif lengkap.
4. Ikon pengganti emoji: src/ui/icons.js berisi peta emoji → ikon @mdi/js untuk SEMUA emoji yang dipakai mesin (pindai public/engine/*.js). Terapkan otomatis pada teks antarmuka yang dirender mesin (pembungkus fungsi render atau MutationObserver pada #hud, #panel, #modal, #toast, dan wadah src/layout), sehingga emoji tampil sebagai ikon bergaya dengan warna token. Emoji di dalam kalimat cerita atau teks soal boleh dibiarkan. Emoji yang belum terpetakan dicatat sekali di konsol dan di AUDIT.md.
5. Penerapan global pertama: timpa gaya dasar mesin (body, #app, #hud, #panel, #modal, #toast, tombol, kartu, daftar, tabel, input) dengan token baru, sehingga SELURUH game sudah berganti huruf, warna, tombol, dan panel walau tata letak per layar belum dirombak.
6. Galeri ?uikit: halaman yang memamerkan semua token dan komponen, termasuk contoh kotak dialog, kartu karakter berbingkai rarity, dan bar status, untuk ditinjau pemilik.
7. docs/ui/README.md: panduan sistem desain (prinsip, token, komponen, ikon, pola tata letak) untuk dipakai U1–U5.

Uji: ?uikit, lobby, satu dialog, satu kuis, satu modal, menu Perlengkapan dan Relasi, di 1280×720 dan 844×390.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md "AIS-U0", tangkapan layar sebelum/sesudah untuk layar yang dirombak di docs/ui/shots/U0/, commit & push "AIS-U0: fondasi desain", lalu ringkasan sederhana untuk pemilik.
```
