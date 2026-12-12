# Langkah kerja — GitHub → AI Studio → review Claude

Untuk pemilik proyek yang bukan programmer. Kamu menempel prompt, mencoba game di pratinjau, dan membuat aset di Gemini/Flow. Kode dikerjakan agen AI Studio; Claude mereview hasilnya lewat GitHub.

**Biaya:** tidak perlu API key. Agen AI Studio (Build) termasuk langganan Google AI-mu, dan game tidak memanggil AI saat dimainkan. Aset dibuat dengan kuota aplikasi Gemini dan kredit Flow (Google AI Pro).

## Status (12 Des 2026)

**Sudah selesai:** L0 · A0 · A0b · B5 · A1a + A1b · A1r · A1c · A0c · B5b · C1 · C2 · C3 · C3r · **A0d · U0 · U1 · B2 · U2 · U3 · U4** (tujuh terakhir dikerjakan Claude langsung di GitHub saat kuota AI Studio habis; cukup Pull). A3 sudah tergabung di U2.

Prompt yang sudah selesai dipindah ke `docs/arsip/`. Isinya hanya catatan; jangan ditempel lagi.

## Urutan berikutnya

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

## Hasil yang kamu lihat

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

## Aset (di luar AI Studio)

Dikerjakan kapan saja, di samping urutan di atas:
- **Buat aset**: halaman **Jalur Cepat — 本懐 Phantasy** (tab Protagonis, Karakter, Logo), atau `docs/paket-b/PROMPT_ASET_GEMINI.md`, `PROTAGONIS_IKONIK.md`, `DESAIN_KARAKTER_IKONIK.md`, `PROMPT_LOGO_JUDUL.md`. Aturan ekspresi tokoh: `docs/desain/EKSPRESI.md`.
- **Unggah**: ikuti `docs/paket-b/UNGGAH_KE_GITHUB.md`. Semua aset masuk ke dalam folder `public/`; berkas di luar `public/` tidak dibaca game.
- **Pasang**: gambar Satya & Aruna, potret tokoh lain, latar, dan kartu langsung dipakai game begitu diunggah ke folder yang benar lalu di-Pull (B5 dan B2 sudah terpasang; cek hasilnya di `?artcheck`). Musik lewat B3, film pembuka lewat B4.

Rancangan cerita Rival: `docs/desain/RIVALITAS.md`.

## Akhir — APK

1. Unggah 68 PDF dari paket offline v6.0 (folder `aturan/`) ke `public/aturan/` di repo (bertahap, maks. 100 berkas sekali). Dokumen UN tidak diunggah (hak cipta UN).
2. Tempel `docs/ai-studio/PROMPT_Z_apk.md`.
3. Setelah workflow hijau: tab **Actions** → run terakhir → unduh **app-debug.apk** → pasang di ponsel.

## Bila proyek AI Studio harus dibuat ulang

Tanya Claude dulu. Garis besarnya:
1. **aistudio.google.com → Build** → ikon gerigi (Advanced settings): model default, framework **React**, tempel `docs/ai-studio/SYSTEM_INSTRUCTIONS.md` ke **System instructions**. AI Chips: **hanya "Create a game"**; chip lain memasang panggilan AI berbayar di dalam game.
2. Kotak prompt → ikon **+** → **Import from GitHub** → `ledger-legacy` (cabang `main`).
3. Tempel `docs/ai-studio/PROMPT_L0_impor.md`, tunggu selesai, cek `?parity` (43 baris ✅).
4. Jangan pakai **Force push**: isi GitHub (termasuk aset dan perubahan Claude) akan tertimpa.

## Kalau ada masalah

- Pratinjau putih/error: tempel ke AI Studio "Pratinjau error, perbaiki tanpa mengubah isi game; laporkan penyebabnya."
- Parity ada ❌: tempel "Parity menunjukkan ❌ pada <baris>. Kembalikan isinya; jangan mengurangi isi."
- Tab GitHub menulis "There are changes in both Google AI Studio and GitHub" dan tombol Push abu-abu: ada commit baru di GitHub (dari Claude atau unggahanmu) sejak Pull terakhir. Tekan **Step 1 Pull** dulu, lalu **Step 2 Push**. Bila muncul peringatan bahwa perubahan di AI Studio akan ditimpa, batalkan dan kirim tangkapan layar ke Claude. Jangan pakai Force push.
- Ragu: minta review Claude dan kirim tangkapan layar.
