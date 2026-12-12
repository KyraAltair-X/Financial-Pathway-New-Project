# A6 — Sosok tokoh baru, perlengkapan terlihat, aura & lemari kostum

Tanpa aset baru untuk A6a. A6b memakai kostum tambahan bila gambarnya sudah dibuat (lihat `docs/paket-b/PROTAGONIS_IKONIK.md`, bagian **Kostum jenjang**); tanpa gambar itu, lemari kostum hanya berisi kostum ikonik dan semuanya tetap berjalan.

Kerjakan setelah A5, satu per satu: A6a → Push → review Claude → Pull → A6b.

Latar belakang keputusan (29 Nov):
- Chibi lama diganti **sosok bergaya anime yang proporsional**. Pemilik memilih bukan chibi, dan desainnya diserahkan ke AI Studio.
- Ilustrasi besar (layar utama, scene, potret) tetap dari Nano. Sosok dipakai di adegan dunia: pulang ke rumah, kegiatan, kantor, sidang, bos, dan boneka perlengkapan.
- Perlengkapan tampil di dua tempat:
  - di badan sosok;
  - di layar utama, lewat aura rarity dan kostum per jenjang, seperti game gacha besar yang tidak menampilkan relic di model 3D-nya.
- `docs/desain/chibi-v2/` berisi usulan chibi Claude yang tidak dipakai. Berkas itu hanya acuan warna dan pemetaan perlengkapan.

## A6a — Sosok tokoh (bukan chibi)

