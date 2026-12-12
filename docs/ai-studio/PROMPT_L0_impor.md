# Prompt L0 — impor & jalankan apa adanya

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
