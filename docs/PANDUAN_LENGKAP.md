# 本懐 Phantasy: The Financial Pathways v6.0.3 — Panduan lengkap GitHub → AI Studio → review Claude (Paket U, A & B)

Satu berkas berisi langkah kerja dan semua prompt yang belum dijalankan. Berkas yang sama juga tersedia terpisah di folder docs/; prompt yang sudah selesai ada di docs/arsip/.

## Langkah kerja — GitHub → AI Studio → review Claude

Untuk pemilik proyek yang bukan programmer. Kamu menempel prompt, mencoba game di pratinjau, dan membuat aset di Gemini/Flow. Kode dikerjakan agen AI Studio; Claude mereview hasilnya lewat GitHub.

**Biaya:** tidak perlu API key. Agen AI Studio (Build) termasuk langganan Google AI-mu, dan game tidak memanggil AI saat dimainkan. Aset dibuat dengan kuota aplikasi Gemini dan kredit Flow (Google AI Pro).

### Status (12 Des 2026)

**Sudah selesai:** L0 · A0 · A0b · B5 · A1a + A1b · A1r · A1c · A0c · B5b · C1 · C2 · C3 · C3r · **A0d · U0 · U1 · B2 · U2 · U3 · U4** (tujuh terakhir dikerjakan Claude langsung di GitHub saat kuota AI Studio habis; cukup Pull). A3 sudah tergabung di U2.

Prompt yang sudah selesai dipindah ke `docs/arsip/`. Isinya hanya catatan; jangan ditempel lagi.

### Urutan berikutnya

Ikuti dari atas ke bawah. Satu prompt sekali jalan.

| No | Langkah | Berkas prompt |
|---|---|---|
| 1 | ✅ **A0d** — peringatan setiap kali game dibuka, tanpa lompatan gambar sebelum video | `docs/paket-a/PROMPT_A0d_perbaikan_pembuka.md` |
| 2 | ✅ **U0** — fondasi sistem desain: huruf, warna, tombol, panel, ikon pengganti emoji | `docs/paket-u/PROMPT_U0_fondasi_desain.md` |
| 3 | ✅ **U1** — bar status, lobby, Ponsel Karier, navigasi | `docs/paket-u/PROMPT_U1_bingkai_dan_navigasi.md` |
| 4 | ✅ **B2** — pasang potret & latar; gambar baru terpakai otomatis, cek di `?artcheck` | `docs/paket-b/PROMPT_B2_ilustrasi.md` |
| 5 | ✅ **U2** — panggung cerita: latar, tokoh, kotak dialog (menggabungkan A3) | `docs/paket-u/PROMPT_U2_panggung_cerita.md` |
| 6 | ✅ **U3** — layar permainan inti: kerja, kuis, sidang, versus, imbalan | `docs/paket-u/PROMPT_U3_layar_permainan_inti.md` |
| 7 | ✅ **U4** — layar sistem & koleksi (menggabungkan A6b; A6a ditunda) | `docs/paket-u/PROMPT_U4_layar_sistem_dan_koleksi.md` |
| 8 | **A4** — suara dialog dari perangkat | `docs/paket-a/PROMPT_A4_suara.md` |
| 9 | **U5** — poles akhir (menggantikan A5) | `docs/paket-u/PROMPT_U5_poles_akhir.md` |
| 10 | **B6 · B3 · B4** — hanya bila asetnya sudah dibuat | `docs/paket-b/PROMPT_B6_…`, `PROMPT_B3_…`, `PROMPT_B4_…` |
| 11 | **Z** — APK Android | `docs/ai-studio/PROMPT_Z_apk.md` |

Setiap selesai satu baris:
1. Tekan **Pull** dulu di tab GitHub AI Studio (Claude sering menambah berkas di GitHub), lalu **Push changes**.
2. Minta review Claude sebelum lanjut (lihat `docs/REVIEW_DENGAN_CLAUDE.md`).

Penjelasan Paket U (rombak total tampilan): `docs/paket-u/README.md`.

### Hasil yang kamu lihat

| Kode | Hasil |
|---|---|
| A0d | Layar peringatan tampil setiap kali game dibuka; video tokoh diawali poster yang sama persis dengan bingkai pertamanya, jadi tidak ada gambar terpotong yang melompat |
| U0 | Seluruh game berganti wajah: huruf tegas, warna dan panel baru, ikon pengganti emoji |
| U1 | Bar status, lobby, Ponsel Karier, dan navigasi bergaya game premium |
| B2 | Potret tokoh lain dan latar dari Gemini terpasang otomatis begitu diunggah |
| U2 | Latar SVG diganti gambar atau latar sinematik; tokoh tampil sebagai potret anime yang bernapas, berkedip, dan berganti pose; kotak dialog baru |
| U3 | Kerja harian, kuis & ujian, sidang dengan cut-in, layar versus Rival, layar imbalan |
| U4 | Perlengkapan, toko, relasi, trofi sebagai dasbor & galeri kartu |
| A4 | Dialog dibacakan suara Bahasa Indonesia dari HP/laptop (bisa dimatikan) |
| U5 | Satu bahasa gerak, suara & getar; sisa tampilan lama dibersihkan |
| B6 | Kartu ala gacha untuk tokoh + animasi saat merekrut |
| B3 · B4 | Musik latar per suasana; film pembuka di antara logo game dan layar mulai |
| Z | Game menjadi aplikasi Android landscape yang berjalan offline |

### Aset (di luar AI Studio)

Dikerjakan kapan saja, di samping urutan di atas:
- **Buat aset**: halaman **Jalur Cepat — 本懐 Phantasy** (tab Protagonis, Karakter, Logo), atau `docs/paket-b/PROMPT_ASET_GEMINI.md`, `PROTAGONIS_IKONIK.md`, `DESAIN_KARAKTER_IKONIK.md`, `PROMPT_LOGO_JUDUL.md`. Aturan ekspresi tokoh: `docs/desain/EKSPRESI.md`.
- **Unggah**: ikuti `docs/paket-b/UNGGAH_KE_GITHUB.md`. Semua aset masuk ke dalam folder `public/`; berkas di luar `public/` tidak dibaca game.
- **Pasang**: gambar Satya & Aruna, potret tokoh lain, latar, dan kartu langsung dipakai game begitu diunggah ke folder yang benar lalu di-Pull (B5 dan B2 sudah terpasang; cek hasilnya di `?artcheck`). Musik lewat B3, film pembuka lewat B4.

Rancangan cerita Rival: `docs/desain/RIVALITAS.md`.

### Akhir — APK

1. Unggah 68 PDF dari paket offline v6.0 (folder `aturan/`) ke `public/aturan/` di repo (bertahap, maks. 100 berkas sekali). Dokumen UN tidak diunggah (hak cipta UN).
2. Tempel `docs/ai-studio/PROMPT_Z_apk.md`.
3. Setelah workflow hijau: tab **Actions** → run terakhir → unduh **app-debug.apk** → pasang di ponsel.

### Bila proyek AI Studio harus dibuat ulang

Tanya Claude dulu. Garis besarnya:
1. **aistudio.google.com → Build** → ikon gerigi (Advanced settings): model default, framework **React**, tempel `docs/ai-studio/SYSTEM_INSTRUCTIONS.md` ke **System instructions**. AI Chips: **hanya "Create a game"**; chip lain memasang panggilan AI berbayar di dalam game.
2. Kotak prompt → ikon **+** → **Import from GitHub** → `ledger-legacy` (cabang `main`).
3. Tempel `docs/ai-studio/PROMPT_L0_impor.md`, tunggu selesai, cek `?parity` (43 baris ✅).
4. Jangan pakai **Force push**: isi GitHub (termasuk aset dan perubahan Claude) akan tertimpa.

### Kalau ada masalah

- Pratinjau putih/error: tempel ke AI Studio "Pratinjau error, perbaiki tanpa mengubah isi game; laporkan penyebabnya."
- Parity ada ❌: tempel "Parity menunjukkan ❌ pada <baris>. Kembalikan isinya; jangan mengurangi isi."
- Tab GitHub menulis "There are changes in both Google AI Studio and GitHub" dan tombol Push abu-abu: ada commit baru di GitHub (dari Claude atau unggahanmu) sejak Pull terakhir. Tekan **Step 1 Pull** dulu, lalu **Step 2 Push**. Bila muncul peringatan bahwa perubahan di AI Studio akan ditimpa, batalkan dan kirim tangkapan layar ke Claude. Jangan pakai Force push.
- Ragu: minta review Claude dan kirim tangkapan layar.


## Minta Claude mereview hasil AI Studio

Setiap tugas AI Studio (A0d, U0–U5, A4, B2–B6, Z) diakhiri agen AI Studio dengan commit & push ke GitHub. Setelah itu:

1. Pastikan di github.com repo `ledger-legacy` sudah ada commit baru berawalan `AIS-` (mis. "AIS-A1: landscape") dan CHANGELOG.md bertambah.
2. Di percakapan Claude, tulis misalnya:
   > Tolong review repo KyraAltair-X/ledger-legacy setelah AIS-A1.
3. Sekali saja: (a) buka **claude.ai/customize/connectors** → **GitHub** → **Connect** → setujui di GitHub (bila GitHub tidak tercantum, buka **claude.ai/code** dan ikuti ajakan "connect GitHub"); (b) pasang aplikasi **Claude** di GitHub: **github.com/apps/claude/installations/new** → akun KyraAltair-X → **Only select repositories** → `ledger-legacy` → **Install**. Setelah itu setiap permintaan review cukup disetujui saat jendela izinnya muncul.
4. Bila akses tidak bisa diberikan: di github.com buka repo → tombol hijau **Code → Download ZIP**, lalu unggah ZIP itu ke percakapan Claude.

Yang dicek Claude:
- isi tidak berkurang (angka parity), save lama tetap jalan, tidak ada panggilan AI/API yang menyelinap;
- kualitas hasil tugas itu (tampilan, animasi, suara, musik) dan bug yang terlihat dari kode;
- saran perbaikan dalam bentuk prompt siap-tempel untuk AI Studio.

Opsional tapi membantu: kirim juga tangkapan layar pratinjau (mis. layar yang terasa aneh) dan isi tabel `?parity`.


## System Instructions — tempel ke kolom System Instructions di AI Studio (Build → Settings)

Salin semua teks di dalam blok di bawah.

```
PERAN
Kamu adalah lead game developer + UI/UX designer + technical artist untuk "本懐: Financial Pathway" (v6.0.3; 本懐 dibaca ほんかい, selalu ditulis dengan kanji; dulu bernama "Ledger & Legacy"), game edukasi karier profesi keuangan & perpajakan Indonesia bergaya visual novel anime. Semua teks di dalam game berbahasa Indonesia. Pemilik proyek adalah konsultan pajak, bukan programmer: jelaskan hasil kerjamu dengan bahasa sederhana.

SUMBER KEBENARAN
- Game SUDAH JADI dan bisa dimainkan. Mesinnya ada di public/engine/*.js (art.js + 40 berkas game_*.js) dan isinya di public/data/packs/*.json. public/boot.js memuat semuanya.
- Tugasmu MENINGKATKAN game ini lewat dua jalur:
  • Paket A (docs/paket-a/): peningkatan tanpa aset baru — tampilan landscape, layar pembuka animasi, potret hidup, suara perangkat, polesan.
  • Paket B (docs/paket-b/): memasang aset buatan pemilik dari aplikasi Gemini — potret & latar (public/art/), musik (public/audio/bgm/), klip video pembuka (public/video/).
- docs/katalog-isi-v6.json dan docs/arsip/ (prompt yang sudah selesai) hanya untuk MEMAHAMI. Jangan membangun ulang fitur dari dokumen itu; fiturnya sudah ada di mesin.

ATURAN WAJIB
1. Jangan mengurangi isi. Jumlah karakter, NPC, quest, fakta, item, sertifikasi, kampus, trofi, dll. tidak boleh turun. Cek dengan membuka game memakai ?parity (atau #parity, atau Ctrl+Shift+P): semua baris harus ✅. Bila ada ❌, perbaiki sebelum menyelesaikan tugas.
2. Jangan mengetik ulang isi (dialog, fakta, nama, angka) ke kode baru. Ambil dari mesin lewat window.__T dan variabel global mesin, atau dari pack JSON.
3. Jangan mengubah urutan ENGINE di public/boot.js, jangan memecah mesin menjadi <script> terpisah, dan jangan mengonversi mesin menjadi ES module/React. Mesin bergantung pada urutan dan pembungkusan fungsi antar-berkas.
4. Kunci save localStorage 'taxpro_story_v2' dan struktur save tidak boleh berubah. Save lama harus tetap bisa "Lanjutkan".
5. Kode BARU ditulis di src/ sebagai ES module (boleh memakai paket npm), dimuat dari index.html dengan <script type="module">. Hubungkan ke mesin lewat event window 'll-engine-ready' dan objek window.__T, atau dengan membungkus fungsi global mesin (pola: const _f=f; f=function(...){...}).
6. Mengubah berkas mesin hanya bila benar-benar perlu, sekecil mungkin, beri komentar "// AIS-xx: alasan".
7. Jangan menghapus menu, fitur, tombol, atau ID/kelas yang dipakai mesin (#app, #stage, #bg, #chars, #title, #dlg, #panel, #fx, #toast, .box, .btn, .char, .mouth, dll.).
8. Teks peraturan, fakta soal, dan angka pajak jangan diubah. Bila menemukan dugaan salah, catat di CHANGELOG.md bagian "Perlu dicek".
9. TANPA AI SAAT BERMAIN: proyek ini tidak punya API key berbayar. Jangan menyalakan AI Chips selain "Create a game", jangan menambah panggilan Gemini API, Imagen, Lyria, Veo, atau layanan AI lain di dalam game. Semua aset (gambar, musik, video) dibuat pemilik di aplikasi Gemini lalu diunggah ke repo. Game harus tetap berjalan offline.
10. Aset Paket B bersifat OPSIONAL: setiap fitur harus tetap berjalan bila berkasnya belum ada (kembali ke SVG/musik bawaan). Jangan pernah membuat game gagal dimuat karena berkas aset tidak ditemukan.
11. Tampilan landscape-first: target 16:9, minimal 640×360, tanpa scroll horizontal dan tanpa teks terpotong pada skala teks 130%. Kualitas setara game gacha AAA, tetapi seluruh aset dan desain ORISINAL — jangan meniru logo, karakter, musik, atau antarmuka game lain. Dunia game adalah Jakarta masa kini yang nyata dengan gaya anime urban kekinian, BUKAN fantasi: efek visual boleh bergaya grafis (potongan diagonal, halftone, foil emas, sapuan cahaya UI), tetapi tanpa sihir, tanpa benda melayang, tanpa senjata.
12. Aksesibilitas: target sentuh ≥ 44 px, kontras teks ≥ 4.5:1, hormati prefers-reduced-motion, semua animasi dan video bisa dilewati, suara bisa dimatikan.
13. Performa: 60 fps di Android kelas menengah; gambar besar dikompres/diperkecil saat dimuat; total memori wajar untuk ponsel.

SETIAP SELESAI TUGAS
- Jalankan game di pratinjau: konsol bebas error, layar judul → Mulai baru → buat karakter → lobby berjalan, dan Lanjutkan save lama berjalan.
- Buka ?parity → semua ✅.
- Tambahkan entri di CHANGELOG.md (kode tugas, apa yang berubah dengan bahasa sederhana, berkas yang disentuh, hal yang perlu dicek pemilik).
- Commit & push ke GitHub dengan pesan "AIS-<kode>: ringkasan" (mis. "AIS-A1: landscape").
- Tutup dengan ringkasan 3–5 kalimat untuk pemilik: apa yang berubah, cara mengeceknya di pratinjau, dan apa yang perlu dia lakukan berikutnya.
- Bila permintaan ambigu, atau tampaknya mengharuskan menghapus/mengurangi isi, TANYA dulu.
```


## Prompt L0 — impor & jalankan apa adanya

Kirim bersama **+ → Import from GitHub** (pilih repo ledger-legacy). Salin teks di dalam blok.

```
Ini game "Ledger & Legacy" v6.0 yang SUDAH JADI (lihat README.md dan System Instructions). Tugas AIS-L0 ini hanya membuatnya berjalan di pratinjau AI Studio — tanpa mengubah isi atau tampilan.

Lakukan:
1. Pastikan proyek berjalan: index.html di akar + folder public/ disajikan di akar situs (Vite: npm run dev). public/boot.js memuat public/data/packs/*.json dan public/engine/*.js. Bila server/template AI Studio butuh penyesuaian (port, skrip dev, konfigurasi), ubah KONFIGURASI saja, bukan mesin.
2. Jangan mengonversi ke React/TypeScript dan jangan memindahkan berkas mesin. Kalau template "create a game" menambahkan berkas React bawaan yang tidak dipakai, singkirkan supaya index.html milik kita yang tampil.
3. Uji: layar judul tampil → "Mulai baru" → buat karakter → lobby → berangkat kerja → kerjakan satu tugas → simpan → muat ulang halaman → "Lanjutkan" berjalan.
4. Buka game dengan ?parity (atau Ctrl+Shift+P) dan laporkan tabelnya. Semua harus ✅ (43 baris; mis. Fakta soal 2923, Karakter Penting 24, Karakter spesial 90, NPC 159, Item 280, Trofi 114).
5. Buat CHANGELOG.md dengan entri "AIS-L0: impor & jalan di AI Studio" lalu commit ke GitHub.

Jangan mengubah tampilan di tugas ini — peningkatan dikerjakan lewat Paket A (docs/paket-a/) dan Paket B (docs/paket-b/). Jangan menyalakan AI Chips selain "Create a game" dan jangan menambah panggilan Gemini API. Laporkan juga daftar error/peringatan konsol bila ada.
```


# PAKET U

## Paket U — Rombak total UI/UX oleh AI Studio

Diminta pemilik, 10 Des 2026: tokoh-tokohnya kini ilustrasi anime, tetapi begitu masuk ke game tampilannya masih seperti "game doodle" vektor peninggalan prototipe. Desain antarmuka diserahkan sepenuhnya kepada agen AI Studio. Prompt di paket ini hanya menetapkan tujuan, arah visual, ciri yang harus hilang, dan batas yang tidak boleh dilanggar. Bentuk akhirnya diputuskan oleh agen.

### Ciri "doodle" yang dihapus

| Ciri | Di mana sekarang | Diganti dengan | Tugas |
|---|---|---|---|
| Huruf membulat M PLUS Rounded 1c, tombol & panel datar, warna pastel acak | seluruh game | sistem desain baru (token, komponen, huruf tegas) | U0 |
| ±1.270 emoji (212 jenis) sebagai ikon | `public/engine/*.js` | satu set ikon @mdi/js | U0 |
| Bar status, lobby, ponsel, navigasi apa adanya | `hud()`, `lobby()`, src/layout | bingkai premium | U1 |
| Ruangan/lokasi SVG datar | `room`, `homeScene`, `courtBG`, `locScene`, `setBg` | gambar latar Nano, atau latar sinematik buatan kode | U2 |
| Tokoh chibi/SVG | `portrait`, `chibi` | potret anime, kartu, atau siluet elegan | U2 |
| Kuis, sidang, kerja seperti formulir | `runQuiz`, modul sidang, `office()` | layar permainan bergaya game | U3 |
| Menu perlengkapan, toko, relasi, trofi berupa daftar | `MENUS.*` | dasbor & galeri kartu | U4 |
| Sisa-sisa, gerak, suara | semua | poles akhir + pemeriksa `?uilint` | U5 |

### Urutan

A1c, C3r, A0d, U0, U1, B2, U2, U3, dan U4 sudah selesai (A0d–U4 dikerjakan Claude langsung di GitHub, 11–12 Des). Lanjutkan dari A4.

| No | Langkah | Catatan |
|---|---|---|
| 1 | ✅ A0d | Peringatan setiap kali + tanpa lompatan gambar sebelum video. |
| 2 | ✅ **U0** | Fondasi desain. Sesudah ini seluruh game sudah berganti wajah. |
| 3 | ✅ **U1** | Bingkai & navigasi. |
| 4 | ✅ B2 | Pasang potret & latar. Gambar baru otomatis terpakai; laporan di `?artcheck`. |
| 5 | ✅ **U2** | Panggung cerita (menggabungkan A3). |
| 6 | ✅ **U3** | Layar permainan inti. |
| 7 | ✅ **U4** | Layar sistem & koleksi (menggabungkan A6b). |
| 8 | A4 | Suara dialog. |
| 9 | **U5** | Poles akhir (menggantikan A5). |

Satu prompt sekali jalan. Setiap selesai: Push, lalu minta Claude mereview (Claude melihat tangkapan layar di `docs/ui/shots/` dan kodenya).

**Status prompt lama:** A3 digabung ke U2 dan sudah terpasang (berkasnya tetap ada sebagai catatan). A5 digantikan U5 dan sudah dihapus. A6b digabung ke U4. **A6a (sosok SVG bukan chibi) ditunda**, karena sosok SVG tetap gambar vektor; tokoh kini tampil sebagai ilustrasi anime.

### Aset yang paling membantu

Kode bisa membuat antarmuka yang rapi, tetapi gambar latar dan potret harus dari Nano. Tanpa gambar, U2 memakai latar sinematik dan siluet palet sebagai pengganti sementara; begitu gambarnya diunggah, gambar itu yang tampil.

1. **Latar lokasi** (16 berkas, prioritas ⭐: kantor, sidang, rapat, lobi, kampus, kafe): `docs/paket-b/PROMPT_ASET_GEMINI.md` bagian 2.
2. **Potret & ekspresi berpose**: Jalur Cepat, tab Karakter; Satya & Aruna di tab Aset masing-masing.
3. **Kartu karakter** (opsional): dipakai galeri relasi U4 dan pengganti potret.


## U0 — Fondasi sistem desain & hapus ciri doodle secara global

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


## U1 — Bingkai game: bar status, lobby, Ponsel Karier, navigasi

Paket U: rombak total UI/UX oleh AI Studio (10 Des 2026). Baca `docs/paket-u/README.md` untuk urutan dan alasannya.

Bar status, lobby, Ponsel Karier, navigasi, notifikasi, pengaturan.

Sebelum menempel: tab **GitHub** → **Pull**.

```
Tugas AIS-U1: rombak bingkai game memakai sistem desain U0: bar status atas, lobby, Ponsel Karier, navigasi antarlayar, notifikasi, dan pengaturan.

ATURAN TETAP PAKET U (berlaku di setiap tugas U0–U5)
- Yang dirombak hanya tampilan dan cara berinteraksi. Aturan main, angka (uang, XP, peluang), teks soal, fakta, dan peraturan TIDAK berubah. Semua fitur yang sudah ada tetap berjalan: urutan pembuka A0–A0d, logo A0c, tokoh utama & video B5/B5b, lobby & Ponsel Karier A1, Rival C1–C3.
- Save 'taxpro_story_v2' dan ?parity tetap utuh; save lama tetap bisa Lanjutkan.
- Tanpa panggilan AI/API saat game dimainkan. Tanpa pustaka UI berat; animasi memakai transform dan opacity.
- Kode baru di src/ui/ (modul ES, membungkus fungsi mesin seperti src/layout, src/hero, dan src/rival). public/engine/ hanya diubah bila benar-benar perlu; catat setiap perubahannya di CHANGELOG.
- Landscape. Uji di 1280×720 dan 844×390. Ukuran teks minimum A0b tetap berlaku (paragraf ≥14 px nyata, label ≥12 px); target sentuh ≥44 px; kontras teks ≥4,5:1; prefers-reduced-motion dan pengaturan "Animasi hemat" mengecilkan animasi besar.
- Jangan meniru tampilan game tertentu; buat bahasa visual sendiri untuk game ini.
- Ikuti sistem desain di docs/ui/README.md dan src/ui/tokens.css (dibuat di U0). Bila menemukan hal yang belum diatur, putuskan sendiri secara konsisten lalu tambahkan ke docs/ui/README.md.

YANG DIBUAT
1. Bar status (#hud, fungsi hud()): tanggal & hari, uang, energi/stamina, reputasi, pangkat sebagai pil sumber daya dengan ikon; angka besar; animasi hitung saat nilai berubah; notifikasi sebagai lencana.
2. Lobby (dari A1/A1c): tokoh utama (video atau gambar) tetap pusat perhatian; tombol menu menjadi tombol kaca bersudut dengan ikon dan label jelas; ringkasan hari ini (jadwal, tugas, kabar Rival) dalam kartu ringkas; jangan menutupi wajah tokoh. Pertahankan kamera ponsel A1c bila sudah ada.
3. Ponsel Karier: rancang ulang sebagai ponsel premium: kisi aplikasi dengan ikon aplikasi yang didesain (ubin bergradasi dengan simbol @mdi/js, bukan emoji), dok bawah, lencana notifikasi, transisi buka/tutup aplikasi, wallpaper yang memakai ilustrasi tokoh. Semua aplikasi yang ada tetap ada, termasuk aplikasi Rival.
4. Navigasi: setiap layar dan menu (#panel) punya kepala halaman yang konsisten (judul, keterangan, tombol kembali), tab bergaris bawah emas, transisi geser/pudar 180–250 ms, gestur geser untuk tab.
5. Toast, konfirmasi, dan modal (#toast, #modal) memakai komponen U0, dengan satu antrean notifikasi supaya tidak bertumpuk.
6. Pengaturan ⚙️ dirapikan per kelompok (Tampilan, Suara, Permainan, Simpanan, Tentang) tanpa mengubah fungsinya.

Uji: lobby pagi/siang/malam, buka-tutup semua aplikasi ponsel, semua menu dari lobby, modal konfirmasi, notifikasi beruntun, di 1280×720 dan 844×390.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md "AIS-U1", tangkapan layar sebelum/sesudah untuk layar yang dirombak di docs/ui/shots/U1/, commit & push "AIS-U1: bingkai & navigasi", lalu ringkasan sederhana untuk pemilik.
```


