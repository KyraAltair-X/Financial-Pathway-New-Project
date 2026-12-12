# B3 — Pasang musik dari aplikasi Gemini

Kerjakan setelah MP3 diunggah ke `public/audio/bgm/` dan perubahan GitHub ditarik ke AI Studio.

```
Tugas AIS-B3: pakai musik MP3 buatan pemilik (Lyria di aplikasi Gemini) di public/audio/bgm/ menggantikan musik prosedural bawaan bila berkasnya ada.

Kunci lagu (nama berkas tanpa .mp3): title, lobby, work, quest, study, tense, court, mini (sama dengan kunci setMusic(name) di mesin), ditambah gala (upacara penghargaan/ITR), menang dan kalah (stinger pendek).

1. Manifest otomatis public/audio/bgm/manifest.json lewat skrip sebelum dev/build (boleh digabung dengan skrip manifest B2).
2. Bungkus setMusic(name, force) dan stopMusic(): bila ada MP3 untuk kunci itu, putar lewat Web Audio/HTMLAudio dengan loop, crossfade 1,5 detik antar lagu, volume mengikuti pengaturan musik mesin; bila tidak ada, jalankan musik prosedural asli. Hormati aturan audio browser (mulai setelah interaksi pertama).
3. Loop mulus: deteksi hening di awal/akhir berkas dan potong saat diputar (trim), crossfade ekor ke awal ±1 detik. Samakan kekerasan suara antarlagu (normalisasi sederhana dari puncak/RMS saat pertama dimuat) dan simpan faktor gain di cache.
4. Stinger: putar 'menang' saat menang sidang/keberatan/battle, lulus ujian, naik pangkat; 'kalah' saat kalah/gagal. Musik latar diturunkan sementara lalu kembali. 'gala' dipakai saat upacara Anugerah & ITR (fungsi yearEnd/itrCeremony).
5. Hemat data: muat lagu saat pertama dibutuhkan, simpan cache; maksimal 2 lagu di memori.
6. ⚙️: tombol "Daftar lagu" berisi lagu yang terpasang dan pemutar uji.
7. Laporan ke pemilik: lagu yang terpasang, yang belum ada, dan berkas yang namanya tidak dikenali.

Uji: judul → lobby → kerja → SP2DK → sidang → menang/kalah → kembali ke lobby; matikan/nyalakan musik; mode tanpa MP3 tetap jalan.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, commit & push "AIS-B3: musik", lalu ringkasan sederhana untuk pemilik.
```
