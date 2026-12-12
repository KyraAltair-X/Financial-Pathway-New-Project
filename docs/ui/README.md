# Sistem desain "Neraca Malam" — panduan UI 本懐 Phantasy (U0)

Untuk U1–U5 dan siapa pun yang menyentuh tampilan. Lihat contoh hidup di **`?uikit`**.

## Prinsip

1. **Setara ilustrasi.** Tokoh dan latar adalah ilustrasi anime; antarmuka adalah bingkai yang tenang dan mahal di sekitarnya. Antarmuka tidak boleh menutupi wajah tokoh.
2. **Malam Jakarta.** Permukaan gelap berlapis (obsidian → indigo malam), kaca buram, cahaya emas seperti lampu kota.
3. **Garis tipis bersudut.** Radius kecil (3–14 px), garis rambut 1 px, garis emas di tepi atas panel. Tombol utama bersudut terpotong. Tidak ada bentuk pil besar kecuali chip kecil.
4. **Motif dari logo.** Bintang empat sudut (`icon('star4')`) sebagai penanda kepala bagian, judul modal, dan aksen.
5. **Angka mudah dibaca.** Angka penting besar, tebal, `tabular-nums`. Label kecil kapital berjarak.
6. **Tokoh sebagai aksen.** Satya: merah tua & emas. Aruna: biru langit & ungu. `--u-hero` mengikuti tokoh yang dimainkan.
7. **Bahasa visual sendiri.** Jangan meniru tampilan game tertentu.

## Berkas

| Berkas | Isi |
|---|---|
| `src/ui/tokens.css` | Semua token (`--u-*`) + jembatan ke token A1 (`--ll-*`) dan variabel mesin (`--gold`, `--ink`, …) |
| `src/ui/fonts.css`, `src/ui/fonts/` | Montserrat 600/700/800 dan Noto Serif JP (subset 本懐) sebagai WOFF lokal; lisensi OFL |
| `src/ui/base.css` | Gaya global elemen mesin (`.box`, `.btn`, `.pill`, `.opt`, …) dengan awalan `#app` |
| `src/ui/components.css` | Komponen `.u-*` |
| `src/ui/components/index.js` | Helper HTML + perilaku (toast berantrean, modal, konfirmasi, tab bergeser, hitung angka) |
| `src/ui/icons.js`, `iconData.js`, `iconLogic.js` | Ikon @mdi/js, peta emoji → ikon, penggantian otomatis |
| `src/ui/uikit.js` | Galeri `?uikit` |
| `src/ui/main.js` | Titik masuk (dimuat terakhir di `index.html`); `window.LLUI` |

Tidak ada paket npm baru. Huruf dibundel lokal, jadi game tetap rapi saat offline (APK).

## Token

**Permukaan:** `--u-bg-0` #060a14 (layar) · `--u-bg-1` #0b1323 (panel) · `--u-bg-2` #121c32 (kartu) · `--u-bg-3` #1a2643 (hover). Kaca: `--u-glass`, `--u-glass-strong` + `--u-blur` 14 px.

**Teks:** `--u-ink-1` #f2f5fc (utama) · `--u-ink-2` #bcc7df (kedua) · `--u-ink-3` #8f9bb8 (metadata, ≥ 4,5:1 di atas `--u-bg-1`) · `--u-ink-inv` (di atas emas).

**Aksen:** `--u-gold` #e8c272, `--u-gold-hi`, `--u-gold-grad`. Tokoh: `--u-satya`, `--u-satya-hi`, `--u-satya-ember`, `--u-aruna`, `--u-aruna-violet`, `--u-hero`. Status: `--u-ok`, `--u-warn`, `--u-bad`, `--u-info`, `--u-love`.

**Rarity** (sama dengan `RAR_C` mesin): `--u-r-common`, `-uncommon`, `-rare`, `-epic`, `-unique`, `-legendary`, `-mythic` (+ `--u-r-mythic-grad`). Kelas `.u-r-<rarity>` mengisi `--rc`.