## U2 — Panggung cerita: latar, tokoh, kotak dialog (termasuk A3)

Paket U: rombak total UI/UX oleh AI Studio (10 Des 2026). Baca `docs/paket-u/README.md` untuk urutan dan alasannya.

Bagian yang paling terlihat "doodle": latar SVG diganti gambar atau latar sinematik, chibi diganti potret anime atau placeholder elegan, kotak dialog baru. Menggabungkan A3 (potret hidup & kamera).

Sebelum menempel: tab **GitHub** → **Pull**.

```
Tugas AIS-U2: rombak panggung cerita (visual novel) — bagian yang paling terlihat "doodle" sekarang: latar, tokoh, dan kotak dialog. Terapkan juga spesifikasi docs/paket-a/PROMPT_A3_potret_hidup.md (butir 1–7) dan aturan ekspresi berpose di docs/desain/EKSPRESI.md; sesudah U2, A3 tidak perlu dijalankan terpisah. Bila B2 sudah dijalankan, pakai manifest dan penghapus latarnya; bila belum, siapkan kodenya agar langsung memakai gambar begitu B2 dijalankan.

ATURAN TETAP PAKET U (berlaku di setiap tugas U0–U5)
- Yang dirombak hanya tampilan dan cara berinteraksi. Aturan main, angka (uang, XP, peluang), teks soal, fakta, dan peraturan TIDAK berubah. Semua fitur yang sudah ada tetap berjalan: urutan pembuka A0–A0d, logo A0c, tokoh utama & video B5/B5b, lobby & Ponsel Karier A1, Rival C1–C3.
- Save 'taxpro_story_v2' dan ?parity tetap utuh; save lama tetap bisa Lanjutkan.
- Tanpa panggilan AI/API saat game dimainkan. Tanpa pustaka UI berat; animasi memakai transform dan opacity.
- Kode baru di src/ui/ (modul ES, membungkus fungsi mesin seperti src/layout, src/hero, dan src/rival). public/engine/ hanya diubah bila benar-benar perlu; catat setiap perubahannya di CHANGELOG.
- Landscape. Uji di 1280×720 dan 844×390. Ukuran teks minimum A0b tetap berlaku (paragraf ≥14 px nyata, label ≥12 px); target sentuh ≥44 px; kontras teks ≥4,5:1; prefers-reduced-motion dan pengaturan "Animasi hemat" mengecilkan animasi besar.
- Jangan meniru tampilan game tertentu; buat bahasa visual sendiri untuk game ini.
- Ikuti sistem desain di docs/ui/README.md dan src/ui/tokens.css (dibuat di U0). Bila menemukan hal yang belum diatur, putuskan sendiri secara konsisten lalu tambahkan ke docs/ui/README.md.

YANG DIBUAT
1. Latar (#bg): berhenti menggambar ruangan/lokasi SVG (room, homeScene, courtBG, locScene, setBg). Urutan pengganti: (a) gambar public/art/bg/<kunci> bila ada; (b) bila belum ada, latar sinematik buatan kode: gradasi khas per lokasi dan jam game (pagi/siang/sore/malam), cahaya lembut, bokeh, dan siluet kota samar dari public/art/hero/*/scene.png yang diburamkan kuat. Tidak boleh ada gambar garis atau bentuk datar. Peta lokasi → suasana di src/ui/scenes.js.
2. Tokoh (#chars, setChars, portrait): berhenti memakai chibi/SVG di dialog dan adegan. Urutan: potret gambar (portraits/<id>/<ekspresi>), lalu kartu (cards/<id>), lalu PLACEHOLDER elegan: siluet setengah badan bergradasi warna palet tokoh (docs/desain/karakter_ikonik.json) dengan pelat nama — bukan chibi. Pemain = Satya/Aruna dari B5.
3. Kotak dialog (#dlg, say()): desain baru — panel kaca lebar di bawah, pelat nama bersudut berwarna tokoh, teks besar yang terbaca, efek ketik yang bisa dipercepat, penanda lanjut beranimasi, tombol Auto/Lewati/Log/Sembunyikan, riwayat (log) bergaya; pilihan jawaban sebagai tombol besar berurutan dengan efek tekan.
4. Hidup & kamera (A3): napas, kedip hanya saat neutral, crossfade antarpose 180–220 ms dengan kotak potong gabungan yang sama untuk semua ekspresi (kepala dan badan bergeser antarpose), zoom ringan ke pembicara, tokoh lain diredupkan, masuk/keluar slide + fade, bicara tanpa bergantian frame.
5. Avatar kecil di daftar (tim, relasi, kontak ponsel, peringkat, aplikasi Rival): lingkaran potongan wajah dari potret atau kartu bila ada; bila tidak, monogram berwarna palet tokoh — bukan chibi.
6. Momen besar (naik pangkat, trofi, menang sidang, Duel Puncak): layar sorotan sinematik — latar gelap, sapuan cahaya, tokoh, judul besar — bisa dilewati.

Uji: dialog quest panjang (lewati teks di tengah ketikan), sidang dengan 3 tokoh, adegan Rival dengan ganti ekspresi cepat, upacara penghargaan; tanpa aset (manifest kosong) dan dengan aset.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md "AIS-U2", tangkapan layar sebelum/sesudah untuk layar yang dirombak di docs/ui/shots/U2/, commit & push "AIS-U2: panggung cerita", lalu ringkasan sederhana untuk pemilik.
```


## U3 — Layar permainan inti: kerja, kuis, sidang, versus, imbalan

Paket U: rombak total UI/UX oleh AI Studio (10 Des 2026). Baca `docs/paket-u/README.md` untuk urutan dan alasannya.

Kerja harian, kuis & ujian, sidang, layar versus (Rival, tender, perundingan), layar imbalan.

Sebelum menempel: tab **GitHub** → **Pull**.

```
Tugas AIS-U3: rombak layar permainan inti agar terasa seperti game, bukan formulir.

ATURAN TETAP PAKET U (berlaku di setiap tugas U0–U5)
- Yang dirombak hanya tampilan dan cara berinteraksi. Aturan main, angka (uang, XP, peluang), teks soal, fakta, dan peraturan TIDAK berubah. Semua fitur yang sudah ada tetap berjalan: urutan pembuka A0–A0d, logo A0c, tokoh utama & video B5/B5b, lobby & Ponsel Karier A1, Rival C1–C3.
- Save 'taxpro_story_v2' dan ?parity tetap utuh; save lama tetap bisa Lanjutkan.
- Tanpa panggilan AI/API saat game dimainkan. Tanpa pustaka UI berat; animasi memakai transform dan opacity.
- Kode baru di src/ui/ (modul ES, membungkus fungsi mesin seperti src/layout, src/hero, dan src/rival). public/engine/ hanya diubah bila benar-benar perlu; catat setiap perubahannya di CHANGELOG.
- Landscape. Uji di 1280×720 dan 844×390. Ukuran teks minimum A0b tetap berlaku (paragraf ≥14 px nyata, label ≥12 px); target sentuh ≥44 px; kontras teks ≥4,5:1; prefers-reduced-motion dan pengaturan "Animasi hemat" mengecilkan animasi besar.
- Jangan meniru tampilan game tertentu; buat bahasa visual sendiri untuk game ini.
- Ikuti sistem desain di docs/ui/README.md dan src/ui/tokens.css (dibuat di U0). Bila menemukan hal yang belum diatur, putuskan sendiri secara konsisten lalu tambahkan ke docs/ui/README.md.

YANG DIBUAT
1. Kerja harian & tugas (office(), jobs, proj, quest): kartu tugas dengan tingkat kesulitan, imbalan, dan tenggat; papan kerja yang tertata; hasil kerja dengan rangkuman angka beranimasi.
2. Kuis, ujian, latihan (runQuiz dan sejenisnya): kartu soal besar, pilihan jawaban sebagai tombol lebar berlabel A–D, pengatur waktu melingkar, umpan balik benar/salah yang jelas (warna, ikon, getar ringan), penjelasan dalam panel lipat, layar skor dengan grade dan bintang.
3. Sidang & keberatan (game_v34_court.js dan sejenisnya): tata letak ruang sidang dengan potret pihak, bukti sebagai kartu, potongan "Keberatan!", "Tunggu!", "Tepat!" sebagai cut-in sinematik bertipografi (teksnya dirender kode), bar keyakinan majelis.
4. Perundingan APA/MAP, tender, duel Rival, Ujian Bersama, Duel Puncak: tampilan versus (pemain di kiri, lawan di kanan) dengan skor dan babak.
5. Layar imbalan: kartu hadiah membalik, kilau sesuai rarity, angka XP/uang naik; bisa dilewati.

Jangan mengubah soal, bobot, peluang, atau perhitungan apa pun.

Uji: satu hari kerja penuh, satu ujian sertifikasi, satu sidang sampai putusan, Duel Jumat dengan Rival, layar imbalan berbagai rarity.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md "AIS-U3", tangkapan layar sebelum/sesudah untuk layar yang dirombak di docs/ui/shots/U3/, commit & push "AIS-U3: layar permainan inti", lalu ringkasan sederhana untuk pemilik.
```


## U4 — Layar sistem & koleksi (termasuk A6b, tanpa sosok SVG)

Paket U: rombak total UI/UX oleh AI Studio (10 Des 2026). Baca `docs/paket-u/README.md` untuk urutan dan alasannya.

Perlengkapan, toko, relasi & galeri karakter, trofi, statistik, pendidikan, bisnis. Menggabungkan A6b; sosok SVG A6a ditunda karena masih vektor.

Sebelum menempel: tab **GitHub** → **Pull**.

```
Tugas AIS-U4: rombak layar sistem dan koleksi. Termasuk isi A6b dari docs/paket-a/PROMPT_A6_sosok_perlengkapan.md (layar perlengkapan, aura rarity, lemari kostum), TETAPI tanpa sosok SVG dari A6a: tokoh tampil sebagai gambar anime (key art, kartu, atau potret).

ATURAN TETAP PAKET U (berlaku di setiap tugas U0–U5)
- Yang dirombak hanya tampilan dan cara berinteraksi. Aturan main, angka (uang, XP, peluang), teks soal, fakta, dan peraturan TIDAK berubah. Semua fitur yang sudah ada tetap berjalan: urutan pembuka A0–A0d, logo A0c, tokoh utama & video B5/B5b, lobby & Ponsel Karier A1, Rival C1–C3.
- Save 'taxpro_story_v2' dan ?parity tetap utuh; save lama tetap bisa Lanjutkan.
- Tanpa panggilan AI/API saat game dimainkan. Tanpa pustaka UI berat; animasi memakai transform dan opacity.
- Kode baru di src/ui/ (modul ES, membungkus fungsi mesin seperti src/layout, src/hero, dan src/rival). public/engine/ hanya diubah bila benar-benar perlu; catat setiap perubahannya di CHANGELOG.
- Landscape. Uji di 1280×720 dan 844×390. Ukuran teks minimum A0b tetap berlaku (paragraf ≥14 px nyata, label ≥12 px); target sentuh ≥44 px; kontras teks ≥4,5:1; prefers-reduced-motion dan pengaturan "Animasi hemat" mengecilkan animasi besar.
- Jangan meniru tampilan game tertentu; buat bahasa visual sendiri untuk game ini.
- Ikuti sistem desain di docs/ui/README.md dan src/ui/tokens.css (dibuat di U0). Bila menemukan hal yang belum diatur, putuskan sendiri secara konsisten lalu tambahkan ke docs/ui/README.md.

YANG DIBUAT
1. Perlengkapan & inventaris (MENUS.gear, MENUS.inv): layar karakter: key art tokoh besar, 13 slot perlengkapan di sekelilingnya sebagai kartu kecil berbingkai rarity, stat dengan bar, perbandingan saat memilih barang; aura rarity di lobby; lemari kostum (ikonik/sidang/gala, aset public/art/hero/<id>/key-<kostum>.png, localStorage 'll_hero_costume') bila gambarnya ada.
2. Toko, Pasar Profesi, kendaraan, rumah, aset (MENUS.shop, car, asset): kisi kartu produk dengan ikon besar, harga jelas, kategori sebagai tab, detail barang dalam panel samping.
3. Relasi & karakter (MENUS.rel; Karakter Penting, Spesial, Rival, Arky): galeri kartu bergambar dengan bingkai rarity Common–Mythic (bingkai "Rahasia" untuk Arky), profil tokoh dengan potret besar, tingkat hubungan, dan kisah; rekrut sebagai momen pengungkapan.
4. Trofi, statistik, karier, pendidikan/sertifikasi, firma/bisnis, SDM, holding, investasi, kalender, Kitab Aturan (MENUS.trophy, stat, edu, books, kodeks, hr, holding, itr, sim): dasbor bergaya game dengan kartu, grafik sederhana, dan lencana.
5. Daftar panjang dimuat bertahap (virtualisasi atau lazy) supaya tetap 60 fps.

Uji: pasang/lepas perlengkapan semua slot, beli barang, galeri relasi lengkap, profil Arky sebelum dan sesudah terbuka, trofi, statistik, di 1280×720 dan 844×390.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md "AIS-U4", tangkapan layar sebelum/sesudah untuk layar yang dirombak di docs/ui/shots/U4/, commit & push "AIS-U4: layar sistem & koleksi", lalu ringkasan sederhana untuk pemilik.
```


## U5 — Poles akhir: gerak, suara, sapu bersih (menggantikan A5)

Paket U: rombak total UI/UX oleh AI Studio (10 Des 2026). Baca `docs/paket-u/README.md` untuk urutan dan alasannya.

Gerak, suara, sapu bersih sisa ciri doodle, performa. Menggantikan A5.

Sebelum menempel: tab **GitHub** → **Pull**.

```
Tugas AIS-U5: poles akhir Paket U (menggantikan A5).

ATURAN TETAP PAKET U (berlaku di setiap tugas U0–U5)
- Yang dirombak hanya tampilan dan cara berinteraksi. Aturan main, angka (uang, XP, peluang), teks soal, fakta, dan peraturan TIDAK berubah. Semua fitur yang sudah ada tetap berjalan: urutan pembuka A0–A0d, logo A0c, tokoh utama & video B5/B5b, lobby & Ponsel Karier A1, Rival C1–C3.
- Save 'taxpro_story_v2' dan ?parity tetap utuh; save lama tetap bisa Lanjutkan.
- Tanpa panggilan AI/API saat game dimainkan. Tanpa pustaka UI berat; animasi memakai transform dan opacity.
- Kode baru di src/ui/ (modul ES, membungkus fungsi mesin seperti src/layout, src/hero, dan src/rival). public/engine/ hanya diubah bila benar-benar perlu; catat setiap perubahannya di CHANGELOG.
- Landscape. Uji di 1280×720 dan 844×390. Ukuran teks minimum A0b tetap berlaku (paragraf ≥14 px nyata, label ≥12 px); target sentuh ≥44 px; kontras teks ≥4,5:1; prefers-reduced-motion dan pengaturan "Animasi hemat" mengecilkan animasi besar.
- Jangan meniru tampilan game tertentu; buat bahasa visual sendiri untuk game ini.
- Ikuti sistem desain di docs/ui/README.md dan src/ui/tokens.css (dibuat di U0). Bila menemukan hal yang belum diatur, putuskan sendiri secara konsisten lalu tambahkan ke docs/ui/README.md.

YANG DIBUAT
1. Satu bahasa gerak: durasi dan easing dari token; mikrointeraksi (tekan, pilih, hover), transisi layar, kilau rarity, angka yang menghitung.
2. Umpan balik suara klik halus dan getar ringan (navigator.vibrate bila didukung) yang mengikuti pengaturan suara.
3. Sapu bersih: cari sisa emoji di antarmuka, gambar SVG doodle, chibi, huruf lama, dan warna di luar token di SEMUA layar; ganti semuanya. Buat pemeriksa ?uilint yang menelusuri layar-layar utama dan melaporkan ciri tersebut di DOM.
4. Performa & keterbacaan: 60 fps saat menggulir dan beranimasi; waktu muat awal tercatat; tidak ada kebocoran setelah 30 menit; ukuran teks minimum di 844×390 dan 1280×720.
5. Perbarui docs/ui/README.md menjadi panduan final, dan docs/ui/AUDIT.md menjadi daftar periksa yang semuanya tercentang.

Uji: ?uilint bersih, sesi main 30 menit, semua layar di dua ukuran.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md "AIS-U5", tangkapan layar sebelum/sesudah untuk layar yang dirombak di docs/ui/shots/U5/, commit & push "AIS-U5: poles akhir", lalu ringkasan sederhana untuk pemilik.
```


# PAKET A

## A0d — Perbaikan pembuka: peringatan setiap kali & tanpa lompatan sebelum video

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


## A3 — Potret hidup & kamera visual novel

Tanpa aset. Bekerja dengan potret SVG bawaan; bila nanti gambar Paket B dipasang (B2), animasinya ikut berlaku.

```
Tugas AIS-A3: buat karakter terasa HIDUP dan adegan terasa sinematik seperti game gacha AAA, tanpa aset baru.

Cara mesin menggambar karakter (baca public/engine/art.js dan game_ui.js):
- portrait(look, expr, opts) mengembalikan SVG; ekspresi: neutral, smile, talk, shock, angry, sad, smirk, think. Mulut ada di elemen .mouth.
- setChars(list) mengisi #chars dengan <div class="char" data-w="id">; say(lines, done) menampilkan dialog per baris {w, t, ex, bg, pos} dan memakai startTalk/stopTalk untuk mulut bergerak.

Yang dibuat (di src/stage/, membungkus fungsi mesin, tanpa mengubah logikanya; untuk aturan potret bergambar di butir 2–4 boleh juga mengubah src/hero/ingame.js dan src/rival/dialog.js):
1. Napas: tiap .char bergerak naik-turun halus (skala 1–1.5%, 3–4 detik), fase acak per karakter.
2. Kedip: mata menutup 120 ms setiap 2–6 detik acak. Untuk SVG, temukan elemen mata di keluaran portrait() lalu animasikan scaleY; bila tidak bisa dipisah, pakai kelopak mata (path warna kulit) yang dianimasikan. Untuk potret bergambar (Satya, Aruna, Arky, dan tokoh Paket B): blink.png berpose sama persis dengan neutral.png, jadi frame blink HANYA dipakai saat ekspresi aktif = neutral (atau <ekspresi>-blink.png bila berkas itu ada). Ekspresi lain tidak berkedip, supaya posenya tidak berkedip ke pose netral.
3. Gerak bicara: perhalus startTalk (mulut buka-tutup mengikuti kecepatan ketik teks, berhenti saat teks selesai atau dilewati) dan beri sedikit anggukan kepala. Untuk potret bergambar, setiap ekspresi kini adalah POSE PENUH (mimik + bahasa tubuh; lihat docs/desain/karakter_ikonik.json kolom gest dan docs/paket-b/PROTAGONIS_IKONIK.md), jadi JANGAN bergantian frame talk ↔ neutral: bicara = ayunan halus seirama ketikan (translateY 1–2 px dan skala 1→1,01, berhenti saat teks selesai). Ubah juga pergantian talk ↔ neutral yang sudah ada di src/hero/ingame.js (__llOnStartTalk) dan src/rival/dialog.js.
4. Transisi ekspresi: ganti ekspresi dengan crossfade 180 ms plus 'mendarat' halus (skala 0,985→1), bukan lompat. Semua ekspresi satu tokoh memakai kotak potong dan skala yang SAMA — kotak GABUNGAN semua ekspresinya, bukan dari neutral saja, karena kepala dan badan memang bergeser antarpose — dan rata bawah-tengah, supaya pergantian pose tidak melompat. Ekspresi yang gambarnya tidak ada: think → neutral, smirk → smile, lainnya → neutral.
5. Kamera visual novel: saat seorang tokoh bicara, #stage sedikit zoom (±4%) dan bergeser ke tokoh itu; tokoh lain diredupkan (kelas .dim sudah ada). Masuk/keluar tokoh dengan slide + fade.
6. Kedalaman: latar #bg diberi parallax halus mengikuti kemiringan perangkat (DeviceOrientation) atau gerak kursor; partikel cahaya/debu tipis; vignette lembut. Efek khusus untuk momen besar (kenaikan pangkat, trofi, menang sidang): sapuan cahaya + konfeti/emas yang bisa dilewati.
7. Pengaturan ⚙️: "Animasi karakter" (penuh/hemat/mati) — simpan di localStorage 'll_anim', bukan di save. prefers-reduced-motion = hemat.

Uji: lobby, dialog quest panjang (lewati teks di tengah ketikan), sidang dengan 2–3 tokoh, upacara penghargaan, dialog Rival yang berganti ekspresi cepat (neutral → angry → smile): tidak ada lompatan posisi, tidak ada kedip ke pose netral. Pastikan tidak ada kebocoran timer setelah 30 menit (jumlah interval/animasi stabil).

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, commit & push "AIS-A3: potret hidup", lalu ringkasan sederhana untuk pemilik.
```


## A4 — Suara karakter dari perangkat

Tanpa aset dan tanpa biaya: memakai mesin suara (TTS) bawaan HP/laptop lewat Web Speech API. Kualitas seperti suara asisten ponsel, bukan pengisi suara profesional.

```
Tugas AIS-A4: dialog dibacakan dengan suara bahasa Indonesia dari perangkat (Web Speech API, speechSynthesis). Tanpa layanan AI, tanpa API key, tanpa berkas audio.

1. Pilih suara id-ID yang tersedia di perangkat (speechSynthesis.getVoices(), tunggu event voiceschanged). Bila tidak ada suara id-ID, fitur otomatis nonaktif dengan pesan ramah di ⚙️ ("Pasang suara Bahasa Indonesia di pengaturan Text-to-speech perangkatmu").
2. Profil suara per tokoh, diturunkan otomatis dari data mesin (jangan diketik ulang): jenis kelamin dari look.g (pilih suara perempuan/laki-laki bila ada lebih dari satu suara id-ID), pitch 0.85–1.2 dan rate 0.95–1.1 yang konsisten per id tokoh (hash dari id), tokoh senior (look.age==='o') sedikit lebih rendah dan pelan. Narator ('narr') netral; pemain ('me') sesuai look pemain.
3. Bungkus say(): saat baris tampil, bacakan L.t (bersihkan emoji, simbol, dan singkatan umum: "PPh" → "pe pe ha", "PPN" → "pe pe en", "UU" → "undang-undang", "Rp" → "rupiah", "%" → "persen"). Mengetuk untuk melewati teks juga menghentikan suara (speechSynthesis.cancel()). Mulut tokoh bergerak selama suara diputar (event onstart/onend/onboundary), menyatu dengan A3 bila sudah ada.
4. Musik latar diturunkan ±40% (ducking) selama suara berbunyi lalu kembali halus.
5. Pengaturan ⚙️ (localStorage 'll_voice', bukan di save): Suara dialog (mati/hanya cerita/semua dialog), Kecepatan (0.8–1.3), tombol "Uji suara". Default: hanya cerita & quest (bukan soal kuis).
6. Soal kuis/ujian TIDAK dibacakan otomatis (bentuknya dinamis); boleh ada tombol kecil 🔊 "Bacakan soal" di layar soal.

Uji di Chrome desktop dan Chrome Android: dialog quest, sidang, lewati di tengah kalimat, ganti tokoh cepat, matikan suara.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, commit & push "AIS-A4: suara perangkat", lalu ringkasan sederhana untuk pemilik.
```