```
Tugas AIS-A6a: ganti chibi dengan "sosok" tokoh bergaya anime yang proporsional (bukan chibi), digambar dengan kode SVG, dan perlengkapan pemain terlihat di badannya. Hanya tampilan; aturan main, angka, isi, dan save tidak berubah.

1. Desain sosok (kamu yang merancang)
   - Proporsi anime dewasa yang ramping, kira-kira 1:6,5 (tinggi kepala : tinggi badan), bukan chibi. Garis bersih berwarna (bukan hitam pekat), bayangan cel dua tingkat, kilau rambut, mata anime dewasa yang ekspresif. Semua tokoh orang dewasa berpakaian kantor yang sopan.
   - Digambar dengan SVG dari kode: tanpa gambar, tanpa panggilan AI saat game berjalan.
   - Modul baru src/sosok/: sosok.js (perakit), heroes.js (Satya & Aruna), npc.js (tokoh lain), gear.js (perlengkapan & aura), sosok.css, dan tesnya.

2. Kompatibel dengan mesin lama
   - Ganti fungsi chibi(p,o) di mesin (lewat eval mesin, seperti modul lain) agar mengembalikan SVG sosok baru dengan antarmuka yang sama: p = look (g, hair, hc, skin, eye, suit, tie, shirt, hij, age, beard, glasses, sig, eqv, hero), o.ex = ekspresi. Semua pemanggil lama tetap berjalan tanpa diubah: pulang ke rumah, kegiatan, kantor, Pengadilan Pajak, pertarungan bos, boneka di menu Tas, karakter spesial.
   - viewBox tetap 0 0 120 172. Kelas .chibi, .cb-body, .cb-ring, .cb-spark dipertahankan supaya animasi lama tetap jalan: cbIdle, mv-run, mv-type, mv-talk, mv-talk2, mv-think, mv-hop, mv-bob, mv-hand, mv-lie, mv-spin. Bila sosok yang lebih tinggi terlihat terlalu kecil di wadah lama, perbesar wadahnya lewat CSS, jangan ubah pemanggilnya.
   - Wajah tetap terbaca di ukuran kecil: tinggi kepala minimal 15% tinggi sosok.

3. Satya dan Aruna (look.hero 'satya' / 'aruna') harus sama dengan sheet.png masing-masing
   - Acuan: public/art/hero/satya/sheet.png dan public/art/hero/aruna/sheet.png. Palet dan daftar detailnya sudah dicatat di docs/desain/chibi-v2/chibi_hero.js (objek PAL): pakai warna dan detailnya, BUKAN proporsi chibinya.
   - Satya: rambut hitam kebiruan yang acak dengan ahoge dan satu helai emas tipis; mata kuning madu; jas tiga potong merah crimson berlis emas, rompi merah tua bergaris emas, kemeja putih, dasi emas; mantel panjang merah crimson yang terbuka, berlis emas, berlapis batik parang jingga-emas; celana merah crimson; sepatu kulit cokelat; pena emas di saku dada; pin bintang emas bersudut empat di kerah; map kulit gelap.
   - Aruna: rambut panjang bergelombang cokelat susu yang memudar ke warna madu di ujung, setengah diikat jadi sanggul kecil dengan pita navy berekor panjang dan jepit bintang emas, ahoge; mata kuning madu; kemeja putih dengan pita leher navy; jaket pendek navy berlis emas dengan manset biru muda yang digulung; pin bintang emas; jubah navy panjang yang disampirkan di bahu, berlapis biru muda bergaris, berumbai emas; rok lipit navy berlis emas dengan rok dalam transparan biru muda berkilau; selempang dan kartu identitas di pinggul; stoking hitam; sepatu Mary Jane navy bergesper bintang emas; tablet.
   - Perlengkapan TIDAK mengganti warna dasar kostum Satya dan Aruna: merah tetap merah, navy tetap navy.

4. Perlengkapan terlihat (sosok pemain), dari eqVisual() yang sudah ada (look.eqv):
   kacamata → bingkai dan warna lensa · dasi → jepit dasi dan garis motif (Satya), bros di pita leher (Aruna), warna dasi (tokoh lain) · jas → warna kerah, kancing, pin tambahan (tokoh lain: warna jas) · kemeja → warna kemeja · jam → jam tangan · cincin → cincin berkilau · pena → pena di saku · ponsel → ponsel di tangan · laptop → laptop di tangan (Aruna: warna cangkang dan cahaya tabletnya) · tas → tas selempang atau ransel · sepatu → warna sepatu · parfum → kilau di sekitar tokoh · pusaka → benda yang melayang di samping bahu (kopi, kitab, lencana, bola cahaya).
   Aura: bila rarity terbaik yang dipakai ≥ Unique, cincin dan cahaya berwarna rarity (RAR_C) di bawah dan di belakang sosok; Mythic menambah partikel bintang.

5. Tokoh lain (NPC, hakim, bos, karakter penting dan spesial): satu generator yang sama dari look.
   - Jenis kelamin; gaya rambut spiky, side, slick, short, fringe, long, bob, pony, bun, hijab (hijab tetap didukung untuk NPC); warna rambut, kulit, mata; jas, dasi, kemeja; usia tua (kerut halus, uban); janggut; kacamata.
   - Ciri khas karakter spesial (look.sig: aura, coat, vest, turtle, apron, stole, scarf, pocketsq, brooch, earring, headband, headset, hat, star, prop) tetap tampil.

6. Ekspresi: neutral, smile, happy, sad, angry, think, smirk, talk, shock. Semuanya jelas berbeda di ukuran kecil, dan bukan hanya mimik: kepala, bahu, dan posisi tangan ikut berubah sesuai watak tokoh (kolom temper dan gest di docs/desain/karakter_ikonik.json; Satya & Aruna di docs/desain/EKSPRESI.md). Contoh: tokoh berwibawa bergerak kecil dan tenang, tokoh ceria bergerak besar dan memantul.

7. Performa: satu SVG ≤ 10 KB; hasil di-cache per (look, ekspresi); id gradien unik per sosok supaya tidak bentrok di satu halaman.

8. Galeri uji (khusus pengembang): ?sosok menampilkan
   - Satya dan Aruna × 4 set perlengkapan (tanpa perlengkapan, Uncommon, Epic–Unique, Mythic; contoh isinya di docs/desain/chibi-v2/README.md) × 9 ekspresi;
   - 12 NPC acak (termasuk berhijab, tua, berjanggut, bertopi) dan 6 karakter spesial.

Uji: ?sosok, pulang ke rumah, satu kegiatan, satu sidang, satu pertarungan bos, boneka di menu Tas — di 844×390 dan 1920×1080.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, commit & push "AIS-A6a: sosok tokoh", lalu ringkasan sederhana untuk pemilik.
```

