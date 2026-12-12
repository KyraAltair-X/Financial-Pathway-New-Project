# B5 — Protagonis ikonik: pilih tokoh, tokoh berpose di layar mulai, animasi Lanjutkan

> **Catatan 29 Nov:** pilihan "Avatar lama" dan tombol "Kustomisasi avatar lama" dihapus lewat A1r. Pemain cukup memilih Satya/Aruna dan boleh mengganti nama.

Inilah yang membuat layar mulai bertokoh utama: pria atau wanita sesuai pilihan pemain, berpose di layar mulai, lalu beranimasi saat diketuk. Fitur ini **butuh gambar Satya & Aruna**. Tanpa gambar, layar mulai tetap kota seperti sekarang.

**Urutan:** kerjakan tepat setelah A0b, begitu gambar jadi. Tidak perlu menunggu A1 atau B2.

**Gambar minimal** (lihat `PROTAGONIS_IKONIK.md`, bagian "Jalur cepat layar mulai"):
- `sheet.png` + `key.png` per tokoh.
- Agar benar-benar sinematik: `scene.png`, `<id>-idle.mp4`, dan `<id>-lanjut.mp4`.
- Potret dialog 7 ekspresi boleh menyusul.

Save lama yang dibuat dengan avatar pria otomatis memakai Satya; avatar wanita memakai Aruna.

