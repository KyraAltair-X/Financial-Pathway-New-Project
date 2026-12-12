# A1 — Tata letak landscape: layar penuh + Ponsel Karier

Paket A, tidak butuh aset baru. Kerjakan setelah A0, A0b, dan B5.

Dipecah menjadi **dua prompt** supaya tidak terputus oleh batas harian AI Studio:
- **A1a**: kerangka layar penuh, HUD pojok, dialog bawah, lembar/halaman adaptif, kuis.
- **A1b**: lobby + Ponsel Karier.

Tempel A1a → coba → Push → review → baru A1b.

**Prinsip game landscape** (pola game gacha/RPG anime modern):
- Adegan selalu memenuhi layar.
- HUD kecil di pojok-pojok.
- Menu baru muncul saat dipanggil:
  - **Ponsel Karier** muncul saat ikon ponsel diketuk; tokoh menoleh ke ponselnya, lalu menu tampil sebagai layar ponsel di kanan.
  - Menu besar tampil sebagai halaman penuh dengan tombol Kembali.
- Saat bekerja dan berdialog, kotak dialog dan pilihan ada di **bawah**, sehingga adegan tidak tertutup separuh layar.

## A1a — Kerangka landscape

```
Tugas AIS-A1a (bagian 1 dari 2): ubah tata letak menjadi LANDSCAPE LAYAR PENUH bergaya game RPG anime modern untuk ponsel, tablet, dan desktop. Isi dan logika game tidak berubah. Pola tata letaknya terinspirasi game gacha modern, tetapi bentuk, ikon, dan warnanya orisinal.

KEADAAN SEKARANG
- index.html: #app adalah satu kolom potret (max-width 460px), berisi #hud → #stage (adegan: #bg, #veh, #chars, #title, #dlg, #fx) → #panel → #modal, #toast.
- Mesin mengisi #panel lewat P(html) (±80 pemanggilan: menu, daftar, tugas, kuis, pilihan) dan modal(html).
- say() menampilkan dialog di #dlg dan memberi kelas .lock pada #panel selama dialog berjalan.

PRINSIP (wajib)
- #stage SELALU memenuhi layar (100dvw × 100dvh). Tidak ada kolom tetap yang memotong adegan.
- HUD kecil di pojok. Menu hanya muncul saat dipanggil.
- Interaksi di bawah. Kotak dialog, pilihan, dan jawaban kuis ada di bagian bawah layar, sehingga adegan dan tokoh tetap terlihat.
- Jangan menulis ulang fungsi mesin. Pindahkan elemen yang SAMA (jangan klon) dan bungkus fungsi global (pola const _f=f; f=function(...){...}), supaya semua handler tetap bekerja.
- Kode baru di src/layout/ (ES module), gaya di src/layout/layout.css. Ikon dari @mdi/js. Warna dan huruf mengikuti A0: emas #e8c272, biru tua #0b1426, Inter.

1. KERANGKA
   - #app = layar penuh, safe-area dihormati (env(safe-area-inset-*), termasuk poni ponsel di kiri/kanan).
   - #stage absolut memenuhi #app. #bg tetap "slice". Tokoh di #chars diskalakan terhadap TINGGI layar (±88% untuk potret dialog).
   - Lapisan di atas #stage, dari bawah ke atas:
     · .ll-hud (pojok);
     · #dlg (bawah);
     · .ll-sheet (#panel sebagai lembar bawah);
     · .ll-page (#panel sebagai halaman penuh);
     · .ll-phone (Ponsel Karier);
     · #modal;
     · #toast.
   - Ukuran teks dasar mengikuti tinggi layar (clamp). Pengaturan ukuran teks di ⚙️ (S.settings.tsize 0.9–1.3) tetap berfungsi.
   - Minimum nyata di ponsel 844×390: teks isi ≥ 14 px, label ≥ 11 px. Target sentuh ≥ 44 px.
   - Orientasi potret: lapisan "Putar perangkatmu ke landscape" + tombol "Main layar penuh" (requestFullscreen lalu screen.orientation.lock('landscape'), dalam try/catch). Desktop tidak perlu lapisan ini.

2. HUD POJOK (menggantikan #hud bar atas; elemen #hud yang asli dipindah atau disembunyikan, datanya tetap dari mesin)
   - Kiri atas — kapsul profil kaca gelap:
     · avatar bulat (window.LLHero.faceUrl() bila ada; selain itu potongan kepala portrait() pemain);
     · nama, jabatan · perusahaan;
     · bilah level tipis.
     Ketuk → halaman Status (MENUS.stat).
   - Kanan atas — deretan chip kecil: Tanggal & waktu (fase), Saldo, Reputasi, chip badan usaha bila ada. Lalu ikon Notifikasi (sama dengan #hbell, angka di badge) dan Pengaturan (#hgear). Di layar sempit, chip yang tidak muat masuk menu "⋯".
   - HUD meredup (opacity .35) selama dialog berjalan, lalu kembali normal.

3. DIALOG (say) = kotak visual novel di bawah
   - #dlg berada di bawah layar: lebar penuh dikurangi margin 3%, tinggi ±26% layar (maks. 34%), latar kaca gelap dengan gradien ke atas, garis emas tipis di atas.
   - Papan nama berada di kiri atas kotak. Teks ≥ 16 px nyata di ponsel. Indikator ▼ berkedip saat teks selesai.
   - Ketuk di mana saja = lanjut, seperti sekarang.
   - Tokoh yang bicara tetap terlihat penuh di atas kotak. Tokoh lain diredupkan (kelas .dim sudah ada).
   - Tombol kecil di kanan atas kotak: Lewati (sama dengan perilaku lewati mesin) dan Log (riwayat baris dialog sesi ini, bila mudah dibuat).
   - Selama dialog, lembar/halaman #panel disembunyikan (#panel.lock).

4. #panel ADAPTIF — LEMBAR BAWAH atau HALAMAN PENUH (otomatis)
   Bungkus P(html). Setelah konten dirender, ukur tingginya, lalu pilih:
   a. LEMBAR BAWAH (.ll-sheet) bila konten pendek, yaitu muat di ≤ 46% tinggi layar. Contoh: pilihan setelah dialog, konfirmasi, hasil tugas, satu soal kuis.
      · Melekat di bawah, lebar maks. 1100 px nyata di tengah, latar kaca gelap, sudut atas 20 px.
      · Adegan tetap terlihat di atasnya (redup 15%).
      · Tombol .opt disusun 2 kolom bila jumlahnya ≥ 4 dan teksnya pendek; selain itu 1 kolom.
      · Teks pertanyaan (<p><b>) tampil di bagian atas lembar.
   b. HALAMAN PENUH (.ll-page) bila konten panjang, atau bila dibuka dari ikon ponsel / kapsul profil. Contoh: Pendidikan, Investasi, Toko, Kodeks, Trofi, daftar tugas panjang.
      · Kepala halaman: tombol Kembali ‹ di kiri atas, judul (dari <h3> pertama), chip Saldo/Reputasi di kanan atas.
      · Isi digulir di bawah kepala, lebar isi maks. 1180 px di tengah.
      · Latar adegan diburamkan 8 px + gelap 55%, sehingga terasa sebagai layar menu di atas dunia game.
      · Tombol Kembali menjalankan aksi kembali mesin yang ada (tombol "Kembali"/"‹" di konten, atau lobby()). Jangan membuat navigasi baru.
   c. MODE LEBAR (.ll-wide), selalu halaman penuh tanpa batas lebar isi: papan perundingan APA/MAP, battle SP2DK/Pemeriksaan/Keberatan, sidang, penampil PDF Kitab Aturan, grafik investasi, tabel trofi, Toko Buku Profesi, panel ITR.
      · Kenali dari fungsi pemanggil, dengan membungkus fungsi-fungsi itu, atau dari kelas/elemen khasnya.
      · Kotak Kredibilitas & Fokus pada battle tidak boleh terpotong.
   - Perpindahan konten: lembar naik dari bawah (0,25 dtk); halaman memudar + geser 12 px (0,2 dtk).
   - Bila P() dipanggil saat say() masih berjalan, konten muncul setelah dialog selesai, seperti perilaku .lock sekarang.

5. KUIS & UJIAN (quizSteps, ujian 50 soal, soal di battle)
   - Kepala tipis di atas: judul + badge + kemajuan (soal ke-n / total) + timer bila ada.
   - Kartu pertanyaan di tengah-atas (lebar maks. 1000 px). Konteks .pt-card bisa dibuka-tutup bila panjang.
   - Pilihan jawaban sebagai grid 2×2 di bawah. Bila teksnya panjang, 1 kolom yang bisa digulir. Tombol Kirim (multi-pilih) di kanan bawah.
   - Adegan di belakang diredupkan 60%.



LOBBY SEMENTARA: lobby dan Ponsel Karier dikerjakan di AIS-A1b.
- Sampai A1b selesai, isi #panel milik lobby (tombol aksi + grid ubin .hub) tampil sebagai HALAMAN PENUH biasa, supaya game tetap bisa dimainkan.
- Siapkan wadah kosong .ll-phone dan fungsi openPhone()/closePhone() di src/layout/ (belum dipakai).

UJI
- Ukuran 640×360, 844×390, 1280×720, 1920×1080, dan ukuran teks 130%.
- Alur yang diuji:
  · layar mulai → Lanjutkan → lobby (masih halaman sementara);
  · Berangkat kerja → dialog VN di bawah → pilihan di lembar bawah;
  · tugas, ujian 50 soal, battle SP2DK, sidang, papan perundingan APA & MAP;
  · Kodeks → Kitab Aturan → PDF;
  · Pendidikan, Investasi, Toko, Trofi → ITR, ⚙️;
  · Mulai baru (layar pilih tokoh B5 tetap berjalan).
- Syarat: tanpa scroll horizontal, tanpa teks terpotong, adegan tidak pernah tertutup kolom tetap.

Selesai bila: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, ada entri CHANGELOG.md "AIS-A1a", dan ada ringkasan sederhana untuk pemilik.
```

