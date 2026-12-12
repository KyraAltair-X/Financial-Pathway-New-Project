# B6 — Kartu karakter & animasi rekrut

Kerjakan setelah ada gambar kartu di `public/art/cards/<id>.png` (prompt "Kartu rekrut" di Arsip Desain Karakter) atau minimal potret `neutral.png`. Tanpa gambar pun tetap jalan memakai potret SVG.

```
Tugas AIS-B6: tampilkan Karakter Penting dan Karakter Spesial sebagai KARTU bergaya game gacha, dengan animasi pengungkapan saat merekrut. Logika rekrut, peluang, biaya, dan angka tidak berubah. Data desain (julukan, palet, aura, rarity): docs/desain/karakter_ikonik.json — salin ke public/data/karakter_ikonik.json saat build (jangan diketik ulang).

1. Komponen kartu (src/cards/): rasio 2:3; gambar public/art/cards/<id>.png bila ada, selain itu neutral.png dari portraits (latar dihapus, pemuat B2) di atas latar gradien dari palet tokoh, selain itu potret SVG mesin. Bingkai per rarity bergaya grafis modern (dunia nyata, bukan fantasi — tegas seperti poster/majalah, potongan diagonal, halftone, aksen foil emas): C perak polos; B garis hijau giok; A biru safir dengan potongan sudut; S ungu kecubung dengan aksen foil emas; SS emas dengan blok warna sesuai field aura dan kilau foil yang berjalan. Di bawah: nama (huruf serif emas), julukan, pekerjaan, bintang rarity. Ketuk kartu → balik (flip 3D) menampilkan bio, trait/keahlian, dan statistik dari data mesin.
2. Animasi rekrut: bungkus recruitSpecial(id, cb) dan makePartner(id) — SETELAH fungsi asli berhasil, tampilkan urutan pengungkapan ±3 dtk yang bisa dilewati: layar meredup → amplop/berkas tersegel jatuh ke meja → segel pecah dengan sapuan grafis warna rarity (SS: kilat foil emas + dentum lembut, S: potongan-potongan ungu yang berputar) → kartu berputar masuk dan berhenti di tengah → kalimat sapaan tokoh (dari data mesin bila ada, mis. lines.meet) → tombol "Lanjut". Hanya tampilan; jangan mengubah hasil rekrut.
3. Daftar tim: di menu Tim & SDM dan Relasi, tampilkan anggota sebagai grid kartu kecil (urut rarity lalu nama) dengan saringan pekerjaan; kartu yang belum direkrut tampil sebagai siluet terkunci dengan petunjuk lokasi (field loc) bila mesin sudah menampilkannya.
4. Galeri "Arsip Karakter" baru di ⚙️ atau Trofi: semua kartu karakter (131 tokoh + Satya & Aruna; karakter rahasia Arky tetap siluet tanpa nama sampai ditemui), yang terkunci berupa siluet; hitungan terkumpul/total per rarity.
5. Performa: gambar kartu diperkecil ke lebar maks. 720 px saat dimuat dan di-cache; animasi memakai transform/opacity saja; hormati prefers-reduced-motion (hanya fade).

Uji: rekrut tokoh C, A, S, SS (pakai cheat/simpanan uji bila ada), buka Tim & SDM, buka Arsip Karakter, tanpa gambar kartu sama sekali.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, lalu ringkasan sederhana untuk pemilik.
```

Setelah agen selesai: coba di pratinjau → tab **GitHub** → Commit message `AIS-B6: kartu karakter` → **Push changes** → minta Claude mereview.