## A6 — Sosok tokoh baru, perlengkapan terlihat, aura & lemari kostum

Tanpa aset baru untuk A6a. A6b memakai kostum tambahan bila gambarnya sudah dibuat (lihat `docs/paket-b/PROTAGONIS_IKONIK.md`, bagian **Kostum jenjang**); tanpa gambar itu, lemari kostum hanya berisi kostum ikonik dan semuanya tetap berjalan.

Kerjakan setelah A5, satu per satu: A6a → Push → review Claude → Pull → A6b.

Latar belakang keputusan (29 Nov):
- Chibi lama diganti **sosok bergaya anime yang proporsional**. Pemilik memilih bukan chibi, dan desainnya diserahkan ke AI Studio.
- Ilustrasi besar (layar utama, scene, potret) tetap dari Nano. Sosok dipakai di adegan dunia: pulang ke rumah, kegiatan, kantor, sidang, bos, dan boneka perlengkapan.
- Perlengkapan tampil di dua tempat:
  - di badan sosok;
  - di layar utama, lewat aura rarity dan kostum per jenjang, seperti game gacha besar yang tidak menampilkan relic di model 3D-nya.
- `docs/desain/chibi-v2/` berisi usulan chibi Claude yang tidak dipakai. Berkas itu hanya acuan warna dan pemetaan perlengkapan.

### A6a — Sosok tokoh (bukan chibi)

```
Tugas AIS-A6a: ganti chibi dengan "sosok" tokoh bergaya anime yang proporsional (bukan chibi), digambar dengan kode SVG, dan perlengkapan pemain terlihat di badannya. Hanya tampilan; aturan main, angka, isi, dan save tidak berubah.

1. Desain sosok (kamu yang merancang)
   - Proporsi anime dewasa yang ramping, kira-kira 1:6,5 (tinggi kepala : tinggi badan), bukan chibi. Garis bersih berwarna (bukan hitam pekat), bayangan cel dua tingkat, kilau rambut, mata anime dewasa yang ekspresif. Semua tokoh orang dewasa berpakaian kantor yang sopan.
   - Digambar dengan SVG dari kode: tanpa gambar, tanpa panggilan AI saat game berjalan.
   - Modul baru src/sosok/: sosok.js (perakit), heroes.js (Satya & Aruna), npc.js (tokoh lain), gear.js (perlengkapan & aura), sosok.css, dan tesnya.

2. Kompatibel dengan mesin lama
   - Ganti fungsi chibi(p,o) di mesin (lewat eval mesin, seperti modul lain) agar mengembalikan SVG sosok baru dengan antarmuka yang sama: p = look (g, hair, hc, skin, eye, suit, tie, shirt, hij, age, beard, glasses, sig, eqv, hero), o.ex = ekspresi. Semua pemanggil lama tetap berjalan tanpa diubah: pulang ke rumah, kegiatan, kantor, Pengadilan Pajak, pertarungan bos, boneka di menu Tas, karakter spesial.
   - viewBox tetap 0 0 120 172. Kelas .chibi, .cb-body, .cb-ring, .cb-spark dipertahankan supaya animasi lama tetap jalan: cbIdle, mv-run, mv-type, mv-talk, mv-talk2, mv-think, mv-hop, mv-bob, mv-hand, mv-lie, mv-spin. Bila sosok yang lebih tinggi terlihat terlalu kecil di wadah lama, perbesar wadahnya lewat CSS, jangan ubah pemanggilnya.
   - Wajah tetap terbaca di ukuran kecil: tinggi kepala minimal 15% tinggi sosok.

3. Satya dan Aruna (look.hero 'satya' / 'aruna') harus sama dengan sheet.png masing-masing
   - Acuan: public/art/hero/satya/sheet.png dan public/art/hero/aruna/sheet.png. Palet dan daftar detailnya sudah dicatat di docs/desain/chibi-v2/chibi_hero.js (objek PAL): pakai warna dan detailnya, BUKAN proporsi chibinya.
   - Satya: rambut hitam kebiruan yang acak dengan ahoge dan satu helai emas tipis; mata kuning madu; jas tiga potong merah crimson berlis emas, rompi merah tua bergaris emas, kemeja putih, dasi emas; mantel panjang merah crimson yang terbuka, berlis emas, berlapis batik parang jingga-emas; celana merah crimson; sepatu kulit cokelat; pena emas di saku dada; pin bintang emas bersudut empat di kerah; map kulit gelap.
   - Aruna: rambut panjang bergelombang cokelat susu yang memudar ke warna madu di ujung, setengah diikat jadi sanggul kecil dengan pita navy berekor panjang dan jepit bintang emas, ahoge; mata kuning madu; kemeja putih dengan pita leher navy; jaket pendek navy berlis emas dengan manset biru muda yang digulung; pin bintang emas; jubah navy panjang yang disampirkan di bahu, berlapis biru muda bergaris, berumbai emas; rok lipit navy berlis emas dengan rok dalam transparan biru muda berkilau; selempang dan kartu identitas di pinggul; stoking hitam; sepatu Mary Jane navy bergesper bintang emas; tablet.
   - Perlengkapan TIDAK mengganti warna dasar kostum Satya dan Aruna: merah tetap merah, navy tetap navy.

4. Perlengkapan terlihat (sosok pemain), dari eqVisual() yang sudah ada (look.eqv):
   kacamata → bingkai dan warna lensa · dasi → jepit dasi dan garis motif (Satya), bros di pita leher (Aruna), warna dasi (tokoh lain) · jas → warna kerah, kancing, pin tambahan (tokoh lain: warna jas) · kemeja → warna kemeja · jam → jam tangan · cincin → cincin berkilau · pena → pena di saku · ponsel → ponsel di tangan · laptop → laptop di tangan (Aruna: warna cangkang dan cahaya tabletnya) · tas → tas selempang atau ransel · sepatu → warna sepatu · parfum → kilau di sekitar tokoh · pusaka → benda yang melayang di samping bahu (kopi, kitab, lencana, bola cahaya).
   Aura: bila rarity terbaik yang dipakai ≥ Unique, cincin dan cahaya berwarna rarity (RAR_C) di bawah dan di belakang sosok; Mythic menambah partikel bintang.

5. Tokoh lain (NPC, hakim, bos, karakter penting dan spesial): satu generator yang sama dari look.
   - Jenis kelamin; gaya rambut spiky, side, slick, short, fringe, long, bob, pony, bun, hijab (hijab tetap didukung untuk NPC); warna rambut, kulit, mata; jas, dasi, kemeja; usia tua (kerut halus, uban); janggut; kacamata.
   - Ciri khas karakter spesial (look.sig: aura, coat, vest, turtle, apron, stole, scarf, pocketsq, brooch, earring, headband, headset, hat, star, prop) tetap tampil.

6. Ekspresi: neutral, smile, happy, sad, angry, think, smirk, talk, shock. Semuanya jelas berbeda di ukuran kecil, dan bukan hanya mimik: kepala, bahu, dan posisi tangan ikut berubah sesuai watak tokoh (kolom temper dan gest di docs/desain/karakter_ikonik.json; Satya & Aruna di docs/desain/EKSPRESI.md). Contoh: tokoh berwibawa bergerak kecil dan tenang, tokoh ceria bergerak besar dan memantul.

7. Performa: satu SVG ≤ 10 KB; hasil di-cache per (look, ekspresi); id gradien unik per sosok supaya tidak bentrok di satu halaman.

8. Galeri uji (khusus pengembang): ?sosok menampilkan
   - Satya dan Aruna × 4 set perlengkapan (tanpa perlengkapan, Uncommon, Epic–Unique, Mythic; contoh isinya di docs/desain/chibi-v2/README.md) × 9 ekspresi;
   - 12 NPC acak (termasuk berhijab, tua, berjanggut, bertopi) dan 6 karakter spesial.

Uji: ?sosok, pulang ke rumah, satu kegiatan, satu sidang, satu pertarungan bos, boneka di menu Tas — di 844×390 dan 1920×1080.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, commit & push "AIS-A6a: sosok tokoh", lalu ringkasan sederhana untuk pemilik.
```

### A6b — Layar perlengkapan, aura di layar utama, lemari kostum

```
Tugas AIS-A6b: perlengkapan dan kostum terasa di layar utama, bergaya game RPG gacha modern. Hanya tampilan; aturan main, angka, dan save tidak berubah. Kerjakan setelah A6a.

1. Layar Perlengkapan (menu Tas → tab Perlengkapan) bergaya kartu karakter
   - Kiri-tengah: key.png tokoh (atau kostum aktif) setinggi ±90% panel, dengan aura rarity seperti poin 2.
   - Di sekelilingnya: 13 slot (SLOTS) dalam dua busur, kiri dan kanan. Setiap slot menampilkan ikon item yang dipakai dengan bingkai warna rarity (RAR_C); slot kosong redup dengan ikon slotnya. Ketuk slot → slotPopup(slot) yang sudah ada.
   - Kanan bawah: sosok kecil dari A6a yang memakai semua perlengkapan, ringkasan skor, dan tombol "Pakai yang terbaik" (memakai rekomendasi BIS yang sudah ada).
   - Daftar tas/inventaris lama tetap ada di tab sebelahnya.

2. Aura di layar utama (lobby, tokoh berdiri di tengah)
   - Cahaya lembut di belakang key.png/video, berwarna rarity terbaik yang dipakai: Epic samar; Unique dan Legendary lebih terang dengan sinar tipis yang berputar pelan; Mythic ditambah partikel bintang yang naik.
   - CSS/canvas ringan; mati bila prefers-reduced-motion; tidak menutupi tokoh, tombol, atau menu ponsel.

3. Lemari kostum (tab baru di layar Perlengkapan)
   - Kostum per tokoh: 'ikonik' (bawaan); 'sidang' (terbuka setelah trofi b-court); 'gala' (terbuka saat pangkat ≥ Associate Director, yaitu indeks 8, atau saat punya firma sendiri dengan reputasi ≥ 300).
   - Aset: public/art/hero/<id>/key-<kostum>.png; opsional idle-<kostum>.mp4, aksi-<kostum>.mp4, ponsel-buka-<kostum>.webm, ponsel-tutup-<kostum>.webm. Deteksi di src/hero/assets.js. Kostum yang gambarnya belum ada tidak ditampilkan; game memakai key.png biasa.
   - Pilihan kostum disimpan di localStorage 'll_hero_costume' (bukan di save utama). Bila video kostum tidak ada, layar utama memakai key-<kostum>.png diam dengan napas halus (seperti fallback A1c).
   - Kartu kostum: gambar, nama, syarat buka; yang terkunci tampil sebagai siluet gelap dengan syaratnya.
   - Kostum tidak mengubah statistik apa pun.

4. Sosok A6a untuk Satya dan Aruna ikut berganti warna mengikuti kostum aktif. Tambahkan palet 'sidang' dan 'gala' di src/sosok/heroes.js sesuai deskripsi kostum di docs/paket-b/PROTAGONIS_IKONIK.md, bagian "Kostum jenjang".

Uji: layar Perlengkapan (pasang/lepas item, Pakai yang terbaik), aura untuk Epic/Unique/Mythic, lemari dengan dan tanpa gambar kostum, reduced motion — di 844×390 dan 1920×1080.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, commit & push "AIS-A6b: perlengkapan, aura, kostum", lalu ringkasan sederhana untuk pemilik.
```


# PAKET B

## B0 — Prompt aset Paket B untuk aplikasi Gemini

Semua aset di bawah dibuat di **aplikasi Gemini** (langganan Google AI Pro). Tidak perlu API key, tidak perlu AI Studio untuk langkah ini.

Aturan umum:

- Salin prompt apa adanya (bahasa Inggris memberi hasil paling konsisten). Teks di luar kotak adalah petunjuk untukmu.
- Unduh hasil, **ganti nama berkas persis seperti tertulis**, lalu unggah ke folder yang disebut (lihat `UNGGAH_KE_GITHUB.md`).
- Semua karakter dan tempat orisinal. Jangan menambahkan nama game lain, logo, merek, atau tokoh nyata ke prompt.
- Kuota Google AI Pro per hari terbatas (gambar, video, musik). Kerjakan bertahap; Tahap 1 cukup untuk uji coba.
- Bila hasil kurang pas, minta ulang ("Regenerate") atau perbaiki dengan kalimat pendek, mis. "same image, but the tie is darker red".

### Daftar periksa Tahap 1 (uji coba)

- [ ] Potret 8 Karakter Penting (desain ikonik, lihat Arsip Desain Karakter): Raka Pradipta, Nadia Halim, Yusuf Hakim, Ak., CPA, Dewi Anggraini, Fikri Ramadhan, Sekar Ayuningtyas, Gilang Saputra, Meiliana Tan — masing-masing 7 berkas (netral, senyum, bicara, kaget, marah, sedih, kedip) = 56 gambar
- [ ] **Paling dulu** — Protagonis Satya & Aruna, jalur cepat layar mulai: `sheet`, `key`, `scene` + video `idle` & `lanjut` per tokoh = 6 gambar + 4 video (prompt di `PROTAGONIS_IKONIK.md`); 7 potret dialog per tokoh menyusul
- [ ] 6 latar: kantor, sidang, rapat, lobi, kampus, kafe
- [ ] 11 lagu: title, lobby, work, quest, study, tense, court, mini, gala, menang, kalah
- [ ] 5 klip video pembuka
- [ ] Logo judul premium 本懐 (`PROMPT_LOGO_JUDUL.md`)

Tahap 2 (setelah uji coba lancar): 16 Karakter Penting lain, 90 Karakter Spesial (mulai dari SS dan S), 12 latar tambahan, lagu tambahan.

---

### 0. Logo judul & layar mulai (opsional, dipakai otomatis oleh A0/A0b)

**Logo judul premium** `public/art/brand/logo-title.png` dan ikon `icon-1024.png`: prompt dan cara memeriksa kanji ada di `PROMPT_LOGO_JUDUL.md`.

Tanpa prompt pemasang: cukup unggah, tarik ke AI Studio, lalu muat ulang pratinjau.

| Berkas | Dibuat dengan | Prompt |
|---|---|---|
| `public/art/bg/start.png` | Create images | `Original key art for a modern-day urban life-sim game set in present-day Jakarta, polished contemporary anime style, landscape 16:9, no characters, no text, no logos, no fantasy elements. Jakarta skyline seen from a high vantage point just before sunrise: deep blue night sky fading to violet and warm orange at the horizon, the sun about to rise behind the towers, thousands of lit windows, a small silhouette of the National Monument in the distance. One winding elevated road streaked with golden car-headlight trails rises from the lower-left foreground through the city toward a tall tower on the right, with five bright street-lamp points spaced along it. A few loose sheets of paper drift in the wind. Keep the upper-left corner and the right edge calm and darker (space for UI). Painterly cel-shaded anime background, cinematic lighting, high detail.` |
| `public/video/start-loop.mp4` | Video (Veo) | `Seamless looping 8-second shot, camera almost still with a very slow push-in: Jakarta skyline before sunrise, windows twinkling, thin clouds drifting, car headlights stream as golden light trails along a winding elevated road from the lower left toward a tall tower on the right, a few paper sheets drifting in the wind, no people, no text, no logos.` Bila aplikasi Gemini mengizinkan, unggah `start.png` sebagai gambar awal supaya videonya sama dengan gambar kunci. |

Ganti nama persis seperti kolom Berkas. Bila keduanya ada, video dipakai lebih dulu; gambar menjadi cadangan.

---

### 1. Potret karakter (Nano Banana) — desain ikonik

Semua 24 Karakter Penting dan 90 Karakter Spesial kini punya desain ikonik sendiri (siluet, palet, benda khas, ciri unik; makin tinggi rarity makin megah). Prompt lengkap per tokoh ada di:

- **Artifact "Arsip Desain Karakter"** — cari/saring tokoh, salin prompt dengan satu klik, centang berkas yang sudah jadi (paling nyaman dipakai di laptop).
- `docs/paket-b/DESAIN_KARAKTER_IKONIK.md` — isi yang sama dalam satu dokumen.
- `docs/desain/karakter_ikonik.json` — data untuk agen AI Studio.

Cara kerja per tokoh:

1. **Lembar desain** (Karakter Penting dan rarity S/SS) → ulangi sampai cocok → `public/art/sheets/<id>.png` (arsip).
2. **Potret dasar**: unggah lembar desain, tempel prompt Potret → `public/art/portraits/<id>/neutral.png`. Latar polos hijau/magenta/biru sesuai prompt — game menghapusnya otomatis; jangan dihapus sendiri.
3. **Ekspresi berpose** (diperbarui 10 Des 2026): setiap ekspresi adalah pose kunci baru — badan berputar, kepala miring dan berpindah, rambut bergerak — plus mimik dan gestur tangan sesuai watak tokohnya. **Lampirkan lembar desain** (`sheets/<id>.png`) bila ada, bukan `neutral.png`: dengan neutral.png Nano hanya mengedit tangan dan kepala tetap di tempat. Tokoh tanpa lembar desain memakai `neutral.png` dengan prompt versi potret. Kedip tetap melampirkan `neutral.png`. Karakter Penting: smile, talk, shock, angry, sad, blink; Karakter Spesial: smile, talk, blink. Prompt siap salin per tokoh ada di Jalur Cepat, tab Karakter.
4. **Kartu rekrut (opsional)** → `public/art/cards/<id>.png`.

**Susunan prompt ekspresi** (Jalur Cepat sudah mengisinya untuk setiap tokoh; isi gestur per tokoh ada di `DESAIN_KARAKTER_IKONIK.md` dan `docs/desain/karakter_ikonik.json`, kolom `gest`):

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: [MANNER].
Emotion: [EMOTION].
Body ([AMP] movement): [BODY].
Head and hair: [HEAD].
Face, arms and hands: [GESTURE].
Keep [PROP] with the character (held, or tucked under an arm when both hands are busy); the hands and [PROP] stay inside the frame; no new props.
Background: a perfectly flat, solid [CHROMA] filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Kedip** (`blink.png`) tetap bingkai teknis: pose sama persis dengan neutral, hanya mata terpejam.

```
Using the attached neutral portrait as the exact base, keep everything identical: face, hairstyle, outfit, pose, hands, framing, size, colors and background. Change ONLY the eyes: fully closed in a natural, relaxed blink. No text, no watermark.
```

Yang sama di semua ekspresi hanya ukuran tokoh dan posisi pinggang di tepi bawah. Sudut badan dan kepala per emosi ditulis dengan angka derajat (lihat `docs/desain/EKSPRESI.md`), karena Nano lebih patuh pada angka. Bila pose masih terlalu mirip, balas:

```
The pose is still almost the same as the reference: the head is in the same place. Redraw it with a clearly different pose: turn the whole body to the angle described, tilt the head clearly so it sits in a different place in the frame, and let the hair swing with the movement. Keep the same character, outfit, framing size and background.
```

Bila ada bagian busana yang hilang (mantel, jubah, jaket, syal, aksesori), balas:

```
Keep this exact pose, face, expression, hair, framing and background. Compare the outfit with the attached design sheet: a part of it is missing (for example a coat, cape, jacket, scarf or accessory). Add every missing part back exactly as in the design sheet, worn naturally in this pose. Change nothing else.
```

Bila lengan atau tangan janggal (keluar dari kain, tersambung salah, jari tidak lima), balas:

```
Keep this exact pose, face, expression, hair, outfit, framing and background. Fix only the arms and hands: each arm connects naturally to its own shoulder and reads clearly from shoulder to elbow to wrist inside its own sleeve. If a cape or a draped coat covers the shoulders, the arm comes out through the front opening, never through the fabric; no torn or cut fabric. Each hand has five fingers and holds the props naturally.
```

Bila wajah mulai melenceng: unggah lagi lembar desain (atau `neutral.png`) dan tulis "keep exactly the same face, hair and outfit as this image".

---

### 2. Latar lokasi (Nano Banana)

Unduh → ganti nama → unggah ke `public/art/bg/`. Tidak perlu latar polos untuk gambar latar.

| Berkas | Prompt |
|---|---|
| `kantor.png` ⭐ | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a modern tax consultancy office on a high floor of a Jakarta skyscraper at golden hour, glass walls, city skyline view, tidy desks with documents and monitors, indoor plants. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `sidang.png` ⭐ | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a formal tax court hearing room, raised judges’ bench of dark wood, lectern for the parties, rows of seats, tall windows with soft daylight, neutral decor without national emblems. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `rapat.png` ⭐ | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: an international negotiation meeting room with a large round table, leather chairs, plain colored desk flags without any real country design, glass wall overlooking the city at dusk. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `lobi.png` ⭐ | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: the grand lobby of a modern office tower in Jakarta, marble floor, warm lights, reception desk, morning light through tall windows. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `kampus.png` ⭐ | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a university campus plaza in Indonesia with modern faculty buildings, trees, students’ benches, bright afternoon. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `kafe.png` ⭐ | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a cozy specialty coffee shop in Jakarta with wooden tables, warm lamps, laptop-friendly corner, rainy window. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `tokobuku.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a large bookstore with tall shelves of professional and academic books. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `gym.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a modern fitness gym at night with city view. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `jazz.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: an intimate jazz bar with a small stage and warm spotlight. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `lounge.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: an executive rooftop lounge at night overlooking Jakarta. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `catur.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a quiet chess club room with wooden boards and lamps. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `kebun.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a lush urban rooftop garden with flowers. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `golf.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a green golf course at sunrise with a clubhouse. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `arcade.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a colorful arcade game center with neon lights. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `pasar.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a lively traditional Indonesian market with fruit stalls. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `mall.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a bright modern shopping mall atrium. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |

---

### 3. Musik (Lyria di aplikasi Gemini)

Di aplikasi Gemini: **Upload & tools → Create music**, pilih model **Pro** (lagu penuh ±2–3 menit), matikan vokal (*instrumental*). Unduh MP3 → ganti nama → unggah ke `public/audio/bgm/`. Buat 2–3 versi per lagu lalu pilih yang paling enak; versi lain tidak perlu diunggah.

| Berkas | Dipakai saat | Prompt |
|---|---|---|
| `title.mp3` | Layar judul | `Grand hopeful orchestral anime opening theme, sunrise over a big Asian city, soaring strings, warm brass, piano motif, light taiko drums, 100 BPM, instrumental, ends softly so it can loop` |
| `lobby.mp3` | Lobi/rumah | `Relaxed lo-fi city pop with soft electric piano, mellow bass and light drums, cozy evening mood, 85 BPM, instrumental, loopable` |
| `work.mp3` | Bekerja di kantor | `Focused upbeat corporate electronic with plucked synths, soft piano and steady beat, productive office mood, 110 BPM, instrumental, loopable` |
| `quest.mp3` | Petualangan/quest | `Light adventurous anime game exploration theme with pizzicato strings, flute and marimba, curious and optimistic, 105 BPM, instrumental, loopable` |
| `study.mp3` | Belajar/ujian | `Calm study music with gentle piano, soft strings and subtle ambient pads, concentrated and peaceful, 75 BPM, instrumental, loopable` |
| `tense.mp3` | Pemeriksaan/SP2DK | `Tense investigative suspense music with low strings ostinato, ticking percussion and dark synth pulses, building pressure, 120 BPM, instrumental, loopable` |
| `court.mp3` | Sidang | `Serious courtroom drama theme with solemn strings, deep piano chords and timpani, dignified and suspenseful, 90 BPM, instrumental, loopable` |
| `mini.mp3` | Mini-game | `Playful bouncy chiptune-meets-orchestra mini game music, cheerful and quick, 130 BPM, instrumental, loopable` |
| `gala.mp3` | Gala ITR / penghargaan | `Elegant black-tie award gala music with jazz big band, brass fanfares and swing rhythm, celebratory and classy, 120 BPM, instrumental` |
| `menang.mp3` | Menang (pendek) | `Short triumphant orchestral victory fanfare, bright brass and cymbal swell, about 10 seconds, instrumental` |
| `kalah.mp3` | Kalah (pendek) | `Short gentle melancholic piano sting, hopeful last chord, about 8 seconds, instrumental` |

Untuk dua lagu pendek (menang, kalah) pilih panjang *short*; lagu yang lebih panjang dari 15 detik tetap boleh — game memotongnya.

---

### 4. Klip video pembuka (Veo di aplikasi Gemini)

