# Changelog — 本懐 Phantasy: The Financial Pathways

## AIS-U4 — Layar Sistem & Koleksi: Perlengkapan ber-Aura, Lemari Kostum, Galeri Relasi, Profil Tokoh, Aset, Trofi (2026-12-12, dikerjakan Claude)
- **Catatan**: dikerjakan Claude langsung di GitHub (kuota agen AI Studio habis). Menggabungkan A6b; sosok SVG A6a tetap ditunda (tokoh tampil sebagai gambar anime). Hanya tampilan dan cara berinteraksi; harga, stat barang, peluang, dan aturan tidak berubah. `public/engine/` tidak diubah. Diuji di server uji lokal + Chromium (1280×720 dan 844×390).
- **Apa yang berubah** (`src/ui/collect/`):
  - **Perlengkapan**: layar karakter. Key art tokoh besar di kiri (memakai gambar `key` dari manifest, cadangan potret U2), 13 slot di kanan sebagai kartu berbingkai warna rarity (slot terisi menyala, slot kosong redup). **Aura rarity**: dihitung dari mutu tertinggi yang terpasang (≥2 Rare … ≥6 Mythic), tampil sebagai cahaya berputar di belakang tokoh + label "Aura Mythic", dan juga sebagai halo di sekitar tokoh di lobi.
  - **Lemari kostum**: pilihan Ikonik / Sidang / Gala muncul otomatis bila `public/art/hero/<id>/key-sidang.png` atau `key-gala.png` ada. Pilihan disimpan di `localStorage 'll_hero_costume'` dan dipakai di panggung cerita, lobi, dan Perlengkapan. Belum ada gambarnya, jadi tombolnya belum tampil.
  - **Relasi**: galeri kartu (3 kolom di layar lebar) berbingkai warna rarity. Kartu "Belum dikenal" tampil sebagai siluet berbingkai rarity; Arky memakai **bingkai Rahasia** emas-ungu yang berputar, baik sebelum maupun sesudah terbuka. Ketuk kartu → **profil tokoh**: potret besar, peran, lokasi & jadwal, kisah singkat, dan bilah afinitas.
  - **Aset** (hunian, kendaraan, perabot rumah): kisi kartu produk dengan ilustrasi besar, harga, dan tombol jelas.
  - **Trofi**: kisi lencana dengan warna perak/emas/platinum; yang belum diraih redup.
  - **Daftar panjang** (toko, statistik, pendidikan, Kodeks, SDM, holding, ITR, investasi): dimuat bertahap dengan `content-visibility` supaya gulir tetap mulus.
  - **Perbaikan**: judul menu `car` di bingkai U1 keliru "Kendaraan"; kini "Karier" (isi menunya memang Karier). Kendaraan ada di tab Aset.
- **Berkas yang disentuh**: baru `src/ui/collect/index.js`, `collect.css`, `collectLogic.js` (+ uji), `costume.js`; `src/ui/main.js`, `src/ui/stage/portrait.js` (kostum), `src/ui/frame/menus.js` (judul Karier); `docs/ui/README.md`, `docs/ui/AUDIT.md`, `docs/ui/shots/U4/`; `CHANGELOG.md`.
- **Sudah diuji Claude**: pasang 13 slot sampai aura Mythic, buka slot, beli barang di Pasar Profesi (inventaris bertambah, saldo berkurang sesuai harga), galeri relasi 24 tokoh + 17 "Belum dikenal", profil tokoh biasa, Arky sebelum dan sesudah terbuka (bingkai Rahasia + profil key art), aset, trofi, toko, Karier, aura di lobi; konsol bebas error; `?parity` 43/43 ✅; Lanjutkan save lama ✅; tur 1280×720 & 844×390 bersih; uji unit 98/98; bundel esbuild bersih.
- **Belum berubah**: layar Rumah (perabot pemain) masih gambar SVG lama; butuh gambar perabot. Statistik/pendidikan/Kodeks/holding/ITR baru mendapat pemuatan bertahap + gaya global; grafik & lencana khusus menyusul di U5.
- **Perlu dicek pemilik**: buka Perlengkapan (pasang beberapa barang Rare ke atas dan lihat auranya), Relasi (ketuk satu kartu), lalu kembali ke lobi dan lihat halo di sekitar tokoh.

## AIS-U3 — Layar Permainan Inti: Papan Kerja, Kuis & Ujian, Sidang, Versus, Imbalan, Cut-in (2026-12-12, dikerjakan Claude)
- **Catatan**: dikerjakan Claude langsung di GitHub (kuota agen AI Studio habis). Hanya tampilan dan cara berinteraksi; soal, bobot, peluang, uang, XP, dan perhitungan tidak berubah. `public/engine/` tidak diubah. Diuji di server uji lokal + Chromium (1280×720 dan 844×390).
- **Apa yang berubah** (`src/ui/play/`):
  - **Papan kerja**: Inbox menjadi papan dua kolom (satu kolom di layar sempit). Setiap tugas menjadi kartu dengan garis warna jenis (kepatuhan/konsultasi/pendampingan/sengketa) dan chip klien, jam, tenggat (merah berdenyut bila tenggat hari ini/besok), serta perkiraan bonus/fee. Sisa jam kerja tampil sebagai angka besar + bilah.
  - **Kuis & ujian** (`runQuiz`, `quizSteps`): soal besar, pilihan sebagai tombol lebar berlabel chip A–D, bilah kemajuan per soal, pengatur waktu melingkar (merah berdenyut di 20% terakhir). Sesudah menjawab: hijau + ikon centang untuk yang benar, merah + ikon silang + guncang + getar ringan untuk yang salah; penjelasan dalam panel lipat (terbuka). Pada ujian, jawaban yang dipilih ditandai emas tanpa membocorkan benar/salah. Layar skor: cincin skor, grade S–D, dan 0–3 bintang (hanya tampilan; lulus/tidak tetap dari mesin).
  - **Sidang**: majelis tampil sebagai avatar bundar (bukan chibi), bar "Derajat keyakinan Majelis" bergradasi merah→kuning→hijau yang bergerak dari nilai sebelumnya, bukti sebagai kartu bertepi emas, surat sebagai lembar kertas, putusan/hasil sebagai cap besar.
  - **Cut-in sinematik**: "KEBERATAN DITERIMA!", "INTERUPSI!", "TUNGGU!", "TEPAT!", "PROMOSI!", dll. kini pita diagonal dengan teks miring bergradasi yang dirender kode (merah untuk interupsi, hijau untuk berhasil, emas untuk naik pangkat, biru untuk duel), di atas panel sehingga tidak ikut buram. Suara, guncang, dan waktu tetap dari mesin.
  - **Perundingan APA/MAP**: strip versus di atas meja runding: kamu (avatar) di kiri, pihak lawan (DJP/Pejabat Berwenang) di kanan, "VS" dan babak di tengah. Meja runding dibatasi tingginya.
  - **Imbalan**: rangkuman Bonus/Fee, KPI/Reputasi, XP, dan pengetahuan menjadi kartu berikon yang membalik masuk satu per satu, angka dihitung naik dengan format rupiah tetap, lencana LEVEL UP, kilau emas (hasil terbaik) atau perak; ketuk untuk melewati. Kartu rekrut membalik dengan pendar sesuai grade (A ungu, S emas, SS merah muda).
  - Mode ringkas untuk layar pendek (≤480 px tinggi): kartu imbalan satu baris, tombol pilihan dan cap lebih rapat.
- **Perbaikan U2**: layar sorotan kini hanya untuk momen besar (DIKABULKAN, MENANG TELAK, juara Duel Puncak). Sebelumnya `verdict v-best` pada hasil tugas biasa ("SANGAT BAIK") dan umpan balik soal ("TEPAT") ikut memicunya.
- **Berkas yang disentuh**: baru `src/ui/play/index.js`, `play.css`, `playLogic.js` (+ uji); `src/ui/main.js`, `src/ui/stage/index.js` (perbaikan sorotan); `docs/ui/README.md`, `docs/ui/AUDIT.md`, `docs/ui/shots/U3/`; `CHANGELOG.md`.
- **Sudah diuji Claude**: hari kerja (masuk kantor → kerjakan tugas sungguhan sampai hasil & imbalan), ujian sertifikasi sampai skor, soal sidang dengan majelis & bar keyakinan, cut-in, perundingan APA, kartu imbalan; konsol bebas error; `?parity` 43/43 ✅; Lanjutkan save lama ✅; tur 1280×720 & 844×390 bersih; uji unit 94/94.
- **Belum teruji penuh**: Duel Jumat/Ujian Bersama/Duel Puncak dan duel tender tidak bisa dipicu di profil uji (perlu hari & syarat tertentu). Layar soalnya otomatis memakai gaya kuis U3; tampilan VS C1–C3 tetap.
- **Perlu dicek pemilik**: main satu hari kerja, satu ujian, dan sidang/keberatan bila ada; perhatikan timer melingkar, penjelasan lipat, dan kartu imbalan.