**Tipografi:** `--u-font` Inter (teks & angka) · `--u-font-display` Montserrat (judul) · `--u-font-jp` Noto Serif JP (kanji) · `--u-font-mono`. Skala: label 12 · meta 12,5 · paragraf 14 (minimum A0b) · 15 · h4 15 · h3 17 · h2 21 · h1 27 · angka 22 · hero 34. Selalu kalikan `var(--ll-ts, 1)` (pengaturan ukuran teks).

**Radius:** `--u-rad-xs` 3 · `-s` 6 · `-m` 10 · `-l` 14 · `--u-cut` 9 (potongan sudut). **Jarak:** `--u-s-1`…`--u-s-10` (kelipatan 4). **Sentuh:** `--u-touch` 44 px.

**Bayangan:** `--u-shadow-1/2/3`, `--u-inner-hi`, `--u-focus` (cincin fokus emas), `--u-gold-glow`.

**Gerak:** `--u-dur-1` 120 ms (tekan) · `-2` 200 (hover/tab) · `-3` 260 (panel/modal) · `-4` 420 (masuk layar); `--u-ease`, `--u-ease-in`, `--u-ease-spring`. Durasi otomatis ~0 bila `prefers-reduced-motion` atau pengaturan "Kurangi gerakan" (`body.rm50`). Animasi hanya `transform` dan `opacity`.

**Lapisan:** `--u-z-panel` 30 · `--u-z-modal` 60 · `--u-z-toast` 80 · `--u-z-tip` 90.

## Komponen

| Komponen | Kelas | Helper |
|---|---|---|
| Tombol | `.u-btn` + `--primary` (emas, sudut terpotong) · `--secondary` · `--ghost` · `--danger` · `--success` · `--icon` · `--sm` · `--lg` · `--block` | `button({label, variant, iconName, iconOnly, size})` |
| Panel kaca | `.u-panel` (+`--hero` garis aksen tokoh) | `panel(html)` |
| Kartu | `.u-card` (+`--interactive`) | `card(html)` |
| Kepala bagian | `.u-sec` (bintang + judul kapital + garis) · `.u-eyebrow` | `sectionHead(judul, catatan)` |
| Tab | `.u-tabs` > `.u-tab[aria-selected]` (garis bawah emas) | `tabs(items, aktif)` + `bindTabs(el, onChange, {swipeArea})` (klik, panah, geser jari) |
| Item daftar | `.u-list` > `.u-item` (`__icon`, `__body`, `__title`, `__meta`, `__trail`) | `listItem({...})` |
| Lencana rarity | `.u-badge.u-r-<rarity>` (+`--mythic` berkilau) | `rarityBadge(r)` |
| Chip | `.u-chip` (+`--gold`, `--ok`, `--bad`, `--warn`) · titik notifikasi `.u-dot` | `chip(label, {tone, iconName})` |
| Bar | `.u-bar > i` (`--v`) (+`--gold`, `--ok`, `--bad`, `--hero`, `--thick`) · `.u-statrow` | `bar(0..1, {tone})` |
| Pil sumber daya | `.u-res--money/energy/rep/rank` (`__ic`, `__label`, `__val`) · `.is-bump` | `resPill({kind, label, value})` + `countTo(el, nilai)` |
| Angka besar | `.u-num` | — |
| Modal | `.u-modal-backdrop > .u-modal` (`__head`, `__title`, `__body`, `__foot`) | `modal({title, body, actions, onAction})`, `confirmDialog({...})` → Promise |
| Toast | `.u-toasts > .u-toast` (+`--ok/--bad/--warn`) | `toast(pesan, {tone, iconName})` — antrean, maks. 3 tampil |
| Tooltip | atribut `data-u-tip="teks"` (CSS saja) | — |
| Keadaan kosong | `.u-empty` | `emptyState({title, text, iconName, action})` |
| Kartu karakter | `.u-ccard.u-r-<rarity>` (`__in`, `__art`, `__sil`, `__tier`, `__stars`, `__foot`, `__name`, `__role`) | contoh di `uikit.js` |
| Kotak dialog | `.u-vn` (`__name`, `__next`) | dipakai U2 |