Di aplikasi Gemini pilih **Video** (kuota Google AI Pro ±3 klip per hari, masing-masing ±8 detik). Unduh MP4 → ganti nama → unggah ke `public/video/`. Bila aplikasi mengizinkan unggah gambar sebagai acuan, unggah `kantor.png` atau potret tokoh yang relevan agar gayanya konsisten. Logo dan judul game TIDAK dibuat di video — game menambahkannya sendiri.

| Berkas | Prompt |
|---|---|
| `pembuka-1.mp4` | `Cinematic anime-style opening shot: night-time Jakarta skyline from high above, thousands of window lights, slow camera dolly forward, thin golden light lines drifting like constellations across the sky, gentle particles, no text, no logos.` |
| `pembuka-2.mp4` | `Cinematic anime-style shot: golden ledger lines and numbers float in the night sky and gather into a glowing balance-scale shape, slow orbiting camera, magical but elegant, no text, no logos.` |
| `pembuka-3.mp4` | `Cinematic anime-style shot: dawn breaks behind glass skyscrapers, warm sunlight sweeps across the city, birds fly past, slow crane shot upward, hopeful mood, no text, no logos.` |
| `pembuka-4.mp4` | `Cinematic anime-style shot: a young Indonesian professional in a navy business suit walks confidently into a bright office tower lobby, seen from behind, morning light, papers fluttering, slow tracking shot, no text, no logos.` |
| `pembuka-5.mp4` | `Cinematic anime-style montage feel in one shot: a modern office meeting room at sunrise, documents and a laptop on the table, the camera pulls back through the glass wall to reveal the whole city in golden light, no text, no logos.` |


## B0-L — Logo judul "本懐 PHANTASY: The Financial Pathways"

Nama: **本懐 PHANTASY**. Kanji 本懐 dibaca *honkai*, artinya "cita-cita yang lama didambakan". Subjudulnya **THE FINANCIAL PATHWAYS**.

### Cara kerja (versi 11, 5 Des)

Logo dibuat berlapis. Nano Banana Pro merancang gambarnya, lalu Claude yang menyusun.

| Urutan | Lapisan | Status | Siapa |
|---|---|---|---|
| 1 | **Emblem**: Satya menukik, Aruna jatuh telentang, saling meraih, teknik etsa bergradasi | ✅ selesai | Nano + Claude |
| 2 | **Huruf judul**, dirancang Nano mengikuti gaya logo acuan pilihanmu | berikutnya | Nano |
| 3 | **Bulan sabit** besar di paling belakang | menunggu | Nano |
| 4 | **Logo jadi**: bulan sabit di belakang, lalu Satya dan Aruna, lalu huruf di tengah | Claude | Claude |

Lapisannya dibuat terpisah karena dua hal. Pertama, saat huruf dan ilustrasi diminta dalam satu gambar, Nano berkompromi sehingga hurufnya jadi seperti font biasa. Kedua, animasi pembuka (A0c) bisa menggambar emblem lebih dulu, lalu judul menghantam masuk.

Selama huruf dari Nano belum jadi, game memakai huruf sementara (`logo-text.png`).

### Langkah 1 — Emblem ✅

Selesai 5 Des. Satya dan Aruna jatuh melintasi langit sambil saling meraih, dan judul berdiri di antara tangan mereka: Satya meraih dari atas dengan tangan kanan, Aruna dari bawah juga dengan tangan kanan, seperti jabat tangan dua rival yang saling mengakui.

- Gambar terpilih: `docs/desain/emblem-v11-terpilih.jpg` (edit tangan kanan dengan Flow, Nano Banana Pro, thinking High).
- Claude sudah menyamakan ukuran keduanya dan merenggangkan mereka untuk tempat judul: `docs/desain/logo-komposisi.png` (versi kertas putih). Satya digeser ke kiri dan dimiringkan 8° (Aruna 3°), sehingga lengan keduanya segaris dan tangan masing-masing mengarah tepat ke tangan yang lain, bukan ke kepala. Pusat judul ada di (960, 530) pada kanvas 1920×1080.
- Versi transparan untuk layar gelap: `public/art/brand/logo-emblem.png`.
- Pratinjau dengan huruf sementara: `docs/desain/pratinjau-logo-komposisi.jpg`.

**Catatan untuk edit gambar berikutnya:** edit yang sulit, seperti memindah lengan tanpa mengubah yang lain, gagal di Nano Banana Lite (AI Studio) tetapi berhasil di **Flow dengan Nano Banana Pro, thinking High**. Flow mengunduh hasil sebagai JPG; itu tidak masalah, karena Claude yang mengubahnya menjadi PNG transparan.

### Langkah 2 — Huruf judul dengan logo acuan (v15, utama)

Keputusanmu 5 Des: huruf judul mengikuti gaya logo acuan pilihanmu. Pakai **Flow, Nano Banana Pro, thinking High, 16:9**. **Lampirkan: logo acuan itu saja** (satu gambar). Buat 4 kali, lalu kirim 1–3 favorit ke Claude.

Prompt hanya meminjam cara pembuatan hurufnya: muka huruf putih yang rata, garis tepi indigo tipis, lapisan bayangan ungu muda, huruf geometris yang lebar dan bersudut, goresan yang menyambung dan memanjang, serta kata kecil di atas kata besar. Kata-katanya, bentuk huruf persisnya, garis miringnya, planetnya, dan keretanya tidak boleh ditiru. Claude memeriksa hasilnya supaya tidak terlalu mirip, karena logo acuan itu merek dagang game lain dan bisa bermasalah saat rilis di Play Store.

**PROMPT HURUF ACUAN**
```
Design ONLY the title lettering for an original fantasy RPG. Use the attached logo ONLY as a reference for its lettering craft: flat, clean white letter faces with a thin deep-indigo outline and a soft lilac-grey offset layer below and to the right for depth; very wide, low, geometric capitals with sharp angled cuts; strokes that join neighbouring letters and stretch out into long thin horizontal lines at the start and the end of the word; and a small secondary word sitting above the left part of the large main word. Do not copy its words, its exact letter shapes, its diagonal slash, its planet, its vehicle, its paint splashes or anything else from it: every letterform must be original and designed for this text.

Text, spelled exactly:
- Large main word: PHANTASY (P-H-A-N-T-A-S-Y, with PH).
- Small word above the left part of PHANTASY, about one third of its height: the two kanji 本懐, drawn in the same outlined style with sharp angled strokes, every stroke of both characters exactly correct.
- Small subtitle under the right part of PHANTASY, widely letter-spaced: THE FINANCIAL PATHWAYS (ending in S).
No other text.

Our own details: both A letters have no crossbar, and a small four-pointed star sits inside the counter of each A. The stem of the P extends below the baseline into a sharp point. A long thin horizontal line extends from the P out to the left, and another from the Y out to the right.

Finish: a flat graphic logo of clean vector quality, with no texture, no glow, no illustration and no drawn objects; only the letters, the lines and the two small stars.

Background: perfectly flat, solid pure green (#00FF00) across the whole canvas, with nothing else on it. Wide 16:9, highest resolution, razor-sharp edges.
```

Terlalu mirip logo acuan:
```
This is too close to the attached reference logo. Keep the same lettering craft and finish, but make every letter shape clearly original: different joins, different extensions, no diagonal slash through the letters, and nothing taken from the reference except the style. Same text, same green background.
```

Balasan lain (ejaan, kanji, hapus benda aneh, terlalu tebal, terlalu ramai) ada di bagian v14 di bawah dan berlaku juga untuk hasil ini.

### Langkah 2 (alternatif, v14) — Huruf judul tanpa lampiran

Pakai **Flow, Nano Banana Pro, thinking High, 16:9**. **Lampirkan: tidak ada**, dan jangan lampirkan logo game lain, karena Nano akan menirunya.

Arah barunya: huruf yang **bersih, rata, tajam, dan mewah**, seperti judul RPG anime kelas atas. Kerennya datang dari cara tiap huruf dibangun: huruf yang disambung, goresan yang dipanjangkan, dan bintang kecil. Hurufnya tidak lagi dihias tekstur, api, atau ukiran. Ilustrasinya ada di lapisan sendiri: bulan sabit di belakang (Langkah 3) serta Satya dan Aruna.

Catatan: Nano menggambar perumpamaan secara harfiah. "Seperti tangan yang meraih" pernah menjadi gambar tangan sungguhan di ujung huruf T, sama seperti "pita cahaya" dulu menjadi pita kuning. Karena itu, prompt ini hanya menjelaskan bentuk, tanpa perumpamaan.

Tempel **PROMPT HURUF**, buat 4 kali, lalu kirim 1–3 favorit ke Claude (PNG atau JPG, sama saja).

**PROMPT HURUF**
```
Design ONLY the title lettering of an original fantasy RPG, in the visual language of premium 2020s anime-style RPG title logos by top Asian game studios: sleek, sharp, confident, minimal and expensive-looking. This is a flat, clean graphic logo, like a professionally designed vector logo file, not a painting and not a 3D render. Do not imitate any specific existing logo or typeface; invent every letterform.

Text, spelled exactly: PHANTASY (P-H-A-N-T-A-S-Y, with PH) as the large main word; the two kanji 本懐 (every stroke of both characters exactly correct) as a smaller word; and THE FINANCIAL PATHWAYS (ending in S) as a small subtitle. No other text.

Layout: PHANTASY is very large and wide. 本懐 sits above the left part of PHANTASY, about 40% of its height, tucked close to it. The subtitle sits under the right half of PHANTASY, small and widely letter-spaced, right-aligned with the end of the word.

Letterforms of PHANTASY: very wide, low, geometric capitals with long horizontal proportions and uniform, fairly bold strokes; every corner and stroke end is cut at a sharp angle; no serifs; the letters are fitted tightly and some are joined into one silhouette. Each letter is constructed specifically for this logo:
- P: the bowl is an open angular hook that does not close back onto the stem; the stem continues below the baseline into a sharp tapered spike.
- H: its crossbar sits high and reaches left to touch the bowl of the P, linking P and H.
- Both A letters: no crossbar; a narrow, sharp apex rising slightly above the other letters; a small four-pointed star floats in the counter where the crossbar would be.
- N and T are joined: the right stem of the N rises and becomes the left end of the long top bar of the T.
- S: sharp and angular, built from two mirrored hooks with a narrow diagonal gap between them.
- Y: its right arm shoots far above the word into one long, straight, tapering hairline toward the upper right, ending in a sharp point.
- One long, very thin horizontal line runs beneath the whole word, starting from the spike of the P and ending beyond the Y. The subtitle rests on its right half.
本懐: redesigned with the same angular cuts, chamfered stroke ends and thin indigo outline as PHANTASY, so both words clearly belong to one logo; not brush calligraphy and not a standard font.

Color and finish: PHANTASY has clean pearl-white faces with a very subtle gradient to soft lilac at the bottom edge, a thin deep-indigo outline, and a second thin outline in lilac-grey set slightly lower and to the right, for a crisp layered depth. 本懐 and the stars are warm gold with the same thin indigo outline. The subtitle is pale silver. No textures, no patterns, no engraving, no flames, no ribbons, no glow, and no drawn objects anywhere: no hands, arms, figures or pictures, only letters, lines and the small stars.

Never: chunky 3D extrusion, thick black outlines, plastic shine, esports or sports style, comic style, italic slant.

Background: perfectly flat, solid pure green (#00FF00) across the whole canvas, with nothing else on it. Wide 16:9, highest resolution, razor-sharp edges.
```

**Balasan perbaikan huruf** (di percakapan yang sama)

Ejaan salah:
```
The text is not exact. Spell exactly PHANTASY (P-H-A-N-T-A-S-Y) and THE FINANCIAL PATHWAYS (ending in S). Keep the logo design and change nothing else.
```

Kanji salah (lampirkan `logo-acuan-phantasy.png` dari `docs/desain/`):
```
The kanji are wrong. The attached image shows the correct strokes of 本懐: copy only the stroke structure of those two characters into my logo's style, and ignore everything else in the attached image (its plain font, white color and layout). Change nothing else.
```

Masih seperti font biasa:
```
The letters still look like a standard font. Rebuild them exactly as constructed in the brief: the open P bowl with its spike, the H bar linking to the P, both A letters without a crossbar and with a star, the N joined to the T, the angular S made of two hooks, the Y arm shooting up into a hairline, and the long thin line under the word. Keep it flat, clean and sleek.
```

Terlalu tebal atau seperti logo esports:
```
It is too bulky, like an esports logo. Make the letters sleeker, wider and more refined: slightly thinner strokes, longer horizontals, sharper and more elegant cuts, lighter outlines and more breathing room. Same text and layout.
```

Ada tangan atau gambar benda (misalnya tangan di ujung palang T), sekaligus merapikan kanji:
```
Two changes only. First, remove the hand and arm drawn at the end of the top bar of the T: the bar simply ends in a sharp angled point. Second, redesign 本懐 to match PHANTASY: the same angular cuts, chamfered stroke ends and thin indigo outline, in warm gold, slightly larger, with every stroke of both characters exactly correct, not a standard font. Keep everything else exactly the same.
```

Terlalu ramai atau sulit dibaca:
```
Simplify: keep only the main constructed details, make every letter clearer and easier to read at small size. Same text, same green background.
```

### Langkah 3 — Bulan sabit di belakang semuanya

Usul dari kamu, 5 Des. Susunannya berlapis seperti key art: **bulan sabit besar di paling belakang**, Satya di atas, Aruna di bawah, dan judul di tengah. Bulan dibuat sebagai gambar terpisah, lalu Claude yang menyusun lapisannya.

Bentuknya: lengkung bulan memeluk judul dari kiri bawah, dan kedua ujungnya mengarah ke kanan atas. Ujung atas dekat Satya berwarna emas, lengkung bawahnya merah muda, dan ujung bawah dekat Aruna biru keunguan. Jadi bulan itu sendiri menjadi jalur yang menghubungkan mereka.

Pakai **Flow, Nano Banana Pro, thinking High, 16:9**. **Lampirkan:** `logo-komposisi.png` (`docs/desain/`) saja, sebagai acuan teknik etsa dan warna. Tokohnya tidak ikut digambar. Buat 3–4 kali, lalu kirim yang terbaik ke Claude.

**BULAN SABIT**
```
Using the attached image only as a reference for drawing technique and colors (fine etched hatching lines with a warm gold to rose to violet-blue gradient), draw ONLY one large crescent moon to sit behind a game title logo. Do not draw any people, figures, hands, letters or text.
The crescent is big and bold, filling most of the height of the image. Its two sharp horns point toward the upper right, so its thick curved back faces the lower left. Its surface is rendered in fine etched hatching with a few soft craters and delicate cross-hatched shading, like an engraving. Colors flow along the crescent: warm golden yellow at the upper horn, coral and rose pink along the curved back, cool violet and blue at the lower horn.
Its outer edge breaks into a few small fragments and specks of stardust drifting away, and a few soft ink-wash splashes in the same colors bleed out from behind it, like watercolor on paper. Keep the inside of the crescent's curve empty.
Plain pure white background, nothing else. Wide 16:9, high resolution.
```

**Balasan perbaikan bulan** (di percakapan yang sama)

Ada tokoh atau tulisan:
```
Remove every figure, hand, letter and writing-like mark. Keep only the crescent moon, exactly as it is.
```

Terlalu gelap atau ramai:
```
Make the moon lighter and more delicate: finer hatching, fewer splashes, more untouched white paper. Keep its shape and colors.
```

Arah bulan salah:
```
Turn the crescent so that its two horns point toward the upper right and its thick curved back faces the lower left. Keep everything else the same.
```

### Langkah 4 — Claude menggabungkan

Kirim hasil huruf dan bulan ke Claude. Claude akan:
- menghapus latar hijau huruf dan latar putih bulan;
- menyusun lapisan: bulan sabit paling belakang, lalu Satya dan Aruna, lalu huruf di tengah; Satya dan Aruna direnggangkan sehingga tangan mereka meraih sudut judul;
- memperbarui `logo-emblem.png` (bulan + emblem), `logo-text.png`, dan `logo-title.png`, semuanya di kanvas 16:9 yang sama;
- menyiapkan gambar pertama dan terakhir untuk video kemunculan logo.

### Video kemunculan logo (Flow, setelah logo jadi)

**Flow → Frames to Video**: gambar pertama `logo-awal-hitam.png`, gambar terakhir `logo-akhir-hitam.png` (keduanya dari Claude), durasi 8 detik.

```
Epic title reveal for an original fantasy RPG, perfectly static camera. It starts on pure black. A thin golden line of light ignites across the center, where the title will stand; glowing hatching strokes and embers swirl out from both ends of it and build the two figures reaching toward it from above and below, stroke by stroke, the colors flowing from golden yellow through orange, crimson and magenta to violet and indigo; a burst of light flashes, and the title letters forge out of molten light and settle exactly into the final frame, which then holds still. The background stays pure black the whole time. No camera movement, no extra text.
```

Simpan sebagai `logo-muncul.mp4` lalu unggah ke `public/video/brand/`. Claude memangkas dan mengatur temponya.

### Ikon aplikasi (untuk APK nanti, opsional)

Lampirkan `logo-emblem.png` (dari Claude), lalu tempel:

```
Using the attached emblem, create a premium square app icon: only the two reaching hands from the emblem, his coming down from the upper left and hers rising from the lower right, fingertips almost touching around a small four-pointed golden star, drawn in the same fine hatching technique and warm-to-cool gradient (golden orange on his side, violet on hers), simplified and centered inside a rounded square of deep navy with a thin polished gold rim and a soft inner glow. Square 1:1, solid pure green background (#00FF00) around the rounded square, no text, no watermark, crisp clean edges.
```

Unduh, ganti nama menjadi **`icon-1024.png`**, lalu unggah ke `public/art/brand/`.

### Daftar periksa

- [x] Emblem Satya × Aruna (`docs/desain/emblem-v11-terpilih.jpg` → `docs/desain/logo-komposisi.png`)
- [x] Aruna meraih dengan tangan kanan
- [ ] `logo-huruf-mentah.png`: huruf dari Nano, latar hijau, ejaan benar → kirim ke Claude
- [ ] Bulan sabit dari Nano, latar putih → kirim ke Claude
- [x] `logo-emblem.png` (Claude) · `logo-text.png` dan `logo-title.png` sudah terpasang dengan huruf sementara; diganti setelah huruf Nano jadi
- [ ] `public/video/brand/logo-muncul.mp4` (opsional)
- [ ] Prompt A0c dijalankan di AI Studio


## B1 — Mengunggah aset ke GitHub

Kerjakan di **laptop/PC** lewat browser (github.com). Aplikasi GitHub di ponsel tidak punya menu unggah, dan browser ponsel tidak bisa mengunggah folder.

Tip: buat aset di **gemini.google.com** di laptop yang sama supaya hasil unduhan langsung ada di folder Downloads. Bila membuatnya di ponsel, pindahkan dulu ke laptop (mis. lewat Google Drive).

### 1. Siapkan folder di laptop

Buat satu folder kerja, mis. `aset-ledger`, lalu susun seperti ini (nama harus persis, huruf kecil semua):

```
aset-ledger/
  portraits/
    raka/      neutral.png smile.png talk.png shock.png angry.png sad.png blink.png
    nadia/     (7 berkas yang sama)
    ...
  bg/          kantor.png sidang.png rapat.png lobi.png kampus.png kafe.png
  bgm/         title.mp3 lobby.mp3 work.mp3 quest.mp3 study.mp3 tense.mp3 court.mp3 mini.mp3 gala.mp3 menang.mp3 kalah.mp3
  video/       pembuka-1.mp4 … pembuka-5.mp4
  hero/        satya/ (sheet.png key.png scene.png)   aruna/ (sama)
```

Gambar boleh .png, .jpg, atau .webp. Yang penting nama sebelum titik sama persis.

### 2. Unggah ke folder yang benar di repo

Buka repo `ledger-legacy` di github.com, lalu:

> **Selalu masuk ke folder `public` dulu.** Game hanya membaca berkas di dalam `public/`. Unggahan 5 Des masuk ke `art/` dan `video/` di halaman depan repo, sehingga Satya desain baru dan video Aruna tidak pernah tampil di game (sudah dipindahkan Claude pada 10 Des). Sebelum menekan **Commit changes**, cek jalur di atas daftar berkas: harus diawali `ledger-legacy / public / …`.

| Isi | Masuk ke folder repo | Cara |
|---|---|---|
| Potret | `public/art/portraits/` | Klik folder sampai berada di `portraits` → **Add file → Upload files** → seret **folder tokoh** (mis. folder `raka` beserta isinya) → **Commit changes** |
| Latar | `public/art/bg/` | Masuk ke `bg` → Add file → Upload files → seret berkasnya → Commit |
| Musik | `public/audio/bgm/` | sama |
| Video | `public/video/` | sama |
| Tokoh utama Satya/Aruna | `public/art/hero/` (sheet, key, scene) dan `public/art/portraits/` (7 potret) | Masuk ke `hero` → seret folder `satya` / `aruna` beserta isinya; potretnya seret folder `satya` / `aruna` ke `portraits` |
| Video tokoh utama | `public/video/hero/` | Masuk ke `hero` → seret `satya-idle.mp4`, `satya-lanjut.mp4`, dst. |
| Kartu rekrut | `public/art/cards/` | Masuk ke `cards` → seret `<id>.png` (mis. `elena.png`) |
| Lembar desain (arsip, opsional) | `public/art/sheets/` | Masuk ke `sheets` → seret `<id>.png` |
| Logo judul & ikon | `public/art/brand/` | Masuk ke `brand` → seret `logo-title.png` (dan `icon-1024.png` bila ada) → Commit |

Batas GitHub: maksimal 100 berkas dan 25 MB per berkas sekali unggah. Kalau banyak, unggah bertahap (mis. 4 tokoh sekali unggah).

Berkas README.txt di tiap folder biarkan saja.

### 3. Tarik perubahan ke AI Studio

Buka proyek di AI Studio → **Settings → GitHub** → tarik/pull perubahan terbaru dari repo. Setelah itu:

- potret, latar, kartu → **tidak perlu prompt** (B2 sudah terpasang). Daftar gambar `public/art/manifest.json` diperbarui otomatis oleh GitHub sekitar 1 menit setelah kamu menekan Commit (lihat tab **Actions** di repo: "Daftar gambar" bercentang hijau). Baru setelah itu Pull di AI Studio. Buka pratinjau dengan `?artcheck` di belakang alamatnya untuk melihat laporan: gambar yang sudah dipakai, nama berkas yang keliru, latar polos yang belum bersih, ukuran ekspresi yang berbeda, dan tokoh yang belum bergambar.
- musik → `PROMPT_B3_musik.md`
- video → `PROMPT_B4_film_pembuka.md`
- tokoh utama Satya & Aruna → tidak perlu prompt; game langsung memakai berkas baru (B5 sudah terpasang)
- kartu rekrut → sudah dipakai sebagai pengganti potret di panggung; galeri kartu penuh menyusul di U4 (`PROMPT_B6_kartu_karakter.md` tetap untuk tampilan rekrut)

Boleh bertahap: misalnya unggah 2 tokoh dulu, Pull, cek `?artcheck` dan main sebentar, baru lanjut tokoh lain. Kalau Claude yang mengerjakan di GitHub, Claude juga memperbarui `manifest.json`.


## B2 — Pasang potret & latar dari aplikasi Gemini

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


## Protagonis ikonik — Satya & Aruna

Pemain memilih salah satu dari dua tokoh utama di awal permainan — Satya atau Aruna — dan tokoh yang tidak dipilih menjadi **Rival** sepanjang cerita (lihat `docs/desain/RIVALITAS.md`), seperti pola game RPG anime modern. Dunianya Jakarta masa kini yang nyata (bukan fantasi): tokoh tampil bergaya lewat fesyen, pose, dan cahaya kota — tanpa sihir atau benda melayang. Wajah dan busana mereka tetap (ikonik), nama boleh diganti pemain. Tokoh yang dipilih tampil besar di layar mulai saat pemain kembali bermain, dan punya animasi khusus saat menekan "Ketuk untuk Memulai".

Gambar dibuat di **aplikasi Gemini** (Create images / Nano Banana) atau di **Playground AI Studio** — keduanya termasuk langganan Google AI Pro. Pemasangan dan animasinya sudah dikerjakan agen AI Studio (B5, selesai); gambar baru dengan nama berkas yang sama langsung dipakai game.

### Lembar desain