## AIS-U2 — Panggung Cerita: Latar Sinematik, Potret Hidup, Kotak Dialog Baru, Sorotan Momen Besar (2026-12-12, dikerjakan Claude)
- **Catatan**: dikerjakan Claude langsung di GitHub (kuota agen AI Studio habis). Menggabungkan A3 (potret hidup). Diuji di server uji lokal + Chromium (1280×720 dan 844×390).
- **Apa yang berubah**:
  - **Latar (`src/ui/stage/scenes.js`)**: ruangan SVG datar tidak lagi digambar di panggung. Setiap generator mesin (`room`, `courtBG`, `homeScene`, `locScene`, `sceneOffice`, `sceneKPP`, `sceneMeet`, `sceneClass`, `sceneSeminar`, `sceneAward`, `sceneLobby`, `outdoorMap`) diberi tanda suasana; `setBg` lalu menampilkan gambar `public/art/bg/<kunci>` bila ada, atau latar sinematik buatan kode: gradasi khas per lokasi × jam game (pagi/siang/sore/malam), cahaya utama & cahaya tepi, sinar jendela, bokeh, dan siluet kota samar dari `scene.png` protagonis yang diburamkan. Saat lokasi berganti muncul label kecil (mis. "Pengadilan Pajak"). Pengecualian: interior rumah berisi perabot pemain tetap SVG sampai U4. Pratinjau kecil di menu Aset/Rumah tidak berubah.
  - **Tokoh (`src/ui/stage/portrait.js`, `placeholder.js`)**: urutan tampilan = potret bergambar → gambar kunci protagonis (Satya: `key.png` dibingkai setengah badan) → kartu → **siluet palet** 3/4 badan (gradasi warna palet tokoh, cahaya tepi warna aura, pelat nama + peran). Tidak ada chibi di panggung. Palet 131 tokoh dari `karakter_ikonik.json` (`src/ui/stage/cast.js`); tokoh umum memakai warna pakaiannya.
  - **Potret hidup (A3, `src/ui/stage/life.js`)**: napas halus (Web Animations, fase tetap per tokoh sehingga tidak melompat saat digambar ulang), kedip hanya saat ekspresi neutral, ayunan halus seirama ketikan (bicara **tidak** lagi bergantian frame talk/neutral; diubah juga di `src/hero/ingame.js` dan `src/rival/dialog.js`), crossfade 200 ms antarpose dengan bingkai yang sama, masuk/keluar geser + pudar, reaksi kaget/marah, kamera geser + zoom ±4% ke pembicara, parallax latar mengikuti kursor/kemiringan ponsel.
  - **Pemeran tetap di panggung**: bila `setChars` menaruh 2–3 tokoh lalu `say()` dipakai, tokoh yang bicara tetap berdiri bersama yang lain (yang lain diredupkan) alih-alih panggung dikosongkan setiap baris.
  - **Kotak dialog (`src/ui/stage/dialog.js`)**: kaca gelap dengan garis atas warna pembicara, pelat nama bersudut berwarna tokoh, teks besar, penanda lanjut beranimasi, narasi miring. Tombol baru **Auto** (maju sendiri; jeda menyesuaikan panjang teks) dan **Sembunyikan** (lihat panggung; ketuk di mana saja untuk kembali) di samping Log & Lewati. Riwayat dialog dan tombol pilihan mengikuti sistem desain; pilihan punya efek tekan.
  - **Avatar daftar**: di Relasi, tim, quest, HUD, dan daftar lain, potret mesin tampil sebagai lingkaran wajah (dari potret yang sudah dihapus latarnya) atau monogram berwarna palet, tetap dengan bingkai rarity.
  - **Sorotan momen besar (`src/ui/stage/spotlight.js`)**: layar penuh dengan sapuan cahaya, tokoh, judul emas besar untuk naik jabatan, trofi emas/platinum (bila beruntun, sisanya tetap notifikasi biasa), putusan sidang yang dimenangkan, dan juara Duel Puncak. Ketuk/Enter/Esc untuk melewati; tutup sendiri setelah ±4,6 detik.
  - **Pengaturan ⚙️ → Tampilan**: **Animasi karakter** (Penuh / Hemat / Mati, `ll_anim`; bawaan Hemat bila perangkat meminta gerak dikurangi atau "Kurangi gerakan" menyala) dan **Kecepatan teks dialog** (Normal / Cepat / Langsung, `ll_txtspd`).
- **Berkas yang disentuh**: baru `src/ui/stage/` (`index.js`, `portrait.js`, `placeholder.js`, `scenes.js`, `scenesLogic.js`, `whoLogic.js`, `life.js`, `dialog.js`, `spotlight.js`, `cast.js`, `stage.css`, `stage.test.js`), `scripts/make-cast.py`; `src/ui/main.js`, `src/ui/icons.js`, `src/ui/frame/index.js` (kait baris pengaturan tambahan); `src/hero/ingame.js`, `src/hero/styles.css`, `src/rival/dialog.js`; `docs/ui/README.md`, `docs/ui/AUDIT.md`, `docs/ui/shots/U2/`; `CHANGELOG.md`.
- **Sudah diuji Claude**: dialog kantor 3 baris, sidang 3 tokoh + `say()`, Rival neutral → angry → smile (diketuk cepat), kafe malam, Relasi, sorotan trofi/promosi/putusan, pengaturan baru, Auto & Sembunyikan; konsol bebas error; `?parity` 43/43 ✅; Lanjutkan save lama ✅; uji unit 89/89.
- **Perlu dicek pemilik**: main seperti biasa; perhatikan pergantian ekspresi Aruna (tidak boleh melompat), siluet tokoh yang belum bergambar, tombol Auto/Sembunyikan, dan coba ⚙️ → Animasi karakter → Hemat/Mati.

## AIS-B2 — Ilustrasi: Daftar Gambar Otomatis, Set Potret Satu Bingkai, Latar Bergambar, Laporan `?artcheck` (2026-12-12, dikerjakan Claude)
- **Catatan**: dikerjakan Claude langsung di GitHub bersama U2 (keduanya memakai panggung yang sama). Kode siap walau gambar belum lengkap: berkas baru otomatis terpakai tanpa prompt tambahan.
- **Apa yang berubah**:
  - **Daftar gambar (`scripts/make-art-manifest.mjs`, `.github/workflows/art-manifest.yml`, `package.json`)**: `public/art/manifest.json` (potret, latar, kartu, aset protagonis + catatan nama berkas) dibuat ulang otomatis oleh GitHub Actions (`.github/workflows/art-manifest.yml`) setiap kali ada gambar baru diunggah ke `public/art/`; bisa juga manual dengan `npm run art`. Tanpa paket npm baru. (Versi awal memakai plugin di `vite.config.js`, tetapi server pratinjau AI Studio gagal start, sehingga `vite.config.js` dikembalikan ke versi lama.) Isi tetap sama bila gambarnya tidak berubah (versi berkas = sidik isi). Bila manifest tidak ada, semua tetap memakai cadangan buatan kode.
  - **Set potret satu bingkai (`src/art/portraitSet.js`, `portraitProcess.js`, `portraitWorker.js`)**: semua ekspresi satu tokoh dihapus latarnya, lalu dipotong dengan kotak gabungan dan skala yang sama (rata bawah-tengah, tinggi maks. 1024) supaya berganti pose tidak melompat. Diolah di Web Worker (game tidak tersendat), disimpan di IndexedDB `ll_art_cache` sehingga kunjungan berikutnya instan. Avatar lingkaran wajah dibuat dari potret yang sama (atau `face.png` bila ada).
  - **Penghapus latar lebih tahan (`src/art/chroma.js`)**: warna latar kini ditaksir dari tepi atas dan sisi atas gambar, karena potret 3/4 badan menyentuh pojok bawah (sebelumnya pojok bawah berwarna jas membuat magenta Aruna tidak terhapus di dialog Rival). Tanda Gemini kecil di pojok kanan bawah yang menimpa tubuh tokoh ditambal otomatis.
  - **Laporan pemilik `?artcheck` (`src/ui/artcheck.js`)**: ringkasan jumlah gambar, nama berkas yang keliru (huruf besar, ekspresi tak dikenal, id salah eja, berkas ganda), hasil penghapusan latar per ekspresi di atas papan catur, ukuran ekspresi yang tidak sama, avatar daftar, ukuran/rasio latar, dan daftar tokoh penting yang belum bergambar (dengan pratinjau siluetnya).
- **Berkas yang disentuh**: baru `scripts/make-art-manifest.mjs`, `.github/workflows/art-manifest.yml`, `public/art/manifest.json`, `src/art/manifest.js`, `manifestLogic.js` (+ uji), `portraitSet.js`, `portraitProcess.js`, `portraitWorker.js`, `src/ui/artcheck.js`; `src/art/chroma.js`, `src/hero/assets.js`, `package.json` (skrip `art` untuk menjalankan manual); `docs/paket-b/UNGGAH_KE_GITHUB.md`; `CHANGELOG.md`.
- **Sudah diuji Claude**: manifest dari aset sekarang (Aruna 8 ekspresi, Arky 4, aset Satya); set Aruna diolah ±0,7 detik di Worker, ketiga ekspresi Rival memakai bingkai sama; `?artcheck` tampil tanpa error.
- **Perlu dicek pemilik**: buka `?artcheck` setelah mengunggah potret atau latar baru.

