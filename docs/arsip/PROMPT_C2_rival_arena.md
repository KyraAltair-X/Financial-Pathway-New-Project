# C2 — Rival: arena bentrok di menu-menu yang ada (Bab 4)

Jalankan setelah C1 di-push dan direview. Sebelum menempel, tekan **Pull** di tab GitHub.

```
Tugas AIS-C2: arena rivalitas (Bab 4) di menu-menu yang sudah ada. Pakai S.rival dan fungsi src/rival/ dari AIS-C1; desain di docs/desain/RIVALITAS.md. Save 'taxpro_story_v2' dan ?parity tetap utuh. Semua arena memakai tampilan A1 (kuis, halaman, lembar bawah) dan adegan say() dengan potret Rival.

1. PENDIDIKAN — UJIAN BERSAMA (berlaku sejak Bab 2)
   - Saat pemain mengikuti ujian sertifikasi (takeExam / takeExamV2), Rival ikut ujian yang sama di minggu itu bila belum punya sertifikatnya.
   - Layar hasil menambahkan baris "Nilaimu 82 · Aruna 79 — kamu peringkat 1 angkatan" (nilai Rival dari rivalDuelScore, diskalakan ke 100). Menang/kalah dicatat ke rec dan log.
   - Rival lulus → sertifikat masuk ke S.rival.certs dan muncul di Kabar Rival.

2. PROYEK / BISNIS — TENDER KLIEN BESAR (Bab 4, ±3 minggu sekali, saat pemain punya firma atau berpangkat ≥ 3)
   - Kartu "Tender: <nama klien>" di inbox/menu Proyek, dengan tenggat 3 hari.
   - Duel: 3 soal dari topik klien, lalu satu pilihan strategi (harga agresif / layanan premium / tim spesialis) yang menambah atau mengurangi skor sesuai stat pemain (KOM/NET/KAR).
   - Menang: klien besar dengan fee ×3 kasus biasa + reputasi; kalah: klien pergi ke firma Rival dan skor firma Rival naik.

3. PENGADILAN PAJAK — KOMPETISI PERADILAN SEMU NASIONAL (sekali setahun, bulan ke-9 permainan tiap tahun, Bab ≥ 3)
   - Undangan muncul di inbox; ikut = memakai modul sidang yang ada (public/engine/game_v34_court.js), dengan Rival sebagai kuasa pihak lawan: giliran argumen lawan diucapkan Rival, kesabaran/kredibilitas majelis seperti biasa.
   - Juara → trofi "Juara Peradilan Semu" + reputasi besar; kalah → Rival juara, Kabar Rival.

4. RELASI — BEREBUT KARAKTER PENTING (Bab ≥ 3)
   - Saat pemain pertama kali bertemu karakter penting rarity Rare ke atas, peluang 35%: Rival sudah lebih dulu mendekatinya. Baris dari karakter itu: "<Rival> juga datang kemarin. Buktikan kamu lebih layak."
   - Keakraban karakter itu tertahan di 20 sampai pemain menyelesaikan "Pembuktian": 2 soal dari topik keahlian karakter itu. Gagal boleh diulang besok.

5. INVESTASI & SIMULASI
   - Akhir tahun: baris perbandingan imbal hasil portofolio pemain vs Rival (Rival memakai imbal hasil acak di sekitar rata-rata pasar ± kekuatannya).
   - Simulasi: mode "Tantangan Rival" — 10 soal berwaktu; skor Rival tampil sebagai target; menang memberi XP dan tercatat sebagai duel ringan (tidak masuk syarat Bab 5).

6. AKHIR TAHUN — KONSULTAN MUDA TERBAIK
   - Di yearEnd, setelah peringkat firma: skor gabungan pemain vs Rival (reputasi, jumlah sertifikat, pendapatan tahunan, rekor duel tahun itu). Pemenang mendapat penghargaan; pemain menang → trofi "Konsultan Muda Terbaik".

7. JADWAL & PENGAMAN
   - S.rival.nextClash menampilkan bentrok berikutnya di aplikasi Rival.
   - Maksimal 1 bentrok besar (tender/peradilan semu) per minggu.
   - Kalah tidak mengurangi uang pemain; hanya kehilangan bonus/klien.
   - Trofi baru: "Duel Pertama", "10 Kemenangan Duel", "Juara Peradilan Semu", "Konsultan Muda Terbaik".

UJI
- 1280×720 dan 844×390.
- Ujian bersama, tender, peradilan semu, berebut karakter, Tantangan Rival, dan penghargaan akhir tahun masing-masing bisa dipicu dengan alat uji/konsol, dan menang/kalah tercatat benar.
- Save lama dari C1 tetap jalan.

Selesai bila: konsol bebas error, ?parity semua ✅, ada unit test untuk skor tender dan penghargaan akhir tahun, ada entri CHANGELOG.md "AIS-C2", dan ada ringkasan sederhana untuk pemilik.
```

**Setelah agen selesai:** tab **GitHub** → Commit message `AIS-C2: arena rival` → **Push changes**, lalu minta Claude mereview.
