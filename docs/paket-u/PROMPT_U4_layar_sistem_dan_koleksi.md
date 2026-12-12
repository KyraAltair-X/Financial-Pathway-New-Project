# U4 — Layar sistem & koleksi (termasuk A6b, tanpa sosok SVG)

Paket U: rombak total UI/UX oleh AI Studio (10 Des 2026). Baca `docs/paket-u/README.md` untuk urutan dan alasannya.

Perlengkapan, toko, relasi & galeri karakter, trofi, statistik, pendidikan, bisnis. Menggabungkan A6b; sosok SVG A6a ditunda karena masih vektor.

Sebelum menempel: tab **GitHub** → **Pull**.

```
Tugas AIS-U4: rombak layar sistem dan koleksi. Termasuk isi A6b dari docs/paket-a/PROMPT_A6_sosok_perlengkapan.md (layar perlengkapan, aura rarity, lemari kostum), TETAPI tanpa sosok SVG dari A6a: tokoh tampil sebagai gambar anime (key art, kartu, atau potret).

ATURAN TETAP PAKET U (berlaku di setiap tugas U0–U5)
- Yang dirombak hanya tampilan dan cara berinteraksi. Aturan main, angka (uang, XP, peluang), teks soal, fakta, dan peraturan TIDAK berubah. Semua fitur yang sudah ada tetap berjalan: urutan pembuka A0–A0d, logo A0c, tokoh utama & video B5/B5b, lobby & Ponsel Karier A1, Rival C1–C3.
- Save 'taxpro_story_v2' dan ?parity tetap utuh; save lama tetap bisa Lanjutkan.
- Tanpa panggilan AI/API saat game dimainkan. Tanpa pustaka UI berat; animasi memakai transform dan opacity.
- Kode baru di src/ui/ (modul ES, membungkus fungsi mesin seperti src/layout, src/hero, dan src/rival). public/engine/ hanya diubah bila benar-benar perlu; catat setiap perubahannya di CHANGELOG.
- Landscape. Uji di 1280×720 dan 844×390. Ukuran teks minimum A0b tetap berlaku (paragraf ≥14 px nyata, label ≥12 px); target sentuh ≥44 px; kontras teks ≥4,5:1; prefers-reduced-motion dan pengaturan "Animasi hemat" mengecilkan animasi besar.
- Jangan meniru tampilan game tertentu; buat bahasa visual sendiri untuk game ini.
- Ikuti sistem desain di docs/ui/README.md dan src/ui/tokens.css (dibuat di U0). Bila menemukan hal yang belum diatur, putuskan sendiri secara konsisten lalu tambahkan ke docs/ui/README.md.

YANG DIBUAT
1. Perlengkapan & inventaris (MENUS.gear, MENUS.inv): layar karakter: key art tokoh besar, 13 slot perlengkapan di sekelilingnya sebagai kartu kecil berbingkai rarity, stat dengan bar, perbandingan saat memilih barang; aura rarity di lobby; lemari kostum (ikonik/sidang/gala, aset public/art/hero/<id>/key-<kostum>.png, localStorage 'll_hero_costume') bila gambarnya ada.
2. Toko, Pasar Profesi, kendaraan, rumah, aset (MENUS.shop, car, asset): kisi kartu produk dengan ikon besar, harga jelas, kategori sebagai tab, detail barang dalam panel samping.
3. Relasi & karakter (MENUS.rel; Karakter Penting, Spesial, Rival, Arky): galeri kartu bergambar dengan bingkai rarity Common–Mythic (bingkai "Rahasia" untuk Arky), profil tokoh dengan potret besar, tingkat hubungan, dan kisah; rekrut sebagai momen pengungkapan.
4. Trofi, statistik, karier, pendidikan/sertifikasi, firma/bisnis, SDM, holding, investasi, kalender, Kitab Aturan (MENUS.trophy, stat, edu, books, kodeks, hr, holding, itr, sim): dasbor bergaya game dengan kartu, grafik sederhana, dan lencana.
5. Daftar panjang dimuat bertahap (virtualisasi atau lazy) supaya tetap 60 fps.

Uji: pasang/lepas perlengkapan semua slot, beli barang, galeri relasi lengkap, profil Arky sebelum dan sesudah terbuka, trofi, statistik, di 1280×720 dan 844×390.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md "AIS-U4", tangkapan layar sebelum/sesudah untuk layar yang dirombak di docs/ui/shots/U4/, commit & push "AIS-U4: layar sistem & koleksi", lalu ringkasan sederhana untuk pemilik.
```