Semua helper ada di `window.LLUI` (mis. `LLUI.toast('Tersimpan', {tone:'ok'})`) dan bisa diimpor dari `src/ui/components/index.js`.

Status wajib setiap kontrol: hover, tekan (`translateY(1px) scale(.985)`), fokus (`--u-focus` atau cincin dalam untuk tombol emas), nonaktif (pudar + desaturasi).

## Ikon

- Satu set: **@mdi/js** (sudah terpasang). Jangan memakai emoji untuk ikon antarmuka.
- Ikon bernama: `icon('money')`, `icon('back')`, `icon('star4', {tone:'gold'})`. Daftar nama: `UI_ICONS` di `src/ui/iconData.js`. Path mdi lain juga bisa: `import { mdiX } from '@mdi/js'; icon(mdiX)`.
- Nada warna: kelas `.u-t-gold`, `-ok`, `-bad`, `-warn`, `-info`, `-aru`, `-sat`, `-love`, `-silver`, `-mut`. Tanpa nada = warna teks.
- **Emoji dari mesin** diganti otomatis (MutationObserver di `<body>`): `<u-t>teks <i class="u-ei">svg + emoji tersembunyi</i></u-t>`. Emoji asli tetap ada sebagai teks tersembunyi, jadi kode yang membaca `textContent` (mis. `src/layout/classify.js`) tetap berjalan. Dikecualikan: `#dlg .tx` (teks cerita), `#dlg .nx`, `.ll-log-txt`, isian, `<option>`, `[data-u-noicon]`.
- Bendera tampil sebagai kode negara (`ID`, `SG`, `UK`, …).
- Emoji baru di mesin: tambah baris di `EMOJI` (`src/ui/iconData.js`) + import ikonnya. Nama harus ada di @mdi/js 7.4.47. `node --test src/ui/icons.test.js` memeriksa kelengkapannya.

## Pola tata letak

- **Landscape** 1280×720 sebagai acuan, harus tetap rapi di 844×390. Gunakan `clamp()` dan grid `auto-fill`.
- **Kepala halaman** (A1 `.ll-page-hdr`): tombol kembali kiri, judul Montserrat, chip uang/reputasi kanan. U1 menyeragamkan semua layar ke pola ini.
- **Panel halaman**: satu kolom lebar maks. ~1180 px, jarak antarpanel 12 px, isi panel 16–20 px.
- **Lembar bawah** (`#panel.ll-sheet`): pilihan singkat di atas panggung, sudut atas lebih besar, garis emas di atas.
- **Panggung tokoh**: tokoh di tengah/kanan; tombol di sudut; ringkasan di kartu kecil kiri bawah. Jangan menaruh panel di atas wajah.
- **Hierarki**: satu tombol utama emas per layar; lainnya sekunder/hantu.
- **Ukuran teks minimum** (A0b): paragraf ≥ 14 px nyata, label ≥ 12 px. **Target sentuh** ≥ 44 px. **Kontras** ≥ 4,5:1.

## Bingkai game (U1)

Berkas: `src/ui/frame/` (`frame.css`, `index.js`, `menus.js`, `today.js` + logika murni `*Logic.js` beserta ujinya). Perubahan kecil di `src/layout/hud.js`, `panel.js`, `lobby.js`, `classify.js`.

