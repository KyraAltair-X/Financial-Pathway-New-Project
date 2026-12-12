# Audit UI — ciri "doodle" dan rencana rombak (AIS-U0, 11 Des 2026)

Dibuat Claude dengan menjalankan game di server uji lokal (Chromium, 1280×720 dan 844×390) dan memindai `public/engine/*.js` serta `src/`.
Tangkapan sebelum/sesudah U0: `docs/ui/shots/U0/`.

## Ringkasan

| Ciri doodle | Temuan | Status / tugas |
|---|---|---|
| Huruf membulat M PLUS Rounded 1c dari Google Fonts | `index.html` (memuat dari jaringan, gagal saat offline) | **Selesai U0**: dihapus; teks Inter, judul Montserrat, kanji Noto Serif JP, semuanya dibundel lokal |
| Emoji sebagai ikon | **1.481 pemakaian, 248 jenis** di `public/engine/*.js` dan `src/` | **Selesai U0**: semua 248 jenis (+3 cadangan) terpetakan ke ikon @mdi/js; diganti otomatis di layar. Belum terpetakan: **0** |
| Tombol & panel datar membulat, warna pastel acak | `.btn`, `.box`, `.pill`, `.item`, `.opt`, `.slot`, `#modal`, `#toast` | **Selesai U0** (gaya global). Tata letak per layar: **U1–U4 selesai** |
| Ruangan/lokasi SVG datar | `art.js` `room`, `homeScene`, `homeInterior`, `courtBG`, `negoBG`; `game_v3.js` `locScene`; `game_ui.js` `setBg` | **U2 selesai**: latar bergambar atau sinematik. Sisa: `homeInterior` (perabot pemain di layar Rumah) tetap SVG; butuh gambar perabot dari Nano → U5/aset |
| Tokoh chibi/SVG | `art.js` `portrait`, `game_v34_art.js` `chibi`, `.hchibi` di lobby, figur di Perlengkapan, daftar Relasi | **U2 selesai** untuk panggung & semua `portrait()` di daftar (avatar wajah/monogram). **U3**: hakim/lawan sidang jadi avatar. **U4**: figur Perlengkapan jadi key art tokoh. Sisa: chibi berjalan di rumah → U5 |
| Kuis/sidang/kerja seperti formulir | `runQuiz`, kotak klasifikasi `.item .cats .cat`, `battle`, `negoBoard`, `office` | **U3 selesai** (papan kerja, kuis, sidang, versus perundingan, imbalan, cut-in). Sisa: kotak klasifikasi `.item .cats` & `battle` bar HP → U5 |
| Menu berupa daftar panjang | `MENUS.*` | **U4 selesai** untuk Perlengkapan, Relasi, Aset, Trofi (kisi kartu); daftar panjang lain dimuat bertahap (`content-visibility`) |
| Animasi kartun (bounce, wobble) | `game_v35_anim.js`, `game_v40_anim.js` | U5 |

## Layar

| Layar | Sumber | Ciri doodle yang tersisa sesudah U0 | Tugas |
|---|---|---|---|
| Logo studio → peringatan → logo game → layar mulai | `src/intro` (A0–A0d) | Sudah premium; hanya huruf yang diseragamkan | — |
| Pilih protagonis | `src/hero/select.js` | Sudah ilustrasi anime | — |
| Layar mulai + video tokoh | `src/hero/startHero.js` (B5/B5b, A0d) | Label build tampil dua kali (kiri & kanan bawah) — kecil, belum disentuh | U5 |
| Lobby | `src/layout/lobby.js` + `homeScene` mesin | **U1 selesai**: kartu Hari ini, tombol bersudut. Sisa: latar kamar/kos SVG; chibi berjalan saat "pulang ke rumah" | U2 (latar) |
| Bar status | `src/layout/hud.js` membaca `#hud` mesin | **U1 selesai**: pil sumber daya berikon, angka besar, animasi hitung | — |
| Ponsel Karier | `src/layout/phone.js` (A1/A1c) | **U1 selesai**: wallpaper tokoh, bingkai bercahaya, dok kaca | — |
| Kotak dialog | `#dlg` + `src/layout/dialog.js` + `src/ui/stage/dialog.js` | **U2 selesai**: pelat nama berwarna tokoh, Auto, Sembunyikan, Log, Lewati, kecepatan teks | — |
| Kantor / inbox | `office()` | **U3 selesai**: papan 2 kolom, kartu tugas bergaris jenis, chip tenggat/imbalan, sisa jam | — |
| Tugas klasifikasi (SPT) | `.item .cats .cat` | Deretan tombol pilihan seperti formulir. Catatan isi: placeholder `{MONTH}` tidak terganti di salah satu baris SPT PPh 21 (bug isi lama, bukan UI) | U3 |
| Kuis & ujian | `runQuiz`, `quizSteps`, `src/layout` mode `ll-quiz` | **U3 selesai**: chip A–D, timer melingkar, kemajuan, umpan balik ikon + getar, penjelasan lipat, skor grade & bintang | — |
| Sidang / sengketa / negosiasi / battle | `courtBG`, `negoBG`, `battle` | **U3 selesai**: majelis avatar, bar keyakinan beranimasi, bukti kartu, strip VS perundingan. Sisa: bar HP `battle` | U5 |
| Arena & duel Rival | `src/rival` (C1–C3r) | Tampilan VS C1–C3 tetap; soal duel memakai gaya kuis U3. Belum dimainkan penuh di uji Claude | cek pemilik |
| Modal mesin | `#modal #mbody .box` | Sudah kaca + garis emas | — |
| Toast mesin | `#toast` | **U1 selesai**: satu antrean `.u-toasts` | — |
| Pengaturan | `game_v50_ui.js` | **U1 selesai**: tab Tampilan, Suara, Permainan, Simpanan, Tentang | — |
| Parity | `?parity` | Halaman uji, dibiarkan | — |