**Setelah A1a selesai:** coba pratinjau. Buka tab **GitHub**, isi Commit message `AIS-A1a: kerangka landscape`, tekan **Push changes**, lalu minta Claude mereview.

## A1b — Lobby + Ponsel Karier

```
Tugas AIS-A1b (bagian 2 dari 2): lanjutkan tata letak landscape AIS-A1a.
- Buat LOBBY layar penuh dan PONSEL KARIER yang muncul hanya saat dipanggil.
- Pakai kerangka, HUD, lembar, dan halaman dari A1a (src/layout/). Isi dan logika game tidak berubah.
- Jangan menulis ulang lobby(). Setelah lobby() (dan pembungkusnya) selesai merender, pindahkan elemen tombol yang SAMA (jangan klon). Bila lobby() dirender ulang, susun ulang lagi (MutationObserver atau hook setelah lobby).

1. LOBBY = adegan penuh + tombol aksi
   - Adegan kamar/kantor memenuhi layar.
   - Bila tokoh ikonik B5 aktif (window.LLHero.current() mengembalikan id dan gambarnya ada):
     · tampilkan key.png tokoh (latar sudah dihapus, pakai src/hero/assets.js) berdiri di kiri-tengah, setinggi ±92% layar, dengan napas halus;
     · sembunyikan sosok chibi pemain bawaan saat lobby diam;
     · animasi aktivitas kamar (tidur, bekerja di meja, dsb.) tetap memakai chibi.
   - Kanan bawah:
     · tombol aksi utama besar berwarna emas: tombol mesin yang sedang tampil (#bWork "Berangkat kerja", #bEve kegiatan malam, atau #bSleep tidur) beserta keterangan kecil (fase · tempat kerja);
     · aksi kedua, bila ada, menjadi tombol kaca di atasnya;
     · di sampingnya tombol bulat "Ponsel" (ikon mdiCellphone) dengan titik merah bila ada notifikasi atau penanda baru.
   - Kiri bawah: kartu kecil "Quest aktif" (judul + langkah berikutnya, dari data mesin bila tersedia). Ketuk → menu Quest.
   - Semua tombol .hub di #panel .grid3 (data-m, data-m3, data-m5, data-m40 — termasuk Simulasi) TIDAK tampil di lobby. Tombol-tombol itu dipindah ke Ponsel Karier.
   - #panel milik lobby tidak tampil sebagai lembar. Tombol aksinya sudah dipindah ke kanan bawah, ubinnya ke ponsel.

2. PONSEL KARIER (muncul hanya saat dipanggil)
   - Dibuka dengan: tombol Ponsel, tombol P/Tab di keyboard, atau usap dari tepi kanan.
   - Ditutup dengan: tombol ✕, ketuk adegan, tombol Esc/Kembali, atau usap ke kanan.
   - Adegan saat membuka (±0,45 dtk, terasa seperti tokoh mengangkat ponselnya):
     · kamera bergeser: #stage translateX −8% dan scale 1,06, ke arah tokoh di kiri;
     · adegan sedikit diredupkan dan diburamkan (2 px);
     · bila ada public/art/hero/<id>/phone.png (tokoh melihat ponsel, latar polos; opsional, dibuat di Paket B), tampilkan gambar itu menggantikan key.png dengan crossfade;
     · bila tidak ada, key.png tetap dipakai dengan pendar biru lembut di tangan/wajah seolah diterangi layar.
   - Bentuk ponsel di kanan:
     · rasio ±9:19, tinggi ±92% layar (maks. 640 px nyata), lebar ±34% (maks. 380 px nyata);
     · sudut 32 px, bingkai tipis gelap dengan garis emas rgba(232,194,114,.45);
     · bilah status kecil di atas: jam dalam game (dateLabel + fase), ikon sinyal/baterai dekoratif;
     · latar layar gradien biru tua #16324d→#0b1a2c dengan garis buku besar samar;
     · masuk dari kanan bawah: translate(24px, 40px) rotate(4°) → 0, plus fade, 0,35 dtk ease-out.
   - Isi layar ponsel, dari atas:
     a. Kartu profil:
        · avatar, nama, jabatan · perusahaan;
        · baris gelar/sertifikat;
        · "ID FP-xxxx" kecil (turunkan dari data simpanan, tetap sama tiap dibuka);
        · bilah level (xp/xpNeed) dan reputasi.
        Ketuk → Status.
     b. Grid 3 kolom ikon aplikasi: ikon bulat-persegi 52 px berwarna, label 12 px di bawahnya. Isinya semua tombol .hub kecuali Status, dengan titik merah bila tombol aslinya membawa penanda.
        Peta ikon: Investasi mdiChartLine, Pendidikan mdiSchoolOutline, Karier mdiTie, Tim & SDM mdiAccountGroupOutline, Relasi mdiHeartMultipleOutline, Perlengkapan mdiBagPersonalOutline, Belanja mdiCartOutline, Aset mdiHomeCityOutline, Kodeks mdiBookOpenPageVariantOutline, Quest mdiCompassOutline, Trofi mdiTrophyOutline, Holding mdiDomain, Proyek mdiFlaskOutline, Simulasi mdiGamepadVariantOutline. Tombol .hub yang tidak ada di peta: pakai emoji aslinya.
     c. Dok bawah: Simpan (mdiContentSaveOutline → save() + toast "Tersimpan"), Pengaturan (mdiCogOutline), Kembali ke layar mulai (mdiPower → konfirmasi, simpan, lalu window.LLIntro.showStart()).
   - Ketuk ikon aplikasi: ikon membesar sedikit, lalu menu terbuka sebagai HALAMAN (dari A1a) di atas ponsel. Menutup halaman kembali ke ponsel yang masih terbuka, seperti menutup aplikasi.
   - Animasi: ikon muncul berurutan 20 ms; ditekan → scale .95 + kilau.

UJI
- Ukuran 640×360, 844×390, 932×430, 1280×720, 1920×1080.
- Alur yang diuji:
  · layar mulai → Lanjutkan → lobby (Satya berdiri, tombol aksi kanan bawah, kartu quest kiri bawah);
  · buka/tutup Ponsel dengan tombol, keyboard, dan usap;
  · semua ikon aplikasi membuka halaman yang benar, dan Kembali kembali ke ponsel;
  · Simpan, Pengaturan, Kembali ke layar mulai;
  · Berangkat kerja dari tombol aksi;
  · save lama dengan avatar wanita (Aruna belum ada gambar) tetap berjalan dengan chibi.

Selesai bila: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, ada entri CHANGELOG.md "AIS-A1b", dan ada ringkasan sederhana untuk pemilik.
```