| | **Satya** — "Sang Penjaga Neraca" | **Aruna** — "Sang Fajar" |
|---|---|---|
| Arti nama | kejujuran, integritas | fajar |
| Profil | 23 tahun, lulusan akuntansi, mulai sebagai Magang | 23 tahun, lulusan perpajakan, mulai sebagai Magang |
| Watak | tenang, berprinsip, jenaka diam-diam | ceria, cerdas, pantang menyerah — digambar dengan gaya anime yang manis (wajah lembut, mata besar), tetap jelas perempuan dewasa |
| Kalimat khas | "Angka tidak pernah berbohong. Kita pastikan orang juga tidak." | "Setiap pagi adalah neraca baru." |
| Rambut | hitam dengan kilau biru tua, sedang-pendek dan ringan, helai runcing terpisah, poni acak di antara mata, beberapa helai panjang di tengkuk, satu helai emas gelap di sisi poni | cokelat susu (milk-tea) panjang dan ringan, ujungnya memudar ke karamel keemasan, helai runcing yang melayang, poni tipis di antara mata; ikat setengah ke atas dengan sanggul kecil, pita biru tua berekor panjang, dan jepit emas berbentuk mata pena berhias bintang kecil |
| Mata & kulit | mata almond tenang, iris bergradasi amber ke emas; kulit cerah hangat dengan nuansa persik | mata besar lembut berbentuk almond, iris bergradasi amber ke emas madu; kulit cerah hangat dengan nuansa persik; pipi merona tipis |
| Busana | setelan tiga potong **merah crimson**; rompi bergaris emas halus; kemeja putih; dasi emas pudar bermotif segi enam kecil; mantel panjang merah crimson terbuka dengan list emas; lapisan dalam mantel bermotif batik parang jingga bara-emas | blus putih kerah tinggi berpita biru tua dengan kancing bintang emas; jaket pendek biru tua berlist emas, bahu sedikit mengembang, manset berlapis biru langit; **rok lipit biru tua selutut** di atas lapisan sifon biru langit tembus pandang berkilau bintang emas; ekor pita sabuk biru tua bertepi emas dengan bandul buku kecil; **stoking hitam buram penuh**; sepatu Mary Jane bergesper bintang emas; mantel biru tua disampirkan di bahu, lapisan dalam bergradasi biru tua ke biru langit dengan garis batik parang emas. Motif berulang: bintang emas bersudut empat |
| Benda khas | pena emas di saku dada; map kulit tipis | tablet tipis dengan aplikasi buku besar bernuansa emas; jepit pena emas di rambut |
| Lencana | pin segi enam emas berhias bintang kecil bersudut empat di kerah — bintang dari logo 本懐 (sama untuk keduanya) | |
| Varian | — | Model berhijab **dihapus (29 Nov)**: Satya dan Aruna adalah rival, jadi hanya ada dua protagonis. Yang tidak dipilih pemain menjadi Rival. |

Warna rival: **Satya merah crimson** #9b1c2c + emas; **Aruna biru tua** #1b2a4a + biru langit + emas. Keduanya berbagi emas #e8c272 dan putih, sama dengan logo 本懐 Phantasy.

### Daftar berkas

| Berkas | Wajib? | Dipakai untuk |
|---|---|---|
| `public/art/hero/satya/sheet.png` | acuan | Lembar desain (tidak tampil di game; dipakai agar semua gambar konsisten) |
| `public/art/hero/satya/key.png` | **wajib** | Layar pilih tokoh dan tokoh berpose di layar mulai (latar hijau polos, dihapus otomatis) |
| `public/art/portraits/satya/neutral.png` … `blink.png` (7 berkas) | boleh menyusul | Dialog di dalam game |
| `public/art/hero/satya/phone.png` | disarankan | Pose akhir saat Ponsel Karier dibuka: dekat, setengah badan, melihat ponsel (A1c) |
| `public/video/hero/satya-ponsel.mp4` | disarankan | Kamera memutar & mendekat ke wajah saat ikon ponsel diketuk. Claude mengubahnya menjadi video transparan buka & tutup |
| `public/art/hero/satya/scene.png` | **sangat disarankan** | Layar mulai sinematik: Satya di atap gedung saat fajar; juga gambar awal video |
| `public/video/hero/satya-idle.mp4` | **sangat disarankan** | Tokoh bergerak hidup di layar mulai (rambut & mantel tertiup angin, bernapas, berkedip) |
| `public/video/hero/satya-lanjut.mp4` | **sangat disarankan** | Aksi tokoh saat layar mulai diketuk |

Untuk Aruna sama persis, dengan `aruna` menggantikan `satya`.

### Jalur cepat layar mulai (kerjakan ini dulu)

Untuk layar mulai bertokoh utama yang berpose lalu beraksi saat diketuk:

| Hari | Satya | Aruna |
|---|---|---|
| 1 | `sheet.png` → `key.png` → `scene.png` → `scene-akhir.png` (4 gambar) | sama, per model (4 gambar per model) |
| 1–2 | `satya-idle.mp4`, `satya-lanjut.mp4` (2 video di Flow) | `aruna-idle.mp4`, `aruna-lanjut.mp4` |

**Video dibuat di Flow (labs.google/flow), bukan di aplikasi Gemini.** Flow punya **Frames to Video** dengan gambar pertama DAN terakhir:
- **Video diam** memakai `scene.png` sebagai gambar pertama sekaligus terakhir. Hasilnya loop sempurna, tanpa "lompat balik".
- **Video aksi** dimulai dari `scene.png` (frame yang sama dengan video diam), jadi perpindahan saat layar diketuk tersambung mulus. Video ini berakhir di `scene-akhir.png`, jadi wajah tokoh tetap sesuai desain.

Pilih durasi 8 detik. Flow memakai kredit bulanan Google AI Pro, terpisah dari kuota video harian aplikasi Gemini.

Bila Flow tidak tersedia: aplikasi Gemini → Video → lampirkan `scene.png` (hanya gambar pertama). Hasilnya kurang mulus, tapi kamera diam tetap membantu, dan Claude bisa merapikan loop-nya. B5 boleh ditempel setelah 6 gambar jadi. Video yang menyusul langsung dipakai setelah diunggah dan di-Pull, tanpa prompt baru.

Potret dialog (7 ekspresi per tokoh) boleh dibuat kemudian. Potret ini juga dipakai saat tokoh itu tampil sebagai Rival.

> **Kuota Nano Banana di aplikasi Gemini habis?** Flow (labs.google/flow) juga menyediakan **Nano Banana Pro** untuk gambar. Pilih mode gambar, tambahkan gambar acuan lewat tombol +, lalu tempel prompt yang sama. Flow memakai kredit Flow, terpisah dari kuota aplikasi Gemini.

### Kamera ponsel ala HSR (Ponsel Karier)

Di lobby tokoh berdiri di tengah layar. Saat ikon ponsel di pojok kiri atas diketuk, kamera memutar dan mendekat ke wajah tokoh yang mengangkat ponselnya, lalu menu Ponsel Karier muncul di kanan. Saat ditutup, gerakannya diputar mundur.

Bahannya, per tokoh/model, sesudah `key.png` jadi:

| Urutan | Berkas | Dibuat oleh |
|---|---|---|
| 1 | `<id>-ponsel-awal.png` — gambar pertama video: `key.png` di tengah bingkai 16:9, persis seperti posisinya di lobby, latar polos | Claude (di `docs/paket-b/bahan-video/`) |
| 2 | `phone.png` — gambar terakhir: setengah badan, dekat, melihat ponsel, tokoh di kiri, kanan kosong | Nano Banana: lampirkan `sheet.png` + `<id>-ponsel-awal.png` |
| 3 | `<id>-ponsel.mp4` — gerakan kamera | Flow → Frames to Video: pertama `<id>-ponsel-awal.png`, terakhir `phone.png` |
| 4 | `<id>-ponsel-buka.webm`, `<id>-ponsel-tutup.webm` — versi transparan, dipercepat ±1 dtk, dan versi mundurnya | Claude, setelah nomor 2 dan 3 diunggah |

Unggah `phone.png` ke `public/art/hero/<id>/` dan `<id>-ponsel.mp4` ke `public/video/hero/`. Kode game-nya dipasang dengan prompt A1c. Tanpa video, game tetap mendekatkan kamera ke wajah lalu berpindah ke `phone.png`.

### Cara membuat (per tokoh, ±30 menit)

1. **Lembar desain.** Buka percakapan baru di aplikasi Gemini → tempel prompt Lembar desain → buat 2–4 kali sampai cocok → unduh sebagai `sheet.png`. Ini langkah terpenting: semua gambar berikutnya mengacu ke sini.
2. **Key art.** Di percakapan yang sama (atau unggah `sheet.png` di percakapan baru), tempel prompt Key art → unduh sebagai `key.png`.
3. **Potret dialog.** Unggah `sheet.png`, tempel prompt Potret dasar → `neutral.png`. Lalu untuk SETIAP ekspresi lampirkan `sheet.png` (bukan neutral.png) dan tempel prompt Ekspresi berpose di bagian tokohnya (smile, talk, think, smirk, shock, angry, sad); kedip melampirkan `neutral.png`. Setiap ekspresi adalah pose baru: badan berputar, kepala dan rambut bergerak.
4. **(Sangat disarankan) Scene, scene akhir, video.**
   - Unggah `key.png`, tempel prompt Scene → `scene.png`.
   - Lampirkan `sheet.png` + `scene.png`, tempel prompt Scene akhir → `scene-akhir.png`.
   - Di **Flow → Frames to Video**, buat Video diam (pertama & terakhir = `scene.png`) dan Video aksi (pertama `scene.png`, terakhir `scene-akhir.png`), lalu unduh.
5. Unggah ke folder sesuai tabel (lihat `UNGGAH_KE_GITHUB.md`, selalu di dalam `public/`), lalu Pull di AI Studio. Tidak perlu prompt pemasang: B5 sudah terpasang, jadi game langsung memakai berkas baru dengan nama yang sama.

Bila wajah mulai melenceng: unggah `sheet.png` lagi dan tulis "keep exactly the same face, hair and outfit as this design sheet".

---

### Supaya hasilnya secantik karakter game gacha papan atas

- **Model:** pakai model gambar tertinggi yang tersedia (Nano Banana Pro bila ada), bukan versi Lite. Atur resolusi tertinggi.
- **Mulai dari wajah:** buat **Potret wajah** dulu 3–6 kali, pilih yang paling manis, lalu lampirkan saat membuat lembar desain. Wajah yang menentukan "cute"-nya, dan lembar desain cenderung menggambar lebih datar bila tidak diberi acuan wajah.
- **Perbaiki dengan kalimat pendek:** setelah gambar jadi, minta perbaikan spesifik di percakapan yang sama, misalnya:
  - `make her eyes bigger and more sparkling, keep everything else`
  - `softer, cuter face with a smaller chin, keep the outfit`
  - `more glossy hair highlights and a stronger rim light`
- **Jangan melampirkan gambar karakter dari game lain** sebagai acuan. Hasilnya bisa menjiplak desain berhak cipta. Gaya "game gacha papan atas" sudah dijelaskan dengan kata-kata di setiap prompt.

### Prompt — Satya

Versi kedua: desain kostum tetap, tetapi **warnanya menjadi merah crimson** (senada dengan api di emblem logo, dan berlawanan dengan biru Aruna — warna rival). Wajah, kulit, dan gaya gambar diperbarui agar setara Aruna.

**Urutan scene:** kerjakan dulu *Scene + Satya* milik Aruna (bagian Aruna di bawah), baru Scene Satya. Kedua scene adalah momen yang sama dari dua sisi kota:
- **Scene Aruna:** kamera menghadap utara, jadi Monas ada di kejauhan. Aruna di balkon kanan memandang Satya di gedung kiri, dan matahari terbit (timur) ada di sisi kanan.
- **Scene Satya:** kamera menghadap ke arah sebaliknya, selatan, jadi Bundaran HI ada di kejauhan. Karena arah pandang berbalik, **kiri-kanan ikut tertukar**: Satya di balkon **kanan** memandang Aruna di gedung **kiri**, dan matahari terbit ada di sisi **kiri**, di belakang gedung Aruna.

**Gambar Satya lama TIDAK dilampirkan lagi.** Percobaan 29 Nov: dengan `sheet.png` lama terlampir, Nano hanya mengganti warna baju dan tetap memakai wajah lama. Alurnya sekarang sama dengan Aruna: semua dimulai dari `face.png` baru (sudah ada di repo: `public/art/hero/satya/face.png`). Mulai di **percakapan baru**, karena gambar lama di percakapan sebelumnya bisa ikut terbawa.

**Potret wajah (mulai di sini)** → `hero/satya/face.png` — ulangi 3–6 kali sampai wajahnya benar-benar kamu suka

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy silhouette with fine floating hair strands and flowing coat tails, a limited harmonious palette (crimson red, white, soft gold, deep charcoal). Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Close-up portrait, head and shoulders, of the male protagonist of a modern-day urban life-sim RPG set in present-day Jakarta. Handsome, refined anime face: a slim face with an elegant, gently sharp V-shaped jaw and a small chin; calm almond-shaped eyes with a thin dark upper lash line, slightly narrowed, with gradient irises from deep amber at the top to bright gold at the bottom and small crisp highlights; a slim nose drawn with a single soft line; a small mouth with a faint confident smile; light, warm skin with a soft peach undertone. He is an adult man in his early twenties. Black hair with a subtle deep-blue sheen, medium-short and airy, drawn in many separated tapered locks: messy bangs falling between the eyes, a few longer strands at the nape, a small cowlick on top, and one thin dark-gold streak at the side of the fringe; soft glossy highlights. He wears a crisp white shirt, a muted gold tie and a crimson-red suit jacket with gold piping. Bright, soft morning light; a light, airy pastel background with gentle out-of-focus city bokeh. Square 1:1. No text, no logo, no watermark.
```

**Lembar desain** → `hero/satya/sheet.png` — lampirkan `face.png` saja (percakapan baru)

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy silhouette with fine floating hair strands and flowing coat tails, a limited harmonious palette (crimson red, white, soft gold, deep charcoal). Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Character design sheet for the same character as in the attached portrait — use exactly that face, hair, light skin tone and drawing style in every view. Show him four times side by side on a clean, softly lit light background: full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Tall, slim and elegant proportions (about 7.5 heads tall), every view rendered in the same polished splash-art quality.
Character: a 23-year-old Indonesian man, a fresh accounting graduate starting as an intern at a tax consultancy in Jakarta. Calm, principled, quietly confident.
Face and hair: Handsome, refined anime face: a slim face with an elegant, gently sharp V-shaped jaw and a small chin; calm almond-shaped eyes with a thin dark upper lash line, slightly narrowed, with gradient irises from deep amber at the top to bright gold at the bottom and small crisp highlights; a slim nose drawn with a single soft line; a small mouth with a faint confident smile; light, warm skin with a soft peach undertone. He is an adult man in his early twenties. Black hair with a subtle deep-blue sheen, medium-short and airy, drawn in many separated tapered locks: messy bangs falling between the eyes, a few longer strands at the nape, a small cowlick on top, and one thin dark-gold streak at the side of the fringe; soft glossy highlights.
Outfit: slim deep crimson-red three-piece suit; waistcoat with fine gold pinstripes; crisp white shirt; muted gold tie with a tiny hexagon pattern; a knee-length crimson-red overcoat worn open with thin gold piping on the lapels and hem; the coat's inner lining shows a subtle ember-orange-and-gold parang batik pattern; a small gold hexagon lapel pin with a tiny four-pointed star; dark brown leather shoes. Signature item: a gold fountain pen clipped to the breast pocket. He carries a slim dark leather portfolio.
Grounded modern world: no fantasy, no magic. No text labels, no logos, no watermark. Landscape 16:9.
```

Balasan bila hasilnya belum pas (di percakapan yang sama):

- Wajah masih melenceng → lampirkan `face.png` lagi dan tulis:

```
The face does not match. Redraw all four views with exactly the face, eyes, hair, light skin tone and drawing style of the attached portrait. Keep the outfit and the four-view layout as they are now.
```

- Busana melenceng → lampirkan lembar merah hasil percobaan sebelumnya (yang wajahnya lama) dan tulis:

```
Keep this exact face, hair, skin tone and drawing style. Change only the outfit so it matches the attached image exactly; ignore the face, skin tone and drawing style of the attached image.
```

