# C1 — Rival: fondasi, Bab 1–3, aplikasi Rival di ponsel

Desain lengkap ada di `docs/desain/RIVALITAS.md`. Jalankan setelah A1r dan A1c. Sebelum menempel, tekan **Pull** di tab GitHub.

```
Tugas AIS-C1: rivalitas Satya × Aruna — fondasi data, Bab 1–3, dan aplikasi "Rival" di Ponsel Karier. Desain: docs/desain/RIVALITAS.md (baca dulu). Kode baru di src/rival/ (modul ES, dimuat seperti src/hero/), ditambah kait kecil ke mesin lewat fungsi global yang sudah ada. Save 'taxpro_story_v2' dan ?parity tetap utuh; tidak ada panggilan AI/API saat runtime.

1. DATA (src/rival/state.js)
   - S.rival = {id:'aruna'|'satya', bab:1..6, lv, grade, rank, stats:{ANL,TEL,KOM,KAR,INT,NET,STA}, certs:{}, rep, firm:null, rec:{w:0,l:0}, log:[], msgs:[], nextClash:null, recruited:false, flags:{}}.
   - Rival = tokoh yang TIDAK dipilih: pemain Satya → Rival Aruna; pemain Aruna → Rival Satya. Nama Rival tetap bawaan, walaupun pemain mengganti namanya sendiri.
   - newGame: buat S.rival. Save lama tanpa S.rival: buat dari S.look.g (m → aruna, f → satya). Bab ditentukan dari kemajuan (hari ≥ 7 → Bab 2; sudah memenuhi syarat Bab 3 → Bab 3), tanpa memutar adegan Bab 1.
   - Tumbuh harian (kait di startDay): kekuatan Rival mengikuti kekuatan pemain (level, stat efektif, grade, reputasi) dengan pita Bab 1–3 = +3…+10%, Bab 4–5 = 0…+5%; tidak pernah > +15% atau < −20%. Rival mendapat sertifikat sendiri secara bertahap (jalur yang sama dengan pemain: Brevet → UKP A/B/C, lalu acak di antara CA/CPA/S2, dst.).
   - Fungsi bantu: rivalPower(), rivalDuelScore(n soal) = jumlah benar dari peluang berbasis rivalPower ± acak kecil, rivalSay(key) = baris dialog sesuai id Rival.

2. TAMPILAN RIVAL DALAM DIALOG
   - say() dengan pembicara Rival memakai potret Rival: public/art/portraits/<id>/<ekspresi>.png bila ada; bila tidak, potongan wajah dari public/art/hero/<id>/key.png; bila tidak ada juga, chibi look bawaan heroes.js. Nama tampil "Aruna" atau "Satya".

3. BAB 1 — SEANGKATAN (pagi hari pertama, sebelum menu kantor)
   Adegan singkat 4–6 baris di kantor pertama. Baris kunci ({nama} = nama pemain):
   - Aruna: "Kamu {nama}, ya? Aku Aruna. Seangkatan Brevet, dan ternyata satu meja juga." / "Jangan salah paham, aku senang punya teman. Tapi aku nggak datang ke sini buat jadi nomor dua."
   - Satya: "{nama}. Aku Satya. Kita mulai dari garis yang sama hari ini." / "Angka tidak pernah berbohong. Dalam setahun, kita lihat angka siapa yang lebih tinggi."
   Lalu notifikasi "Rival baru: <nama Rival>" dan aplikasi Rival terbuka.

4. BAB 2 — SATU ATAP (mulai minggu ke-2, selama masih sekantor)
   - DUEL MINGGUAN tiap Jumat pagi: atasan memberi satu kasus dari kumpulan kasus aktif sesuai tingkat pemain; pemain menjawab 3 soal (pakai tampilan kuis A1); skor Rival = rivalDuelScore(3). Menang: KPI +6, reputasi +2, rec.w++; kalah: rec.l++ dan baris ejekan ringan. Seri: dibandingkan waktu.
   - ADU PANGKAT: bila Rival naik pangkat lebih dulu, adegan 2 baris; kartu Karier menampilkan pangkat Rival di samping pangkat pemain.
   - Rival ikut kelas/ujian yang sama (detail arena di C2); di C1 cukup catat di log.

5. BAB 3 — BERPISAH JALAN (pemain mencapai pangkat ke-3, atau hari ke-120)
   - Adegan perpisahan. Aruna: "Aku terima tawaran Fajar Aruna & Rekan. Mulai sekarang kita lawan sungguhan, ya." Satya: "Aku memimpin tim di Satya Neraca & Rekan. Jangan berhenti berlari, {nama}."
   - S.rival.firm diisi; firma Rival ditambahkan ke S.rivals (peringkat firma akhir tahun) dan ke daftar pesaing di setiap badan usaha pemain (BIZ rival), dengan skor awal yang mengikuti kekuatan Rival.
   - Duel Mingguan berhenti; arena Bab 4 dibuka oleh C2.

6. APLIKASI "RIVAL" DI PONSEL KARIER (src/layout/phone.js + src/rival/view.js)
   - Ubin baru "Rival" (ikon mdiSwordCross) dengan titik merah bila ada pesan atau bentrok baru.
   - Halaman Rival (tata letak halaman A1): potret/key Rival, nama + julukan, firma, pangkat, grade, level; rekor menang–kalah dan 5 bentrok terakhir; bab sekarang dan progresnya; jadwal bentrok berikutnya; perbandingan singkat pemain vs Rival (sertifikat, reputasi, KPI/pendapatan); daftar pesan Rival (paling baru di atas, maks. 30).
   - Rival mengirim pesan singkat setelah peristiwa penting (pemain lulus ujian, naik pangkat, menang/kalah duel), 1–2 per minggu, dari kumpulan baris per Rival (tulis 12 baris per Rival, bernada sesuai watak di RIVALITAS.md).
   - "Kabar Rival" mingguan masuk ke kabar/berita yang sudah ada.

UJI
- 1280×720 dan 844×390.
- Game baru Satya → Rival Aruna, adegan Bab 1 tampil; game baru Aruna → Rival Satya.
- Majukan hari (alat uji/konsol): Duel Mingguan muncul Jumat; menang dan kalah tercatat; Bab 3 terpicu di pangkat ke-3 atau hari ke-120; firma Rival muncul di peringkat akhir tahun.
- Save lama: Lanjutkan tanpa error, Rival otomatis ada, tanpa adegan Bab 1.
- Aplikasi Rival: semua bagian tampil, titik merah hilang setelah dibuka.

Selesai bila: konsol bebas error, ?parity semua ✅, ada unit test untuk rivalPower (pita) dan pemilihan Rival, ada entri CHANGELOG.md "AIS-C1", dan ada ringkasan sederhana untuk pemilik.
```

**Setelah agen selesai:** tab **GitHub** → Commit message `AIS-C1: rival fondasi` → **Push changes**, lalu minta Claude mereview.
