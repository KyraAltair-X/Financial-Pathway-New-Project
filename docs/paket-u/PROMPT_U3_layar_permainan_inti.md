# U3 — Layar permainan inti: kerja, kuis, sidang, versus, imbalan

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
