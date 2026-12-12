# A0 — Urutan pembuka & layar mulai

> Sudah dikerjakan (AIS-A0). Judul game kemudian diganti menjadi **本懐: Financial Pathway** lewat A0b — nama lama di prompt ini hanya catatan sejarah.

Dikerjakan sebelum A1. Menggantikan A2 (A2 sudah digabung ke sini).
Aset yang dipakai sudah ada di repo: `public/art/brand/byonds.webp` (logo studio), `public/art/brand/logo-ledger-legacy.svg` (logo game), `public/art/brand/emblem.svg` (lambang/ikon). Contoh tampilan: `docs/desain/storyboard_A0.jpg`, `docs/desain/A0_layar1.jpg` … `A0_layar4.jpg`, dan `docs/desain/mock_A0.html`.

Sebelum menempel prompt: pastikan berkas di atas sudah diunggah ke GitHub, lalu di AI Studio buka tab **GitHub** → tarik perubahan (Pull) bila diminta.

```
Tugas AIS-A0: buat URUTAN PEMBUKA dan LAYAR MULAI bertaraf game AAA mobile untuk "Ledger & Legacy". Isi dan logika game tidak berubah.

ACUAN VISUAL (wajib dibuka dulu): docs/desain/storyboard_A0.jpg, docs/desain/A0_layar1.jpg s.d. A0_layar4.jpg, dan docs/desain/mock_A0.html (bagian #f1–#f4). Tiru komposisi, warna, ukuran, dan teksnya; tambahkan animasi sesuai uraian di bawah. Pola alurnya terinspirasi game gacha modern (logo studio → peringatan → logo game → layar mulai dengan menu ikon di kanan), tetapi SEMUA bentuk, warna, ikon, dan motif harus orisinal: jangan meniru logo, huruf, kereta antariksa, atau tata warna game lain mana pun.

ASET: public/art/brand/byonds.webp (logo studio, latar transparan), public/art/brand/logo-ledger-legacy.svg (logo game; teks sudah berupa path), public/art/brand/emblem.svg (lambang segi enam dengan "&"). Jangan menggambar ulang logo-logo ini; animasikan saja.

KONFIGURASI (src/intro/config.js, satu tempat untuk diubah pemilik):
  studio: 'BYONDS', designer: 'Arky Ristiandicta', title: 'Ledger & Legacy', tagline: 'Jalan Para Ahli', version: ENGINE_VERSION dari mesin (fallback '6.0.3'), build: tanggal build YYYYMMDD.
  Tagline ditulis sebagai teks HTML di bawah logo (bukan bagian SVG), supaya mudah diganti.

TEKNIS UMUM
- Kode baru di src/intro/ (ES module), dipanggil dari index.html lewat <div id="ll-intro"></div> + <script type="module" src="/src/intro/main.js">. Lapisan intro berada DI ATAS #app (position fixed, z-index tinggi) lalu dilepas sepenuhnya setelah selesai (hapus elemen, renderer, listener, requestAnimationFrame).
- Jangan mengubah berkas di public/engine/ dan public/data/. Mesin tetap memanggil title() seperti biasa di belakang lapisan intro.
- Kanvas desain 1280×720 (16:9) diskalakan dengan min(100vw/1280, 100dvh/720) dan selalu mengisi layar (latar memanjang ke tepi, isi di tengah). Potret ponsel: tetap jalan, tampilkan catatan kecil "Putar perangkat untuk pengalaman terbaik".
- Huruf: pasang npm @fontsource/inter (400/500/600/700) supaya tetap jalan offline; angka versi memakai ui-monospace.
- Ikon garis: pasang npm @mdi/js (Material Design Icons, lisensi Apache-2.0) dan tampilkan sebagai <svg><path d=…>. Nama ikon yang dipakai ada di bawah.
- three.js (npm "three") boleh dipakai untuk latar layar mulai; sediakan fallback canvas 2D bila WebGL tidak ada.
- Warna: emas #e8c272 (sorotan #fff4c8, bayangan #8f6427), biru tua #0b1426, biru baja #bcd3e8, hitam #000/#121316.
- Hormati prefers-reduced-motion: tanpa partikel/sapuan cahaya, cukup fade.
- Target 60 fps di Android kelas menengah; kurangi partikel otomatis bila fps < 45.
- Mesin siap ditandai event window 'll-engine-ready' (dari public/boot.js). Bila modul intro dimuat setelah event itu, cek window.__T sudah ada.

AUDIO
- Semua efek suara dibuat prosedural dengan Web Audio (tanpa berkas): "chime" lembut untuk logo studio, "whoom" rendah + denting lonceng untuk logo game, "swish" untuk transisi.
- Browser hanya mengizinkan suara setelah ketukan. Ketukan pertama di mana pun (termasuk ketukan "lewati" atau "lanjutkan" di layar peringatan) membuka AudioContext; sebelum itu efek dilewati tanpa error.
- Musik layar mulai = musik judul mesin: window.__T.setMusic('title') setelah AudioContext terbuka. Hentikan efek intro sebelum musik masuk.

URUTAN (tiap layar bisa dilewati dengan ketukan, kecuali peringatan pada 1,5 detik pertama):

1) LOGO STUDIO (±3,2 dtk; kunjungan berikutnya ±1,6 dtk). Acuan A0_layar1.jpg.
   Latar hitam dengan pendar hangat sangat tipis di tengah. byonds.webp di tengah (lebar ±300 px pada 1280×720, sedikit di atas tengah).
   0,0–0,6 dtk: logo muncul (opacity 0→1, scale 0,94→1, blur 8px→0, ease-out).
   0,6–1,4 dtk: sapuan cahaya diagonal melintasi logo (gradien putih-emas yang di-mask dengan alfa logo) + pendar emas berdenyut sekali; chime pada puncak sapuan.
   0,9–1,5 dtk: teks "DESIGNED BY ARKY RISTIANDICTA" (huruf kapital kecil, letter-spacing .6em→.42em, warna #a8946a; nama tebal #e6cf98) muncul di bawah logo.
   2,4–3,2 dtk: semua memudar ke hitam.

2) PERINGATAN (kunjungan pertama; berikutnya hanya bila opsi "Tampilkan peringatan setiap kali" menyala). Acuan A0_layar2.jpg.
   Latar #121316. Judul "Peringatan: Baca sebelum bermain" (Inter 600, ±34 px), garis pemisah tipis berujung belah ketupat kecil, lalu empat paragraf rata tengah (±17 px, line-height 1.6, lebar maks. 1000 px):
   a. "Ledger & Legacy adalah permainan edukasi dan simulasi. Seluruh tokoh, perusahaan, dan kasus di dalamnya fiktif; kesamaan nama atau peristiwa hanyalah kebetulan."
   b. "Materi perpajakan, akuntansi, dan kepabeanan disusun berdasarkan peraturan yang berlaku saat versi ini dibuat dan dapat berubah. Isi permainan bukan nasihat hukum, pajak, maupun investasi — untuk keputusan nyata, rujuk peraturan resmi dan profesional berizin."
   c. "Hasil investasi dan bisnis di dalam permainan hanyalah simulasi dan tidak mencerminkan hasil sebenarnya."
   d. "Permainan ini memuat animasi dan kilatan cahaya. Bila kamu memiliki riwayat epilepsi fotosensitif, konsultasikan dengan dokter sebelum bermain. Beristirahatlah setiap 60 menit."
   Animasi: judul dan teks naik 12 px sambil fade-in (0,5 dtk, berurutan 80 ms per paragraf). Setelah 1,5 dtk muncul "KETUK UNTUK MELANJUTKAN" di bawah (berdenyut pelan). Lanjut otomatis setelah 9 dtk. Versi di kiri bawah: "LL-ID · v{version} · build {build}".

3) LOGO GAME (±3,5 dtk; berikutnya ±1,8 dtk). Acuan A0_layar3.jpg.
   Latar radial biru tua (#15284a di tengah → #03060c di tepi) + 60–120 butir debu emas melayang pelan ke atas (canvas).
   Animasi logo-ledger-legacy.svg (muat sebagai SVG inline supaya bagiannya bisa dianimasikan; id grup: #emblem, #wordmark, #rule):
   0,0–0,9 dtk: garis segi enam lambang tergambar (stroke-dashoffset), lalu isian biru dan "&" emas memudar masuk dengan pendar.
   0,5–1,5 dtk: huruf "LEDGER" muncul dari kanan ke kiri dan "LEGACY" dari kiri ke kanan (tiap huruf naik 10 px, blur→tajam, jeda 45 ms). Bila memecah per huruf sulit, animasikan dua kata sebagai dua blok dengan clip-path yang terbuka dari tengah ke luar.
   1,2–1,8 dtk: dua garis emas (#rule) memanjang dari lambang ke luar (scaleX 0→1); tagline "• JALAN PARA AHLI •" (Inter 600, letter-spacing .42em, #bcd3e8) muncul dengan letter-spacing melebar.
   2,1–2,7 dtk: sapuan cahaya melintasi seluruh logo + whoom dan denting.
   2,9–3,5 dtk: logo mengecil dan bergeser mulus ke posisinya di pojok kiri atas layar mulai (teknik FLIP), latar berganti ke layar mulai dengan crossfade.

4) LAYAR MULAI (tetap tampil sampai pemain mengetuk). Acuan A0_layar4.jpg.
   Latar: cakrawala kota Jakarta menjelang fajar, dibangun dengan kode, minimal 4 lapis parallax: langit bergradasi (biru malam → ungu → jingga di horizon), matahari yang baru naik dengan pendar, gedung jauh (ungu pucat), siluet Monas kecil, gedung tengah dengan jendela menyala yang berkelip acak, satu menara tinggi di kanan-tengah, gedung dekat paling gelap.
   Motif utama orisinal: "JALAN PARA AHLI" — satu jalur cahaya emas melengkung dari kiri bawah menuju puncak menara, dengan 5 simpul bercahaya berlabel kecil MAGANG, SENIOR, MANAJER, PARTNER, HOLDING.
     • Saat layar muncul: jalur tergambar dari kiri ke kanan (2 dtk), simpul menyala satu per satu.
     • Setiap ±6 dtk: satu "komet" cahaya meluncur sepanjang jalur dari MAGANG ke HOLDING; simpul yang dilewati berdenyut.
     • Lembaran dokumen kecil melayang dan berputar pelan; sesekali satu lembar luruh menjadi kilau emas. Debu cahaya di udara.
     • Parallax halus mengikuti mouse/kemiringan perangkat (maks. 12 px untuk lapis terdekat).
   Logo game kecil di kiri atas (lebar ±420 px) dengan tagline di bawahnya.
   Menu ikon vertikal di kanan atas (ikon 34 px putih dengan bayangan + label 13 px di bawahnya, jarak 22 px), muncul berurutan dari kanan:
     • Pengumuman (mdiBullhornOutline) → modal "Catatan versi" berisi isi public/data/news.json (buat berkas ini: daftar {versi, tanggal, poin[]} — isi dengan sorotan v6.0.3 dan entri AIS yang sudah selesai).
     • Pengaturan (mdiCogOutline) → lembar pengaturan intro: "Lewati urutan pembuka" (langsung ke layar mulai), "Tampilkan peringatan setiap kali", "Kurangi animasi". Simpan di localStorage 'll_intro_prefs' (BUKAN di save game). Catatan kecil: "Pengaturan suara dan teks ada di ⚙️ dalam permainan."
     • Kredit (mdiInformationOutline) → modal: logo BYONDS, "Designed by Arky Ristiandicta", "Dikembangkan dengan Google AI Studio; ditinjau bersama Claude (Anthropic)", rujukan dokumen (publikasi OECD; peraturan perundang-undangan Republik Indonesia), huruf Inter (SIL OFL), ikon Material Design Icons (Apache-2.0), three.js (MIT).
     • Bantuan (mdiHelpCircleOutline) → modal "Cara bermain" 5 poin singkat (berangkat kerja & tugas, belajar & ujian sertifikasi, relasi & tim, keuangan & aset, menyimpan otomatis).
     • Layar penuh (mdiFullscreen / mdiFullscreenExit) → Fullscreen API dalam try/catch; sembunyikan bila tidak didukung.
   Pil data simpanan di tengah bawah (di atas pita): ikon centang emas (mdiCheckCircleOutline) + ringkasan simpanan + mdiChevronDown, latar kaca gelap blur, garis tepi putih tipis.
     • Ringkasan: panggil loadSave() (fungsi global mesin). Bila ada: "{nama} · {jabatan} · {tanggal}". Untuk jabatan dan tanggal, set sementara window.__T.S = data simpanan, ambil teks yang sama dengan #hud (lihat public/engine/game_v50_ui.js sekitar baris 18–23: peran/jabatan dan dateLabel()), lalu kembalikan window.__T.S = null di dalam try/finally. Bila gagal, cukup "{nama} · Level {level}".
     • Bila tidak ada simpanan: "Belum ada data · Mulai baru".
     • Ketuk pil → modal kecil: "Lanjutkan" (bila ada simpanan) dan "Mulai baru" (bila ada simpanan, minta konfirmasi: "Data lama akan tertimpa saat permainan baru tersimpan. Lanjut?").
   Pita "Ketuk untuk Memulai" melintang di bawah (latar gelap transparan yang memudar ke kiri-kanan, teks 26 px semi-tebal dengan pendar emas, bernapas pelan). Selama mesin belum siap, pita menampilkan "Memuat arsip…" dengan garis kilau berjalan dan ketukan diabaikan.
   Versi di kiri bawah: "LL-ID · v{version} · build {build}".
   KETUKAN di area kosong / pita:
     • Ada simpanan → Lanjutkan. Tidak ada → Mulai baru.
     • Animasi: komet meluncur cepat ke HOLDING, kilat hangat memenuhi layar (0,35 dtk), swish, lalu lapisan intro memudar dan dilepas.
     • Jalankan aksi mesin dengan menekan tombol yang sudah dirender title(): document.querySelector('#bCont').click() untuk Lanjutkan, document.querySelector('#bNew').click() untuk Mulai baru (cadangan: panggil creation() atau window.__T.S=loadSave(); window.__T.buildRegistry(); showTitle(null); window.__T.startDay(true)).

ATURAN KUNJUNGAN
- localStorage 'll_intro_seen' = '1' setelah urutan lengkap pertama selesai. Berikutnya: logo studio singkat → logo game singkat → layar mulai.
- "Lewati urutan pembuka" aktif: langsung ke layar mulai (logo studio tetap 0,8 dtk).
- Ketuk kapan pun = lompat ke layar berikutnya. Tombol keyboard Enter/Spasi/Esc juga berlaku.
- Alamat dengan ?intro=reset menghapus 'll_intro_seen' dan 'll_intro_prefs' (untuk menguji kunjungan pertama).
- Paket B nanti (otomatis, tanpa prompt baru): bila ada public/art/bg/start.webp, start.png, atau start.jpg, pakai sebagai lapisan langit+kota di layar mulai (jalur cahaya, komet, dokumen, dan debu tetap digambar di atasnya); bila ada public/video/start-loop.mp4, pakai sebagai latar bergerak (muted, loop, playsinline) dan lewati gedung prosedural. Periksa keberadaan berkas dengan fetch HEAD, tanpa error konsol bila tidak ada.

TAMBAHAN
- Favicon: pakai public/art/brand/emblem.svg (<link rel="icon" type="image/svg+xml" href="/art/brand/emblem.svg">) supaya tidak ada error 404.
- CHANGELOG.md belum ada: buat sekarang dengan entri AIS-L0 (impor ke AI Studio, port 3000, vite.config.js) dan AIS-A0.
- Sediakan window.LLIntro = { showStart(), setStartHero(fn), setContinueAnimation(fn) }:
  • showStart(): tampilkan layar mulai lagi dari dalam game (dipakai tombol Kembali di A1).
  • setStartHero(fn): fn(layer, info) dipanggil setiap layar mulai dibuat; layer = elemen kosong #ll-start-hero yang berada DI ANTARA latar kota dan UI (logo, menu kanan, pil, pita); info = { hasSave, save } dari loadSave(). Dipakai B5 untuk menampilkan tokoh utama.
  • setContinueAnimation(fn): fn async dijalankan setelah ketukan Lanjutkan dan sebelum tombol #bCont ditekan (menggantikan animasi komet bawaan bila terdaftar). Dipakai B5.
  Siapkan lapisan #ll-start-hero sekarang walau masih kosong.
- Layar judul lama milik mesin tetap ada di belakang lapisan intro; jangan dihapus (dipakai sebagai cadangan dan oleh tombol #bNew/#bCont).

UJI: 1280×720, 1920×1080, 844×390, 932×430, dan potret 390×844. Kunjungan pertama (localStorage kosong) dan kedua. Tanpa simpanan dan dengan simpanan (Lanjutkan harus membuka save lama). Lewati di tiap layar. Reduced motion. Tanpa WebGL (fallback). Matikan jaringan setelah dimuat: tetap jalan.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, lalu ringkasan sederhana untuk pemilik (apa yang dibuat, cara menguji, dan apa yang belum).
```

Setelah agen selesai: coba di pratinjau (muat ulang halaman supaya urutannya terlihat dari awal) → tab **GitHub** → Commit message `AIS-A0: urutan pembuka & layar mulai` → **Push changes** → minta Claude mereview.

Tips menguji kunjungan pertama lagi: ketik `/?intro=reset` di kotak alamat kecil di atas pratinjau lalu Enter.