## A6b — Layar perlengkapan, aura di layar utama, lemari kostum

```
Tugas AIS-A6b: perlengkapan dan kostum terasa di layar utama, bergaya game RPG gacha modern. Hanya tampilan; aturan main, angka, dan save tidak berubah. Kerjakan setelah A6a.

1. Layar Perlengkapan (menu Tas → tab Perlengkapan) bergaya kartu karakter
   - Kiri-tengah: key.png tokoh (atau kostum aktif) setinggi ±90% panel, dengan aura rarity seperti poin 2.
   - Di sekelilingnya: 13 slot (SLOTS) dalam dua busur, kiri dan kanan. Setiap slot menampilkan ikon item yang dipakai dengan bingkai warna rarity (RAR_C); slot kosong redup dengan ikon slotnya. Ketuk slot → slotPopup(slot) yang sudah ada.
   - Kanan bawah: sosok kecil dari A6a yang memakai semua perlengkapan, ringkasan skor, dan tombol "Pakai yang terbaik" (memakai rekomendasi BIS yang sudah ada).
   - Daftar tas/inventaris lama tetap ada di tab sebelahnya.

2. Aura di layar utama (lobby, tokoh berdiri di tengah)
   - Cahaya lembut di belakang key.png/video, berwarna rarity terbaik yang dipakai: Epic samar; Unique dan Legendary lebih terang dengan sinar tipis yang berputar pelan; Mythic ditambah partikel bintang yang naik.
   - CSS/canvas ringan; mati bila prefers-reduced-motion; tidak menutupi tokoh, tombol, atau menu ponsel.

3. Lemari kostum (tab baru di layar Perlengkapan)
   - Kostum per tokoh: 'ikonik' (bawaan); 'sidang' (terbuka setelah trofi b-court); 'gala' (terbuka saat pangkat ≥ Associate Director, yaitu indeks 8, atau saat punya firma sendiri dengan reputasi ≥ 300).
   - Aset: public/art/hero/<id>/key-<kostum>.png; opsional idle-<kostum>.mp4, aksi-<kostum>.mp4, ponsel-buka-<kostum>.webm, ponsel-tutup-<kostum>.webm. Deteksi di src/hero/assets.js. Kostum yang gambarnya belum ada tidak ditampilkan; game memakai key.png biasa.
   - Pilihan kostum disimpan di localStorage 'll_hero_costume' (bukan di save utama). Bila video kostum tidak ada, layar utama memakai key-<kostum>.png diam dengan napas halus (seperti fallback A1c).
   - Kartu kostum: gambar, nama, syarat buka; yang terkunci tampil sebagai siluet gelap dengan syaratnya.
   - Kostum tidak mengubah statistik apa pun.

4. Sosok A6a untuk Satya dan Aruna ikut berganti warna mengikuti kostum aktif. Tambahkan palet 'sidang' dan 'gala' di src/sosok/heroes.js sesuai deskripsi kostum di docs/paket-b/PROTAGONIS_IKONIK.md, bagian "Kostum jenjang".

Uji: layar Perlengkapan (pasang/lepas item, Pakai yang terbaik), aura untuk Epic/Unique/Mythic, lemari dengan dan tanpa gambar kostum, reduced motion — di 844×390 dan 1920×1080.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, commit & push "AIS-A6b: perlengkapan, aura, kostum", lalu ringkasan sederhana untuk pemilik.
```