## AIS-U1 — Bingkai & Navigasi: Bar Status, Lobby, Ponsel Karier, Kepala Halaman, Notifikasi, Pengaturan (2026-12-11, dikerjakan Claude)
- **Catatan**: dikerjakan Claude langsung di GitHub (kuota agen AI Studio habis); U1 versi AI Studio yang terhenti ditimpa atas keputusan pemilik. Diuji di server uji lokal + Chromium (1280×720, 915×412, 844×390).
- **Apa yang berubah**:
  - **Bar status (`src/layout/hud.js`)**: chip menjadi pil sumber daya berikon (tanggal, fase pagi/kerja/malam/libur, saldo, kas usaha, reputasi, KPI) dengan angka besar. Uang, reputasi, dan KPI yang berubah dihitung naik/turun 700 ms dan memunculkan lencana selisih; lonceng memakai lencana merah. Mode ringkas di bawah 1040 px supaya tidak menabrak tombol ponsel dan ⚙️.
  - **Lobby (`src/ui/frame/today.js`, `src/layout/lobby.js`)**: kartu **Hari ini** di atas kartu Quest (jadwal fase, kelas yang sedang diikuti, tugas terbuka & tenggat terdekat, kabar Rival yang membuka aplikasi Rival); tombol utama emas bersudut terpotong, tombol kedua & tombol ponsel kaca bersudut. Wajah tokoh tidak tertutup.
  - **Ponsel Karier**: wallpaper dari `scene.png` tokoh yang dimainkan, bingkai bercahaya warna tokoh, ubin aplikasi diperhalus, titik notifikasi merah, dok kaca. Semua aplikasi (termasuk Rival) dan animasi A1/A1c tetap.
  - **Navigasi (`src/layout/panel.js`, `src/ui/frame/menus.js`)**: setiap menu punya kepala halaman konsisten (judul menu, keterangan, ikon, tombol kembali, chip berikon); tab mesin bergaris bawah emas; isi halaman masuk dengan geser + pudar 220 ms; geser jari di panel untuk berganti tab.
  - **Notifikasi (`src/ui/frame/index.js`)**: `toast()` mesin masuk satu antrean (maks. 3 tampil, sisanya menunggu, pesan sama beruntun hanya sekali, nada warna otomatis). Trofi bergaya kaca.
  - **Pengaturan ⚙️**: dikelompokkan dalam tab Tampilan, Suara, Permainan, Simpanan (Simpan sekarang + Save, patch & pengaturan lengkap), Tentang. Kontrol asli dipindah, bukan disalin, jadi fungsinya tidak berubah.
  - **Perbaikan U0**: pengurai judul halaman A1 (`src/layout/classify.js`) kini mengabaikan markup ikon pengganti emoji, sehingga judul tidak salah tangkap.
- **Berkas yang disentuh**: baru `src/ui/frame/frame.css`, `index.js`, `menus.js`, `today.js`, `hudLogic.js`, `todayLogic.js`, `frameLogic.js` (+ uji); `src/layout/hud.js`, `panel.js`, `lobby.js`, `classify.js` (+ uji); `src/ui/main.js`, `iconData.js`, `components/index.js`; `docs/ui/README.md`, `AUDIT.md`, `shots/U1/`; `CHANGELOG.md`.
- **Sudah diuji Claude**: lobby pagi & malam, buka-tutup ponsel, menu Perlengkapan/Relasi/Pendidikan, geser tab, toast beruntun, simpan dari dok, kelima tab pengaturan (ganti ukuran teks tetap di tab yang sama), animasi hitung saldo; konsol bebas error; `?parity` 43/43 ✅; Lanjutkan save lama ✅; uji unit 79/79.
- **Perlu dicek pemilik**: main seperti biasa di ponsel dan laptop; perhatikan kartu Hari ini, bar status saat uang bertambah, dan pengaturan.

## AIS-U0 — Fondasi Sistem Desain "Neraca Malam" & Hapus Ciri Doodle Global (2026-12-11, dikerjakan Claude)
- **Catatan**: dikerjakan Claude langsung di GitHub (kuota agen AI Studio habis); U0 versi AI Studio yang belum ter-Push ditimpa atas keputusan pemilik. Diuji di server uji lokal + Chromium (1280×720 & 844×390).
- **Apa yang berubah**:
  - **Token desain (`src/ui/tokens.css`)**: permukaan gelap 4 tingkat (obsidian → indigo malam), kaca buram, teks 3 tingkat (kontras ≥ 4,5:1), aksen emas, warna Satya (merah tua/emas) & Aruna (biru langit/ungu) lewat `--u-hero`, status, 7 warna rarity sama dengan `RAR_C` mesin, skala tipografi, radius kecil bersudut, jarak kelipatan 4, bayangan, durasi & easing, lapisan. Token A1 (`--ll-*`) dan variabel mesin (`--gold`, `--ink`, …) dipetakan ke token baru.
  - **Huruf baru, tanpa jaringan**: M PLUS Rounded 1c (Google Fonts) dihapus dari `index.html`. Teks & angka Inter (sudah terpasang), judul Montserrat 600/700/800, kanji Noto Serif JP (subset 本懐) dibundel sebagai WOFF di `src/ui/fonts/` (lisensi OFL). Tidak ada paket npm baru.
  - **Gaya global elemen mesin (`src/ui/base.css`)**: `.box`, tombol (`gold` = emas bersudut terpotong, `green`, `red`, `ghost`, nonaktif), tab/filter `.pill`/`.cat`, chip, `.rar`, pilihan kuis `.opt`, item/tugas/slot/inventaris, bar, baris statistik, tabel, isian & slider, modal & toast mesin, bilah gulir. Awalan `#app` supaya menang dari CSS yang disuntik mesin. `public/engine/` tidak diubah.
  - **Komponen dasar (`src/ui/components.css`, `src/ui/components/index.js`)**: tombol (utama/kedua/hantu/bahaya/sukses/ikon), panel & kartu kaca, kepala bagian bermotif bintang empat sudut, tab bergaris bawah emas (klik, panah, geser jari), item daftar, lencana rarity (Mythic berkilau), chip, titik notifikasi, bar stat, pil sumber daya + animasi hitung, modal, konfirmasi (Promise), toast berantrean (maks. 3), tooltip, keadaan kosong, kartu karakter berbingkai 7 rarity, kotak dialog contoh. Semua tersedia di `window.LLUI`.
  - **Ikon pengganti emoji (`src/ui/icons.js`, `iconData.js`, `iconLogic.js`)**: 248 jenis emoji (1.481 pemakaian) di mesin & modul dipetakan ke 208 ikon @mdi/js (bendera → kode negara). MutationObserver mengganti emoji di seluruh layar secara otomatis; emoji asli tetap ada sebagai teks tersembunyi sehingga `textContent` (dipakai `src/layout`) tidak berubah. Teks cerita di kotak dialog dibiarkan. Emoji baru yang belum terpetakan dicatat sekali di konsol.
  - **Galeri `?uikit` (`src/ui/uikit.js`)**: semua token, tipografi, tombol, panel, tab, daftar, bar, pil sumber daya, kartu rarity, kotak dialog, modal/toast/tooltip, keadaan kosong, contoh elemen mesin, dan 251 ikon pengganti emoji.
  - **Dokumen**: `docs/ui/README.md` (panduan sistem desain untuk U1–U5), `docs/ui/AUDIT.md` (audit layar, menu, komponen; ciri doodle per tugas), tangkapan sebelum/sesudah di `docs/ui/shots/U0/`.
- **Berkas yang disentuh**: `index.html`; baru: `src/ui/main.js`, `tokens.css`, `fonts.css`, `fonts/*`, `base.css`, `components.css`, `components/index.js`, `icons.js`, `iconData.js`, `iconLogic.js`, `icons.test.js`, `uikit.js`; huruf diseragamkan di `src/intro/styles.css`, `src/hero/styles.css`, `src/layout/layout.css`; `docs/ui/*`; `CHANGELOG.md`.
- **Sudah diuji Claude**: `?uikit`, pilih protagonis, dialog, lobby, Ponsel Karier, Perlengkapan, Relasi, Pendidikan, Pengaturan, kantor, tugas klasifikasi SPT, modal & toast; konsol bebas error; `?parity` 43/43 ✅; Lanjutkan save lama ✅; uji unit 67/67.
- **Perlu dicek pemilik**: buka `?uikit`; lalu main seperti biasa dan lihat apakah ada emoji yang masih tampil atau teks yang terpotong.

## AIS-A0d — Perbaikan Pembuka: Peringatan Setiap Kali & Tanpa Lompatan Sebelum Video (2026-12-11, dikerjakan Claude)
- **Catatan**: dikerjakan Claude langsung di GitHub karena kuota agen AI Studio habis; versi AI Studio yang belum ter-Push ditimpa atas keputusan pemilik.
- **Apa yang berubah**:
  - **Peringatan tampil setiap kali game dibuka (`src/intro/logic.js`, `src/intro/prefs.js`)**: bawaan "Tampilkan peringatan setiap kali" kini menyala. Prefs `ll_intro_prefs` mendapat versi `v: 2`; prefs lama tanpa versi (yang menyimpan `alwaysWarn:false` karena bawaan lama) dianggap menyala. Bila pemain mematikan opsi itu sesudah perubahan ini, pilihannya dihormati. Aturan 1,5 detik pertama dan "Lewati pembuka" tidak berubah.
  - **Tanpa lompatan gambar sebelum video diam (`src/hero/startHero.js`, `src/hero/assets.js`, `src/hero/styles.css`)**: mode video tidak lagi memakai `scene.png`/`key.png` sebagai poster. Poster = `public/video/hero/<id>-idle-poster.jpg/.webp` bila ada; bila tidak, bingkai pertama video itu sendiri ditampilkan begitu `loadeddata`, baru diputar. Poster dan video sama-sama `object-fit: cover` di tengah, pudar masuk 250 ms dari latar gelap. Mode Animasi hemat tanpa poster menampilkan bingkai pertama video sebagai gambar diam. Mode `scene` dan animasi Lanjutkan tidak berubah.
