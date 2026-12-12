# U5 — Poles akhir: gerak, suara, sapu bersih (menggantikan A5)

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
