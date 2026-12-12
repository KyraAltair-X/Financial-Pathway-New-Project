# B5b — Transisi video tokoh utama yang mulus

Perbaikan kecil hasil review AIS-B5. B5 sudah jalan: layar pilih tokoh, Satya berpose di layar mulai, dan animasi Lanjutkan. Saat review ditemukan tiga sambungan yang masih terasa kasar:

1. Video aksi baru dimuat saat layar diketuk, dan latarnya hitam. Di jaringan lambat, sesaat layar menjadi hitam sebelum video muncul.
2. Saat video aksi selesai, layarnya dilepas sebelum kilat menutup layar. Akibatnya layar mulai (Satya membelakangi) muncul lagi sekejap sebelum kilat.
3. Loop video diam memakai crossfade 0,6 dtk. Berkas videonya sudah dibuat mulus (frame awal = frame akhir), jadi crossfade selama itu malah menimbulkan bayangan ganda.

```
Tugas AIS-B5b: haluskan sambungan video tokoh utama di layar mulai. Hanya src/hero/startHero.js, src/hero/continueAnim.js, dan src/hero/styles.css. Jangan mengubah hal lain.

1. PRAMUAT VIDEO AKSI. Begitu layar mulai menampilkan tokoh dalam mode video atau lukisan dan berkas <id>-lanjut.mp4 ada:
   - buat elemen <video> video aksi sejak awal: muted, playsinline, preload="auto";
   - sembunyikan elemen itu (opacity 0) di lapisan yang sama dengan video diam, tepat di atasnya;
   - panggil load() dan biarkan berhenti di frame 0.
   continueAnim.js memakai elemen yang sudah dipramuat ini, tidak membuat elemen baru.

2. KETUKAN → VIDEO AKSI TANPA HITAM.
   - Lapisan video aksi TIDAK memakai latar hitam (background: transparent).
   - Saat diketuk:
     · UI layar mulai memudar keluar (0,3 dtk, seperti sekarang);
     · panggil play() pada video aksi;
     · tunggu frame pertama benar-benar tampil (requestVideoFrameCallback bila ada, selain itu event 'playing');
     · lalu crossfade 0,25 dtk dari video diam ke video aksi. Video diam tetap berputar di bawahnya selama crossfade.
     Frame pertama video aksi sama dengan bingkai video diam, jadi sambungannya tidak terlihat.
   - Bila video aksi belum siap dalam 600 md: jalankan sapuan cahaya emas tipis (0,4 dtk) di atas video diam sambil menunggu, maksimal 2,5 dtk. Bila tetap gagal, pakai animasi kode cadangan yang sudah ada.

3. AKHIR VIDEO AKSI → KILAT → GAME.
   - Jangan melepas lapisan video sebelum kilat menutupi layar.
   - Saat sisa video ≤ 0,35 dtk (atau saat "Lewati ›" ditekan), mulai kilat putih-emas DI ATAS video dan tahan frame terakhir. Setelah kilat penuh (opacity 1), baru resolve(), sehingga game dibuka di balik kilat lalu kilat memudar.
   - Kilat bawaan triggerStart di src/intro/screens.js tetap dipakai. Karena layar sudah tertutup kilat, tidak ada frame layar mulai yang muncul lagi. Cukup pastikan urutannya: video → kilat penuh → lapisan video dilepas → game.

4. LOOP VIDEO DIAM. Crossfade antarvideo diperpendek menjadi 0,2 dtk dan dimulai saat sisa video ≤ 0,2 dtk. Berkas sudah dibuat mulus, jadi crossfade hanya untuk menutupi jeda dekoder.

5. Hormati prefers-reduced-motion dan pengaturan "Kurangi animasi": tanpa video aksi, cukup fade 0,2 dtk seperti sekarang.

UJI
- Layar mulai dengan save pria: biarkan video diam berputar ≥ 3 kali. Tidak boleh ada lompatan atau bayangan ganda.
- Ketuk di detik acak:
  · tidak ada layar hitam;
  · video aksi menyambung dari bingkai yang sama;
  · di akhir video ada kilat lalu masuk game, tanpa layar mulai muncul lagi.
- Ulangi dengan "Lewati ›" di tengah video aksi.
- Simulasikan jaringan lambat (DevTools → Network → Slow 4G).

Selesai bila: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, ada entri CHANGELOG.md "AIS-B5b", dan ada ringkasan singkat untuk pemilik.
```

**Setelah agen selesai:** coba pratinjau. Buka tab **GitHub**, isi Commit message `AIS-B5b: transisi video mulus`, tekan **Push changes**, lalu minta Claude mereview.