## Menu (MENUS)

Semua menu dibuka dari Ponsel Karier dan tampil di `#panel` mode halaman (A1). Sesudah U0 semuanya sudah memakai huruf, warna, tombol, tab `.pill`, dan ikon baru.

| Menu | Isi | Ciri doodle tersisa | Tugas |
|---|---|---|---|
| `inv` Investasi | portofolio, grafik garis kecil | **U4**: dimuat bertahap; gaya global U0. Grafik khusus → U5 | U5 |
| `edu` Pendidikan | program, ujian, UKP & izin, buku catatan | **U4**: dimuat bertahap; dosen tampil sebagai avatar U2 | — |
| `jobs` Karier | lowongan, jenjang | **U4**: judul menu diperbaiki (MENUS.car = Karier, bukan Kendaraan); gaya global U0 | — |
| `hr` Tim & SDM | staf, rekrut | **U4**: dimuat bertahap; staf memakai avatar U2 | — |
| `rel` Relasi | karakter penting, Bintang Firma, catatan clue | **U4 selesai**: galeri kartu berbingkai rarity, kartu "Belum dikenal" bersiluet, bingkai Rahasia (Arky), profil tokoh (potret besar, kisah, afinitas) | — |
| `gear` Perlengkapan | slot 13 perlengkapan, konsumsi, hadiah, buku, perabot | **U4 selesai (A6b)**: key art tokoh + aura rarity, 13 slot kartu berbingkai, lemari kostum (muncul bila gambar kostum ada), aura di lobi | — |
| `shop` Belanja | katalog, kategori | Sudah kisi kartu `.pc5` + detail barang dari mesin (v6). **U4**: dimuat bertahap | — |
| `asset` Aset | rumah, kendaraan | **U4 selesai**: kisi kartu produk (ilustrasi besar, harga, tombol) | — |
| `car` Karier | (judul lama "Kendaraan" keliru) | **U4**: judul & ikon diperbaiki; kendaraan ada di tab Aset | — |
| `kodeks` Kodeks / Kitab Aturan | 71 aturan, pembaca UU | **U4**: dimuat bertahap; gaya global U0 | U5 (poles) |
| `books` Buku | koleksi buku | **U4**: dimuat bertahap; gaya global U0 | U5 (poles) |
| `quest` Quest | quest aktif | **U4**: dimuat bertahap; gaya global U0 | U5 (poles) |
| `trophy` Trofi | 121 trofi | **U4 selesai**: kisi lencana perak/emas/platinum, terkunci redup | — |
| `holding` Holding | badan usaha | **U4**: dimuat bertahap; gaya global U0 | U5 (poles) |
| `proj` Proyek | proyek berjalan | **U4**: dimuat bertahap; gaya global U0 | U5 (poles) |
| `sim` Simulasi | simulasi | **U4**: dimuat bertahap; gaya global U0 | U5 (poles) |
| `stat` Statistik | statistik pemain | **U4**: dimuat bertahap; gaya global U0 | U5 (poles) |
| `itr` ITR | catatan | **U4**: dimuat bertahap; gaya global U0 | U5 (poles) |
| Rival (aplikasi C1) | `src/rival/view.js` | sudah bergaya A1; tetap | — |

## Komponen mesin yang digaya ulang di U0 (`src/ui/base.css`)

`.box` (+`h3`), `.btn` (`gold`, `green`, `red`, `ghost`, `sm`, `big`, `:disabled`), `.pill`/`.cat` (+`.on`), `.chip`, `.tag`, `.chip5`, `.rar`, `.opt` (+`good`, `bad`), `.item`, `.task` (+`late`), `.inv`, `.slot`, `.spc`, `.pt-card`, `.loc`, `.hub` (kecuali ubin aplikasi ponsel), `.mtile`, `.stmt`, `.clue`, `.verdict`, `.stamp`, `.bar`, `.prog`, `.statline`, `table.rk`, isian (`input`, `select`, `textarea`, slider, centang), `details`, `.loot`, `.gcard`, `#modal`, `#mbody`, `#toast`, bilah gulir.

## Emoji

- Dipindai: `public/engine/*.js` + `src/**/*.js` → 248 jenis, 1.481 pemakaian (sebagian besar ✅ 🔒 🤝 ✔ 📘 💡 ✨ ⚖ 🎓 📚).
- Peta: `src/ui/iconData.js` (248 + 💭 🏪 📲 sebagai cadangan = 251; 208 ikon @mdi unik, 17 bendera jadi kode negara).
- Diganti di seluruh layar, **kecuali** teks cerita di kotak dialog (`#dlg .tx`), log dialog, isian, dan `<option>`.
- Emoji baru yang belum terpetakan dicatat sekali di konsol (`[ui] emoji belum terpetakan`) dan di `window.__LL_UNMAPPED_EMOJI`. Uji `src/ui/icons.test.js` gagal bila mesin memakai emoji tanpa ikon.
- Belum terpetakan saat audit: **tidak ada**.
