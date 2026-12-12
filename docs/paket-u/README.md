# Paket U — Rombak total UI/UX oleh AI Studio

Diminta pemilik, 10 Des 2026: tokoh-tokohnya kini ilustrasi anime, tetapi begitu masuk ke game tampilannya masih seperti "game doodle" vektor peninggalan prototipe. Desain antarmuka diserahkan sepenuhnya kepada agen AI Studio. Prompt di paket ini hanya menetapkan tujuan, arah visual, ciri yang harus hilang, dan batas yang tidak boleh dilanggar. Bentuk akhirnya diputuskan oleh agen.

## Ciri "doodle" yang dihapus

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

## Urutan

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

## Aset yang paling membantu

Kode bisa membuat antarmuka yang rapi, tetapi gambar latar dan potret harus dari Nano. Tanpa gambar, U2 memakai latar sinematik dan siluet palet sebagai pengganti sementara; begitu gambarnya diunggah, gambar itu yang tampil.

1. **Latar lokasi** (16 berkas, prioritas ⭐: kantor, sidang, rapat, lobi, kampus, kafe): `docs/paket-b/PROMPT_ASET_GEMINI.md` bagian 2.
2. **Potret & ekspresi berpose**: Jalur Cepat, tab Karakter; Satya & Aruna di tab Aset masing-masing.
3. **Kartu karakter** (opsional): dipakai galeri relasi U4 dan pengganti potret.