- **Berkas yang disentuh**: `src/intro/logic.js`, `src/intro/logic.test.js` (uji baru `normalizeIntroPrefs`), `src/intro/prefs.js`, `src/hero/startHero.js`, `src/hero/assets.js`, `src/hero/styles.css`, `CHANGELOG.md`.
- **Sudah diuji Claude** (server uji lokal + Chromium): peringatan tampil di kunjungan berulang; prefs lama `alwaysWarn:false` tetap menampilkan peringatan; `v:2` dimatikan → tidak tampil; layar mulai Satya memakai `satya-idle-poster.jpg` lalu video; tanpa poster → bingkai pertama video pudar masuk; `?parity` semua ✅; uji unit 63/63.
- **Perlu dicek pemilik**: buka game dua kali (peringatan muncul dua-duanya), matikan opsinya di ⚙️ lalu buka lagi (tidak muncul); layar mulai Satya & Aruna tanpa lompatan gambar.

## AIS-C3r — Perbaikan Hasil Review C1–C3 (2026-12-09)
- **Apa yang berubah**:
  - **Ujian Bersama hanya aktif bila kuis ujian benar-benar dimulai (`src/rival/arenas.js`, `src/rival/arenaLogic.js`)**: status Ujian Bersama tertunda kini menyimpan judul kuis yang diharapkan (`ex.n` atau `Ujian sertifikasi <nama>`) dan langsung dibersihkan jika fungsi ujian keluar lebih awal (biaya kurang, masa tunggu, atau syarat belum terpenuhi). Saat `runQuiz` berjalan, Ujian Bersama hanya dicatat bila judulnya persis sama; kuis lain seperti Duel Jumat, Tender, atau Tantangan Rival tidak lagi ikut terhitung sebagai Ujian Bersama.
  - **Reputasi kemenangan Duel Puncak +30 akurat (`src/rival/duelPuncak.js`)**: menghapus penulisan ganda `save._p.rep` sehingga kemenangan Final Nusantara menambah reputasi tepat `+30` sesuai tampilan layar hasil.
  - **Naik pangkat Rival realistis di Bab 1–2 (`src/rival/state.js`)**: pangkat Rival kini dibatasi naik maksimal 1 kali per bulan permainan (tidak pernah menyalip di minggu pertama), peluang menyalip `25%` per bulan hanya saat setara mulai bulan ke-2 dengan kekuatan ≥ +5%, mengejar ketertinggalan `30%` per minggu bila tertinggal, tidak pernah lebih dari `pRank + 1`, tidak pernah turun, dan batas Adu Pangkat 1× per pangkat tetap terjaga.
  - **Dialog & spesialisasi Arky persis rancangan (`src/rival/arky.js`)**: menyelaraskan seluruh baris dialog (`meet`, `r20`, `r50`, `r80`, `r100`) sesuai naskah desain, dan daftar spesialisasi Arky kini membaca seluruh topik langsung dari data mesin (`TOPICS`, 15 topik) saat permainan dimuat.
  - **Jeda ulang Duel Puncak tepat 1 tahun (`src/rival/c3Logic.js`, `src/rival/duelPuncak.js`)**: kalah di Final Nusantara kini mengunci tantangan ulang selama tepat 144 hari permainan (`hari kalah + 144`) dengan tetap menghormati save lama yang masih memakai penanda tahun.
  - **Syarat Tender Klien Besar lebih mudah dijangkau (`src/rival/arenaLogic.js`)**: kelayakan Tender di Bab 4 kini terbuka mulai pangkat ≥ 2 atau sudah memiliki firma sendiri.
  - **Cache performa untuk `eff` & `staffChance` (`src/rival/arky.js`, `src/rival/c3Logic.js`)**: pendaftaran data statis, kartu Mythic Arky, pengecekan *Pena Sang Arsitek*, dan bonus tim partner dicache berdasarkan kondisi equip, partner, sertifikat, trofi, dan hari sehingga perhitungan stat tetap persis sama namun jauh lebih ringan di setiap frame.
  - **Pengaman alat bantu debug (`src/rival/scenes.js`, `arenas.js`, `duelPuncak.js`, `arky.js`)**: objek `window.LLRival` hanya dipasang ketika game dibuka dengan parameter `?debug`, tanpa memengaruhi fungsi internal rivalitas.
- **Berkas yang disentuh**:
  - `src/rival/arenaLogic.js`, `src/rival/arenaLogic.test.js`, `src/rival/arenas.js`
  - `src/rival/duelPuncak.js`, `src/rival/c3Logic.js`, `src/rival/c3Logic.test.js`
  - `src/rival/state.js`, `src/rival/state.test.js`, `src/rival/scenes.js`, `src/rival/arky.js`
  - `CHANGELOG.md`
- **Perlu dicek pemilik**:
  - Uji di pratinjau: buka ujian dengan biaya kurang lalu ikuti kuis lain untuk memastikan tidak muncul Ujian Bersama nyasar; cek permainan baru minggu ke-1 agar pangkat Rival tetap `0`; cek `?parity` seluruh 43 baris ✅, **Mulai baru**, dan **Lanjutkan** save lama (`taxpro_story_v2`) tanpa error konsol.
  - Catatan: folder ini tidak memiliki repositori `.git`, sehingga **Commit & Push** dengan pesan `AIS-C3r: perbaikan review C1-C3` perlu dilakukan melalui tab GitHub AI Studio atau mesin lokalmu.

## AIS-A1c — Kamera Ponsel Karier & Panggung Tokoh 16:9 (2026-12-09)
- **Apa yang berubah**:
  - **Tombol Ponsel pindah ke pojok kiri atas**: tombol bulat `44×44 px` berikon ponsel kini menempel rapi di sebelah kanan kapsul profil HUD dengan titik merah notifikasi tetap aktif, sementara tombol aksi utama tetap di kanan bawah dan kartu Quest di kiri bawah.
  - **Panggung tokoh 16:9 presisi (`#ll-lobby-hero`)**: lapisan tokoh di lobby memakai kotak rasio `16:9` setinggi layar yang terpusat horizontal; gambar `key.png` utuh (tanpa memotong margin transparan) tampil setinggi `92%` alas menyentuh bawah dengan animasi napas halus, tepat sejajar untuk ditumpuk video transparan maupun `phone.png`.
  - **Transisi kamera ponsel buka–tutup (±1 dtk)**: saat Ponsel Karier dibuka, latar ruangan membesar dan sedikit buram–redup sementara kamera bergeser ke kiri dan mendekat ke tokoh disertai pendar cahaya biru lembut di depan wajah, lalu panel ponsel meluncur masuk dari kanan (`0,3 dtk`); saat ditutup, gerakan berjalan mundur mulus. Mengetuk cepat di tengah animasi diabaikan, kembali dari submenu (`‹`) tampil langsung tanpa mengulang animasi, dan mode `prefers-reduced-motion` / kurangi gerak memakai pudar halus `0,2 dtk`.
  - **Dukungan aset video & pose ponsel opsional (`src/hero/assets.js`)**: mendeteksi dan melakukan preload `public/art/hero/<id>/phone.png` serta video WebM beralfa `public/video/hero/<id>-ponsel-buka.webm` & `<id>-ponsel-tutup.webm` tanpa menimbulkan error 404 saat berkas belum tersedia, lengkap dengan urutan cadangan otomatis (`video VP9 alfa` → `phone.png` → `zoom kamera ke key.png`).
- **Berkas yang disentuh**:
  - `src/layout/phoneCameraLogic.js`, `src/layout/phoneCameraLogic.test.js`
  - `src/layout/lobby.js`, `src/layout/phone.js`, `src/layout/layout.css`, `src/hero/assets.js`
  - `CHANGELOG.md`
- **Perlu dicek pemilik**:
  - Uji di pratinjau (desktop & ponsel landscape): buka dan tutup **Ponsel Karier** lewat tombol kiri atas, tombol `P`/`Tab`, ketuk area luar, serta geser kanan; buka salah satu aplikasi ponsel lalu tekan `‹` untuk memastikan tampilan tetap halus tanpa jeda.
  - Pastikan **Mulai baru**, **Lanjutkan** save lama (`taxpro_story_v2`), serta `?parity` seluruh 43 baris tetap ✅ dan bebas error di konsol.
  - Opsional (Paket B): unggah `public/art/hero/<id>/phone.png` atau video WebM VP9 alfa `public/video/hero/<id>-ponsel-buka.webm` & `<id>-ponsel-tutup.webm` untuk `satya` / `aruna` bila sudah tersedia.
  - Catatan: folder ini tidak memiliki repositori `.git`, sehingga **Commit & Push** dengan pesan `AIS-A1c: kamera ponsel & panggung tokoh 16:9` dilakukan melalui tab GitHub AI Studio atau mesin lokalmu.

