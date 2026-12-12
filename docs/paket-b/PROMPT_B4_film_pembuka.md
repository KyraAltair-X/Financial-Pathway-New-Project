# B4 — Pasang film pembuka dari aplikasi Gemini

Kerjakan setelah klip MP4 diunggah ke `public/video/` dan perubahan GitHub ditarik ke AI Studio. Latar bergerak layar mulai (`public/video/start-loop.mp4`) dan gambar kunci (`public/art/bg/start.webp`) sudah dipakai otomatis oleh A0 — prompt ini hanya untuk film pembuka.

```
Tugas AIS-B4: sisipkan film pembuka buatan pemilik (Veo di aplikasi Gemini) ke urutan pembuka A0, di antara LOGO GAME dan LAYAR MULAI.

1. Klip: public/video/pembuka-1.mp4 … pembuka-N.mp4 (urut angka; deteksi otomatis lewat manifest seperti B2/B3). Bila tidak ada klip, urutan A0 tetap seperti sekarang.
2. Hanya diputar pada kunjungan pertama dan bila pemain memilih "Putar film pembuka" di Pengaturan layar mulai (tambahkan opsi itu, simpan di 'll_intro_prefs'). Kunjungan berikutnya: lewati.
3. Putar berurutan layar penuh, object-fit cover, sambungan crossfade 0,5 dtk, muted (suara klip tidak dipakai); musik 'title' mesin mengiringi bila AudioContext sudah terbuka.
4. Tombol "Lewati ›" kecil di kanan bawah selalu ada; ketukan di mana pun juga melewati.
5. Klip terakhir memudar langsung ke layar mulai (logo kecil di kiri atas muncul dengan sapuan cahaya).
6. Hemat: pramuat hanya klip berikutnya; bila navigator.connection.saveData aktif atau koneksi lambat, lewati film.

Uji: 0, 1, dan 5 klip; lewati di tengah; kunjungan kedua; opsi "Putar film pembuka".

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, lalu ringkasan sederhana untuk pemilik.
```
