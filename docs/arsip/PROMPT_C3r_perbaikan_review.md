# C3r — Perbaikan hasil review C1–C3

Review Claude, 9 Des 2026, atas commit `4701b6d` (A0c, C1, C2, C3 masuk dalam satu Push). Semua 52 uji otomatis lolos dan semua fitur C1–C3 ada. Yang perlu diperbaiki ada 8 hal, dari yang paling penting.

Jalankan setelah penutup C3 (entri CHANGELOG `AIS-C3`) selesai di-Push. Sebelum menempel, tekan **Pull** di tab GitHub.

```
Tugas AIS-C3r: perbaikan hasil review Claude untuk C1–C3. Hanya src/rival/ dan tesnya. Save 'taxpro_story_v2' dan ?parity tetap utuh; save lama dari C1–C3 tetap jalan. Hasil permainan lain tidak berubah.

1. UJIAN BERSAMA SALAH TEMPEL (arenas.js)
   - Sekarang pembungkus takeExam, certExam, dan takeExamV2 menyimpan "ujian bersama tertunda" sebelum ujian benar-benar dimulai. Bila ujian ditolak (biaya kurang, masa tunggu, syarat belum terpenuhi), data itu tertinggal, lalu kuis berikutnya yang tidak terkait (Duel Jumat, Tender, Tantangan Rival, dll.) ikut dicatat sebagai Ujian Bersama: rekor menang bertambah (ikut syarat Bab 5 dan trofi), Rival bisa mendapat sertifikat, dan banner muncul di jendela yang salah.
   - Perbaiki: simpan judul kuis yang diharapkan (takeExam dan takeExamV2: ex.n; certExam: 'Ujian sertifikasi ' + pr.n). Di pembungkus runQuiz, pakai data tertunda HANYA bila cfg.title sama persis dengan judul itu; kalau tidak cocok, abaikan dan hapus datanya. Hapus juga data tertunda begitu fungsi ujian selesai dipanggil tanpa memulai kuis.
   - consumePendingJointExam sekarang mengembalikan data di kedua cabang; judul yang tidak cocok harus mengembalikan null.
   - Unit test: ujian ditolak karena biaya kurang, lalu kuis lain berjalan → tidak ada catatan Ujian Bersama.

2. REPUTASI DUEL PUNCAK DIHITUNG DUA KALI (duelPuncak.js, finishDuelPuncak)
   - S.rep adalah accessor ke S._p.rep, jadi baris "save._p.rep += 30" lalu "save.rep += 30" memberi +60, padahal layar menulis +30. Sisakan satu penambahan saja (+30).

3. PANGKAT RIVAL DI BAB 1–2 (state.js, syncRivalTargetBand)
   - Sekarang setiap hari ada peluang 35% Rival naik ke pangkat pemain + 1. Akibatnya Rival naik pangkat sejak minggu pertama, hampir selalu satu pangkat di depan, dan adegan Adu Pangkat muncul terlalu cepat.
   - Ganti aturannya: Rival naik pangkat paling banyak sekali per bulan permainan; peluang 25% per bulan bila pangkat Rival sama dengan pangkat pemain dan rivalPower ≥ +5%; tidak pernah lebih dari pangkat pemain + 1; bila pemain naik pangkat lebih dulu, Rival menyusul dengan peluang 30% per minggu. Pangkat Rival tidak pernah turun. Adegan Adu Pangkat tetap paling banyak sekali per pangkat.
   - Unit test: game baru tanpa kenaikan pemain selama 6 hari → pangkat Rival tetap 0; dalam 120 hari Rival tidak pernah > pangkat pemain + 1 dan naik paling banyak sekali per bulan.

4. ARKY SESUAI DESAIN (arky.js)
   - Ganti lines Arky (meet, r20, r50, r80, r100) dengan teks persis dari docs/arsip/PROMPT_C3_pengakuan_dan_arky.md bagian 4.
   - spec Arky: semua kunci topik di TOPICS mesin (ambil dari TOPICS saat runtime), bukan 6 topik tetap.

5. TANTANG ULANG DUEL PUNCAK (c3Logic.js)
   - Kalah Duel Puncak → tantang ulang paling cepat 144 hari permainan (satu tahun) setelah hari kalah, bukan awal tahun berikutnya (yang bisa hanya beberapa hari kemudian). Simpan di flags.duelPuncakRetryDay. Save lama yang punya duelPuncakNextYear tetap dihormati.
   - Unit test: kalah di hari 280 → belum bisa diundang di hari 300, bisa lagi di hari 424.

6. SYARAT TENDER KONSISTEN (arenaLogic.js)
   - isTenderEligible memakai rank >= 3, sedangkan pemicu Bab 3 memakai rank >= 2 untuk "pangkat ke-3". Samakan menjadi rank >= 2 atau punya praktik sendiri (track 'own'). Perbarui unit test.

7. PERFORMA (arky.js)
   - eff() yang dibungkus mencari Pena Sang Arsitek di inventaris setiap kali dipanggil; staffChance() menjalankan dua eval kode di setiap panggilan; syncC3Registrations membangun ulang definisi Arky dan data statis di setiap icSync. Simpan hasilnya (cache) dan hitung ulang hanya saat perlengkapan, partner, sertifikat, trofi, atau hari berubah. Angka hasilnya harus sama persis dengan sekarang.

8. ALAT UJI
   - window.LLRival (triggerDuelPuncak, advanceToBab4, dan sejenisnya) hanya dipasang bila URL memuat ?debug, supaya pemain biasa tidak bisa melompati Bab lewat konsol. Fungsi yang dipakai modul sendiri tetap jalan tanpa ?debug.

UJI
- Semua unit test lama dan baru lolos.
- Ujian ditolak karena biaya kurang, lalu Duel Jumat: tidak ada catatan Ujian Bersama.
- Menang Duel Puncak: reputasi naik tepat 30.
- Game baru: Rival tidak naik pangkat di minggu pertama.
- Dengan ?debug, alat uji Duel Puncak dan Bab 4 tetap bisa dipakai.
- Save lama dari C1–C3 tetap jalan.

Selesai bila: konsol bebas error, ?parity semua ✅, ada entri CHANGELOG.md "AIS-C3r", dan ada ringkasan sederhana untuk pemilik.
```

**Setelah C3r selesai:** tab **GitHub** → Commit message `AIS-C3r: perbaikan review C1–C3` → **Push changes**, lalu minta Claude mereview.

## Catatan review (tidak perlu ditempel)

Sudah baik:
- Semua fitur C1–C3 ada: Bab 1–6, aplikasi Rival, Ujian Bersama, Tender, Peradilan Semu, berebut karakter, Tantangan Rival, penghargaan akhir tahun, Duel Puncak 3 babak, Pengakuan, rekrut sekarang atau nanti, Rival Mythic, Arky dengan syarat terberat.
- Kalah tidak pernah memotong uang pemain. Maksimal 1 bentrok besar per minggu.
- Save lama tanpa data Rival dibuatkan otomatis tanpa memutar Bab 1.
- Teks dari pemain (nama) di-escape sebelum tampil.
- Arky tidak tampil sebelum Rival direkrut; setelahnya tampil "???" dengan hitungan syarat tanpa membocorkan syarat yang belum terpenuhi.
- Mythic hanya Rival dan Arky; Kirana dan Ratu tetap Legendary (berkas R5_MAP tidak disentuh).
- 52 uji otomatis lolos (node --test).

Belum bisa dicek Claude: tampilan di 1280×720 dan 844×390, karena game butuh Vite untuk dijalankan dan sesi review tidak punya akses unduh paket. Cek tampilan di pratinjau AI Studio.
