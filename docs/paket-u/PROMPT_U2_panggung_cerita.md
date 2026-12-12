# U2 — Panggung cerita: latar, tokoh, kotak dialog (termasuk A3)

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