## AIS-C3 — Duel Puncak, Pengakuan, Rekrut Rival & Arky (2026-12-08)
- **Apa yang berubah**:
  - **Bab 5 — Duel Puncak (`src/rival/duelPuncak.js`, `src/rival/c3Logic.js`)**: undangan **Final Konsultan Pajak Terbaik Nusantara** muncul di kotak masuk kantor (berlaku 7 hari) ketika pemain mencapai grade ≥ S, meraih minimal 8 kemenangan duel, dan memasuki tahun ke-2 permainan. Pertandingan berlangsung 3 babak beruntun dengan pembuka sinematik kiri–kanan & kilat emas (dapat dilewati): **Ujian Kilat** (5 soal berwaktu grade tertinggi), **Presentasi Kasus** (3 pilihan strategi dinilai dari stat & sertifikat), dan **Sidang Semu Final** (memakai modul sidang dengan Rival sebagai kuasa pihak lawan). Menang 2 dari 3 babak membawa cerita ke Bab 6 dan menambah reputasi +30; kalah tanpa denda uang dengan opsi menantang ulang pada tahun berikutnya.
  - **Bab 6 — Pengakuan & Rekrut Rival Mythic**: setelah menang Duel Puncak, tampil adegan pengakuan khusus Aruna maupun Satya yang membuka trofi platinum **Pengakuan Sang Rival**, diikuti pilihan untuk merekrut Rival atau tetap menjadi lawan abadi (dapat direkrut kapan saja lewat Ponsel → **Rival**). Saat direkrut, Rival masuk sebagai Karakter Penting tier **Mythic** (grade SS, afinitas awal 60, stat menyamai pemain, kisah 3 langkah, ciri khusus **Rival Sejati** +8% akurasi tim di 2 topik terkuatnya), membuka trofi **Rekan Sejati**, serta mengubah Duel Jumat menjadi **Latihan Bersama** berhadiah XP tanpa penalti kekalahan.
  - **Karakter Rahasia — Prof. Dr. Arky Ristiandicta (`src/rival/arky.js`)**: hadir sebagai Karakter Penting **Mythic** berbingkai khusus **★ RAHASIA** (bersama Rival sebagai satu-satunya 2 karakter Mythic; Prof. Kirana & Ratu Anindita tetap **Legendary**). Sebelum Rival direkrut, Arky tidak tampak di daftar Relasi; sesudahnya muncul sebagai `???` dengan hitungan syarat `x/N` tanpa membocorkan syarat yang belum terpenuhi. Untuk menemuinya di Lounge (Sabtu malam), pemain harus memiliki seluruh sertifikasi & izin di game, trofi inti & rival (**Dikabulkan**, **Disumpah**, **Ahli yang Dipercaya Majelis**, **Sepakat di Muka**, **Lintas Benua**, **Panggilan Legenda**, **Juara Peradilan Semu**, **Konsultan Muda Terbaik**, **Rekan Sejati**), mengenal Prof. Kirana & Ratu, serta reputasi ≥ 800. Dilengkapi modal profil & lisensi lengkap (gelar akademik/profesi, 6 izin profesi Indonesia, rekam jejak), ciri khusus **Arsitek Segala Lini** (+12% akurasi tim di semua badan usaha & memperkuat keyakinan Majelis di sidang), trofi tersembunyi **Bertemu Sang Arsitek**, dan item legendaris **Pena Sang Arsitek** (+5% semua stat efektif).
  - **Peningkatan & perbaikan penunjang**: merapikan penjagaan pengatur waktu saat kembali ke lobby agar tidak menimpa dialog Bab 6, menampilkan fallback potret SVG pada modal profil Arky bila aset gambar kustom belum diunggah, menyatukan pembacaan partner antar badan usaha untuk bonus tim, dan menambah 11 uji unit logika Bab 5–6 & Arky (`src/rival/c3Logic.test.js`).
- **Berkas yang disentuh**:
  - `src/rival/duelPuncak.js`, `src/rival/arky.js`, `src/rival/c3Logic.js`, `src/rival/c3Logic.test.js`
  - `src/rival/arenas.js`, `src/rival/dialog.js`, `src/rival/main.js`, `src/rival/rival.css`, `src/rival/scenes.js`, `src/rival/state.js`, `src/rival/view.js`
  - `src/layout/layout.css`, `src/layout/dialog.js`, `src/layout/panel.js`, `src/layout/lobby.js`, `src/hero/assets.js`, `src/hero/select.js`
  - `public/engine/game_v35_chars.js`, `public/engine/game_v35_misc.js`, `CHANGELOG.md`
- **Perlu dicek pemilik**:
  - Uji di pratinjau: cek `?parity` (seluruh 43 baris ✅), buka Ponsel → **Rival**, lihat menu **Relasi** sebelum dan sesudah Rival direkrut, serta pastikan **Mulai baru** dan **Lanjutkan** save lama (`taxpro_story_v2`) berjalan mulus tanpa error di konsol.
  - Opsional (Paket B): unggah berkas potret Arky (`public/art/portraits/arky/*.png`) bila ingin menggantikan potret SVG bawaan di modal profil & dialog.
  - Catatan: folder ini belum terhubung ke repositori Git (`.git` tidak tersedia di ruang kerja ini), jadi **Commit & Push** dengan pesan `AIS-C3: Bab 5-6 Duel Puncak, Rekrut Rival, dan Arky Ristiandicta` perlu dilakukan melalui tab GitHub AI Studio atau dari mesin lokalmu.

## AIS-C2 — Arena Rivalitas Bab 4 & Konsultan Muda Terbaik (2026-12-04)
- **Apa yang berubah**:
  - **Ujian Bersama (mulai Bab 2)**: saat pemain mengikuti ujian sertifikasi/profesi (`takeExam`, `certExam`, `takeExamV2`), rival seangkatan ikut ujian yang sama bila belum memiliki lisensinya; hasil ujian menampilkan perbandingan nilai & peringkat angkatan, mencatat rekor duel utama, dan memperbarui sertifikat serta kabar rival bila lulus (skor ≥ 60).
  - **Tender Klien Besar (Bab 4, ±3 minggu sekali)**: kartu undangan tender (tenggat 3 hari) muncul di bagian atas inbox kantor & menu Proyek saat pemain memiliki firma sendiri atau pangkat ≥ 3; berisi adegan pembuka rival, 3 soal topik klien, dan 1 pilihan strategi proposal (`KAR`/`KOM`/`NET`). Menang memberi fee kontrak 3× + reputasi; kalah memindahkan klien ke firma rival dan menaikkan skor firma rival tanpa memotong uang pemain.
  - **Kompetisi Peradilan Semu Nasional (Bulan 9, mulai Bab 3)**: undangan tahunan muncul di inbox dan memakai modul sidang yang ada dengan rival tampil sebagai kuasa pihak lawan (`<Nama Rival> (Kuasa Lawan)` beserta potretnya); menang membuka trofi **Juara Peradilan Semu** dan reputasi +18 tanpa penalti uang atau tugas PK nyasar.
  - **Berebut Karakter Penting (mulai Bab 3, relasi Rare+)**: 35% peluang saat pertama kali menemui tokoh penting baru bahwa rival ikut mendekati; afinitas terkunci di angka maksimal 20 hingga pemain memenangkan tantangan **Pembuktian** (2 soal topik keahlian tokoh tersebut; gagal hari ini bisa dicoba lagi besok).
  - **Investasi, Simulasi & Penghargaan Akhir Tahun**: menu **Simulasi** menambah mode **Tantangan Rival** (10 soal melawan skor target rival; tercatat sebagai duel ringan & memberi XP tanpa memengaruhi uang asli maupun syarat Bab 5); akhir tahun menampilkan modal **Konsultan Muda Terbaik** lengkap dengan perbandingan skor 4 pilar (reputasi, sertifikasi, pendapatan tahunan, duel tahunan) dan persentase return portofolio investasi tahunan.
  - **Jadwal, Pengaman & 4 Trofi Baru**: maksimal 1 bentrok besar per minggu (Tender atau Peradilan Semu), kalah tidak pernah memotong uang pemain, save lama AIS-C1 otomatis bermigrasi mulus, serta 4 trofi baru ditambahkan (**Duel Pertama**, **10 Kemenangan Duel**, **Juara Peradilan Semu**, dan **Konsultan Muda Terbaik**).
- **Berkas yang disentuh**:
  - `src/rival/arenaLogic.js`, `src/rival/arenaLogic.test.js`, `src/rival/arenas.js`
  - `src/rival/dialog.js`, `src/rival/scenes.js`, `src/rival/view.js`, `src/rival/rival.css`, `src/rival/main.js`
  - `CHANGELOG.md`
- **Perlu dicek pemilik**:
  - Uji alur di pratinjau: ikuti ujian sertifikasi (Bab ≥ 2), ikuti **Tender Klien Besar** di kantor/Proyek (Bab 4), **Peradilan Semu Nasional** (Bulan 9), tantangan **Pembuktian** di Relasi, **Tantangan Rival** di Simulasi, dan penghargaan akhir tahun **Konsultan Muda Terbaik**.
  - Pastikan Ponsel → **Rival** menampilkan rekap arena baru dengan rapi di desktop dan ponsel landscape (`844×390`), Lanjutkan save lama (`taxpro_story_v2`) berjalan, serta `?parity` seluruh 43 baris ✅.

## AIS-C1 — Rivalitas Satya × Aruna: Fondasi Data, Bab 1–3 & Aplikasi Ponsel Rival (2026-12-03)
- **Apa yang berubah**:
  - **Data & Pertumbuhan Harian Rival (`S.rival`)**: otomatis menetapkan lawan dari tokoh yang tidak dipilih (pemain Satya → Rival Aruna; pemain Aruna → Rival Satya), menjaga pertumbuhan kekuatan rival dalam pita seimbang di Bab 1–5, meraih sertifikasi bertahap, serta memigrasikan save lama tanpa `S.rival` secara otomatis.
  - **Dialog Potret Rival & Adegan Bab 1–3**: `say()` menampilkan potret resmi Rival di folder `public/art/portraits/` serta adegan pertemuan awal (Bab 1), rivalitas satu atap + duel Jumat mingguan (Bab 2), dan berpisah membangun firma pesaing (Bab 3).
  - **Aplikasi "Rival" di Ponsel Karier**: menambah aplikasi **Rival** lengkap dengan perbandingan profil & 7 statistik, peta progres Bab 1–6, tab **Pesan**, **Kabar & Jejak**, serta **Duel**.