| Bagian | Pola |
|---|---|
| **Bar status** | Pil sumber daya `.ll-chip.u-hchip`: kotak ikon bernada (tanggal, fase, uang hijau, reputasi emas, KPI biru) + label kapital kecil + angka 16 px tebal. Nilai uang/reputasi/KPI yang berubah dihitung naik/turun 700 ms dan memunculkan lencana selisih (+Rp1,2 jt / −3). Lonceng memakai `.u-dot`. Di bawah 1040 px pil diringkas; di bawah 900 px label tanggal disembunyikan. |
| **Profil** | Kapsul kaca bersudut, avatar bercincin warna tokoh (`--u-hero`), nama Montserrat, bar XP emas. |
| **Lobby** | Tokoh tetap di tengah. Kiri bawah: kartu **Hari ini** (jadwal/fase, kelas yang sedang diikuti, tugas terbuka + tenggat, kabar Rival → membuka aplikasi Rival) di atas kartu Quest. Kanan bawah: tombol utama emas bersudut terpotong; tombol kedua (Tidur) kaca. Tombol ponsel persegi kaca berbingkai emas. |
| **Ponsel Karier** | Bingkai bercahaya warna tokoh; wallpaper = `scene.png` tokoh yang dimainkan (dengan gradasi gelap supaya ikon terbaca); ubin aplikasi bergradasi + ikon @mdi; titik notifikasi merah; dok kaca. Animasi buka/tutup A1/A1c tetap. |
| **Kepala halaman** | Semua menu memakai judul menu tetap + keterangan + ikon (`MENU_META` di `src/ui/frame/menus.js`), tombol kembali 44 px, chip uang/reputasi berikon. Judul bagian pertama yang bukan judul menu tetap tampil di halaman. Kepala halaman masuk dengan geser 220 ms. |
| **Tab** | Baris `.pill` pertama di panel tampil sebagai tab bergaris bawah emas. Geser jari ≥ 64 px ke kiri/kanan di panel memindah tab. |
| **Transisi** | Isi halaman masuk dengan geser + pudar 220 ms (menimpa animasi `a-stg` mesin). |
| **Notifikasi** | `toast()` mesin masuk satu antrean `.u-toasts` (maks. 3 tampil, sisanya menunggu; pesan sama beruntun hanya sekali); nada (hijau/merah/kuning) dari awal pesan. `#toast` lama disembunyikan. Trofi `.trotoast` bergaya kaca. |
| **Pengaturan** | Modal ⚙️ dikelompokkan dalam tab Tampilan · Suara · Permainan · Simpanan · Tentang. Semua kontrol asli dipindah (tidak disalin) sehingga fungsinya sama; tab terakhir diingat saat modal digambar ulang (mis. ganti ukuran teks). |

## Panggung cerita (U2 + B2)

Berkas: `src/ui/stage/` (`index.js` memasang pembungkus mesin; `portrait.js`, `placeholder.js`, `scenes.js`, `life.js`, `dialog.js`, `spotlight.js`, logika murni `whoLogic.js` & `scenesLogic.js` + `stage.test.js`) dan `src/art/` (`manifest.js`, `manifestLogic.js`, `portraitSet.js`, `portraitProcess.js`, `portraitWorker.js`). Laporan pemilik: `?artcheck` (`src/ui/artcheck.js`). Daftar gambar `public/art/manifest.json` dibuat ulang oleh GitHub Actions (`art-manifest.yml`) atau `npm run art`; jangan menambah plugin ke `vite.config.js` (server pratinjau AI Studio gagal start). Tangkapan: `docs/ui/shots/U2/`.

