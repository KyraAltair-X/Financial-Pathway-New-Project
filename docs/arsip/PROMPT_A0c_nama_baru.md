# A0c — Nama baru "本懐 Phantasy: The Financial Pathways" + kemunculan logo yang dramatis

Prompt ini mengganti nama di seluruh tampilan game dan membuat kemunculan logo di layar logo pembuka jauh lebih dramatis. Huruf judul sementara (`logo-wordmark.svg`, `logo-text.png`) sudah ada di repo. Emblem, huruf dari Nano, logo gabungan, dan video yang menyusul langsung terpakai setelah di-Pull, tanpa prompt baru.

Sebelum menempel: tab GitHub → **Pull** dulu.

```
Tugas AIS-A0c: (1) ganti nama game menjadi "本懐 Phantasy: The Financial Pathways", (2) buat kemunculan logo yang dramatis di layar logo pembuka. Isi dan logika game tidak berubah; save 'taxpro_story_v2' dan ?parity tetap utuh.

BAGIAN 1 — NAMA BARU
1. src/intro/config.js:
   - title: '本懐 Phantasy: The Financial Pathways'
   - titleMain: '本懐 Phantasy' dan titleSub: 'The Financial Pathways' (kunci baru)
   - titleJp: '本懐', titleEn: 'Phantasy', titleKana: 'ほんかい'
2. Ganti nama lama "本懐: Financial Pathway" / "Financial Pathway" dengan nama baru di:
   - <title> di index.html dan nama aplikasi di metadata/manifest bila ada (name '本懐 Phantasy: The Financial Pathways', short_name '本懐 Phantasy');
   - src/intro/modals.js (Tentang) dan src/intro/screens.js (layar peringatan);
   - public/engine/game_v50_ui.js (baris versi), game_v40_core.js dan game_v50_mobile.js (kalimat contoh suara), game_ui.js (layar judul lama).
   Nama trofi "Legenda 本懐" dan "Modul Praktik 本懐" tetap. Jangan menulis kata "Honkai" dalam huruf Latin di mana pun.
3. Berkas logo di public/art/brand/ (dibuat di Nano Banana dan dirapikan Claude; jangan digambar ulang):
   - logo-wordmark.svg: huruf judul vektor sementara (本懐 PHANTASY + THE FINANCIAL PATHWAYS). Ganti logo cadangan lama (logo-title.svg dan logo SVG yang digambar src/intro/logo.js) dengan berkas ini.
   - logo-text.png: huruf judul, kanvas 16:9 transparan (sekarang versi vektor; nanti diganti versi Nano dengan nama yang sama).
   - logo-emblem.png (menyusul): emblem ilustrasi, kanvas 16:9 transparan, bingkainya sama persis dengan logo-text.png.
   - logo-title.png (menyusul): gabungan emblem + huruf.
   Prioritas tampilan: (a) logo-emblem.png + logo-text.png sebagai dua lapisan bertumpuk, (b) logo-title.png, (c) logo-wordmark.svg. Teks cadangan polos (bila semua gagal) memakai titleJp + titleEn + titleSub.
4. Awalan versi "FP-ID" dan ID profil "FP-xxxx" tetap.
5. public/data/news.json: tambahkan satu berita teratas "Nama baru: 本懐 Phantasy: The Financial Pathways".

BAGIAN 2 — KEMUNCULAN LOGO DRAMATIS (runLogoScreen di src/intro/screens.js + mountTitleLogo mode 'hero' di src/intro/logo.js)
Hapus jejak cahaya & bintang SVG lama yang dibuat untuk susunan logo lama (ll-raster-trail, ll-raster-star), lalu ganti dengan urutan ini (kecepatan normal, ±5 dtk, ketuk = langsung ke keadaan akhir):
   0,0–0,4 dtk  Layar hitam. Dentum rendah bila suara sudah diizinkan (WebAudio, tanpa berkas baru).
   0,4–1,0 dtk  Sebuah percikan muncul di tengah, lalu melesat ke kiri dan kanan menjadi garis cahaya emas tipis (the pathway), meninggalkan bara kecil.
   1,0–2,4 dtk  Logo terbentuk:
     a. Bila public/video/brand/logo-muncul.mp4 ada: putar video itu tepat di kotak logo (ukuran dan posisi sama dengan logo-title.png, object-fit: contain), dengan mix-blend-mode: screen sehingga hitamnya tembus. Pada 0,3 dtk terakhir video, crossfade ke logo-title.png. Durasi video menggantikan rentang waktu ini.
     b. Tanpa video, dengan dua lapisan (logo-emblem.png + logo-text.png): emblem muncul dengan "mekar tinta" — topeng CSS (radial + tepi bergerigi seperti goresan kuas) membesar dari garis tengah ke luar selama 1,4 dtk, sementara 80–140 partikel bara (canvas) beterbangan keluar dengan warna gradasi kuning emas → jingga → magenta → ungu-indigo. Lapisan huruf menunggu, lalu masuk tepat pada IMPACT (skala 1,15→1,0, kabur 8→0 px dalam 0,25 dtk).
     c. Tanpa video, satu gambar saja (logo-title.png atau logo-wordmark.svg): seluruh logo memakai mekar tinta seperti (b), lalu IMPACT.
   2,4 dtk      IMPACT: kilat putih-emas (0→0,9→0 dalam 0,35 dtk), logo menyusut 1,08→1,0 dengan guncangan 2–3 px selama 0,25 dtk, cincin gelombang kejut membesar dari tengah, dan playLogoImpact().
   2,6–3,4 dtk  Kilau cahaya diagonal menyapu logo (pakai topeng .ll-logo-sheen yang ada); debu emas melayang.
   3,4–4,2 dtk  Latar kota fajar naik perlahan di belakang logo; teks versi muncul.
   Diam: pendar halus berdenyut 4 dtk, dan kilau menyapu setiap ±7 dtk.
   - Pembukaan pertama per sesi memakai urutan penuh. Kembali ke layar ini dalam sesi yang sama: versi singkat 1,2 dtk (garis cahaya → logo → kilat).
   - prefers-reduced-motion: logo muncul memudar 0,4 dtk saja, tanpa guncangan/kilat.
   - Deteksi logo-muncul.mp4 seperti aset lain (HEAD), tanpa error 404 di konsol bila belum ada. Video tanpa suara, playsinline, muted.
   - Logo pojok di layar mulai (mode 'corner') tetap seperti sekarang, hanya ganti nama.

UJI
- 1280×720 dan 844×390, dengan dan tanpa logo-title.png, dengan dan tanpa logo-muncul.mp4.
- Urutan berjalan mulus, ketuk melompat ke keadaan akhir, tidak ada kedip putih penuh layar yang menyilaukan.
- Logo cadangan: ejaan benar (PHANTASY dengan PH), tidak ada kata "Honkai" berhuruf Latin.
- Tab browser, Tentang, layar peringatan, baris versi: nama baru.

Selesai bila: konsol bebas error, ?parity semua ✅, ada entri CHANGELOG.md "AIS-A0c", dan ada ringkasan sederhana untuk pemilik.
```

**Setelah agen selesai:** tab **GitHub** → Commit message `AIS-A0c: nama baru + logo dramatis` → **Push changes**, lalu minta Claude mereview.