- **Berkas yang disentuh**:
  - `src/rival/state.js`, `src/rival/state.test.js`, `src/rival/dialog.js`, `src/rival/scenes.js`, `src/rival/view.js`, `src/rival/rival.css`, `src/rival/main.js`
  - `src/layout/icons.js`, `src/layout/phoneLogic.js`, `src/layout/phone.js`, `index.html`, `CHANGELOG.md`
- **Perlu dicek pemilik**:
  - Buka Ponsel Karier → **Rival** untuk memeriksa perbandingan statistik, pesan rival, dan `?parity` 43/43 ✅.

## AIS-A0c — Nama Baru "本懐 Phantasy: The Financial Pathways" & Kemunculan Logo Dramatis (2026-12-01)
- **Apa yang berubah**:
  - **Nama baru resmi**: memperbarui judul permainan menjadi **"本懐 Phantasy: The Financial Pathways"** di konfigurasi intro, judul tab browser, layar Peringatan, modal **Kredit** & **Pengumuman**, layar judul mesin cadangan, contoh kalimat suara, dan baris versi; kata transliterasi Latin lama tidak digunakan lagi sementara nama trofi **Legenda 本懐**, **Modul Praktik 本懐**, serta kode `FP-ID` dan `FP-xxxx` tetap utuh.
  - **Prioritas aset logo & video merek opsional**: menggunakan `art/brand/logo-wordmark.svg` sebagai logo vektor utama sekaligus mendukung urutan aset opsional (`logo-emblem.png` + `logo-text.png` → `logo-title.png`/`.webp` → `logo-wordmark.svg` → teks HTML cadangan) serta klip video opsional `video/brand/logo-muncul.mp4` dengan cadangan penuh agar game tetap berjalan offline meski berkas belum diunggah.
  - **Kemunculan logo dramatis (`#ll-f3` → `#ll-f4`)**: pada kunjungan pertama, layar gelap membelah kilatan garis emas horizontal ke kiri-kanan disertai percikan bara warna emas-jingga-magenta-ungu, membentuk logo secara bertahap dengan sapuan kilap, gelombang kejut tipis, fajar kota Jakarta yang naik perlahan, lalu logo meluncur mulus (FLIP) ke pojok kiri atas Layar Mulai.
  - **Mode ringkas, lewati, & aksesibilitas**: kunjungan ulang di sesi yang sama memakai versi singkat (~1,2 detik), mengetuk layar `#ll-f3` langsung menyelesaikan kemunculan logo, dan mode `prefers-reduced-motion` menampilkan pudar tenang tanpa kilatan maupun partikel; perbaikan performa di latar kota dan jalur karier memastikan animasi berjalan halus pada desktop maupun ponsel `844×390`.
- **Berkas yang disentuh**:
  - `index.html`, `public/data/news.json`
  - `src/intro/config.js`, `src/intro/logo.js`, `src/intro/logic.js`, `src/intro/logic.test.js`, `src/intro/modals.js`, `src/intro/screens.js`, `src/intro/skyline.js`, `src/intro/styles.css`
  - `public/engine/game_v40_core.js`, `public/engine/game_v50_ui.js`, `public/engine/game_v50_mobile.js`, `public/engine/game_ui.js`
  - `CHANGELOG.md`
- **Perlu dicek pemilik**:
  - Buka pratinjau dengan `?intro=reset` untuk menyaksikan urutan lengkap kemunculan logo hingga Layar Mulai, lalu cek menu **Pengumuman** dan **Kredit**, muat ulang halaman (versi singkat), serta uji tampilan ponsel (`844×390`).
  - Uji `Mulai baru`, `Lanjutkan` (save `taxpro_story_v2`), dan buka `?parity` (pastikan semua 43 baris ✅), lalu lakukan **Commit & Push** ke GitHub melalui tab GitHub AI Studio dengan pesan: `AIS-A0c: nama baru + logo dramatis`.

## AIS-A1r — Perbaikan Review Tata Letak Landscape, Hapus Avatar Lama & Rapikan Pilih Protagonis (2026-11-29)
- **Apa yang berubah**:
  - **Pintasan keyboard di Lobby (`P` / `Tab` / `Esc`)**: memastikan kelas tata letak halaman tidak tertinggal di layar Lobby agar tombol `P` atau `Tab` selalu bisa membuka/menutup Ponsel Karier, dan tombol `Esc` menutup sub-halaman kembali ke menu sebelumnya (atau menutup Ponsel di Lobby).
  - **Kembali dari aplikasi Ponsel tanpa animasi jalan pulang**: saat menekan **Kembali (`‹`)** dari menu/aplikasi Ponsel ke Lobby, ruangan interior dan potret tokoh utama langsung tampil tanpa mengulang animasi berjalan pulang dari luar rumah; animasi pulang hanya berjalan saat benar-benar berganti fase atau pulang kerja/kegiatan malam.
  - **Layar soal tugas & kuis konsultasi lebih lapang**: soal bertipe pilihan ganda tugas (seperti **Konsultasi**) kini memakai tata letak kuis landscape penuh dengan kartu soal di atas (tepat di bawah HUD, tanpa menimpa HUD di layar desktop maupun ponsel `844×390`), tokoh klien & pemain tetap terlihat di tengah, jawaban tersusun rapi di bawah bersama baris kalkulator + tombol **Petunjuk**, serta hasil jawaban (`verdict`) dan tombol **🚩 Laporkan soal ini** tampil dalam lembar bawah khusus yang bersih.
  - **Ponsel Karier 4 kolom & ganti nama pemain**: grid aplikasi Ponsel pada layar normal/ponsel landscape (`844×390`) kini memakai **4 kolom** (otomatis turun ke **3 kolom** bila lebar ponsel `< 300 px` seperti `640×360`) agar seluruh 14 aplikasi terlihat langsung tanpa terpotong di atas dock; bilah HUD ikut memudar rapi saat Ponsel dibuka dan tombol Pengaturan (`⚙️`) tetap terjaga saat HUD diperbarui; nama pemain dapat diganti kapan saja lewat ikon pensil di kartu profil Ponsel maupun lewat baris **Nama pemain** di Pengaturan dalam game.
  - **Hapus kustomisasi avatar lama & rapikan Pilih Protagonis**: menghapus tombol **"Kustomisasi avatar lama"**, pilihan **"Tampilan tokohmu"** di Pengaturan, serta pembuat avatar lama (diarahkan otomatis ke pilihan **Satya** / **Aruna** atau cadangan aman bila membuka `?autostart=1` tanpa simpanan), sementara data simpanan lama `'taxpro_story_v2'` beserta tampilan chibi bawaan tetap utuh. Layar **Pilih Protagonis** kini dibuka dengan latar siluet kota fajar kabur yang netral (adegan Satya hanya muncul saat kartu Satya disorot/dipilih, lalu kembali ke kota saat kursor menjauh, dan `Esc` kembali ke Layar Mulai).
- **Berkas yang disentuh**:
  - `src/hero/heroes.js`, `src/hero/heroes.test.js`, `src/hero/select.js`, `src/hero/ingame.js`, `src/hero/rename.js`, `src/hero/main.js`, `src/hero/styles.css`
  - `src/intro/modals.js`, `src/intro/main.js`
  - `src/layout/classify.js`, `src/layout/classify.test.js`, `src/layout/panel.js`, `src/layout/hud.js`, `src/layout/lobby.js`, `src/layout/phone.js`, `src/layout/icons.js`, `src/layout/layout.css`
  - `CHANGELOG.md`
- **Perlu dicek pemilik**:
  - Di pratinjau: uji `Mulai baru` (latar kota netral di **Pilih Protagonis**, sorot Satya lalu jauhkan kursor, tidak ada tombol kustomisasi avatar lama), masuk Lobby dan tekan `P` / `Tab` untuk membuka **Ponsel Karier** (cek 4 kolom aplikasi dan fitur ganti nama ikon pensil / menu Pengaturan), buka salah satu aplikasi lalu tekan `Esc` untuk kembali ke Ponsel tanpa animasi jalan pulang, lalu uji tugas **Konsultasi** di desktop dan ukuran ponsel (`844×390`).
  - Uji `?parity` (semua baris ✅) dan Lanjutkan save lama (`taxpro_story_v2`), lalu lakukan **Commit & Push** ke GitHub melalui tab GitHub AI Studio dengan pesan: `AIS-A1r: perbaikan review landscape, hapus avatar lama, & rapikan Pilih Protagonis`.