| Bagian | Pola |
|---|---|
| **Latar** | Generator SVG mesin diberi tanda `data-u-scene` (kantor, rapat, klarifikasi, sidang, lobi, kampus, seminar, panggung, rumah, kota, makan, investasi, dan 11 lokasi malam). `setBg` menampilkan `public/art/bg/<kunci>` (urutan cadangan di `BG_CHAIN`, mis. `makan → kafe`) atau `.u-scn` sinematik: langit per jam, siluet kota buram, warna ruang, sinar jendela, cahaya utama/tepi, bokeh, lantai, vinyet. Suasana per lokasi diatur di `MOODS` (`scenes.js`). Interior rumah (perabot pemain) tetap SVG. |
| **Tokoh** | `portrait()` mesin → `.u-por` dengan lapisan `fig > life (napas) > talk (ayunan) > react (kaget/marah) > img`. Urutan: set potret → `key.png` protagonis (bingkai setengah badan) → kartu → siluet palet `.u-ph` (lapisan HTML bermasker SVG, warna dari `--u-a/--u-b/--u-c/--u-aura`) + pelat nama. Di `#chars`/`.u-full` tampil sosok; di tempat lain avatar bulat `.u-por-av` (wajah dari potret atau monogram). |
| **Set potret** | Semua ekspresi satu tokoh dipotong dengan kotak gabungan & skala sama, diolah di Worker, disimpan di IndexedDB (`pset2:*`; naikkan `SCHEMA` bila cara olah berubah). Kedip memakai `blink.png` (hanya saat neutral) atau `<ekspresi>-blink.png`. |
| **Gerak (A3)** | Napas = Web Animations dengan `startTime` tetap per tokoh (tanpa lompatan saat digambar ulang). Bicara = ayunan, tanpa ganti frame. Ganti pose = crossfade 200 ms + mendarat 0,985→1. Masuk/keluar geser + pudar. Kamera `--u-cam-x/--u-cam-s` pada `#stage`, parallax `--u-par-x/y`. Tingkat: `body.u-anim-penuh / hemat / mati` (⚙️ Animasi karakter, `ll_anim`). |
| **Pemeran** | `setChars` dengan ≥ 2 tokoh menjadi "pemeran": baris `say()` dari anggota pemeran menyorot pembicara dan meredupkan yang lain, tanpa mengosongkan panggung. Berlaku sampai `setChars` berikutnya atau lokasi berganti. |
| **Kotak dialog** | `#dlg.u-dlg`: kaca gelap, garis atas & pelat nama warna pembicara (`--u-spk`, `--u-spk2`), teks 16–19,5 px, penanda lanjut beranimasi, narasi miring. Alat: Sembunyikan · Auto · Log · Lewati (ikon saja di bawah 900 px). Kecepatan teks Normal/Cepat/Langsung (`ll_txtspd`). |
| **Sorotan** | `window.LLStage.spotlight({ kicker, title, sub, figureHtml, accent })`. Dipakai otomatis untuk PROMOSI, trofi emas/platinum, `.verdict.v-best` (sidang & Duel Puncak). |

Aturan: jangan menulis `classList.add/remove` pada elemen yang diamati MutationObserver bila kelasnya mungkin sudah sama; pakai `classList.toggle(nama, bool)` (add/remove selalu menulis ulang atribut dan bisa memicu putaran tanpa akhir).

## Layar permainan inti (U3)

Berkas: `src/ui/play/` (`index.js` dekorasi DOM hasil mesin pada `#panel` & `#mbody` + pembungkus `cutin`/`chibi`; `play.css`; logika murni `playLogic.js` + uji). Tangkapan: `docs/ui/shots/U3/`.

| Bagian | Pola |
|---|---|
| **Papan kerja** | `.box.u-board` (grid 2 kolom ≥1100 px). `.task.u-task[data-u-type]` dengan garis warna jenis (`--u-tc`: kepatuhan biru, konsultasi hijau, pendampingan ungu, sengketa merah) dan chip `.u-tchip` dari baris `.mut` mesin (`parseTaskMeta`). Sisa jam `.u-hours`. |
| **Kuis** | `.box.u-qbox`; chip huruf `.u-key`; teks soal `.u-qtext`; kemajuan `.u-qprog` (di dalam judul); timer `.u-qtimer` cincin dari `#tm`. `.opt.good` tanpa `disabled` = dipilih (emas); `.opt:disabled.good/.bad` = dinilai (hijau/merah + ikon). Penjelasan `details.u-expl`. Skor modal `.u-score` (cincin + grade + bintang, `gradeOf`). |
| **Sidang** | `.judges.u-judges` avatar dari `LLStage.portraitHtml` (pembungkus `chibi` menandai `data-u-who`); `.meter.u-meter` animasi dari nilai sebelumnya; `.pt-card.u-ev` bukti; `.verdict.u-verdict` cap. |
| **Versus** | `.u-vs` (kiri pemain, kanan lawan, tengah VS + babak) ditanam di pembungkus papan runding `svg.ng6`. |
| **Imbalan** | `.grid2.u-rew[data-u-tier=gold\|silver\|plain]` dengan `.u-rew-card.u-rew--money/kpi/rep/xp/skill`, angka dihitung naik (`numberTokens` menjaga format "Rp12,5 jt"). Ketuk = lewati. `.gcard` rekrut membalik + pendar grade. |
| **Cut-in** | `.u-cutfx` (lapisan di `#app`, di atas panel kaca) berisi `.u-cut--stop/win/gold/vs` (`cutinTone`). |