**Setelah A1b selesai:** buka tab **GitHub**, isi Commit message `AIS-A1b: lobby & Ponsel Karier`, tekan **Push changes**, lalu minta Claude mereview.

Bila agen berhenti di tengah jalan karena batas harian:
1. jangan Push;
2. buka **Versions** → pulihkan versi sebelum prompt itu;
3. ulangi besok.

## A1r — Perbaikan hasil review + hapus avatar lama

Hasil review Claude atas A1a/A1b (29 Nov). Lobby, Ponsel Karier, halaman menu, dan parity (43/43) sudah berjalan. Yang diperbaiki: tombol keyboard di lobby, animasi berjalan pulang yang terulang saat kembali dari aplikasi ponsel, tata letak layar soal, grid ponsel, dan antrean unduhan yang bisa macet. Prompt ini juga menghapus kustomisasi avatar lama (pemain cukup memilih tokoh dan boleh mengganti nama), menghapus model Aruna berhijab (Satya dan Aruna kini rival), dan menggantikan B5d (latar layar pilih tokoh).

Sebelum menempel: tab GitHub → **Pull** dulu, supaya AI Studio memakai berkas terbaru.

```
Tugas AIS-A1r: perbaiki hasil review AIS-A1a/A1b, hapus kustomisasi avatar lama dan model Aruna berhijab, dan rapikan latar layar Pilih Protagonis. Isi dan logika game tidak berubah. Save 'taxpro_story_v2' dan ?parity tetap utuh.

1. KEYBOARD DI LOBBY
   - Di lobby, #app masih membawa kelas ll-mode-page (dari panel lobby yang disembunyikan), sehingga P/Tab/Esc tidak bekerja. Lobby bukan halaman: lepaskan kelas mode halaman/lebar/kuis saat layar lobby, atau tentukan "halaman terbuka" dari #ll-page-hdr yang sedang tampil.
   - Esc saat halaman terbuka = tombol Kembali ‹ di #ll-page-hdr.

2. KEMBALI DARI APLIKASI PONSEL
   - Masalah: saat Kembali dari halaman aplikasi ke Ponsel, lobby() dirender ulang dan animasi berjalan pulang (walkIn: rumah dari luar + chibi berjalan) diputar lagi di belakang ponsel, sementara tokoh hilang.
   - Animasi berjalan pulang hanya diputar saat benar-benar pulang: awal hari, pulang kerja, selesai kegiatan malam.
   - Saat kembali dari menu/aplikasi: langsung interior rumah + tokoh. Misalnya set HOME_IN=true lewat eval mesin sebelum lobby(), atau panggil drawHomeIn().

3. LAYAR SOAL TUGAS = TATA LETAK KUIS A1a
   Masalah: layar soal (#panel.a-stg, atau panel berisi pilihan jawaban A–D) tampil sebagai halaman biasa yang menimpa HUD. Ubah menjadi tata letak kuis:
   - kartu soal di atas (nama klien, ringkasan kasus, pertanyaan), tepat di bawah HUD, tidak menumpuk dengan kapsul profil dan chip;
   - tokoh klien terlihat di tengah adegan;
   - pilihan jawaban grid 2×2 di bawah (1 kolom bila ada pilihan yang panjang);
   - kotak kalkulator dan tombol Petunjuk dalam satu baris; tombol "=" berada di dalam/menempel di kotak kalkulator, tidak melayang di kanan;
   - setelah menjawab, hasil (TEPAT/KURANG TEPAT, bonus, penjelasan, tombol Kembali ke inbox) tampil sebagai lembar bawah yang bisa digulir.

4. PONSEL KARIER
   - Grid aplikasi 4 kolom di landscape (3 kolom bila lebar ponsel < 300 px nyata), sehingga 14 aplikasi muat tanpa tertutup dok. Bila tetap tidak muat, grid bisa digulir dan baris terakhir tidak tertutup dok.
   - Kartu profil: ketuk nama → modal "Ganti nama" (lihat no. 6).

5. BOOT: ANTREAN UNDUHAN (public/boot.js)
   - Masalah: saat retry 429/5xx, get() dipanggil lagi dari dalam job yang masih memegang slot antrean. Bila 6 permintaan sekaligus kena 429, semuanya menunggu slot yang tidak pernah lepas, dan game macet di layar muat.
   - Perbaikan: job melepas slot dulu, lalu antre ulang setelah jeda.

6. HAPUS KUSTOMISASI AVATAR LAMA (permintaan pemilik)
   Pemain hanya memilih Satya atau Aruna dan boleh mengganti nama, seperti game gacha.
   - Layar Pilih Protagonis (src/hero/select.js):
     · hapus tombol "Kustomisasi avatar lama";
     · Esc di tingkat atas kembali ke layar mulai (window.LLIntro.showStart()), bukan ke pembuat karakter lama.
   - Pembuat karakter lama mesin (creation(): gaya rambut, warna rambut/kulit/mata) tidak pernah tampil lagi. Bila layar pilih tokoh gagal dibuka karena error: buat Satya bernama "Satya" tanpa bertanya, dan tulis errornya ke konsol.
   - Hapus pilihan "Tampilan tokohmu: Ilustrasi ikonik / Avatar lama" di Pengaturan dalam game (src/hero/ingame.js) dan di Pengaturan layar mulai (src/intro/modals.js). Tampilan selalu ilustrasi ikonik; nilai lama 'legacy' di localStorage 'll_hero_view' diabaikan lalu dihapus.
   - Chibi pemain (berjalan pulang, aktivitas kamar) memakai tampilan bawaan model yang aktif (look Satya / Aruna dari src/hero/heroes.js), bukan warna buatan save lama. S.look tetap disimpan apa adanya agar save lama aman.
   - GANTI NAMA:
     · tersedia di Ponsel → kartu profil (ketuk nama) dan di Pengaturan → "Ganti nama";
     · modal kecil berisi kotak teks dengan nama sekarang, maks. 18 huruf, tidak boleh kosong, tombol Simpan dan Batal;
     · Simpan → S.name diganti, save(), lalu HUD, profil ponsel, dan dialog berikutnya memakai nama baru.

7. LATAR LAYAR PILIH PROTAGONIS (menggantikan B5d)
   - Saat layar dibuka, latarnya kota fajar A0 yang diburamkan dan digelapkan, TANPA tokoh. Hapus pemanggilan awal setBackdropForHero('satya').
   - Latar baru berganti ke scene.png sebuah tokoh setelah kartunya disorot/hover atau dipilih (crossfade 0,6 dtk). Bila sorotan hilang dan belum ada yang dipilih, kembali ke kota tanpa tokoh.

8. HAPUS MODEL ARUNA BERHIJAB (keputusan pemilik: Satya dan Aruna adalah rival, jadi hanya ada dua protagonis)
   - Hapus pilihan "Busana: Standar/Berhijab" di layar Pilih Protagonis dan pilihan model di Pengaturan.
   - Hapus entri 'aruna-hijab' dari src/hero/heroes.js beserta deteksi asetnya.
   - heroOf: semua save perempuan → 'aruna', termasuk save lama dengan look.hair 'hijab'. S.look tidak diubah, agar save lama tetap aman.
   - Hapus kunci localStorage 'll_aruna_model' bila ada.
   - Warna rival: Satya kini berkostum merah crimson. Di src/hero/heroes.js, look Satya: suit '#9b1c2c', tie '#c9a04a'; untuk Satya, warna jas chibi selalu merah crimson (jangan ditimpa RANK_SUIT). Aruna tetap biru tua.

9. ASET: jangan mengubah berkas di public/art/ dan public/video/.

UJI
- Ukuran 1280×720 dan 844×390.
- Lobby: P/Tab membuka ponsel, Esc menutupnya; Esc di halaman = Kembali.
- Ponsel → Pendidikan → Kembali: ponsel masih terbuka, tokoh tetap di lobby, tanpa animasi berjalan.
- Berangkat kerja → Kerjakan: soal di atas, pilihan 2×2 di bawah, HUD tidak tertimpa; selesai menjawab → lembar hasil → Kembali ke inbox.
- Mulai baru: tidak ada tombol avatar lama; latar kota tanpa siluet; Esc kembali ke layar mulai; nama bisa diganti di layar pilih tokoh, di ponsel, dan di Pengaturan.
- Save lama dengan avatar buatan, termasuk yang berhijab, tetap bisa Lanjutkan dan tampil sebagai Satya/Aruna.
- Layar Pilih Protagonis hanya berisi dua kartu: Satya dan Aruna, tanpa pilihan busana.

Selesai bila: konsol bebas error, ?parity semua ✅, ada entri CHANGELOG.md "AIS-A1r", dan ada ringkasan sederhana untuk pemilik.
```

