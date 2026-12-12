# B1 — Mengunggah aset ke GitHub

Kerjakan di **laptop/PC** lewat browser (github.com). Aplikasi GitHub di ponsel tidak punya menu unggah, dan browser ponsel tidak bisa mengunggah folder.

Tip: buat aset di **gemini.google.com** di laptop yang sama supaya hasil unduhan langsung ada di folder Downloads. Bila membuatnya di ponsel, pindahkan dulu ke laptop (mis. lewat Google Drive).

## 1. Siapkan folder di laptop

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

## 2. Unggah ke folder yang benar di repo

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

## 3. Tarik perubahan ke AI Studio

Buka proyek di AI Studio → **Settings → GitHub** → tarik/pull perubahan terbaru dari repo. Setelah itu:

- potret, latar, kartu → **tidak perlu prompt** (B2 sudah terpasang). Daftar gambar `public/art/manifest.json` diperbarui otomatis oleh GitHub sekitar 1 menit setelah kamu menekan Commit (lihat tab **Actions** di repo: "Daftar gambar" bercentang hijau). Baru setelah itu Pull di AI Studio. Buka pratinjau dengan `?artcheck` di belakang alamatnya untuk melihat laporan: gambar yang sudah dipakai, nama berkas yang keliru, latar polos yang belum bersih, ukuran ekspresi yang berbeda, dan tokoh yang belum bergambar.
- musik → `PROMPT_B3_musik.md`
- video → `PROMPT_B4_film_pembuka.md`
- tokoh utama Satya & Aruna → tidak perlu prompt; game langsung memakai berkas baru (B5 sudah terpasang)
- kartu rekrut → sudah dipakai sebagai pengganti potret di panggung; galeri kartu penuh menyusul di U4 (`PROMPT_B6_kartu_karakter.md` tetap untuk tampilan rekrut)

Boleh bertahap: misalnya unggah 2 tokoh dulu, Pull, cek `?artcheck` dan main sebentar, baru lanjut tokoh lain. Kalau Claude yang mengerjakan di GitHub, Claude juga memperbarui `manifest.json`.