Aturan: tata letak kuis A1 (`src/layout/panel.js`) memindahkan **anak baru** kotak soal ke lembar putusan. Elemen tambahan harus ditanam di dalam elemen yang sudah ada (judul, pembungkus papan, kartu), bukan sebagai anak langsung `.box`. Semua penambahan kelas lewat `addCls` (cek dulu) supaya MutationObserver tidak berputar.

## Layar sistem & koleksi (U4)

Berkas: `src/ui/collect/` (`index.js` dekorasi `#panel` setelah `MENUS.*` menggambar; `collect.css`; logika murni `collectLogic.js` + uji; `costume.js` simpanan kostum). Tangkapan: `docs/ui/shots/U4/`.

| Bagian | Pola |
|---|---|
| **Perlengkapan** | `.u-gear` grid: `.u-gear-hero` (key art `img.u-gear-key` dari manifest, cadangan `LLStage.portraitHtml`) + `.slots`. Slot terisi `.u-slot-on` (warna `--rc` mesin). Aura `data-u-aura=rare\|epic\|unique\|legendary\|mythic` dari `auraTier()` (jumlah slot per mutu, ≥2 Rare … ≥6 Mythic) + label `.u-gear-aura-l`. |
| **Aura lobi** | `#app[data-u-aura]` + `--u-gear-aura` (warna mutu) → cahaya di bawah tokoh dan halo `drop-shadow` pada `.ll-lobby-hero-img.is-base`. |
| **Lemari kostum** | `.u-ward` hanya tampil bila manifest punya lebih dari satu kunci `key-<kostum>` (ikonik/sidang/gala). `ll_hero_costume` = `{ heroId: kostum }`. `artPlan` di `stage/portrait.js` memakai `key-<kostum>` untuk tokoh utama; id set `<artId>@<kostum>`. |
| **Relasi** | `.box.u-relgrid` (auto-fill 320 px); `.item.u-relcard` dengan `--u-rc` dari `.uqf --uc`. Terkunci `.lockc` → `.u-rel-locked` (siluet bergaris putus). `.u-secret` = bingkai Rahasia (conic emas-ungu, `@property --u-sa`) untuk Arky dan label `.ll-rtag-rahasia`/`.rtag.r-myth`. |
| **Profil tokoh** | `modal()` berisi `.u-prof`: potret `u-full`, kicker rarity, nama, peran, lokasi, kisah dari `ICS.get(id).bio`, bilah afinitas. Ketuk kartu atau Enter. |
| **Aset** | `.box.u-assetgrid` + `.item.u-asset` (ilustrasi `.ath40` di atas, harga & tombol di bawah). |
| **Trofi** | `.box.u-trogrid` + `.item.u-tro[data-u-tier=silver\|gold\|platinum\|plain]`; belum diraih `.u-tro-locked`. |
| **Daftar panjang** | `content-visibility:auto` pada `#panel .item, .libi, .pc5, .task`. |

Aturan: observer U4 hanya memantau `childList` langsung `#panel` (tanpa subtree) karena `MENUS.*` selalu mengganti isi panel; dekorasi dijalankan sekali per elemen lewat penanda `data-u-*`.

## Keputusan yang diambil di U0

- Huruf: Inter dipertahankan untuk teks/angka (sudah terpasang lewat `@fontsource/inter`, sangat terbaca, angka tabular); Montserrat untuk judul; Noto Serif JP untuk kanji. Tidak menambah paket npm supaya Pull di AI Studio tidak perlu instal ulang.
- Gaya mesin ditimpa lewat CSS (awalan `#app`), bukan mengubah `public/engine/`. Tidak ada berkas mesin yang diubah di U0.
- Kotak `.box h3` mesin memakai flex `space-between`; karena itu teks yang mengandung ikon dibungkus `<u-t>` agar tetap satu kesatuan.