**Setelah A1r selesai:** tab **GitHub** → Commit message `AIS-A1r: perbaikan A1 + hapus avatar lama` → **Push changes**, lalu minta Claude mereview.

## A1c — Kamera ponsel ala HSR

Ikon ponsel pindah ke pojok kiri atas dan tokoh berdiri di tengah lobby. Saat ponsel dibuka, kamera memutar dan mendekat ke wajah tokoh yang mengangkat ponselnya, lalu menu muncul di kanan. Bahan gambar dan videonya ada di `docs/paket-b/PROTAGONIS_IKONIK.md`, bagian "Kamera ponsel ala HSR". Prompt ini boleh ditempel sebelum bahannya jadi: tanpa video, game memakai gerakan kamera sederhana, dan video yang menyusul langsung terpakai setelah di-Pull.

```
Tugas AIS-A1c: kamera ponsel ala game RPG anime modern. Saat Ponsel Karier dibuka, kamera seolah memutar dan mendekat ke wajah tokoh yang mengangkat ponselnya, lalu menu muncul di kanan. Saat ditutup, gerakannya mundur. Hanya src/layout/ (lobby.js, phone.js, layout.css, dan tesnya) serta src/hero/assets.js. Isi dan logika game tidak berubah.

1. TOMBOL PONSEL
   - Pindah ke pojok kiri atas, tepat di kanan kapsul profil HUD: bulat 44 px, ikon mdiCellphone, titik merah notifikasi tetap.
   - Tombol aksi utama tetap di kanan bawah; kartu Quest tetap di kiri bawah.

2. PANGGUNG TOKOH 16:9 (posisi ini harus persis, karena video dibuat dari posisi yang sama)
   - Lapisan tokoh lobby = kotak 16:9 setinggi #stage (lebar = tinggi × 16/9), di tengah horizontal. Bila kotak lebih lebar dari layar, sisinya terpotong.
   - key.png (berkas utuh, termasuk ruang transparannya) setinggi 92% kotak, alasnya menempel di bawah kotak, titik tengahnya di 50% lebar kotak. Jadi tokoh berdiri di TENGAH layar.
   - Napas halus tetap (scale 1→1,006, transform-origin bawah).
   - Video dan phone.png memakai kotak yang sama (object-fit: contain), sehingga bertumpuk tepat di atas key.png.

3. ASET BARU (deteksi di src/hero/assets.js seperti aset lain, tanpa error 404 di konsol bila belum ada)
   - public/video/hero/<id>-ponsel-buka.webm dan <id>-ponsel-tutup.webm: video transparan 16:9 (WebM VP9 dengan alfa), dibuat Claude.
   - public/art/hero/<id>/phone.png: pose akhir 16:9; bila latarnya polos, hapus dengan src/art/chroma.js.
   - Muat lebih dulu (preload) saat lobby tampil supaya tidak ada jeda saat ponsel diketuk.

4. MEMBUKA PONSEL (±1 dtk)
   a. Bila ada video buka dan browser bisa memutar WebM beralfa (canPlayType('video/webm; codecs="vp09.00.10.08"')):
      · mulai putar video di kotak tokoh; sembunyikan key.png baru setelah frame pertama video tampil (event 'playing' atau requestVideoFrameCallback), supaya tidak berkedip;
      · bersamaan, latar ruangan (#bg, #veh, #chars) membesar 1,0→1,18 dengan transform-origin di wajah tokoh (±50% x, 22% y), buram 0→6 px, redup 0→35%, ease-in-out sepanjang durasi video;
      · saat video selesai: tampilkan phone.png diam dengan napas halus, lalu sembunyikan video;
      · menu Ponsel Karier masuk dari kanan (0,3 dtk) saat video 85% selesai.
   b. Tanpa video, tetapi ada phone.png: kamera CSS. Lapisan tokoh membesar 1→1,35 ke arah wajah sambil bergeser hingga tokoh di ±30% lebar layar (0,6 dtk), lalu crossfade 0,25 dtk ke phone.png. Latar membesar/memburam seperti (a).
   c. Tanpa keduanya: hanya mendekat ke wajah key.png (1→1,25, bergeser ke kiri) dengan pendar biru lembut dari bawah.
   - Efek lama "#stage translateX −8% / scale 1,06" diganti dengan langkah di atas.

5. MENUTUP PONSEL
   - Menu keluar ke kanan (0,2 dtk).
   - (a): putar <id>-ponsel-tutup.webm, sembunyikan phone.png setelah frame pertamanya tampil, latar kembali normal bersamaan. Selesai → key.png tampil lagi, video disembunyikan.
   - (b)/(c): kebalikan animasinya.
   - Selama animasi buka/tutup berjalan, ketukan tambahan diabaikan.

6. LAIN-LAIN
   - prefers-reduced-motion atau gerak dikurangi: tanpa video, crossfade 0,2 dtk saja.
   - Kembali dari halaman aplikasi ke ponsel tidak memutar ulang video.

UJI
- Ukuran 1280×720 dan 844×390.
- Satya dan Aruna (video ponsel belum ada): tombol kiri atas → kamera mendekat ke wajah → menu di kanan; tutup → tokoh kembali berdiri di tengah. Tidak ada error 404 di konsol.
- Buka/tutup dengan tombol, P/Tab, Esc, ketuk adegan, dan usap.
- Ketuk tombol ponsel berkali-kali dengan cepat: tidak ada animasi menumpuk.

Selesai bila: konsol bebas error, ?parity semua ✅, ada entri CHANGELOG.md "AIS-A1c", dan ada ringkasan sederhana untuk pemilik.
```

**Setelah A1c selesai:** tab **GitHub** → Commit message `AIS-A1c: kamera ponsel` → **Push changes**, lalu minta Claude mereview.