## AIS-A1b — Lobby Layar Penuh & Ponsel Karier (2026-11-28)
- **Apa yang berubah**:
  - **Lobby layar penuh**: adegan kamar/kantor mengisi seluruh layar. Bila tokoh ikonik aktif dan berkas `key.png` tersedia (seperti Satya), tokoh tampil berdiri besar di kiri-tengah setinggi ~92% layar dengan napas halus sambil menyembunyikan chibi diam; kegiatan kamar (`#actfx40`) dan animasi jalan pulang tetap memakai chibi, dan akun tanpa gambar tokoh (mis. Aruna sebelum diunggah) tetap tampil normal memakai chibi.
  - **Tombol pojok Lobby**: di kanan bawah tampil tombol aksi utama berwarna emas (`Berangkat kerja`, kegiatan malam/akhir pekan, atau pilihan badan usaha) beserta keterangan `fase · tempat kerja`, tombol sekunder berlatar kaca di atasnya (`Tidur`), serta tombol bulat **Ponsel** dengan titik merah saat ada notifikasi atau tawaran quest; di kiri bawah tampil kartu ringkas **Quest aktif** yang membuka menu Quest saat diketuk.
  - **Ponsel Karier**: laci ponsel meluncur mulus di sisi kanan (bingkai emas, layar gradien biru tua, bilah tanggal & fase, ikon sinyal/baterai, serta tombol tutup `✕`). Di dalamnya terdapat **Kartu Profil Karier** (potret wajah, nama, jabatan, ringkasan gelar/izin, `ID FP-xxxx` yang tetap sama untuk satu simpanan, bilah XP & reputasi — mengetuknya membuka Status), grid 3 kolom seluruh aplikasi menu `.hub` (kecuali Status) memakai ikon vektor `@mdi/js` berlatar gradasi warna beserta titik notifikasi, serta dock bawah (**Simpan**, **Pengaturan**, dan **Layar mulai** dengan modal konfirmasi).
  - **Kamera & alur navigasi**: saat Ponsel dibuka, kamera menggeser pemandangan ke kiri sementara latar ruangan sedikit meredup dan kabur agar tokoh tetap tajam (otomatis beralih ke `phone.png` bila berkasnya tersedia, atau memancarkan cahaya layar biru lembut di tangan/wajah). Halaman menu yang dibuka dari dalam Ponsel tampil di atas Ponsel dan tombol **Kembali (`‹`)** mengembalikan pemain ke Ponsel yang tetap terbuka; Ponsel juga bisa dibuka/ditutup lewat tombol `P`/`Tab`, `Esc`, ketuk luar ponsel, dan usapan tepi kanan.
- **Berkas yang disentuh**:
  - `src/layout/lobby.js`, `src/layout/phone.js`, `src/layout/phoneLogic.js`, `src/layout/phoneLogic.test.js`
  - `src/layout/icons.js`, `src/layout/panel.js`, `src/layout/main.js`, `src/layout/layout.css`
  - `src/hero/assets.js`, `src/hero/main.js`
  - `CHANGELOG.md`
- **Perlu dicek pemilik**:
  - Di pratinjau, uji alur `Layar mulai → Lanjutkan → Lobby`, ketuk **Ponsel** (`P` atau tombol bulat kanan bawah), buka salah satu menu dari Ponsel lalu tekan **Kembali (`‹`)** untuk memastikan Ponsel tetap terbuka, lalu uji kartu **Quest aktif**, **Pengaturan**, **Simpan**, **Layar mulai**, dan fase malam (`Tidur` di atas kegiatan malam).
  - Buka game dengan `?parity` untuk memastikan seluruh baris tetap ✅, serta lakukan **Commit & Push** ke GitHub dengan pesan: `AIS-A1b: lobby layar penuh dan ponsel karier`.

## AIS-A1a — Tata Letak Landscape Layar Penuh & Perbaikan HTTP 429 (2026-11-28)
- **Apa yang berubah**:
  - **Tampilan landscape layar penuh (`100dvw × 100dvh`)**: melepas batas kolom potret `460 px` agar pemandangan panggung selalu memenuhi layar di ponsel landscape, tablet, dan desktop, sambil menjaga semua tombol dan logika mesin tetap utuh tanpa menulis ulang fungsi mesin.
  - **HUD pojok, dialog VN, dan pengelompokan layar otomatis**: memindahkan HUD ke pojok atas (kartu profil + chip status prioritas + menu status tambahan + lonceng & pengaturan), menata ulang kotak dialog `#dlg` di bagian bawah lengkap dengan tombol **Lewati** dan laci **Riwayat dialog**, menambahkan tajuk halaman lengket (`‹` Kembali + judul + saldo), serta menyesuaikan tampilan lembar bawah, mode lebar (battle, sidang, perpustakaan, pembaca UU, pasar), mode kuis kisi 2×2, dan pengingat putar layar saat potret sempit.
  - **Perbaikan muat `HTTP 429` & polesan A1a**: membatasi antrean unduhan paralel dan menambahkan pengulangan jeda (backoff) di `public/boot.js` (`// AIS-A1a: batasi paralelisme & retry HTTP 429`) serta pada pengecekan aset opsional agar pratinjau tidak gagal memuat file mesin, memperbaiki posisi `#toast` di bawah HUD, menjaga kejernihan pratinjau saat buat karakter baru, mencegah animasi pudar awal pada halaman baru dibuka, serta memperbarui avatar HUD secara otomatis setelah wajah siap diproses.
- **Berkas yang disentuh**:
  - `src/layout/main.js`, `src/layout/layout.css`, `src/layout/hud.js`, `src/layout/dialog.js`, `src/layout/panel.js`, `src/layout/classify.js`, `src/layout/classify.test.js`, `src/layout/icons.js`, `src/layout/portraitGuard.js`, `src/layout/phone.js`
  - `src/hero/assets.js`, `src/intro/logo.js`, `src/intro/skyline.js`, `src/art/chroma.js`
  - `public/boot.js`
  - `index.html`, `CHANGELOG.md`
- **Perlu dicek pemilik**:
  - Muat ulang pratinjau dan pastikan seluruh file mesin & paket termuat mulus tanpa error `HTTP 429`, cek kenyamanan baca pada `640×360`, `844×390`, `1280×720`, dan skala teks 130%, serta pastikan `?parity` menampilkan semua ✅.

## AIS-B5b — Transisi Video Tokoh Utama yang Mulus (2026-11-27)
- **Apa yang berubah**:
  - **Pramuat video aksi**: saat layar mulai menampilkan tokoh dalam mode video atau adegan, video aksi (`<id>-lanjut.mp4`) langsung dibuat dan dimuat di latar transparan tepat di atas video/adegan diam (berhenti di frame awal), lalu dipakai ulang saat diketuk tanpa membuat elemen video baru atau jeda layar hitam.
  - **Sambungan ketuk ke video aksi yang mulus**: UI layar mulai langsung memudar keluar (`0,3 dtk`), video aksi menunggu frame pertama benar-benar tampil lalu melakukan crossfade `0,25 dtk` di atas video diam yang masih berputar. Pada jaringan lambat (`> 600 md`), sapuan cahaya emas tipis (`0,4 dtk`) muncul di atas video diam sambil menunggu hingga maksimal `2,5 dtk`, lalu otomatis beralih ke animasi kode cadangan bila tetap belum siap.
  - **Kilat putih-emas menutup sebelum video dilepas**: saat sisa video `≤ 0,35 dtk` atau tombol **"Lewati ›"** ditekan, frame terakhir ditahan di bawah kilat putih-emas hingga kilat mencapai penuh (`opacity 1`) sebelum lapisan video dilepas dan game dibuka di baliknya, sehingga layar mulai tidak muncul kembali sesaat.
  - **Loop video diam lebih bersih**: crossfade antar-salinan video diam diperpendek dari `0,6 dtk` menjadi `0,2 dtk` (mulai saat sisa video `≤ 0,2 dtk`) agar tidak menimbulkan bayangan ganda, dan tetap menghormati pengaturan `prefers-reduced-motion` maupun **"Kurangi animasi"** (langsung pudar `0,2 dtk`).
- **Berkas yang disentuh**:
  - `src/hero/startHero.js`
  - `src/hero/continueAnim.js`
  - `src/hero/styles.css`
  - `CHANGELOG.md`
- **Perlu dicek pemilik**:
  - Di Layar Mulai dengan save Satya, amati loop video diam berjalan mulus tanpa bayangan ganda, lalu ketuk **"Ketuk untuk Memulai"** untuk memastikan Satya langsung berbalik tanpa kedipan hitam dan diakhiri kilat putih-emas yang langsung membuka lobi game.
  - Uji tombol **"Lewati ›"** di pojok kanan bawah saat video aksi berjalan, serta uji ulang bersama opsi **"Kurangi animasi"** di Pengaturan.
  - Lakukan **Commit & Push** ke GitHub melalui tab GitHub AI Studio dengan pesan: `AIS-B5b: transisi video mulus`.

## Claude — Review AIS-B5 + video Satya + prompt B5b (2026-11-27)
- **Hasil review AIS-B5: lulus.**
  - Berjalan dengan benar: layar pilih tokoh, Satya berpose di layar mulai (mode video), animasi Lanjutkan, 14 uji otomatis, parity, dan Lanjutkan save lama.
  - Masih kasar:
    · video aksi baru dimuat saat diketuk dan berlatar hitam;
    · layar mulai sempat muncul lagi sesaat sebelum kilat di akhir video aksi;
    · crossfade loop 0,6 dtk menimbulkan bayangan ganda.
    Perbaikannya ada di `docs/paket-b/PROMPT_B5b_transisi_video.md`.
- **Video Satya**: kamera dibuat diam dan loop mulus; frame awal video aksi disamakan dengan bingkai video diam.
- **Prompt video**: kini dibuat di Flow (Frames to Video, gambar pertama/terakhir), dengan langkah "Scene akhir" dan tanpa nama tokoh, karena nama "Satya" ditolak filter "prominent people".