```
Tugas AIS-B5: tambahkan dua PROTAGONIS IKONIK — Satya (pria) dan Aruna (wanita, dengan varian berhijab opsional).
- Pemain memilih salah satu saat Mulai baru.
- Saat pemain kembali, tokoh pilihan tampil besar dan berpose di layar mulai, menjadi pusat perhatian layar.
- Saat diketuk untuk Lanjutkan, tokoh itu menjalankan animasi khasnya sebelum game dibuka.
Isi dan logika game tidak berubah. Lembar desain lengkap ada di docs/paket-b/PROTAGONIS_IKONIK.md (baca dulu). Pola alurnya terinspirasi game RPG anime modern, tetapi semua tampilan orisinal.

ASET (semuanya opsional bagi kode — setiap fitur harus tetap jalan tanpa berkas):
- public/art/hero/<id>/key.png — seluruh badan, latar polos hijau #00FF00 atau magenta #FF00FF.
- public/art/hero/<id>/scene.png — 16:9, tokoh di dalam pemandangan, tanpa latar polos.
- public/art/hero/<id>/sheet.png — acuan saja, tidak ditampilkan.
- public/video/hero/<id>-idle.mp4 — ±8 dtk, dibuat dari scene.png.
- public/video/hero/<id>-lanjut.mp4 — ±6–8 dtk, dibuat dari scene.png.
- public/art/portraits/<id>/{neutral,smile,talk,shock,angry,sad,blink}.png — latar polos.
- Nilai <id>: 'satya', 'aruna', 'aruna-hijab'.
- Video tokoh dicari di public/video/hero/ dulu, lalu public/video/ sebagai cadangan.
  · Bila berkas bernama sama ada di KEDUA folder, yang dipakai versi public/video/hero/ (sudah dirapikan Claude: tanpa suara, loop mulus). Hapus salinan lama di public/video/ (git rm) supaya APK tidak membengkak.
  · Bila hanya ada di public/video/, pindahkan ke public/video/hero/ (git mv).
- Deteksi berkas tokoh utama:
  · selalu periksa saat runtime dengan fetch HEAD + content-type, seperti pemeriksaan aset A0 (berkasnya sedikit), supaya gambar/video yang baru diunggah langsung terdeteksi tanpa build ulang;
  · manifest B2 boleh dipakai untuk potret dialog;
  · tidak boleh ada error konsol bila berkas tidak ada.
- Penghapus latar polos: buat SATU modul bersama src/art/chroma.js, dipakai B5, logo A0b, dan nanti B2.
  · Bila pojok gambar sudah transparan (alpha rata-rata < 16), lewati. Gambar Satya di repo sudah transparan.
  · Bila belum: pakai "difference keyer", bukan jarak RGB. Latar buatan Gemini sering bergradasi dan tidak hijau murni, dan jarak RGB membuat dasi emas ikut tembus.
    Cara kerjanya:
    · kekuatan kunci m per piksel: hijau → G − max(R,B); biru → B − max(R,G); magenta → min(R,B) − G;
    · Mk = persentil-20 nilai m di 4 pojok (8×8);
    · alpha = 1 − smoothstep(0,18·Mk, 0,55·Mk, m);
    · hapus rembesan dengan mengurangi kanal kunci sebesar max(0, m) (magenta: kurangi R dan B).
  · Buang gumpalan kecil yang terpisah dari tokoh: komponen dengan alpha > 0,5 yang luasnya < 2% komponen terbesar, misalnya tanda ✦ kecil di pojok kanan bawah gambar Gemini. Dengan begitu potongan otomatis tidak melebar.
  · Simpan hasilnya di cache IndexedDB 'll_art_cache'.

DATA (src/hero/heroes.js):
  satya: { name:'Satya', epithet:'Sang Penjaga Neraca', line:'Angka tidak pernah berbohong. Kita pastikan orang juga tidak.', bio:'Lulusan akuntansi, 23 tahun. Tenang, berprinsip, jenaka diam-diam.', item:'Pena emas', g:'m', look:{g:'m',hair:'side',hc:'#2b1b17',skin:'#e9b88e',eye:'#4b2e1f',suit:RANK_SUIT[0],tie:'#c9a04a'} }
  aruna: { name:'Aruna', epithet:'Sang Fajar', line:'Setiap pagi adalah neraca baru.', bio:'Lulusan perpajakan, 23 tahun. Cerah, tajam, pantang menyerah.', item:'Tablet buku besar', g:'f', look:{g:'f',hair:'pony',hc:'#2b1b17',skin:'#e9b88e',eye:'#4b2e1f',suit:RANK_SUIT[0],tie:'#c9a04a'} }
  'aruna-hijab': { variantOf:'aruna', label:'Berhijab', look:{...aruna.look, hair:'hijab', hij:'#1f2a44'} }
  Preset look dipakai untuk potret SVG cadangan HANYA di layar pilih tokoh dan di dalam game.

PEMETAAN SIMPANAN (TANPA mengubah struktur save 'taxpro_story_v2'):
- heroOf(save):
  · look.g==='m' → 'satya';
  · look.g==='f' dan look.hair==='hijab' → 'aruna-hijab' (bila asetnya tidak ada → 'aruna');
  · selain itu → 'aruna'.
- Save lama dengan avatar buatan sendiri dipetakan dengan aturan yang sama.
- Tambahkan pilihan "Tampilan tokohmu: Ilustrasi ikonik / Avatar lama" di Pengaturan layar mulai DAN di ⚙️ dalam game. Simpan di localStorage 'll_hero_view'. Bawaannya ikonik bila gambarnya ada.
- Sediakan window.LLHero = { current() → id atau null, assets(id) → {key, scene, idle, lanjut, portraits}, faceUrl() → potongan wajah bulat dari neutral.png atau key.png (dataURL, di-cache) }. A1 memakainya untuk avatar Ponsel Karier.

1) LAYAR PILIH TOKOH (menggantikan tampilan creation() saat Mulai baru)
- Bungkus fungsi global creation() dan tampilkan layar penuh baru di atas #app. Fungsi lama tetap ada sebagai cadangan: tombol kecil "Kustomisasi avatar lama" di pojok.
- Latar: scene.png tokoh yang sedang disorot (crossfade 0,6 dtk). Bila tidak ada, kota fajar A0 diburamkan dan digelapkan.
- Dua kartu tinggi berdampingan, Satya kiri dan Aruna kanan. Isi tiap kartu:
  · key.png (latar dihapus);
  · nama besar emas, julukan, satu baris bio;
  · ikon benda khas (@mdi/js: mdiFountainPenTip untuk Satya, mdiTabletDashboard untuk Aruna).
  Tanpa gambar: potret SVG dari preset look, diperbesar, dengan cahaya tepi emas.
- Sorot/hover: kartu membesar 1,04 dengan pendar tepi emas, kartu lain meredup 50%.
- Ketuk = pilih. Tokoh bergeser ke kiri-tengah dan membesar. Panel kanan berisi:
  · kalimat khas (efek ketik);
  · kolom nama (bawaan nama tokoh, boleh diganti, maks. 18 huruf);
  · untuk Aruna, pilihan busana "Standar / Berhijab" (hanya bila aset aruna-hijab ada);
  · tombol "‹ Ganti tokoh" dan tombol emas "Mulai karier sebagai Magang ▶".
- Animasi:
  · saat layar muncul, kartu naik berurutan (80 ms) + sapuan cahaya;
  · saat dipilih, kilau emas memancar dari benda khas;
  · saat konfirmasi, jalur cahaya emas tergambar dari kaki tokoh ke cakrawala, kilat hangat, lalu masuk ke game.
- Konfirmasi menjalankan langkah akhir creation() yang sama persis (fungsi global mesin): S=newGame({name, g:look.g, look:Object.assign({},look)}); buildRegistry(); save(); intro();

2) LAYAR MULAI SAAT ADA SIMPANAN — tokoh berpose menjadi pusat layar
Pakai kait A0: window.LLIntro.setStartHero(node). node = ELEMEN DOM yang dipasang ke lapisan #ll-start-hero. Lapisan ini berada di atas latar kota dan di bawah UI (logo, menu kanan, pil, pita).
- Buat elemen tokoh dari loadSave() + heroOf(), lalu panggil setStartHero(node) sebelum layar mulai tampil. Panggil lagi bila layar mulai dibuka ulang lewat LLIntro.showStart().
- Panggil setStartHero(null) bila: tidak ada simpanan, ATAU tokoh itu belum punya key.png / scene.png / idle.mp4, ATAU pemain memilih "Avatar lama". JANGAN menampilkan potret SVG di layar mulai.
- Pilih mode tampilan, dari yang terbaik:
  a. MODE VIDEO (ada <id>-idle.mp4):
     - Video layar penuh object-fit cover, menutupi kota prosedural (muted, playsinline).
     - Loop mulus: dua elemen <video> bergantian, crossfade 0,6 dtk sebelum video berakhir. Jangan memakai atribut loop yang membuat lompatan kasar.
     - Pramuat sampai canplaythrough. Sementara itu tampilkan scene.png atau key.png sebagai poster.
     - Debu cahaya tipis di atas video (canvas, ≤30 partikel) dan vignette lembut agar UI terbaca.
  b. MODE LUKISAN (ada scene.png):
     - scene.png layar penuh dengan Ken Burns sangat pelan (scale 1→1,05 dalam 20 dtk, bolak-balik).
     - Parallax halus mengikuti mouse/kemiringan perangkat, debu cahaya, kilatan cahaya fajar sesekali.
  c. MODE KEY (hanya key.png) — ditumpuk di atas kota A0:
     - Posisi: tokoh berdiri di kanan-tengah (pusat badan ±x 64% layar, tinggi ±95% layar, kaki tertutup pita/gedung depan), sedikit di depan jalur cahaya.
     - Kota di belakang diburamkan 2 px dan sedikit digelapkan (kedalaman ruang).
     - Animasi diam: napas (scaleY 1→1,008, 4 dtk, berporos di pinggang); ayunan halus seluruh badan ±0,3° berporos di kaki; cahaya tepi emas berdenyut saat komet melintas di belakangnya; kilau kecil di benda khas tiap ±7 dtk.
     - Parallax: tokoh bergerak sedikit lebih banyak daripada kota.
- Masuk sinematik (semua mode): saat layar mulai muncul, kamera bergerak pelan dari dekat (scale 1,06→1, 1,8 dtk, ease-out) dan tokoh tersingkap oleh sapuan cahaya dari kiri. UI muncul belakangan, seperti di A0.
- Tata letak: pil simpanan dan pita jangan menutupi wajah atau dada tokoh. Bila bertabrakan, geser pil ke kiri-bawah.
- Tanpa simpanan: layar mulai A0 apa adanya (tanpa tokoh).

3) ANIMASI LANJUTKAN — tokoh beraksi saat diketuk
Pakai kait A0: window.LLIntro.setContinueAnimation(async fn). Fungsi ini dijalankan setelah ketukan dan ditunggu sebelum game dibuka. Daftarkan hanya bila tokoh sedang tampil.
- Bila ada <id>-lanjut.mp4:
  · crossfade 0,3 dtk dari layar mulai ke video layar penuh (muted; musik judul tetap);
  · UI layar mulai memudar keluar;
  · tombol "Lewati ›" dan ketukan melewati video;
  · di akhir video, kilat putih-emas 0,35 dtk, lalu game dibuka.
- Bila tidak ada video, animasi kode ±2,2 dtk dari key.png/scene.png:
  · kamera mendekat ke dada tokoh (scale 1→1,12);
  · kilau kecil pada benda khas (pena/tablet);
  · garis-garis grafis emas (gaya transisi UI yang tegas, bukan sihir) melesat sepanjang jalur ke HOLDING;
  · tokoh maju sedikit ke arah kamera dengan motion blur;
  · kilat putih-emas, lalu game.
- Arah seni: dunia modern-nyata (Jakarta masa kini). Efek boleh bergaya grafis (bentuk potongan kertas, halftone, garis tegas, sapuan cahaya UI), tetapi tokoh tidak memancarkan sihir dan benda tidak melayang.
- Bila A4 (suara) aktif dan suara id-ID tersedia, bacakan kalimat pendek tokoh saat animasi: "Ayo, kembali bekerja." (Satya) / "Pagi baru, kesempatan baru." (Aruna).
- Mulai baru dari pil simpanan tetap memakai alur pilih tokoh di atas.

4) DI DALAM GAME
- Pemain ('me'): bila tampilan ikonik aktif dan potret tokoh ada, portrait() untuk pemain memakai gambar portraits/<id>/<ekspresi>.
  · Aturannya sama dengan B2: ekspresi yang tidak ada → neutral; kedip & bicara memakai blink/talk; menyatu dengan animasi A3 bila ada.
  · Tanpa gambar → SVG dari look simpanan.
- Avatar bulat (layar Status, dan Ponsel Karier A1 bila sudah ada) memakai LLHero.faceUrl().
- Kredit A0: tambahkan "Desain karakter Satya & Aruna: Arky Ristiandicta (ilustrasi dibuat dengan Gemini)".

TAMBAHAN KECIL — hasil review AIS-A0b
a. Layar logo mode SVG: FINANCIAL PATHWAY terlihat penuh ±0,2 dtk di awal, lalu hilang, lalu muncul lagi. Terapkan keadaan awal tersembunyi ke semua grup animasi SEBELUM SVG disisipkan ke halaman.
b. Pengolah logo raster (src/intro/logo.js) memakai src/art/chroma.js yang sama, termasuk pembuangan gumpalan kecil, supaya tanda ✦ Gemini tidak ikut terpotong ke dalam kotak logo.
c. Ponsel 844×390: label simpul jalur (MAGANG, SENIOR, MANAJER, PARTNER, HOLDING) kini ±7 px nyata. Jadikan minimal 10 px nyata dengan pola font-size max(), lalu cek ulang bahwa tidak ada label yang tertutup pil atau menu kanan.

UJI
- Alur Satya: Mulai baru → pilih Satya → nama bawaan → main → simpan → muat ulang → layar mulai menampilkan Satya berpose → ketuk → animasi Satya → save terbuka.
- Ulangi untuk Aruna dan Aruna berhijab.
- Save lama (avatar pria buatan sendiri) → layar mulai menampilkan Satya → Lanjutkan berjalan.
- Saat ini repo baru berisi aset Satya (Aruna menyusul): kartu Aruna di layar pilih tokoh memakai SVG dengan keterangan kecil "Ilustrasi menyusul".
- Uji tiga kombinasi aset: video+scene+key, hanya scene+key, hanya key. Tanpa aset sama sekali → layar mulai A0 tanpa tokoh, pilih tokoh memakai SVG, semua tetap jalan.
- Ukuran 1280×720, 1920×1080, 844×390. Reduced motion.

Selesai bila: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, ada entri CHANGELOG.md, dan ada ringkasan sederhana untuk pemilik (apa yang dibuat, aset mana yang terdeteksi, cara menguji).
```

**Setelah agen selesai:**
1. Coba di pratinjau dengan save lama dan dengan Mulai baru.
2. Buka tab **GitHub**, isi Commit message `AIS-B5: protagonis ikonik`, lalu tekan **Push changes**.
3. Minta Claude mereview.
