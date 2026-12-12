# U1 — Bingkai game: bar status, lobby, Ponsel Karier, navigasi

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