## AIS-B5 — Protagonis Ikonik (Satya & Aruna) + Perbaikan A0b (2026-11-27)
- **Apa yang berubah**:
  - Menambahkan dua tokoh utama ikonik: **Satya** (Sang Penjaga Neraca) dan **Aruna** (Sang Fajar, siap varian berhijab opsional) beserta modul bersama penghapus latar polos `src/art/chroma.js` (kunci warna selisih agar dasi emas tetap utuh, pembersih bercak kecil di pojok seperti tanda `✦`, potong otomatis, dan cache `IndexedDB`).
  - Memperbarui layar **Mulai baru** dengan pilihan dua kartu tokoh bergaya RPG anime (sorotan saat dipilih, kutipan berjalan, benda khas pena emas / tablet buku besar, input nama maks. 18 huruf, serta tombol pojok **"Kustomisasi avatar lama"** untuk kembali ke pembuat avatar klasik).
  - Menambahkan tampilan tokoh pilihan di **Layar Mulai** bagi pemain yang sudah punya data simpanan (otomatis memilih video `satya-idle.mp4`, adegan `scene.png`, atau potongan badan `key.png` dengan latar kota lembut), serta animasi **Lanjutkan** (`satya-lanjut.mp4` yang bisa dilewati dengan tombol **"Lewati ›"**, atau animasi kilau & garis cahaya emas bila video belum tersedia).
  - Menghubungkan potret dialog pemain (`neutral`–`blink`–`talk`), foto wajah bulat di layar **Status** (`window.LLHero`), serta tombol **"Tampilan tokohmu"** (`Ilustrasi ikonik` / `Avatar lama`) di Pengaturan layar mulai dan Pengaturan di dalam game (`⚙️`), plus kredit desain karakter. Save lama pria langsung menampilkan Satya di layar mulai; save lama wanita tetap berjalan normal dengan layar mulai standar hingga aset Aruna diunggah.
  - Menyelesaikan 3 perbaikan kecil hasil review A0b: menghilangkan kedipan awal `FINANCIAL PATHWAY` pada logo vektor pembuka, menghubungkan logo raster ke `src/art/chroma.js`, dan memperjelas label titik jalur karier pada layar ponsel `844×390`.
- **Berkas yang disentuh**:
  - `src/art/chroma.js`, `src/art/chroma.test.js`
  - `src/hero/heroes.js`, `src/hero/heroes.test.js`, `src/hero/assets.js`, `src/hero/startHero.js`, `src/hero/continueAnim.js`, `src/hero/select.js`, `src/hero/ingame.js`, `src/hero/styles.css`, `src/hero/main.js`
  - `src/intro/logo.js`, `src/intro/logic.js`, `src/intro/icons.js`, `src/intro/modals.js`, `src/intro/screens.js`, `src/intro/styles.css`
  - `index.html`, `CHANGELOG.md`
- **Perlu dicek pemilik**:
  - Uji alur **Mulai baru** (kartu Satya & Aruna), tombol **"Kustomisasi avatar lama"**, dialog pembuka dengan potret Satya, serta layar **Status** dan menu **Pengaturan** (`Tampilan tokohmu`).
  - Uji kembali ke **Layar Mulai** setelah bermain: video `satya-idle.mp4` dan animasi `satya-lanjut.mp4` berjalan lancar; di `satya/scene.png` dan `satya-idle.mp4` masih terdapat tanda `✦` kecil bawaan gambar di pojok kanan bawah (opsional untuk dipotong di aset sumber, sedangkan `key.png` dan potret dialog sudah otomatis bersih).
  - Aset Aruna (`public/art/hero/aruna/...`, `public/art/portraits/aruna/...`, dan varian `aruna-hijab`) bisa diunggah kapan saja tanpa mengubah kode.
  - Lakukan **Commit & Push** ke GitHub melalui tab GitHub AI Studio dengan pesan: `AIS-B5: protagonis ikonik`.

## Claude — Aset Satya dirapikan + prompt B5 diperbarui (2026-11-27)
- **Apa yang berubah**:
  - `key.png` dan 7 potret Satya kini PNG transparan. Latar hijau aslinya kusam dan bergradasi; kunci warna biasa membuat dasi emas ikut tembus. Tanda ✦ Gemini di pojok tidak ikut karena berada di luar badan tokoh.
  - `scene.png`: kotak biru di langit kiri atas dihilangkan dengan menyamakan warnanya ke langit sekitar.
  - Video dipindah dari `public/video/` ke `public/video/hero/`:
    - `satya-idle.mp4` dipotong 0,6 dtk awal (kotak biru), lalu dibuat loop mulus 8,4 dtk tanpa suara;
    - `satya-lanjut.mp4` dipersingkat menjadi 6,5 dtk tanpa suara.
  - Prompt B5 diperbarui:
    - modul bersama `src/art/chroma.js` (difference keyer + buang gumpalan kecil);
    - aturan lokasi video;
    - 3 perbaikan kecil hasil review A0b.
  - Prompt ekspresi kini selalu dimulai dari `neutral.png`, supaya warna tidak bergeser dari satu ekspresi ke ekspresi berikutnya.
- **Berkas yang disentuh**: `public/art/hero/satya/{key,scene}.png`, `public/art/portraits/satya/*.png`, `public/video/hero/satya-{idle,lanjut}.mp4` (dipindah), `docs/paket-b/{PROMPT_B5_protagonis,PROMPT_B2_ilustrasi,PROMPT_ASET_GEMINI,PROTAGONIS_IKONIK,DESAIN_KARAKTER_IKONIK}.md`, `docs/PANDUAN_LENGKAP.md`, `CHANGELOG.md`.
- **Perlu dicek pemilik**: di AI Studio lakukan Pull, lalu tempel prompt B5.

## AIS-A0b — Judul Baru "本懐: Financial Pathway" & Perbaikan Layar Kecil (2026-11-27)
- **Apa yang berubah**:
  - Mengganti judul dan logo di urutan pembuka serta layar mulai menjadi **本懐: Financial Pathway** (`FP-ID`), menggunakan `logo-title.svg` dan favicon `emblem-title.svg` (berkas logo lama tetap di repositori namun tidak dipakai lagi), serta menambahkan arti judul `本懐 (ほんかい)` di menu Kredit dan catatan rilis di menu Pengumuman.
  - Membuat pemilih logo terpadu (`src/intro/logo.js`) yang mendukung animasi vektor SVG penuh (segi enam, jejak cahaya bertahap, letupan bintang, sapuan kuas kanji 本 lalu 懐, serta kilau logam) dan siap otomatis memakai berkas gambar raster opsional (`public/art/brand/logo-title.webp` / `.png`) dengan penghapusan latar hijau/biru/magenta polos di browser.
  - Meningkatkan keterbacaan di ponsel landscape (seperti `844×390`): ukuran huruf minimum terjaga (peringatan, menu kanan, pil data, versi, dan modal), area sentuh tombol ≥ 44 px, kurva "Jalan Para Ahli" beserta kelima titik karier dinaikkan agar `MANAJER` tidak tertutup pil simpanan, label versi `FP-ID` dipindahkan ke pojok kanan bawah dengan latar gelap halus agar jelas terbaca, dan siluet Monas digeser menjauh dari menara `HOLDING`.
- **Berkas yang disentuh**:
  - `src/intro/logo.js` (modul baru pemilih & pengolah logo raster/SVG serta animasinya)
  - `src/intro/config.js`, `src/intro/logic.js`, `src/intro/logic.test.js`, `src/intro/screens.js`, `src/intro/modals.js`, `src/intro/skyline.js`, `src/intro/styles.css`
  - `public/data/news.json`
  - `index.html`
  - `CHANGELOG.md`
- **Perlu dicek pemilik**:
  - Buka pratinjau dengan `?intro=reset` di desktop dan ponsel landscape (`844×390`), lalu cek animasi logo baru, menu Kredit/Pengumuman, posisi Monas, serta tombol "Ketuk untuk Memulai".
  - Bila ingin memakai logo gambar buatan Gemini, unggah sebagai `public/art/brand/logo-title.webp` atau `logo-title.png`; bila belum ada, game otomatis memakai versi vektor `logo-title.svg`.

## AIS-A0 — Urutan Pembuka & Layar Mulai (2026-11-27)
- **Apa yang berubah**: Menambahkan urutan pembuka sinematik di atas game (logo studio BYONDS → layar peringatan → animasi logo Ledger & Legacy dengan transisi FLIP → layar mulai cakrawala Jakarta menjelang fajar dengan jalur cahaya "Jalan Para Ahli", dokumen melayang, menu kanan, pil data simpanan, dan pita "Ketuk untuk Memulai"). Seluruh efek suara pembuka dibuat prosedural dengan Web Audio.
- **Berkas yang disentuh**:
  - `src/intro/*` (modul baru urutan pembuka & layar mulai: `config.js`, `logic.js`, `logic.test.js`, `prefs.js`, `audio.js`, `icons.js`, `styles.css`, `modals.js`, `skyline.js`, `screens.js`, `main.js`)
  - `public/data/news.json` (catatan rilis untuk menu Pengumuman)
  - `index.html` (menambahkan favicon `emblem.svg`, `#ll-intro`, dan skrip modul `/src/intro/main.js`)
  - `package.json` (menambahkan `@fontsource/inter`, `@mdi/js`, `three`)
  - `CHANGELOG.md`
- **Perlu dicek pemilik**:
  - Pastikan semua teks peringatan, kredit, dan ringkasan cara bermain sudah sesuai keinginan.
  - Uji tampilan di ponsel Android atau iPhone secara langsung (landscape & portrait) serta uji efek suara setelah ketukan pertama.

## AIS-L0 — Impor & Konfigurasi AI Studio (2026-11-26)
- **Apa yang berubah**: Menyesuaikan proyek agar berjalan di Google AI Studio dengan `npm` dan Vite pada port `3000` (`0.0.0.0`), serta mengizinkan host pratinjau di `vite.config.js`.
- **Berkas yang disentuh**:
  - `package.json`
  - `vite.config.js`
  - Menghapus `bun.lock`
- **Perlu dicek pemilik**: Tidak ada; mesin game dan parity tetap 100% utuh.