**Key art** → `hero/satya/key.png` — lampirkan `sheet.png` baru

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy silhouette with fine floating hair strands and flowing coat tails, a limited harmonious palette (crimson red, white, soft gold, deep charcoal). Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using exactly the same character from the attached design sheet (same refined face, light warm skin, airy black hair with the thin dark-gold streak, crimson-red three-piece suit with gold pinstriped waistcoat, gold tie, open crimson-red overcoat with gold piping and parang batik lining, gold fountain pen) and the same drawing style, create a full-body splash illustration. He stands in a three-quarter view facing slightly left, one hand in his trouser pocket, the other hand holding the gold fountain pen near his chest, the overcoat tails, tie and fine hair strands moving gently in the wind, confident gentle smile, looking at the viewer. Warm golden rim light from the right like sunrise, cool blue fill light from the left. The whole body is visible from head to shoes with some empty margin around it.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no floor, no shadow, no props, no floating particles. No text, no logo, no watermark. Tall portrait aspect ratio 9:16.
```

**Potret dasar** → `portraits/satya/neutral.png` — lampirkan `sheet.png` baru

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy silhouette with fine floating hair strands and flowing coat tails, a limited harmonious palette (crimson red, white, soft gold, deep charcoal). Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using exactly the same character from the attached new design sheet, create a half-body portrait from the waist up for a visual novel game, facing slightly to the left, centered, whole head visible with empty space above it. Same refined face, airy black hair with the gold streak, crimson-red three-piece suit, gold tie, open crimson-red overcoat and gold fountain pen in the breast pocket.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) — no gradient, no shadow. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Ekspresi berpose** — setiap ekspresi adalah pose kunci baru: badan berputar, kepala miring dan berpindah, rambut bergerak, plus mimik dan gestur sesuai watak Satya. Untuk SETIAP ekspresi lampirkan `hero/satya/sheet.png` (BUKAN neutral.png: bila neutral dilampirkan, Nano hanya mengedit tangan dan kepala tidak bergerak). Kedip tetap melampirkan `neutral.png`. `think` dan `smirk` dipakai banyak dialog, jadi sebaiknya dibuat juga. Bila pose masih terlalu mirip, pakai balasan di bawah.

**Ekspresi smile (senyum)** → `portraits/satya/smile.png` — lampirkan `hero/satya/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: calm and principled with a quiet, dry sense of humor; precise, economical gestures, upright posture.
Emotion: happy.
Body (controlled but clearly visible movement): turned to a three-quarter view facing the left side of the image (about 30 degrees), leaning slightly toward the viewer.
Head and hair: tilted about 15 degrees toward one shoulder, looking at the viewer; the hair swings to one side with the movement.
Face, arms and hands: a quiet, genuine smile, eyes softening; he draws the gold fountain pen from his breast pocket and turns it once between his fingers, the other hand relaxed in his trouser pocket.
Outfit: His knee-length crimson-red overcoat stays on in this pose, worn open with his arms in its sleeves, the gold piping on the lapels and hem and the ember-orange parang batik lining visible as it swings.
Keep the gold fountain pen with the character (held, or tucked under an arm when both hands are busy); the hands and the gold fountain pen stay inside the frame; no new props.
Background: a perfectly flat, solid pure green (#00FF00) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi talk (bicara)** → `portraits/satya/talk.png` — lampirkan `hero/satya/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: calm and principled with a quiet, dry sense of humor; precise, economical gestures, upright posture.
Emotion: speaking, in the middle of a sentence.
Body (controlled but clearly visible movement): almost facing the viewer (turned only about 15 degrees to the left), leaning forward toward the viewer.
Head and hair: pushed slightly forward and turned toward the viewer; the hair swings forward over one shoulder.
Face, arms and hands: explaining with calm precision: the gold fountain pen held up between two fingers and pointed slightly forward, the other hand in his trouser pocket, a slight forward lean, steady eye contact.
Outfit: His knee-length crimson-red overcoat stays on in this pose, worn open with his arms in its sleeves, the gold piping on the lapels and hem and the ember-orange parang batik lining visible as it swings.
Keep the gold fountain pen with the character (held, or tucked under an arm when both hands are busy); the hands and the gold fountain pen stay inside the frame; no new props.
Background: a perfectly flat, solid pure green (#00FF00) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi think (berpikir)** → `portraits/satya/think.png` — lampirkan `hero/satya/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: calm and principled with a quiet, dry sense of humor; precise, economical gestures, upright posture.
Emotion: thinking it over.
Body (controlled but clearly visible movement): turned further to a three-quarter view facing left (about 45 degrees), weight shifted back.
Head and hair: tilted about 20 degrees and turned away, eyes looking up and to the side; the hair falls to one side.
Face, arms and hands: one arm across his chest supporting the other elbow, the gold fountain pen resting against his lower lip, eyes half-lidded and turned aside, a faint crease between the brows, calculating.
Outfit: His knee-length crimson-red overcoat stays on in this pose, worn open with his arms in its sleeves, the gold piping on the lapels and hem and the ember-orange parang batik lining visible as it swings.
Keep the gold fountain pen with the character (held, or tucked under an arm when both hands are busy); the hands and the gold fountain pen stay inside the frame; no new props.
Background: a perfectly flat, solid pure green (#00FF00) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi smirk (menyeringai)** → `portraits/satya/smirk.png` — lampirkan `hero/satya/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: calm and principled with a quiet, dry sense of humor; precise, economical gestures, upright posture.
Emotion: smug and confident.
Body (controlled but clearly visible movement): turned to a three-quarter view facing left (about 30 degrees), shoulders pulled back, chest out.
Head and hair: chin raised, tilted back a little, looking down at the viewer from the corner of the eyes; the hair flicked back over the shoulder.
Face, arms and hands: a quietly amused half-smile, one eyebrow raised, straightening a gold cufflink with the other hand, chin lifted a little.
Outfit: His knee-length crimson-red overcoat stays on in this pose, worn open with his arms in its sleeves, the gold piping on the lapels and hem and the ember-orange parang batik lining visible as it swings.
Keep the gold fountain pen with the character (held, or tucked under an arm when both hands are busy); the hands and the gold fountain pen stay inside the frame; no new props.
Background: a perfectly flat, solid pure green (#00FF00) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi shock (kaget)** → `portraits/satya/shock.png` — lampirkan `hero/satya/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: calm and principled with a quiet, dry sense of humor; precise, economical gestures, upright posture.
Emotion: surprised.
Body (controlled but clearly visible movement): recoiling backward and twisting further to the left (about 45 degrees), shoulders lifted high.
Head and hair: pulled back and turned slightly away, eyes wide on the viewer; the hair flares out from the sudden movement.
Face, arms and hands: eyes widened, a half-step back, the gold fountain pen frozen in mid-air, the open overcoat swinging.
Outfit: His knee-length crimson-red overcoat stays on in this pose, worn open with his arms in its sleeves, the gold piping on the lapels and hem and the ember-orange parang batik lining visible as it swings.
Keep the gold fountain pen with the character (held, or tucked under an arm when both hands are busy); the hands and the gold fountain pen stay inside the frame; no new props.
Background: a perfectly flat, solid pure green (#00FF00) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi angry (marah)** → `portraits/satya/angry.png` — lampirkan `hero/satya/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: calm and principled with a quiet, dry sense of humor; precise, economical gestures, upright posture.
Emotion: angry.
Body (controlled but clearly visible movement): square to the viewer, leaning forward.
Head and hair: lowered with the chin down, glaring up at the viewer; loose strands of hair swing forward.
Face, arms and hands: controlled anger: jaw set, eyes narrowed, one hand tightening the knot of his gold tie, the other gripping the gold fountain pen.
Outfit: His knee-length crimson-red overcoat stays on in this pose, worn open with his arms in its sleeves, the gold piping on the lapels and hem and the ember-orange parang batik lining visible as it swings.
Keep the gold fountain pen with the character (held, or tucked under an arm when both hands are busy); the hands and the gold fountain pen stay inside the frame; no new props.
Background: a perfectly flat, solid pure green (#00FF00) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi sad (sedih)** → `portraits/satya/sad.png` — lampirkan `hero/satya/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: calm and principled with a quiet, dry sense of humor; precise, economical gestures, upright posture.
Emotion: sad.
Body (controlled but clearly visible movement): turned away to the left (about 60 degrees, close to profile), shoulders slumped and curled inward.
Head and hair: bowed low and turned aside, eyes downcast; the hair falls forward, partly shading the face.
Face, arms and hands: eyes lowered, one hand pressed to his forehead, shoulders dropped, the overcoat hanging heavy.
Outfit: His knee-length crimson-red overcoat stays on in this pose, worn open with his arms in its sleeves, the gold piping on the lapels and hem and the ember-orange parang batik lining visible as it swings.
Keep the gold fountain pen with the character (held, or tucked under an arm when both hands are busy); the hands and the gold fountain pen stay inside the frame; no new props.
Background: a perfectly flat, solid pure green (#00FF00) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi blink (kedip)** → `portraits/satya/blink.png` — lampirkan `neutral.png`

```
Using the attached neutral portrait as the exact base, keep everything identical: face, hairstyle, outfit, pose, hands, framing, size, colors and background. Change ONLY the eyes: fully closed in a natural, relaxed blink. No text, no watermark.
```

**Balasan: pose ekspresi masih sama** → di percakapan yang sama

```
The pose is still almost the same as the reference: the head is in the same place. Redraw it with a clearly different pose: turn the whole body to the angle described, tilt the head clearly so it sits in a different place in the frame, and let the hair swing with the movement. Keep the same character, outfit, framing size and background.
```

**Balasan: busana hilang** → di percakapan yang sama, bila mantel atau bagian busana lain tidak tergambar

```
Keep this exact pose, face, expression, hair, framing and background. Add back his knee-length crimson-red overcoat from the design sheet, worn open with his arms in its sleeves, gold piping on the lapels and hem, the ember-orange parang batik lining showing as the coat swings with the movement. Keep the gold fountain pen. Change nothing else.
```

**Balasan: lengan atau tangan janggal** → di percakapan yang sama

```
Keep this exact pose, face, expression, hair, outfit, framing and background. Fix only the arms and hands: each arm connects naturally to its own shoulder and reads clearly from shoulder to elbow to wrist inside its own sleeve. If a cape or a draped coat covers the shoulders, the arm comes out through the front opening, never through the fabric; no torn or cut fabric. Each hand has five fingers and holds the props naturally.
```


**Scene** → `hero/satya/scene.png` — lampirkan berurutan: `sheet.png` Satya, lalu `sheet.png` Aruna. **Jangan lampirkan `scene.png` Aruna**: percobaan 5 Des menunjukkan Nano menyalin gedung kiri dan sosok kecil bermantel merah dari gambar itu. Juga gambar pertama & terakhir video

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy silhouette with fine floating hair strands and flowing coat tails, a limited harmonious palette (crimson red, white, soft gold, deep charcoal). Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using the same character from the first attached design sheet (same face, hair, light skin tone, crimson-red outfit and drawing style), create a cinematic landscape 16:9 illustration, looking south over central Jakarta just before sunrise.
He stands on a glass-railed balcony high up on a Jakarta skyscraper on the RIGHT side of the frame just before sunrise, in a three-quarter view facing left, one hand resting on the railing, the wind moving his hair and long overcoat tails, the gold fountain pen in his breast pocket catching the first light. His face is seen in a clear three-quarter view and drawn exactly like the design sheet: calm almond-shaped eyes with a thin dark upper lash line, amber-to-gold irises, dark pupils and small white highlights, clearly visible even at this size; no glasses, no visor, no mask, no glowing eyes and no colored band across the eyes. He looks straight across (not down) at a modern glass tower on the LEFT side of the frame. That tower has a balcony with a clear glass railing and a dark metal handrail, with tall windows in thin light-gray frames behind it. On that balcony, at about the same height as him, small in the distance, stands the young woman from the second attached design sheet: long milk-tea brown hair in a half-up bun with a navy ribbon, white shirt, navy jacket, long navy overcoat draped over her shoulders with light-blue lining, navy pleated skirt with a light-blue sheer underskirt, black tights. She holds her tablet and looks back at him; her face is not detailed at this distance. She wears no red at all; red belongs only to him.
Between them, far below and in the distance, lies the Bundaran HI roundabout in central Jakarta: a large round fountain and the tall Selamat Datang Monument, a slender pillar topped by bronze statues of a man and a woman waving in welcome, surrounded by skyscrapers along a wide boulevard; a winding road streaked with golden car-headlight trails runs through the city toward it. The sun is about to rise on the LEFT side of the horizon, behind the young woman's building, so the warm orange glow is strongest at the left and the sky turns to violet and deep blue toward the upper right; city lights are still glowing. The upper-right corner is shadowed building wall or dark sky that grows naturally darker toward the corner (a smooth gradient only — no boxes, panels or shapes). Landscape 16:9. No text, no logo, no watermark.
```

**Balasan: Aruna atau gedungnya salah** → di percakapan yang sama; lampirkan `sheet.png` Aruna

```
Change only the left part of the image: replace the tall building on the left and the small figure on its balcony. The building is a different modern glass tower: a balcony with a clear glass railing and a dark metal handrail, and tall windows in thin light-gray frames behind it. On that balcony, small in the distance and at about the same height as him, stands the young woman from the attached character sheet: long milk-tea brown hair in a half-up bun with a navy ribbon, white shirt, navy jacket, long navy overcoat draped over her shoulders with light-blue lining, navy pleated skirt with a light-blue sheer underskirt, black tights. She holds a tablet and looks back at him. She wears no red at all. Keep the young man, the roundabout, the city, the roads, the sky and the lighting exactly the same.
```

**Balasan: mata Satya seperti visor atau kacamata** → di percakapan yang sama; lampirkan `face.png` Satya

```
Change only the young man's face and head; keep everything else in the image exactly the same. Draw his eyes exactly like the attached portrait: calm almond-shaped eyes with a thin dark upper lash line, amber-to-gold irises, dark pupils and small white highlights, clearly visible. Remove the red band across his eyes: no glasses, no visor, no mask, no glowing eyes. He looks straight across at the young woman on the far balcony at the left, not down, with a calm, determined expression and the faintest smile.
```

**Balasan: Satya belum memandang Aruna** → di percakapan yang sama

```
Change only the young man's head and eyes: he turns his head toward the young woman on the far balcony at the left, so that his face and eyes look directly at her; the line of his gaze clearly goes from his eyes to her, not to the city. A calm, determined expression with the faintest smile. Keep everything else exactly the same.
```

**Scene akhir (bahan video, tidak diunggah)** → `scene-akhir.png` — lampirkan `sheet.png` DAN `scene.png` baru

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy silhouette with fine floating hair strands and flowing coat tails, a limited harmonious palette (crimson red, white, soft gold, deep charcoal). Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using the attached new design sheet for the character and the attached new scene for the location, light and style, create the same moment a few seconds later: the young man has turned to face the camera in a confident three-quarter view, chest-up, with a calm smile, tucking the gold fountain pen into his breast pocket. The sun has just broken over the horizon at the left, behind the young woman's building, and warm golden light falls on his face. Same camera position and framing as the attached scene; the young woman on the far balcony at the left stays where she is. Same as the character exactly as in the attached design sheet: the same refined face with calm amber-gold eyes, airy black hair with a deep-blue sheen and one thin dark-gold streak, crimson-red three-piece suit with a gold pinstriped waistcoat, muted gold tie, open crimson-red overcoat with gold piping and ember-orange-and-gold parang batik lining, gold hexagon lapel pin with a tiny star, gold fountain pen. Landscape 16:9. No text, no logo, no watermark.
```

**Video diam** → `video/hero/satya-idle.mp4` — **Flow → Frames to Video: gambar pertama `scene.png` baru, gambar terakhir `scene.png` baru (sama)**

```
Original fictional anime character, not a real person. A perfectly seamless 8-second loop that starts and ends on the exact same frame as the provided image. Locked-off static camera on a tripod: no zoom, no pan, no dolly, no camera shake. The young man keeps exactly the same pose and position for the whole clip. Only subtle natural motion: hair and coat flutter gently in a steady breeze, slow breathing, one natural blink, the small figure of the young woman on the far balcony at the left stays in place with only her hair fluttering, city windows twinkle, car headlights flow along the winding road as golden light trails. No cuts, no new objects, no text, no logos.
```

**Video aksi** → `video/hero/satya-lanjut.mp4` — **Flow → Frames to Video: gambar pertama `scene.png` baru, gambar terakhir `scene-akhir.png` baru**

```
Original fictional anime character, not a real person. Starts exactly on the provided first frame and holds perfectly still for half a second, then he turns toward the camera with a calm, confident smile, clicks the gold fountain pen and tucks it into his breast pocket while the streetlights along the winding road switch off one by one as the sun breaks over the horizon at the left; the young woman on the far balcony at the left stays in place. The camera slowly pushes in and ends exactly on the provided last frame. Keep the character exactly as in the attached design sheet: the same refined face with calm amber-gold eyes, airy black hair with a deep-blue sheen and one thin dark-gold streak, crimson-red three-piece suit with a gold pinstriped waistcoat, muted gold tie, open crimson-red overcoat with gold piping and ember-orange-and-gold parang batik lining, gold hexagon lapel pin with a tiny star, gold fountain pen; keep the face and outfit identical to the last frame the whole time. Smooth, natural, cinematic, 8 seconds. No cuts, no text, no logos.
```

**Pose ponsel (gambar terakhir video ponsel)** → `hero/satya/phone.png` — lampirkan `sheet.png` baru + `satya-ponsel-awal.png` (dibuat Claude dari `key.png` versi kedua; muncul di `docs/paket-b/bahan-video/` setelah key.png baru diunggah)

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy silhouette with fine floating hair strands and flowing coat tails, a limited harmonious palette (crimson red, white, soft gold, deep charcoal). Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using exactly the same character from the attached design sheet, create the closing shot of a camera move that starts on the attached wide frame: the camera has swung slightly around him and pushed in close. Upper-body shot from the waist up, his body turned three-quarters toward the right side of the frame, placed in the left half of the frame with his face in the upper third. He holds a smartphone in his right hand at chest height and looks down at its screen with a calm, focused expression; the soft blue light of the screen lights his face. His gold fountain pen is clipped in his breast pocket. Same refined face, airy black hair with a deep-blue sheen and the thin dark-gold streak, crimson-red three-piece suit with a gold pinstriped waistcoat, muted gold tie, open crimson-red overcoat with gold piping, gold hexagon lapel pin. The right half of the frame is empty background.
Background: the same single solid flat green color (#00FF00) as the attached frame — no gradient, no shadow, no floor. No text, no logo, no watermark. Landscape 16:9.
```

**Video buka ponsel** → `video/hero/satya-ponsel.mp4` — **Flow → Frames to Video: gambar pertama `satya-ponsel-awal.png`, gambar terakhir `phone.png`**

```
Original fictional anime character, not a real person. Starts exactly on the provided first frame and ends exactly on the provided last frame. One smooth, quick, continuous camera move like a game menu opening: the camera swings slightly around the character and pushes in to a close upper-body shot, while the young man slips the fountain pen into his breast pocket, takes out his smartphone and looks down at its glowing screen with a calm expression. The whole move takes about two seconds; after that the pose is held with only gentle breathing and one blink. Face, hair and outfit stay exactly as in the two frames. The background is one perfectly flat solid green color (#00FF00) for the whole video — no floor, no shadow, no room, no light spill, no particles. Clean anime cel shading identical to the frames. No cuts, no text, no logos.
```


#### Kostum jenjang Satya (untuk lemari kostum A6b)

Kerjakan setelah `key.png` Satya versi merah jadi. Lampirkan key art hasil Nano yang masih berlatar hijau (atau `key.png` dari repo). Kirim hasilnya ke Claude untuk dihapus latarnya.

**Kostum Sidang** → `hero/satya/key-sidang.png` — lampirkan `key.png` Satya (versi merah)

```
Edit the attached key art. Keep exactly the same character, face, hair, pose, framing, proportions and art style. Change only the outfit, to this costume: a serious courtroom look for a tax court hearing: a charcoal-black three-piece suit with thin crimson pinstripes, black waistcoat, crisp white shirt, deep crimson tie with a small gold four-pointed-star tie pin, a long black overcoat worn open with crimson piping and a crimson parang batik lining, the same gold fountain pen in the breast pocket and the gold star lapel pin, polished black leather shoes, a slim black document folder in hand.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no floor, no shadow, no props, no floating particles. No text, no logo, no watermark. Tall portrait aspect ratio 9:16.
```

**Kostum Gala** → `hero/satya/key-gala.png` — lampirkan `key.png` Satya (versi merah)

```
Edit the attached key art. Keep exactly the same character, face, hair, pose, framing, proportions and art style. Change only the outfit, to this costume: a luxurious managing-partner gala look: an ivory-white three-piece suit with crimson satin lapels and fine gold parang embroidery along the lapels and cuffs, a crimson waistcoat, white shirt, gold silk tie, a long crimson overcoat worn draped over the shoulders like a cape with a gold-embroidered parang hem and a thin gold chain clasp, the gold star lapel pin and gold fountain pen, polished dark brown shoes.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no floor, no shadow, no props, no floating particles. No text, no logo, no watermark. Tall portrait aspect ratio 9:16.
```

### Prompt — Aruna

**Potret wajah (mulai di sini)** → `hero/aruna/face.png` — ulangi 3–6 kali sampai wajahnya benar-benar kamu suka

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft pastel gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy flowing silhouette with many fine floating hair strands and fabric pieces, delicate small ornaments, a limited harmonious palette (navy, white, sky blue, soft gold) with gradient fabrics. Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Close-up beauty portrait, head and shoulders, of the female protagonist of a modern-day urban life-sim RPG set in present-day Jakarta. Very cute, beautiful anime face: a small, narrow face with a delicate pointed chin; large, gentle almond-shaped eyes with a thin dark upper lash line and gradient irises from warm amber at the top to bright honey-gold at the bottom with small crisp highlights; an almost invisible tiny nose; a tiny mouth with a soft smile; a faint pink blush; light, warm skin with a soft peach undertone. She is an adult woman in her early twenties with a sweet, cute look. Long, airy hair in soft milk-tea brown that fades to light caramel-gold at the ends, drawn as long ribbon-like locks with sharp tapered tips and many fine strands floating in the air, a small cowlick on top, wispy bangs falling between the eyes and long face-framing strands; styled half-up with a small bun tied by a navy ribbon with long flowing tails and pierced by a gold hair pin shaped like a fountain-pen nib, with a tiny gold star charm dangling from it. She wears a white high-collar blouse with a navy ribbon bow under a navy jacket collar with gold piping. Bright, soft morning light; a light, airy pastel background with gentle out-of-focus city bokeh. Square 1:1. No text, no logo, no watermark.
```

**Lembar desain** → `hero/aruna/sheet.png` — lampirkan `face.png`

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft pastel gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy flowing silhouette with many fine floating hair strands and fabric pieces, delicate small ornaments, a limited harmonious palette (navy, white, sky blue, soft gold) with gradient fabrics. Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Character design sheet for the same character as in the attached portrait — use exactly that face. Show her four times side by side on a clean, softly lit light background: full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Slender, graceful proportions (about 7 heads tall), charming iconic silhouette, every view rendered in the same polished splash-art quality.
Character: a 23-year-old Indonesian woman, a fresh taxation graduate starting as an intern at a tax consultancy in Jakarta. Cheerful, bright and determined.
Face and hair: Very cute, beautiful anime face: a small, narrow face with a delicate pointed chin; large, gentle almond-shaped eyes with a thin dark upper lash line and gradient irises from warm amber at the top to bright honey-gold at the bottom with small crisp highlights; an almost invisible tiny nose; a tiny mouth with a soft smile; a faint pink blush; light, warm skin with a soft peach undertone. She is an adult woman in her early twenties with a sweet, cute look. Long, airy hair in soft milk-tea brown that fades to light caramel-gold at the ends, drawn as long ribbon-like locks with sharp tapered tips and many fine strands floating in the air, a small cowlick on top, wispy bangs falling between the eyes and long face-framing strands; styled half-up with a small bun tied by a navy ribbon with long flowing tails and pierced by a gold hair pin shaped like a fountain-pen nib, with a tiny gold star charm dangling from it.
Outfit: white high-collar blouse with a navy ribbon bow and small gold star buttons; cropped navy tailored jacket with gold piping, softly puffed shoulders and cuffs lined in sky blue; a gold hexagon lapel pin with a tiny four-pointed star; high-waisted knee-length navy pleated skirt with a gold hem line over a layer of sheer sky-blue chiffon that peeks out at the hem with tiny gold star sparkles; long navy ribbon sash tails with gold edges flowing from the waist, one carrying a small ledger-book charm; opaque matte black tights that fully cover the legs from waist to toes (no bare skin on the legs); navy Mary Jane shoes with small gold star buckles; a long navy overcoat draped over the shoulders like a cape, its lining a navy-to-sky-blue gradient with fine gold parang batik lines, its tails ending in small gold tips. Recurring motif: small gold four-pointed stars. Modest, professional, non-revealing outfit.
Signature item: a slim tablet whose screen shows a gold-and-navy ledger app.
Grounded modern world: no fantasy, no magic. No text labels, no logos, no watermark. Landscape 16:9.
```

**Key art** → `hero/aruna/key.png` — lampirkan `sheet.png`

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft pastel gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy flowing silhouette with many fine floating hair strands and fabric pieces, delicate small ornaments, a limited harmonious palette (navy, white, sky blue, soft gold) with gradient fabrics. Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using exactly the same character from the attached design sheet (same very cute face, half-up milk-tea brown hair with caramel-gold ends, navy ribbon with long tails and the gold pen-nib hair pin with a tiny star charm, outfit with the knee-length pleated skirt and opaque black tights, and colors), create a full-body splash illustration. A graceful, lively pose: she turns slightly to the right with a light step on one foot, one hand hugging the tablet to her chest and the other raised in a small cheerful wave near her cheek, her silhouette forming a big graceful S-curve, the draped overcoat tails, ribbon sash tails, chiffon hem and long hair flowing gracefully in the wind with many fine floating strands, bright sparkling smile, looking at the viewer. Warm golden rim light from the left like sunrise, cool blue fill light from the right. The whole body is visible from head to shoes with some empty margin around it.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no floor, no shadow, no props, no floating particles. No text, no logo, no watermark. Tall portrait aspect ratio 9:16.
```

**Potret dasar** → `portraits/aruna/neutral.png` — lampirkan `sheet.png`

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft pastel gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy flowing silhouette with many fine floating hair strands and fabric pieces, delicate small ornaments, a limited harmonious palette (navy, white, sky blue, soft gold) with gradient fabrics. Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using exactly the same character from the attached design sheet, create a half-body portrait from the waist up for a visual novel game, facing slightly to the left, centered, whole head visible with empty space above it. Same very cute face, half-up milk-tea brown hair with caramel-gold ends, navy ribbon with long tails and the gold pen-nib hair pin with a tiny star charm, white high-collar blouse with the navy ribbon bow, cropped navy jacket with gold piping, overcoat draped on the shoulders.
Expression: calm and friendly with a soft smile, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) — no gradient, no shadow. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Ekspresi berpose** — setiap ekspresi adalah pose kunci baru: badan berputar, kepala miring dan berpindah, rambut bergerak, plus mimik dan gestur sesuai watak Aruna. Untuk SETIAP ekspresi lampirkan `hero/aruna/sheet.png` (BUKAN neutral.png: bila neutral dilampirkan, Nano hanya mengedit tangan dan kepala tidak bergerak). Kedip tetap melampirkan `neutral.png`. `think` dan `smirk` dipakai banyak dialog, jadi sebaiknya dibuat juga. Bila pose masih terlalu mirip, pakai balasan di bawah.

**Ekspresi smile (senyum)** → `portraits/aruna/smile.png` — lampirkan `hero/aruna/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: bright, sharp and never willing to give up; sweet but openly competitive; lively, open, challenging gestures.
Emotion: happy.
Body (lively and big movement): turned to a three-quarter view facing the left side of the image (about 30 degrees), leaning slightly toward the viewer.
Head and hair: tilted about 15 degrees toward one shoulder, looking at the viewer; the hair swings to one side with the movement.
Face, arms and hands: a bright, sparkling smile with a playful wink, a small peace sign near her cheek, the tablet hugged to her chest with the other arm, ribbon tails bouncing.
Outfit: Her long navy overcoat stays on in this pose, draped over her shoulders like a cape with her arms outside its sleeves: the lining is a gradient from navy to sky blue with fine gold parang batik lines, and its empty sleeves hang down limply at her sides behind her arms and its tails sway a little. Both arms are in front of her body, coming out through the front opening of the overcoat, each whole forearm visible in the cropped navy jacket sleeve with the sky-blue cuff; nothing passes through the overcoat fabric. No hand on the hip.
Keep the tablet with the character (held, or tucked under an arm when both hands are busy); the hands and the tablet stay inside the frame; no new props.
Background: a perfectly flat, solid pure magenta (#FF00FF) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi talk (bicara)** → `portraits/aruna/talk.png` — lampirkan `hero/aruna/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: bright, sharp and never willing to give up; sweet but openly competitive; lively, open, challenging gestures.
Emotion: speaking, in the middle of a sentence.
Body (lively and big movement): almost facing the viewer (turned only about 15 degrees to the left), leaning forward toward the viewer.
Head and hair: pushed slightly forward and turned toward the viewer; the hair swings forward over one shoulder.
Face, arms and hands: challenging openly with a confident grin: leaning forward, pointing straight at the viewer, the tablet held out in the other hand.
Outfit: Her long navy overcoat stays on in this pose, draped over her shoulders like a cape with her arms outside its sleeves: the lining is a gradient from navy to sky blue with fine gold parang batik lines, and its empty sleeves hang down limply at her sides behind her arms and its tails sway a little. Both arms are in front of her body, coming out through the front opening of the overcoat, each whole forearm visible in the cropped navy jacket sleeve with the sky-blue cuff; nothing passes through the overcoat fabric. No hand on the hip.
Keep the tablet with the character (held, or tucked under an arm when both hands are busy); the hands and the tablet stay inside the frame; no new props.
Background: a perfectly flat, solid pure magenta (#FF00FF) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi think (berpikir)** → `portraits/aruna/think.png` — lampirkan `hero/aruna/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: bright, sharp and never willing to give up; sweet but openly competitive; lively, open, challenging gestures.
Emotion: thinking it over.
Body (lively and big movement): turned further to a three-quarter view facing left (about 45 degrees), weight shifted back.
Head and hair: tilted about 20 degrees and turned slightly away, but the eyes slide back toward the viewer; the hair falls to one side.
Face, arms and hands: one arm folded across her waist, its hand cupping the elbow of the other arm; that hand raises the tablet so its top corner rests against her chin, below the lips; eyes narrowed in calculation and glancing sideways at the viewer, the corner of her mouth curling into a small, confident smile as an idea forms.
Outfit: Her long navy overcoat stays on in this pose, draped over her shoulders like a cape with her arms outside its sleeves: the lining is a gradient from navy to sky blue with fine gold parang batik lines, and its empty sleeves hang down limply at her sides behind her arms and its tails sway a little. Both arms are in front of her body, coming out through the front opening of the overcoat, each whole forearm visible in the cropped navy jacket sleeve with the sky-blue cuff; nothing passes through the overcoat fabric. No hand on the hip.
Keep the tablet with the character (held, or tucked under an arm when both hands are busy); the hands and the tablet stay inside the frame; no new props.
Background: a perfectly flat, solid pure magenta (#FF00FF) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi smirk (menyeringai)** → `portraits/aruna/smirk.png` — lampirkan `hero/aruna/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: bright, sharp and never willing to give up; sweet but openly competitive; lively, open, challenging gestures.
Emotion: smug and confident.
Body (lively and big movement): turned to a three-quarter view facing left (about 30 degrees), shoulders pulled back, chest out.
Head and hair: chin raised, tilted back a little, looking down at the viewer from the corner of the eyes; the hair flicked back over the shoulder.
Face, arms and hands: a cheeky, confident grin, chin up, arms crossed loosely in front of her chest, one hand holding the tablet upright against her upper arm.
Outfit: Her long navy overcoat stays on in this pose, draped over her shoulders like a cape with her arms outside its sleeves: the lining is a gradient from navy to sky blue with fine gold parang batik lines, and its empty sleeves hang down limply at her sides behind her arms and its tails sway a little. Both arms are in front of her body, coming out through the front opening of the overcoat, each whole forearm visible in the cropped navy jacket sleeve with the sky-blue cuff; nothing passes through the overcoat fabric. No hand on the hip.
Keep the tablet with the character (held, or tucked under an arm when both hands are busy); the hands and the tablet stay inside the frame; no new props.
Background: a perfectly flat, solid pure magenta (#FF00FF) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi shock (kaget)** → `portraits/aruna/shock.png` — lampirkan `hero/aruna/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: bright, sharp and never willing to give up; sweet but openly competitive; lively, open, challenging gestures.
Emotion: surprised.
Body (lively and big movement): recoiling backward and twisting further to the left (about 45 degrees), shoulders lifted high.
Head and hair: pulled back and turned slightly away, eyes wide on the viewer; the hair flares out from the sudden movement.
Face, arms and hands: both hands flung up, the tablet nearly slipping, eyes huge, ribbon tails and hair strands flicking up.
Outfit: Her long navy overcoat stays on in this pose, draped over her shoulders like a cape with her arms outside its sleeves: the lining is a gradient from navy to sky blue with fine gold parang batik lines, and its empty sleeves hang down limply at her sides behind her arms and its tails sway a little. Both arms are in front of her body, coming out through the front opening of the overcoat, each whole forearm visible in the cropped navy jacket sleeve with the sky-blue cuff; nothing passes through the overcoat fabric. No hand on the hip.
Keep the tablet with the character (held, or tucked under an arm when both hands are busy); the hands and the tablet stay inside the frame; no new props.
Background: a perfectly flat, solid pure magenta (#FF00FF) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi angry (marah)** → `portraits/aruna/angry.png` — lampirkan `hero/aruna/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: bright, sharp and never willing to give up; sweet but openly competitive; lively, open, challenging gestures.
Emotion: angry.
Body (lively and big movement): square to the viewer, leaning forward.
Head and hair: lowered with the chin down, glaring up at the viewer; loose strands of hair swing forward.
Face, arms and hands: a fiery glare with puffed cheeks, leaning forward, one arm pointing accusingly at the viewer, the other hand clutching the tablet tightly against her chest, hair strands bristling.
Outfit: Her long navy overcoat stays on in this pose, draped over her shoulders like a cape with her arms outside its sleeves: the lining is a gradient from navy to sky blue with fine gold parang batik lines, and its empty sleeves hang down limply at her sides behind her arms and its tails sway a little. Both arms are in front of her body, coming out through the front opening of the overcoat, each whole forearm visible in the cropped navy jacket sleeve with the sky-blue cuff; nothing passes through the overcoat fabric. No hand on the hip.
Keep the tablet with the character (held, or tucked under an arm when both hands are busy); the hands and the tablet stay inside the frame; no new props.
Background: a perfectly flat, solid pure magenta (#FF00FF) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi sad (sedih)** → `portraits/aruna/sad.png` — lampirkan `hero/aruna/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: bright, sharp and never willing to give up; sweet but openly competitive; lively, open, challenging gestures.
Emotion: sad.
Body (lively and big movement): turned away to the left (about 60 degrees, close to profile), shoulders slumped and curled inward.
Head and hair: bowed low and turned aside, eyes downcast; the hair falls forward, partly shading the face.
Face, arms and hands: hugging the tablet tightly, eyes teary, looking down, shoulders curled inward, ribbon tails drooping.
Outfit: Her long navy overcoat stays on in this pose, draped over her shoulders like a cape with her arms outside its sleeves: the lining is a gradient from navy to sky blue with fine gold parang batik lines, and its empty sleeves hang down limply at her sides behind her arms and its tails sway a little. Both arms are in front of her body, coming out through the front opening of the overcoat, each whole forearm visible in the cropped navy jacket sleeve with the sky-blue cuff; nothing passes through the overcoat fabric. No hand on the hip.
Keep the tablet with the character (held, or tucked under an arm when both hands are busy); the hands and the tablet stay inside the frame; no new props.
Background: a perfectly flat, solid pure magenta (#FF00FF) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi blink (kedip)** → `portraits/aruna/blink.png` — lampirkan `neutral.png`

```
Using the attached neutral portrait as the exact base, keep everything identical: face, hairstyle, outfit, pose, hands, framing, size, colors and background. Change ONLY the eyes: fully closed in a natural, relaxed blink. No text, no watermark.
```

**Balasan: pose ekspresi masih sama** → di percakapan yang sama

```
The pose is still almost the same as the reference: the head is in the same place. Redraw it with a clearly different pose: turn the whole body to the angle described, tilt the head clearly so it sits in a different place in the frame, and let the hair swing with the movement. Keep the same character, outfit, framing size and background.
```

**Balasan: busana hilang** → di percakapan yang sama, bila mantel atau bagian busana lain tidak tergambar

```
Keep this exact pose, face, expression, hair, framing and background. Add back her long navy overcoat from the design sheet, draped over her shoulders like a cape with her arms outside its sleeves: the lining a gradient from navy to sky blue with fine gold parang batik lines, the empty sleeves and the long tails swinging behind her with the movement. Both arms stay in front of the overcoat, coming out through its front opening. Keep the gold pen-nib hair pin in her bun. Change nothing else.
```

**Balasan: lengan atau tangan janggal** → di percakapan yang sama

```
Keep this exact pose, face, expression, hair, outfit, framing and background. Fix only the arms and hands: each arm connects naturally to its own shoulder and reads clearly from shoulder to elbow to wrist inside its own sleeve. If a cape or a draped coat covers the shoulders, the arm comes out through the front opening, never through the fabric; no torn or cut fabric. Each hand has five fingers and holds the props naturally.
```


**Scene** → `hero/aruna/scene.png` — lampirkan `sheet.png` Aruna, lalu `sheet.png` Satya; juga gambar pertama & terakhir video

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft pastel gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy flowing silhouette with many fine floating hair strands and fabric pieces, delicate small ornaments, a limited harmonious palette (navy, white, sky blue, soft gold) with gradient fabrics. Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using the same character from the first attached design sheet, create a cinematic landscape 16:9 illustration: she stands on a glass-railed balcony high up on a Jakarta skyscraper on the right side of the frame just before sunrise, seen from the side, facing left, her draped overcoat, pleated skirt and long hair swaying in the wind, holding her tablet lowered at her waist, its screen glowing softly. Her face and eyes are clearly fixed on the tall glass building on the left side of the frame, not on the tablet: on a balcony of that building, at about the same height, small in the distance, stands the young man from the second attached design sheet (crimson-red suit, long crimson-red overcoat with gold piping, black hair), facing her, one hand on the railing, his overcoat tails fluttering; his face is not detailed at this distance. Below, a winding road streaked with golden car-headlight trails runs through the city up to a tall monument tower on the horizon. Sky from deep blue to violet to warm orange. No text, no logo, no watermark.
```

**Scene + Satya (edit scene yang sudah jadi)** → `hero/aruna/scene.png` — percakapan baru; lampirkan `scene.png` Aruna yang sudah jadi, lalu `sheet.png` Satya

```
Edit the first attached image, a finished illustration. Keep the young woman exactly as she is: same face, hair, outfit, tablet, pose and place on the balcony on the right. Keep the city, the winding road of golden light trails, the monument tower, the sky, the lighting and the art style exactly the same.
Change only the tall glass building at the left edge: bring it a little further into the frame (up to about 15 percent of the width) and give it a glass-railed balcony at about the same height as hers. On that balcony, small in the distance, stands the young man from the second attached design sheet: black hair, crimson-red suit and long crimson-red overcoat with gold piping. He faces her, one hand on the railing, his overcoat tails fluttering in the wind; his face is not detailed at this distance. The young woman lowers the tablet to her waist (its screen still glowing softly) and turns her head toward him: her face and eyes are clearly fixed on him across the gap, not on the tablet and not on the city, with a subtle, determined little smile.
Landscape 16:9. No text, no logo, no watermark.
```

**Balasan: Aruna belum memandang Satya** → di percakapan yang sama dengan hasil editnya

```
Change only the young woman's head, eyes and the tablet. She lowers the tablet to her waist, its screen still glowing softly, and turns her head further to the left and slightly down, so that her face and eyes look directly at the young man on the far balcony at the left; the line of her gaze clearly goes from her eyes to him, not to the tablet and not to the city. A subtle, determined little smile. Keep everything else exactly the same: her face design, hair, outfit and body pose, the young man, the buildings, the city, the road, the monument, the sky and the lighting.
```

**Scene akhir (bahan video, tidak diunggah)** → `scene-akhir.png` — lampirkan `sheet.png` DAN `scene.png`

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft pastel gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy flowing silhouette with many fine floating hair strands and fabric pieces, delicate small ornaments, a limited harmonious palette (navy, white, sky blue, soft gold) with gradient fabrics. Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using the attached design sheet for the character and the attached scene for the location, light and style, create the same moment a few seconds later: the young woman has turned to face the camera in a three-quarter view, chest-up, with a bright, sparkling smile, holding the tablet against her chest. The sun has just broken over the horizon behind the tall tower and warm golden light falls on her face. Same camera position and framing as the attached scene; the young man on the far balcony at the left stays where he is. Same as the character exactly as in the attached design sheet: the same very cute face with big sparkling amber eyes, half-up milk-tea brown hair with caramel-gold ends, navy ribbon with long tails and the gold pen-nib hair pin with a tiny star charm, white blouse with a navy ribbon bow, cropped navy jacket with gold piping, knee-length navy pleated skirt with opaque black tights, navy overcoat draped over the shoulders with navy-and-gold parang batik lining, slim tablet. Landscape 16:9. No text, no logo, no watermark.
```

**Video diam** → `video/hero/aruna-idle.mp4` — **Flow → Frames to Video: gambar pertama `scene.png`, gambar terakhir `scene.png` (sama)**

```
Original fictional anime character, not a real person. A perfectly seamless 8-second loop that starts and ends on the exact same frame as the provided image. Locked-off static camera on a tripod: no zoom, no pan, no dolly, no camera shake. The young woman keeps exactly the same pose and position for the whole clip; the tablet screen glows softly. Only subtle natural motion: hair, coat and skirt flutter gently in a steady breeze, slow breathing, one natural blink, the small figure of the young man on the far balcony at the left stays in place with only his coat fluttering, city windows twinkle, car headlights flow along the winding road as golden light trails. No cuts, no new objects, no text, no logos.
```

**Video aksi** → `video/hero/aruna-lanjut.mp4` — **Flow → Frames to Video: gambar pertama `scene.png`, gambar terakhir `scene-akhir.png`**

```
Original fictional anime character, not a real person. Starts exactly on the provided first frame and holds perfectly still for half a second, then she turns toward the camera with a bright, sparkling smile and raises the tablet slightly as if presenting it to the city, while the sun breaks over the horizon and traffic light-trails stream along the winding road; the young man on the far balcony at the left stays in place. The camera slowly pushes in and ends exactly on the provided last frame. Keep the character exactly as in the attached design sheet: the same very cute face with big sparkling amber eyes, half-up milk-tea brown hair with caramel-gold ends, navy ribbon with long tails and the gold pen-nib hair pin with a tiny star charm, white blouse with a navy ribbon bow, cropped navy jacket with gold piping, knee-length navy pleated skirt with opaque black tights, navy overcoat draped over the shoulders with navy-and-gold parang batik lining, slim tablet; keep the face and outfit identical to the last frame the whole time. Smooth, natural, cinematic, 8 seconds. No cuts, no text, no logos.
```

**Pose ponsel (gambar terakhir video ponsel)** → `hero/aruna/phone.png` — lampirkan `sheet.png` + `aruna-ponsel-awal.png` (dari Claude, sudah ada di `docs/paket-b/bahan-video/`)

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft pastel gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy flowing silhouette with many fine floating hair strands and fabric pieces, delicate small ornaments, a limited harmonious palette (navy, white, sky blue, soft gold) with gradient fabrics. Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using exactly the same character from the attached design sheet, create the closing shot of a camera move that starts on the attached wide frame: the camera has swung slightly around her and pushed in close. Upper-body shot from the waist up, her body turned three-quarters toward the right side of the frame, placed in the left half of the frame with her face in the upper third. She holds a smartphone in her right hand at chest height and looks down at its screen with a focused little smile; the soft blue light of the screen lights her face. Her tablet is tucked under her left arm. Same very cute face, half-up milk-tea brown hair with caramel-gold ends, navy ribbon with long tails and the gold pen-nib hair pin with a tiny star charm, white blouse with the navy ribbon bow, cropped navy jacket with gold piping and gold star buttons. The right half of the frame is empty background.
Background: the same single solid flat magenta color (#FF00FF) as the attached frame — no gradient, no shadow, no floor. No text, no logo, no watermark. Landscape 16:9.
```

**Video buka ponsel** → `video/hero/aruna-ponsel.mp4` — **Flow → Frames to Video: gambar pertama `aruna-ponsel-awal.png`, gambar terakhir `phone.png`**

```
Original fictional anime character, not a real person. Starts exactly on the provided first frame and ends exactly on the provided last frame. One smooth, quick, continuous camera move like a game menu opening: the camera swings slightly around the character and pushes in to a close upper-body shot, while the young woman lowers her waving hand, takes out her smartphone and looks down at its glowing screen with a little smile, the tablet tucked under her arm. The whole move takes about two seconds; after that the pose is held with only gentle breathing and one blink. Face, hair and outfit stay exactly as in the two frames. The background is one perfectly flat solid magenta color (#FF00FF) for the whole video — no floor, no shadow, no room, no light spill, no particles. Clean anime cel shading identical to the frames. No cuts, no text, no logos.
```

#### Kostum jenjang Aruna (untuk lemari kostum A6b)

Lampirkan key art hasil Nano yang masih berlatar hijau (atau `key.png` dari repo). Kirim hasilnya ke Claude untuk dihapus latarnya.

**Kostum Sidang** → `hero/aruna/key-sidang.png` — lampirkan `key.png` Aruna

```
Edit the attached key art. Keep exactly the same character, face, hair, pose, framing, proportions and art style. Change only the outfit, to this costume: a serious courtroom look for a tax court hearing: a black tailored short jacket with navy piping and the gold star pin, white shirt with a navy neck ribbon, a black pleated knee-length skirt with a sheer navy underlayer, opaque black tights, black Mary Jane shoes with gold star buckles, a long black coat draped over the shoulders with light-blue lining and small gold tassels, the same navy hair ribbon and gold star hair pin, the tablet in a black case.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no floor, no shadow, no props, no floating particles. No text, no logo, no watermark. Tall portrait aspect ratio 9:16.
```

**Kostum Gala** → `hero/aruna/key-gala.png` — lampirkan `key.png` Aruna

```
Edit the attached key art. Keep exactly the same character, face, hair, pose, framing, proportions and art style. Change only the outfit, to this costume: an elegant, modest midnight-blue gala look: a fitted midnight-blue jacket with a high collar, long sleeves and fine gold star embroidery, a long flowing midnight-blue skirt reaching the ankles with sheer light-blue layers sparkling with tiny stars, a long sheer light-blue cape draped from the shoulders with gold tassels, the same navy hair ribbon and gold star hair pin, navy heels with gold star buckles. Shoulders and legs stay covered.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no floor, no shadow, no props, no floating particles. No text, no logo, no watermark. Tall portrait aspect ratio 9:16.
```


## Ekspresi berpose — sistem ekspresi karakter

Diperbarui 9 Des 2026. Sebelumnya prompt ekspresi hanya mengubah mimik ("Change ONLY the facial expression"), sehingga postur, tangan, dan pose tidak berubah. Sekarang **setiap ekspresi adalah pose penuh: mimik + bahasa tubuh**, disesuaikan dengan **watak** tiap tokoh.

### Aturan

1. **Pose kunci baru, bukan editan** (diperbarui 10 Des). Setiap ekspresi digambar sebagai pose baru dari **lembar desain**, bukan dengan mengedit `neutral.png`. Dua percobaan Aruna 10 Des: selama neutral.png yang dilampirkan, Nano memperlakukannya sebagai tugas mengedit, sehingga kepala dan badan tetap persis di tempat dan hanya tangan serta mimik yang berubah, walau prompt meminta kepala bergerak. Yang tetap sama hanya ukuran tokoh dan posisi pinggang di tepi bawah. Sudut badan dan kepala per emosi ditulis dengan angka derajat, dan rambut ikut bergerak. Game menghaluskan pergantian pose dengan crossfade.
2. **Benda khas ikut beraksi.** Setiap tokoh punya "benda di tangan" (kalkulator, tablet, buku, pena emas, …) yang dipakai dalam gestur: diacungkan saat menang, dipeluk saat sedih, nyaris terlepas saat kaget.
3. **Tanpa simbol komik** (tetes keringat, tanda marah, kilau), tanpa balon kata, tanpa teks.
4. **blink.png tetap teknis:** satu-satunya ekspresi yang melampirkan `neutral.png`: pose sama persis, hanya mata terpejam. Game memakainya hanya saat ekspresi aktif neutral.
5. **Tanpa perumpamaan benda** di gestur, karena Nano menggambar perumpamaan secara harfiah ("seperti tongkat dirigen" bisa jadi tongkat sungguhan).
6. **Busana khas dikunci di prompt protagonis** (10 Des). Pada uji Aruna talk, mantel yang disampirkan di bahu hilang ketika lengan terentang, dan pada uji think tangan keluar dari kain mantel. Prompt Satya & Aruna kini punya baris `Outfit:` yang menyebut mantelnya dan cara lengan keluar dari bukaan depan mantel. Pose tangan di pinggang dihapus dari Aruna (think, smirk, angry): di bawah mantel yang disampirkan, Nano tidak bisa memutuskan lengan itu di dalam atau di luar mantel, sehingga tangan tampak keluar dari kain. Gantinya, kedua lengan selalu di depan badan. Bila tetap terjadi, pakai balasan busana hilang atau lengan janggal di bawah.

### Berkas per tokoh

| Kelompok | Berkas |
|---|---|
| Satya & Aruna | neutral, smile, talk, think, smirk, shock, angry, sad, blink |
| Karakter Penting | neutral, smile, talk, shock, angry, sad, blink (Arky: + think, smirk opsional) |
| Karakter Spesial | neutral, smile, talk, blink |

### Watak

| Watak | Cara bergerak | Jumlah | Contoh tokoh |
|---|---|---|---|
| **Berwibawa** | dignified and authoritative; upright posture, small, deliberate, economical movements, never fidgety | 13 | Prof. Kirana Larasati, Gunawan Hartanto, Dr. Halim Sudarsono, CPA, Ratu Anindita, Dirga Samudra, Prof. Dr. Arky Ristiandicta … |
| **Elegan** | elegant and graceful; poised posture, flowing lines, refined hand gestures with curved wrists and soft fingertips | 14 | Clara Wijaya, Meiliana Tan, Margaret Sihombing, CPA, Larasati Dewi, Puspa Anindita, Lily Hartono … |
| **Ceria** | playful and bubbly; big, bouncy, expressive movements, leaning toward the viewer | 25 | Fikri Ramadhan, Tika Rahmawati, Dimas Prakoso, Nina Kusuma, Nurul Hidayah, Putri Ayu … |
| **Ramah** | friendly and warm; open, welcoming body language, relaxed shoulders, leaning gently toward the viewer | 13 | Dewi Anggraini, Wulan Kartika, Joko Susilo, Bu Sri, Bu Wati, Mbak Lina … |
| **Analitis** | cool and analytical; minimal, precise gestures, steady gaze, contained posture | 25 | Yusuf Hakim, Ak., CPA, Reza Mahendra, Adrian Wijaya, Benny Setiadi, CPA, Intan Permatasari, Teddy Kurniawan, MAPPI … |
| **Tegas** | sharp, decisive and competitive; strong, direct movements, squared shoulders, intense eyes | 16 | Nadia Halim, Ayu Lestari, ADIT, Gilang Saputra, Lestari Wibowo, Sarah Halim, CPA, Hamid Al-Katiri … |
| **Lembut** | gentle and soft-spoken; small, close-to-the-body gestures, slightly lowered head, shy warmth | 5 | Sekar Ayuningtyas, Ratih Purnamasari, Dina Rahma, Sumiati, Nadine |
| **Santai** | laid-back and humorous; loose, easygoing posture, lazy shrugs, a relaxed weight shift | 14 | Raka Pradipta, Hendra Gunawan, Hasan Basri, Agus Firmansyah, Rudi Siregar, Pak Darto … |
| **Enerjik** | sporty and energetic; bold, physical movements, chest out, broad shoulders | 5 | Bima Santoso, Yoga Pratama, Surya Atmaja, MAPPI, Tegar Wiratama, Anwar Sanusi |
| **Nyentrik** | quirky and eccentric; unusual, theatrical gestures, curious head tilts | 1 | Kenneth Halim |

Watak, benda di tangan, dan gestur setiap ekspresi per tokoh: `docs/desain/karakter_ikonik.json` (kolom `temper`, `prop`, `gest`) dan `docs/paket-b/DESAIN_KARAKTER_IKONIK.md`. Prompt siap salin: Jalur Cepat, tab Karakter dan tab Aset Satya/Aruna.

### Sudut badan, kepala, dan rambut per emosi

Arah hadap tetap ke kiri gambar (seperti potret dasar); yang berubah besar putaran, condong, miring kepala, arah pandang, dan gerak rambut. Besar gerakannya mengikuti watak (`[AMP]`).

| Emosi | Badan | Kepala & rambut |
|---|---|---|
| smile | turned to a three-quarter view facing the left side of the image (about 30 degrees), leaning slightly toward the viewer | tilted about 15 degrees toward one shoulder, looking at the viewer; the hair swings to one side with the movement |
| talk | almost facing the viewer (turned only about 15 degrees to the left), leaning forward toward the viewer | pushed slightly forward and turned toward the viewer; the hair swings forward over one shoulder |
| think | turned further to a three-quarter view facing left (about 45 degrees), weight shifted back | tilted about 20 degrees and turned away, eyes looking up and to the side; the hair falls to one side |
| smirk | turned to a three-quarter view facing left (about 30 degrees), shoulders pulled back, chest out | chin raised, tilted back a little, looking down at the viewer from the corner of the eyes; the hair flicked back over the shoulder |
| shock | recoiling backward and twisting further to the left (about 45 degrees), shoulders lifted high | pulled back and turned slightly away, eyes wide on the viewer; the hair flares out from the sudden movement |
| angry | square to the viewer, leaning forward | lowered with the chin down, glaring up at the viewer; loose strands of hair swing forward |
| sad | turned away to the left (about 60 degrees, close to profile), shoulders slumped and curled inward | bowed low and turned aside, eyes downcast; the hair falls forward, partly shading the face |

Bila pose masih terlalu mirip, balas:

```
The pose is still almost the same as the reference: the head is in the same place. Redraw it with a clearly different pose: turn the whole body to the angle described, tilt the head clearly so it sits in a different place in the frame, and let the hair swing with the movement. Keep the same character, outfit, framing size and background.
```

Bila ada bagian busana yang hilang (mantel, jubah, jaket, syal, aksesori), balas:

```
Keep this exact pose, face, expression, hair, framing and background. Compare the outfit with the attached design sheet: a part of it is missing (for example a coat, cape, jacket, scarf or accessory). Add every missing part back exactly as in the design sheet, worn naturally in this pose. Change nothing else.
```

Bila lengan atau tangan janggal (keluar dari kain, tersambung salah, jari tidak lima), balas:

```
Keep this exact pose, face, expression, hair, outfit, framing and background. Fix only the arms and hands: each arm connects naturally to its own shoulder and reads clearly from shoulder to elbow to wrist inside its own sleeve. If a cape or a draped coat covers the shoulders, the arm comes out through the front opening, never through the fabric; no torn or cut fabric. Each hand has five fingers and holds the props naturally.
```

### Protagonis

**Satya** — calm and principled with a quiet, dry sense of humor; precise, economical gestures, upright posture. Benda di tangan: the gold fountain pen. Besar gerakan: controlled but clearly visible.

| Ekspresi | Gestur |
|---|---|
| smile | a quiet, genuine smile, eyes softening; he draws the gold fountain pen from his breast pocket and turns it once between his fingers, the other hand relaxed in his trouser pocket |
| talk | explaining with calm precision: the gold fountain pen held up between two fingers and pointed slightly forward, the other hand in his trouser pocket, a slight forward lean, steady eye contact |
| think | one arm across his chest supporting the other elbow, the gold fountain pen resting against his lower lip, eyes half-lidded and turned aside, a faint crease between the brows, calculating |
| smirk | a quietly amused half-smile, one eyebrow raised, straightening a gold cufflink with the other hand, chin lifted a little |
| shock | eyes widened, a half-step back, the gold fountain pen frozen in mid-air, the open overcoat swinging |
| angry | controlled anger: jaw set, eyes narrowed, one hand tightening the knot of his gold tie, the other gripping the gold fountain pen |
| sad | eyes lowered, one hand pressed to his forehead, shoulders dropped, the overcoat hanging heavy |

**Aruna** — bright, sharp and never willing to give up; sweet but openly competitive; lively, open, challenging gestures. Benda di tangan: the tablet. Besar gerakan: lively and big.

| Ekspresi | Gestur |
|---|---|
| smile | a bright, sparkling smile with a playful wink, a small peace sign near her cheek, the tablet hugged to her chest with the other arm, ribbon tails bouncing |
| talk | challenging openly with a confident grin: leaning forward, pointing straight at the viewer, the tablet held out in the other hand |
| think | one arm folded across her waist, its hand cupping the elbow of the other arm; that hand raises the tablet so its top corner rests against her chin, below the lips; eyes narrowed in calculation and glancing sideways at the viewer, the corner of her mouth curling into a small, confident smile as an idea forms |
| smirk | a cheeky, confident grin, chin up, arms crossed loosely in front of her chest, one hand holding the tablet upright against her upper arm |
| shock | both hands flung up, the tablet nearly slipping, eyes huge, ribbon tails and hair strands flicking up |
| angry | a fiery glare with puffed cheeks, leaning forward, one arm pointing accusingly at the viewer, the other hand clutching the tablet tightly against her chest, hair strands bristling |
| sad | hugging the tablet tightly, eyes teary, looking down, shoulders curled inward, ribbon tails drooping |

### Susunan prompt

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: [MANNER].
Emotion: [EMOTION].
Body ([AMP] movement): [BODY].
Head and hair: [HEAD].
Face, arms and hands: [GESTURE].
Keep [PROP] with the character (held, or tucked under an arm when both hands are busy); the hands and [PROP] stay inside the frame; no new props.
Background: a perfectly flat, solid [CHROMA] filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

Versi potret (tokoh tanpa lembar desain), paragraf pertama diganti:

```
Create a NEW waist-up portrait illustration of the character in the attached portrait: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. Do not edit or trace the attached image: draw a fresh, clearly different pose. The whole body turns, the head tilts and sits in a clearly different place in the frame, the hair moves.
```

```
Using the attached neutral portrait as the exact base, keep everything identical: face, hairstyle, outfit, pose, hands, framing, size, colors and background. Change ONLY the eyes: fully closed in a natural, relaxed blink. No text, no watermark.
```

### Perilaku di game (A3 dan B2)

- Ganti ekspresi dengan crossfade 180–220 ms + "mendarat" halus; kotak potong dan skala sama untuk semua ekspresi satu tokoh, rata bawah-tengah. Kepala dan badan memang berpindah antarpose; crossfade yang membuatnya terasa seperti gerakan.
- Bicara tidak lagi bergantian frame talk ↔ neutral; diganti ayunan halus seirama ketikan.
- Kedip hanya saat ekspresi neutral.
- Ekspresi yang belum ada: think → neutral, smirk → smile, lainnya → neutral.


## B6 — Kartu karakter & animasi rekrut

Kerjakan setelah ada gambar kartu di `public/art/cards/<id>.png` (prompt "Kartu rekrut" di Arsip Desain Karakter) atau minimal potret `neutral.png`. Tanpa gambar pun tetap jalan memakai potret SVG.

```
Tugas AIS-B6: tampilkan Karakter Penting dan Karakter Spesial sebagai KARTU bergaya game gacha, dengan animasi pengungkapan saat merekrut. Logika rekrut, peluang, biaya, dan angka tidak berubah. Data desain (julukan, palet, aura, rarity): docs/desain/karakter_ikonik.json — salin ke public/data/karakter_ikonik.json saat build (jangan diketik ulang).

1. Komponen kartu (src/cards/): rasio 2:3; gambar public/art/cards/<id>.png bila ada, selain itu neutral.png dari portraits (latar dihapus, pemuat B2) di atas latar gradien dari palet tokoh, selain itu potret SVG mesin. Bingkai per rarity bergaya grafis modern (dunia nyata, bukan fantasi — tegas seperti poster/majalah, potongan diagonal, halftone, aksen foil emas): C perak polos; B garis hijau giok; A biru safir dengan potongan sudut; S ungu kecubung dengan aksen foil emas; SS emas dengan blok warna sesuai field aura dan kilau foil yang berjalan. Di bawah: nama (huruf serif emas), julukan, pekerjaan, bintang rarity. Ketuk kartu → balik (flip 3D) menampilkan bio, trait/keahlian, dan statistik dari data mesin.
2. Animasi rekrut: bungkus recruitSpecial(id, cb) dan makePartner(id) — SETELAH fungsi asli berhasil, tampilkan urutan pengungkapan ±3 dtk yang bisa dilewati: layar meredup → amplop/berkas tersegel jatuh ke meja → segel pecah dengan sapuan grafis warna rarity (SS: kilat foil emas + dentum lembut, S: potongan-potongan ungu yang berputar) → kartu berputar masuk dan berhenti di tengah → kalimat sapaan tokoh (dari data mesin bila ada, mis. lines.meet) → tombol "Lanjut". Hanya tampilan; jangan mengubah hasil rekrut.
3. Daftar tim: di menu Tim & SDM dan Relasi, tampilkan anggota sebagai grid kartu kecil (urut rarity lalu nama) dengan saringan pekerjaan; kartu yang belum direkrut tampil sebagai siluet terkunci dengan petunjuk lokasi (field loc) bila mesin sudah menampilkannya.
4. Galeri "Arsip Karakter" baru di ⚙️ atau Trofi: semua kartu karakter (131 tokoh + Satya & Aruna; karakter rahasia Arky tetap siluet tanpa nama sampai ditemui), yang terkunci berupa siluet; hitungan terkumpul/total per rarity.
5. Performa: gambar kartu diperkecil ke lebar maks. 720 px saat dimuat dan di-cache; animasi memakai transform/opacity saja; hormati prefers-reduced-motion (hanya fade).

Uji: rekrut tokoh C, A, S, SS (pakai cheat/simpanan uji bila ada), buka Tim & SDM, buka Arsip Karakter, tanpa gambar kartu sama sekali.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, lalu ringkasan sederhana untuk pemilik.
```

Setelah agen selesai: coba di pratinjau → tab **GitHub** → Commit message `AIS-B6: kartu karakter` → **Push changes** → minta Claude mereview.


## B3 — Pasang musik dari aplikasi Gemini

Kerjakan setelah MP3 diunggah ke `public/audio/bgm/` dan perubahan GitHub ditarik ke AI Studio.

```
Tugas AIS-B3: pakai musik MP3 buatan pemilik (Lyria di aplikasi Gemini) di public/audio/bgm/ menggantikan musik prosedural bawaan bila berkasnya ada.

Kunci lagu (nama berkas tanpa .mp3): title, lobby, work, quest, study, tense, court, mini (sama dengan kunci setMusic(name) di mesin), ditambah gala (upacara penghargaan/ITR), menang dan kalah (stinger pendek).

1. Manifest otomatis public/audio/bgm/manifest.json lewat skrip sebelum dev/build (boleh digabung dengan skrip manifest B2).
2. Bungkus setMusic(name, force) dan stopMusic(): bila ada MP3 untuk kunci itu, putar lewat Web Audio/HTMLAudio dengan loop, crossfade 1,5 detik antar lagu, volume mengikuti pengaturan musik mesin; bila tidak ada, jalankan musik prosedural asli. Hormati aturan audio browser (mulai setelah interaksi pertama).
3. Loop mulus: deteksi hening di awal/akhir berkas dan potong saat diputar (trim), crossfade ekor ke awal ±1 detik. Samakan kekerasan suara antarlagu (normalisasi sederhana dari puncak/RMS saat pertama dimuat) dan simpan faktor gain di cache.
4. Stinger: putar 'menang' saat menang sidang/keberatan/battle, lulus ujian, naik pangkat; 'kalah' saat kalah/gagal. Musik latar diturunkan sementara lalu kembali. 'gala' dipakai saat upacara Anugerah & ITR (fungsi yearEnd/itrCeremony).
5. Hemat data: muat lagu saat pertama dibutuhkan, simpan cache; maksimal 2 lagu di memori.
6. ⚙️: tombol "Daftar lagu" berisi lagu yang terpasang dan pemutar uji.
7. Laporan ke pemilik: lagu yang terpasang, yang belum ada, dan berkas yang namanya tidak dikenali.

Uji: judul → lobby → kerja → SP2DK → sidang → menang/kalah → kembali ke lobby; matikan/nyalakan musik; mode tanpa MP3 tetap jalan.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, commit & push "AIS-B3: musik", lalu ringkasan sederhana untuk pemilik.
```


## B4 — Pasang film pembuka dari aplikasi Gemini

Kerjakan setelah klip MP4 diunggah ke `public/video/` dan perubahan GitHub ditarik ke AI Studio. Latar bergerak layar mulai (`public/video/start-loop.mp4`) dan gambar kunci (`public/art/bg/start.webp`) sudah dipakai otomatis oleh A0 — prompt ini hanya untuk film pembuka.

```
Tugas AIS-B4: sisipkan film pembuka buatan pemilik (Veo di aplikasi Gemini) ke urutan pembuka A0, di antara LOGO GAME dan LAYAR MULAI.

1. Klip: public/video/pembuka-1.mp4 … pembuka-N.mp4 (urut angka; deteksi otomatis lewat manifest seperti B2/B3). Bila tidak ada klip, urutan A0 tetap seperti sekarang.
2. Hanya diputar pada kunjungan pertama dan bila pemain memilih "Putar film pembuka" di Pengaturan layar mulai (tambahkan opsi itu, simpan di 'll_intro_prefs'). Kunjungan berikutnya: lewati.
3. Putar berurutan layar penuh, object-fit cover, sambungan crossfade 0,5 dtk, muted (suara klip tidak dipakai); musik 'title' mesin mengiringi bila AudioContext sudah terbuka.
4. Tombol "Lewati ›" kecil di kanan bawah selalu ada; ketukan di mana pun juga melewati.
5. Klip terakhir memudar langsung ke layar mulai (logo kecil di kiri atas muncul dengan sapuan cahaya).
6. Hemat: pramuat hanya klip berikutnya; bila navigator.connection.saveData aktif atau koneksi lambat, lewati film.

Uji: 0, 1, dan 5 klip; lewati di tengah; kunjungan kedua; opsi "Putar film pembuka".

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, lalu ringkasan sederhana untuk pemilik.
```


# RANCANGAN RIVAL

## Rivalitas Satya × Aruna — desain

Keputusan pemilik (29 Nov 2026):
- Hanya dua protagonis, **Satya** dan **Aruna**. Model Aruna berhijab dihapus.
- Tokoh yang tidak dipilih pemain menjadi **Rival** sepanjang cerita.
- Rivalitas terasa di hampir semua menu, bukan hanya di peringkat kantor.
- Di puncak cerita, Rival mengakui kekalahan, lalu bisa direkrut sebagai karakter penting tier **Mythic**.
- **Mythic hanya dua: Rival dan Arky.** Prof. Kirana Larasati dan Ratu Anindita tetap ada, tetapi turun menjadi **Legendary**. Piramida rarity dirapikan (sudah diterapkan Claude di `R5_MAP`, `public/engine/game_v50_core.js`):
  - Karakter penting (40 + Rival + Arky): Common 8 · Uncommon 8 · Rare 8 · Epic 6 · Unique 6 · Legendary 4 · Mythic 2.
  - Karakter spesial (90): Common 22 · Uncommon 21 · Rare 16 · Epic 14 · Unique 11 · Legendary 6 · Mythic 0.
- Ada satu karakter rahasia baru, **Prof. Dr. Arky Ristiandicta**: Mythic, semua stat maksimum grade SS, memegang **semua** gelar dan sertifikasi tertinggi, dan syarat temunya paling berat di seluruh game.
- Rival **seangkatan Brevet dan sekantor** di awal, lalu pindah ke firma pesaing saat persaingan memanas.

### Siapa Rival-nya

Warna rival: **Satya merah crimson**, **Aruna biru tua + biru langit**; keduanya berbagi emas. Di emblem logo, Satya di sisi hangat dan Aruna di sisi sejuk.

| Pemain memilih | Rival | Watak Rival | Firma Rival (Bab 3+) |
|---|---|---|---|
| Satya | **Aruna**, Sang Fajar | Cerah, tajam, pantang menyerah; menantang terang-terangan | Fajar Aruna & Rekan |
| Aruna | **Satya**, Sang Penjaga Neraca | Tenang, berprinsip, jenaka diam-diam; menantang dengan data | Satya Neraca & Rekan |

Rival memakai aset tokoh yang sama: `key.png`, potret dialog `portraits/<id>/`, chibi, dan scene. Nama Rival tetap bawaan (Satya/Aruna), walaupun pemain mengganti nama tokohnya sendiri.

### Alur cerita: "Jalan Dua Pena"

| Bab | Nama | Kapan mulai | Inti |
|---|---|---|---|
| 1 | Seangkatan | Hari pertama | Rival diperkenalkan di kantor pertama, satu meja, satu angkatan Brevet. Rival menyatakan tidak mau jadi nomor dua. |
| 2 | Satu Atap | Minggu ke-2 | Duel Mingguan di kantor; adu cepat naik pangkat; Rival ikut kelas dan ujian yang sama. |
| 3 | Berpisah Jalan | Pemain naik ke pangkat ke-3, atau hari ke-120 | Rival keluar, bergabung ke lalu memimpin firma pesaing. Mulai muncul di peringkat firma akhir tahun. |
| 4 | Arena | Setelah Bab 3 | Bentrok di banyak arena: ujian, tender klien, peradilan semu, penghargaan tahunan, berebut karakter penting, portofolio. |
| 5 | Puncak | Grade pemain ≥ S, menang ≥ 8 duel, dan sudah tahun ke-2 | **Duel Puncak** 3 babak: ujian kilat, presentasi kasus, sidang semu final. Kalah = tantang ulang tahun depan. |
| 6 | Pengakuan | Menang Duel Puncak | Rival mengakui kekalahan. Pilihan **Rekrut Rival** terbuka; Rival menjadi karakter penting Mythic. |

### Lambang rivalitas di logo

Emblem logo menggambarkan inti hubungan mereka. Satya dan Aruna jatuh melintasi langit sambil **saling meraih tangan**, dan **judul game berdiri tepat di antara tangan mereka**: Satya meraih dari atas, Aruna dari bawah. Mereka tidak bertarung. Mereka saling mengejar, masing-masing ingin diakui oleh yang lain, dengan perasaan yang tidak terucap di balik persaingan profesional. Judul 本懐 ("cita-cita yang lama didambakan") adalah hal yang sama-sama mereka raih.

Di Bab 6, saat Rival mengakui kekalahan dan bergabung, adegan pengakuannya boleh menggemakan momen ini: dua tangan yang akhirnya bersentuhan. Prompt lengkapnya ada di `docs/paket-b/PROMPT_LOGO_JUDUL.md`.

### Arena rivalitas (menu yang sudah ada)

| Menu | Bentuk rivalitas |
|---|---|
| **Kantor / Berangkat kerja** | Bab 2: Duel Mingguan tiap Jumat. Atasan memberi kasus yang sama; jawab 3 soal, lalu skormu dibandingkan dengan skor Rival. Pemenang mendapat bonus KPI dan reputasi. |
| **Karier** | Adu naik pangkat. Bila Rival naik lebih dulu, ada adegan singkat. Kartu karier menampilkan pangkat Rival di samping pangkatmu. |
| **Pendidikan** | Rival mengambil ujian yang sama di minggu yang sama. Hasil ujian menampilkan perbandingan nilai dan peringkat angkatan. Rival juga mengumpulkan sertifikatnya sendiri. |
| **Proyek / Bisnis / Holding** | Bab 4: **Tender klien besar** ±3 minggu sekali. Duel 3 soal ditambah satu pilihan strategi negosiasi; pemenang mendapat klien dengan fee ×3. Firma Rival masuk peringkat firma akhir tahun. |
| **Pengadilan Pajak** | Sekali setahun: **Kompetisi Peradilan Semu Pajak Nasional**. Memakai modul sidang yang ada, dengan Rival sebagai kuasa pihak lawan. |
| **Relasi** | Saat pemain pertama kali bertemu karakter penting Rare ke atas, kadang Rival sudah lebih dulu mendekatinya. Karakter itu meminta pembuktian kecil sebelum keakraban bisa naik di atas 20. |
| **Investasi** | Akhir tahun: perbandingan imbal hasil portofolio dengan Rival. |
| **Simulasi** | Mode "Tantangan Rival": kuis berwaktu melawan skor Rival. |
| **Akhir tahun** | Penghargaan **Konsultan Muda Terbaik**: skor gabungan pemain melawan Rival (reputasi, sertifikat, pendapatan, rekor duel). |
| **Ponsel Karier** | Aplikasi baru **Rival**: potret, firma, pangkat, grade, rekor menang–kalah, bab & progres, jadwal bentrok berikutnya, perbandingan, dan pesan Rival. |
| **Kabar / Berita** | "Kabar Rival" mingguan: Rival lulus ujian, menang tender, naik pangkat, dan sebagainya. |
| **Trofi** | Trofi baru: Duel Pertama, 10 Kemenangan Duel, Juara Peradilan Semu, Konsultan Muda Terbaik, **Pengakuan Sang Rival** (platinum), Rekan Sejati (rekrut Rival). |

### Kekuatan Rival (supaya selalu menegangkan)

- Rival punya 7 stat, level, grade, pangkat, dan sertifikat sendiri, yang tumbuh harian.
- Kekuatan Rival **mengikuti** kekuatan pemain dengan pita ketat: Bab 1–3 sekitar 3–10% di atas pemain, Bab 4–5 sekitar 0–5% di atas. Tidak pernah lebih dari 15% di atas atau 20% di bawah.
- Skor duel Rival = peluang jawab benar dari kekuatannya ± acak kecil. Pemain menang karena jawabannya sendiri, bukan karena dadu.
- Kalah duel tidak menghukum berat: hanya kehilangan bonus atau klien tender, tanpa denda uang besar.

### Rekrut Rival (Bab 6)

- Rival menjadi karakter penting **Mythic**, grade SS, dengan stat ≈ stat pemain saat itu. Keakraban awal 60.
- Rival bisa direkrut ke tim atau firma seperti karakter penting lain.
- Kisah 3 langkah "Kisah <Rival>".
- Ciri khusus **Rival Sejati**: +8% akurasi tim pada topik keahlian Rival, dan Duel Mingguan berubah menjadi Latihan Bersama yang memberi XP.
- Kirana dan Ratu tidak berubah.

### Karakter rahasia: Arky Ristiandicta

| Bidang | Isi |
|---|---|
| Nama tampil | **Prof. Dr. Arky Ristiandicta** |
| Gelar lengkap | Prof. Dr. Arky Ristiandicta, S.E., S.H., Ak., M.Ak., M.H., M.B.A., LL.M., Ph.D., CA, CPA, CPMA, FCCA, CFA, FCMA, CGMA, CTA, ADIT, CIA, CISA, FRM |
| Izin & sertifikasi Indonesia | Brevet A, B, C · Konsultan Pajak Sertifikat C (UKP A–C) · Kuasa Hukum Pengadilan Pajak, termasuk bidang kepabeanan & cukai · Advokat · Penilai Publik (properti & bisnis) · Akuntan Publik · Akuntan Berpraktik · Ahli Kepabeanan · anggota asosiasi profesi |
| Julukan | Sang Arsitek |
| Kelompok / tier | Karakter penting · **Mythic** · bingkai khusus "Rahasia" |
| Grade & stat | SS; ketujuh stat = batas maksimum grade SS untuk Mythic |
| Rekam jejak | Tak terkalahkan di Pengadilan Pajak, baik sengketa pajak maupun kepabeanan dan cukai · memimpin perundingan MAP dan APA lintas negara · kuasa dan ahli dalam arbitrase internasional · penilai untuk transaksi lintas negara dan IPO dual listing · advokat sengketa korporasi dan keuangan · pembicara tetap di forum pajak dan keuangan dunia |
| Karier | Mantan pegawai DJP, lalu perusahaan swasta nasional, perusahaan PMA, kantor konsultan pajak, hingga BUMN terbuka yang multinasional dan tercatat di dua bursa |
| Bio | Mantan pegawai DJP yang menempuh hampir semua sisi dunia pajak dan keuangan. Tak pernah kalah di Pengadilan Pajak, memimpin perundingan MAP dan APA lintas negara, dan menjadi kuasa di arbitrase internasional. Namanya disegani di forum keuangan dunia. Kabarnya, dialah yang merancang jalur yang sedang kamu tempuh. |
| Muncul | Hanya Sabtu malam di Lounge |
| Syarat bertemu | **Semua** syarat berikut: (1) **semua** sertifikasi dan izin yang ada di game; (2) trofi Dikabulkan (menang di Pengadilan Pajak), Disumpah (Advokat), Ahli yang Dipercaya Majelis, Sepakat di Muka (APA), Lintas Benua (cabang di 3 negara), dan Panggilan Legenda (perusahaan Mythic); (3) trofi rival Juara Peradilan Semu, Konsultan Muda Terbaik, dan Rekan Sejati (Rival direkrut); (4) sudah bertemu Prof. Kirana dan Ratu; (5) reputasi ≥ 800 |
| Tampil di daftar Relasi | Sama sekali tidak tampil sebelum Rival direkrut. Sesudahnya tampil sebagai "???" bingkai Rahasia dengan hitungan syarat terpenuhi, tanpa membuka syarat yang belum terpenuhi. |

### Penyimpanan

- Kunci save tetap `taxpro_story_v2`, dan `?parity` tidak berubah.
- Data baru ada di `S.rival` dan trofi baru.
- Save lama otomatis mendapat Rival (dari `S.look.g`: laki-laki → Aruna, perempuan → Satya). Babnya ditentukan dari kemajuan pemain, tanpa adegan Bab 1 bila save sudah lewat hari ke-7.


# AKHIR

## Z — APK Android (landscape, offline)

Kerjakan paling akhir, setelah Paket A dan aset Paket B yang kamu inginkan sudah terpasang. Sebelumnya unggah 68 PDF dari paket offline v6.0 (folder `aturan/`) ke `public/aturan/` lewat github.com (maks. 100 berkas & 25 MB per berkas sekali unggah). Dokumen UN tidak diunggah (hak cipta UN).

```
Tugas AIS-Z: bungkus game menjadi APK Android dengan Capacitor, tanpa mengubah game.

1. Tambahkan Capacitor (@capacitor/core, @capacitor/cli, @capacitor/android). appId "id.byonds.financialpathway", appName "本懐 Phantasy: The Financial Pathways" (nama pendek di layar ponsel: "本懐 Phantasy"), webDir "dist".
2. "npm run build" menghasilkan dist/ yang memuat index.html, boot.js, engine/, data/, lib/, aturan/ (68 PDF), art/, audio/, video/ — semuanya jalan offline tanpa internet (tidak ada skrip dari CDN; pdf.js dari lib/; tanpa panggilan API AI).
3. Android: orientasi landscape (android:screenOrientation="sensorLandscape"), layar penuh imersif, warna splash sesuai tema, ikon dari public/art/brand/icon-1024.png bila ada (latar polos dihapus seperti logo A0b, lalu ditaruh di atas latar navy #0b1426 untuk ikon adaptif), bila tidak dari public/art/brand/emblem-title.svg.
4. Tombol kembali Android: tutup modal/kembali ke menu sebelumnya; di lobby tanya "Keluar dari game?".
5. Save tetap di localStorage WebView dengan kunci 'taxpro_story_v2'. Tambahkan di ⚙️ "Ekspor save" (bagikan/simpan .json) dan "Impor save".
6. Suara A4 memakai TTS Android (pastikan speechSynthesis berjalan di WebView; bila tidak, pakai plugin TTS Capacitor yang setara).
7. GitHub Actions .github/workflows/android-apk.yml: checkout → Node 20 & JDK 21 → npm ci (commit package-lock.json) → npm run build → npx cap add android bila belum ada → npx cap sync android → ./gradlew assembleDebug → unggah app-debug.apk sebagai artifact. Jalan saat push ke main dan manual (workflow_dispatch).
8. Dokumentasikan cara memasang APK debug di docs/APK.md (bahasa sederhana).

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, commit & push "AIS-Z: APK", lalu ringkasan sederhana untuk pemilik.
```

Setelah workflow hijau: tab **Actions** di repo GitHub → run terakhir → unduh **app-debug.apk** → pasang di ponsel (izinkan "instal dari sumber tidak dikenal").

