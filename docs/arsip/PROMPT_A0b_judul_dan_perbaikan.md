# A0b — Judul baru "本懐: Financial Pathway" + perbaikan hasil review A0

**Sebelum menempel:**

1. Unggah isi folder `1_UNGGAH_KE_GITHUB` ke repo. Isinya:
   - logo baru `public/art/brand/logo-title.svg` dan `emblem-title.svg`;
   - 6 berkas mesin + 3 pack yang namanya sudah diganti oleh Claude (parity tetap 43/43 ✅).
2. Di AI Studio, lakukan Pull supaya berkas itu masuk.
3. Logo premium dari Gemini (`logo-title.png`, lihat `docs/paket-b/PROMPT_LOGO_JUDUL.md`) boleh menyusul kapan saja. Kode di bawah memakainya otomatis begitu berkasnya ada.

```
Tugas AIS-A0b: (A) ganti judul game menjadi "本懐: Financial Pathway" beserta logo dan animasinya, (B) perbaikan kecil hasil review AIS-A0. Jangan mengubah hal lain.

A. JUDUL BARU
Nama: 本懐: Financial Pathway. 本懐 (ほんかい) adalah ungkapan Jepang untuk cita-cita yang lama didambakan lalu tercapai; Financial Pathway = jalur profesi keuangan. Bagian Jepang SELALU ditulis dengan kanji 本懐, jangan pernah dengan huruf Latin. Untuk suara/TTS atau tempat yang hanya bisa huruf Latin, pakai "Financial Pathway".
Berkas di repo:
- public/art/brand/logo-title.svg — logo vektor, teks sudah berupa path. Grup: #ring (segi enam tipis), #pathtrail (jejak cahaya; garisnya #trailline), #star (bintang di ujung jejak), #kanji (本懐), #english (berisi #financial dan #pathway), #rule (garis bawah).
- public/art/brand/emblem-title.svg — ikon segi enam berisi 本.
- Opsional, bisa menyusul kapan saja: public/art/brand/logo-title.webp atau logo-title.png — logo premium buatan aplikasi Gemini, berlatar satu warna polos (hijau/magenta/biru) atau transparan.

1. src/intro/config.js: title '本懐: Financial Pathway', titleJp '本懐', titleEn 'Financial Pathway', titleKana 'ほんかい', tagline ''. Sembunyikan .ll-tagline bila tagline kosong.

2. Buat satu fungsi pemilih logo. Pakai di layar logo game DAN di pojok kiri atas layar mulai, menggantikan logo-ledger-legacy.svg. Berkas lama biarkan di repo, tapi jangan dipakai lagi.
   a. MODE RASTER. Periksa art/brand/logo-title.webp lalu logo-title.png, dengan cara yang sama seperti pemeriksaan latar layar mulai (HEAD + content-type image/*). Bila ada:
      - Muat ke canvas, lebar maksimal 2048 px.
      - Ambil rata-rata warna 4 pojok (kotak 8×8). Bila pojok sudah transparan (alpha rata-rata < 16), lewati langkah kunci warna.
      - Bila belum transparan, warna kunci K = rata-rata pojok itu. Untuk tiap piksel:
        · alpha = smoothstep(40, 150, jarak RGB ke K);
        · bila 0 < alpha < 1, warna = (C − (1−alpha)·K) / alpha, dibatasi 0–255;
        · hapus rembesan warna kunci: hijau → G ≤ max(R,B); biru → B ≤ max(R,G); magenta → kurangi R dan B sebesar max(0, min(R,B) − G).
      - Potong otomatis ke batas piksel dengan alpha > 0,04, sisakan jarak 2%.
      - Simpan hasilnya sebagai blob URL (sekali per sesi). Proses bertahap (requestIdleCallback/setTimeout) agar animasi tidak tersendat. Bila gagal, pakai MODE SVG.
   b. MODE SVG (bila tidak ada raster). fetch logo-title.svg lalu sisipkan inline.
      - Beri prefix unik pada SEMUA atribut id dan SEMUA rujukannya secara otomatis: url(#…) di atribut maupun style, dan href/xlink:href="#…". Jangan memakai daftar id tetap.
      - Temukan grup lewat id yang sudah diberi prefix.
   c. Bila SVG juga gagal: susunan teks HTML, yaitu 本懐 (serif tebal, gradasi emas) + FINANCIAL PATHWAY.

3. Animasi layar logo. Cahaya dibuat oleh kode, bukan dari gambar. Durasi memakai rencana yang sudah ada (±3,5 dtk pertama kali, 1,8 dtk berikutnya; skala waktu di bawah ikut menyesuaikan).
   MODE SVG:
   - 0–0,5 dtk: garis #ring tergambar tipis.
   - 0,2–1,0 dtk: #trailline tergambar dari kiri bawah ke kanan atas (stroke-dashoffset). Titik cahaya menyusuri jalurnya (getPointAtLength), dan isian jejak tersingkap mengikutinya.
   - ±1,0 dtk: #star meletup — skala 0→1,25→1 dengan putaran kecil, cincin cahaya mengembang lalu pudar, 8–12 percikan kecil.
   - 0,5–1,3 dtk: #kanji tersingkap seperti sapuan kuas dari kiri (mask). 本 lalu 懐 berselang 120 md, sambil blur 6→0 px dan naik 12→0 px.
   - 1,1–1,6 dtk: #financial muncul dengan jarak huruf melebar (scaleX 0,85→1 + opacity); #pathway naik 10→0 px.
   - 1,5–1,9 dtk: #rule memanjang dari tengah ke dua sisi.
   - 2,0–2,6 dtk: kilau logam menyapu diagonal, HANYA di atas bentuk logo (mask memakai logo yang sama).
   MODE RASTER — alur sama:
   - Jejak cahaya digambar kode: path SVG di atas logo, dari kiri bawah ke kanan atas kotak logo, dengan bintang meletup di ujungnya.
   - Logo tersingkap oleh sapuan mask diagonal lembut yang mengikuti jejak, sambil blur 8→0 px dan skala 1,04→1.
   - Kilau logam di-mask dengan gambar logo itu sendiri (mask-image).
   - Halo emas di belakang logo (drop-shadow) berdenyut pelan.
   Setelah logo tampil (kedua mode):
   - Debu emas halus melayang (≤24 partikel di canvas; berhenti saat tab tersembunyi).
   - Bintang berkelip tiap ±4 dtk.
   - Transisi FLIP ke pojok layar mulai tetap seperti sekarang. Di pojok hanya ada kelip bintang + kilau sesekali.
   - prefers-reduced-motion atau pengaturan kurangi gerak → fade sederhana.

4. Favicon di index.html → art/brand/emblem-title.svg.

5. Teks:
   - <title> di index.html → "本懐: Financial Pathway". alt/aria-label logo → "本懐: Financial Pathway".
   - Paragraf pertama layar peringatan: "本懐: Financial Pathway adalah permainan edukasi dan simulasi. Seluruh tokoh, perusahaan, dan kasus di dalamnya fiktif; kesamaan nama atau peristiwa hanyalah kebetulan."
   - Kredit, tambahkan: "Judul: 本懐 (ほんかい) — ungkapan Jepang untuk cita-cita yang lama didambakan lalu tercapai: sertifikat, kampus ternama, dan gelar bergengsi. Financial Pathway — jalur profesi keuangan."
   - public/data/news.json:
     · entri teratas baru, tanggal 2026-11-27: "Judul baru: 本懐: Financial Pathway — logo judul dan animasi baru.";
     · di entri lama, ganti "Ledger & Legacy" menjadi "本懐: Financial Pathway";
     · tanggal entri "v6.0.3" ubah menjadi 2026-11-25.
   - Teks versi di layar peringatan dan layar mulai: awalan "LL-ID" diganti "FP-ID" (contoh: "FP-ID · v6.0.3 · build 20261127").
   - Teks di public/engine dan public/data/packs SUDAH diganti oleh pemilik. Jangan ubah berkas di dua folder itu.
   - Tidak boleh ada "Ledger & Legacy" tersisa di teks yang terlihat pemain di src/, index.html, dan public/data/news.json. Nama repo, kunci simpan taxpro_story_v2, dan komentar kode boleh tetap.

6. Tambahkan uji di src/intro/logic.test.js untuk:
   - fungsi prefix id (SVG kecil dengan id ganda dan url(#…));
   - fungsi kunci warna (larik piksel kecil berlatar hijau dan magenta).

B. PERBAIKAN HASIL REVIEW
1. Keterbacaan di ponsel landscape (mis. 844×390, --ll-scale ±0,54). Sekarang paragraf peringatan hanya ±9 px nyata dan label menu kanan ±7 px.
   - Tetapkan ukuran minimum NYATA di layar dengan pola font-size: max(<ukuran desain>, calc(<minimum> / var(--ll-scale))).
   - Minimum: paragraf peringatan ≥14 px, judul peringatan ≥20 px, label menu kanan ≥12 px, teks pil simpanan ≥13 px, teks pita ≥16 px, teks versi ≥10 px, teks di dalam jendela modal ≥14 px.
   - Di layar peringatan, bila teks jadi panjang, izinkan kotak teks melebar sampai 92% lebar layar dan rapatkan jarak antarparagraf.
   - Target sentuh tetap ≥44 px nyata.
2. Tabrakan tata letak di layar mulai.
   - Masalah: pil simpanan menutupi simpul MANAJER dan jalur cahaya; teks versi di kiri bawah tertimpa pita dan label MAGANG.
   - Perbaikan: naikkan jalur cahaya beserta kelima simpul dan labelnya ±70 px (atau geser pil) sampai tidak ada label simpul yang tertutup. Pindahkan teks versi ke atas pita atau ke pojok kanan bawah supaya selalu terbaca.
3. Siluet Monas bertumpuk dengan menara HOLDING. Geser Monas ke kiri (±x 760 pada kanvas 1280) agar keduanya terpisah jelas.

UJI
- Buka ?intro=reset di 844×390, 932×430, 1280×720, dan 1920×1080.
- Logo baru tampil utuh (jejak cahaya, bintang, 本懐, FINANCIAL PATHWAY) di layar logo dan di pojok layar mulai. Semua teks terbaca, tidak ada label yang tertutup.
- Uji juga MODE RASTER bila public/art/brand/logo-title.* BELUM ada di repo:
  · salin sementara docs/desain/referensi_logo_untuk_gemini.png menjadi public/art/brand/logo-title.png;
  · pastikan latar hijau hilang bersih tanpa tepi hijau;
  · lalu HAPUS lagi salinan itu sebelum selesai.
- Selesai bila:
  · konsol bebas error;
  · ?parity semua ✅;
  · save lama tetap bisa Lanjutkan;
  · ada entri "AIS-A0b" di CHANGELOG.md;
  · ada ringkasan singkat untuk pemilik.
```

**Setelah agen selesai:**

1. Coba di pratinjau dengan `/?intro=reset`.
2. Buka tab **GitHub**, isi Commit message `AIS-A0b: judul 本懐 & perbaikan`, lalu tekan **Push changes**.
3. Minta Claude mereview.
