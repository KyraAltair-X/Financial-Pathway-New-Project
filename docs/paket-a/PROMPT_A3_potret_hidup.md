# A3 — Potret hidup & kamera visual novel

Tanpa aset. Bekerja dengan potret SVG bawaan; bila nanti gambar Paket B dipasang (B2), animasinya ikut berlaku.

```
Tugas AIS-A3: buat karakter terasa HIDUP dan adegan terasa sinematik seperti game gacha AAA, tanpa aset baru.

Cara mesin menggambar karakter (baca public/engine/art.js dan game_ui.js):
- portrait(look, expr, opts) mengembalikan SVG; ekspresi: neutral, smile, talk, shock, angry, sad, smirk, think. Mulut ada di elemen .mouth.
- setChars(list) mengisi #chars dengan <div class="char" data-w="id">; say(lines, done) menampilkan dialog per baris {w, t, ex, bg, pos} dan memakai startTalk/stopTalk untuk mulut bergerak.

Yang dibuat (di src/stage/, membungkus fungsi mesin, tanpa mengubah logikanya; untuk aturan potret bergambar di butir 2–4 boleh juga mengubah src/hero/ingame.js dan src/rival/dialog.js):
1. Napas: tiap .char bergerak naik-turun halus (skala 1–1.5%, 3–4 detik), fase acak per karakter.
2. Kedip: mata menutup 120 ms setiap 2–6 detik acak. Untuk SVG, temukan elemen mata di keluaran portrait() lalu animasikan scaleY; bila tidak bisa dipisah, pakai kelopak mata (path warna kulit) yang dianimasikan. Untuk potret bergambar (Satya, Aruna, Arky, dan tokoh Paket B): blink.png berpose sama persis dengan neutral.png, jadi frame blink HANYA dipakai saat ekspresi aktif = neutral (atau <ekspresi>-blink.png bila berkas itu ada). Ekspresi lain tidak berkedip, supaya posenya tidak berkedip ke pose netral.
3. Gerak bicara: perhalus startTalk (mulut buka-tutup mengikuti kecepatan ketik teks, berhenti saat teks selesai atau dilewati) dan beri sedikit anggukan kepala. Untuk potret bergambar, setiap ekspresi kini adalah POSE PENUH (mimik + bahasa tubuh; lihat docs/desain/karakter_ikonik.json kolom gest dan docs/paket-b/PROTAGONIS_IKONIK.md), jadi JANGAN bergantian frame talk ↔ neutral: bicara = ayunan halus seirama ketikan (translateY 1–2 px dan skala 1→1,01, berhenti saat teks selesai). Ubah juga pergantian talk ↔ neutral yang sudah ada di src/hero/ingame.js (__llOnStartTalk) dan src/rival/dialog.js.
4. Transisi ekspresi: ganti ekspresi dengan crossfade 180 ms plus 'mendarat' halus (skala 0,985→1), bukan lompat. Semua ekspresi satu tokoh memakai kotak potong dan skala yang SAMA — kotak GABUNGAN semua ekspresinya, bukan dari neutral saja, karena kepala dan badan memang bergeser antarpose — dan rata bawah-tengah, supaya pergantian pose tidak melompat. Ekspresi yang gambarnya tidak ada: think → neutral, smirk → smile, lainnya → neutral.
5. Kamera visual novel: saat seorang tokoh bicara, #stage sedikit zoom (±4%) dan bergeser ke tokoh itu; tokoh lain diredupkan (kelas .dim sudah ada). Masuk/keluar tokoh dengan slide + fade.
6. Kedalaman: latar #bg diberi parallax halus mengikuti kemiringan perangkat (DeviceOrientation) atau gerak kursor; partikel cahaya/debu tipis; vignette lembut. Efek khusus untuk momen besar (kenaikan pangkat, trofi, menang sidang): sapuan cahaya + konfeti/emas yang bisa dilewati.
7. Pengaturan ⚙️: "Animasi karakter" (penuh/hemat/mati) — simpan di localStorage 'll_anim', bukan di save. prefers-reduced-motion = hemat.

Uji: lobby, dialog quest panjang (lewati teks di tengah ketikan), sidang dengan 2–3 tokoh, upacara penghargaan, dialog Rival yang berganti ekspresi cepat (neutral → angry → smile): tidak ada lompatan posisi, tidak ada kedip ke pose netral. Pastikan tidak ada kebocoran timer setelah 30 menit (jumlah interval/animasi stabil).

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, commit & push "AIS-A3: potret hidup", lalu ringkasan sederhana untuk pemilik.
```
