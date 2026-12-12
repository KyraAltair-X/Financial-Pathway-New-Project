# C3 — Duel Puncak, Pengakuan Rival, rekrut Rival, dan karakter rahasia Arky

Jalankan setelah C2 di-push dan direview. Sebelum menempel, tekan **Pull** di tab GitHub.

```
Tugas AIS-C3: Bab 5–6 rivalitas (Duel Puncak, Pengakuan, Rekrut Rival) dan karakter rahasia Arky Ristiandicta. Pakai src/rival/ dari C1–C2; desain di docs/desain/RIVALITAS.md. Mythic hanya Rival dan Arky: Prof. Kirana Larasati dan Ratu Anindita sudah diturunkan ke Legendary oleh Claude (R5_MAP di public/engine/game_v50_core.js, v6.1) — jangan diubah lagi. Save 'taxpro_story_v2' dan ?parity tetap utuh.

1. BAB 5 — DUEL PUNCAK
   - Terpicu bila: grade pemain ≥ S (pGradeI() ≥ 3), rec.w ≥ 8, dan sudah tahun permainan ke-2. Undangan "Final Konsultan Pajak Terbaik Nusantara" muncul di inbox, berlaku 7 hari.
   - Tiga babak berurutan, masing-masing dengan pembuka sinematik singkat (latar gelap, potret pemain kiri vs Rival kanan, kilat emas di tengah):
     a. Ujian kilat: 5 soal berwaktu dari grade tertinggi pemain;
     b. Presentasi kasus: 3 pilihan pendekatan untuk satu kasus besar, dinilai dari stat dan sertifikat;
     c. Sidang semu final: modul sidang dengan Rival sebagai kuasa lawan.
   - Menang 2 dari 3 babak = menang. Kalah: Rival menang, baris Rival yang menghormati, tantang ulang setahun kemudian.

2. BAB 6 — PENGAKUAN (setelah menang Duel Puncak)
   Adegan 6–8 baris. Baris kunci:
   - Aruna: "…Oke. Kali ini aku nggak punya alasan. Kamu memang lebih baik." / "Aneh, ya. Ternyata kalah darimu nggak semenyakitkan yang kubayangkan."
   - Satya: "Angka tidak pernah berbohong, {nama}. Dan angkanya bilang kamu menang." / "Aku mengakuinya. Bukan karena terpaksa, tapi karena kamu memang pantas."
   Pilihan pemain: "Bergabunglah denganku" (rekrut sekarang) atau "Kita tetap saling menantang" (rekrut bisa dilakukan nanti dari aplikasi Rival).
   - Rekrut: Aruna: "Satu syarat: aku tetap boleh menantangmu tiap Jumat." Satya: "Kalau kita satu tim, tidak ada lagi yang bisa menyaingi kita."
   - Trofi platinum "Pengakuan Sang Rival" (id 'r-akui'); saat direkrut, trofi emas "Rekan Sejati" (id 'r-rekrut').

3. RIVAL SEBAGAI KARAKTER PENTING MYTHIC
   - Tambahkan entri karakter penting 'rival' yang dibuat saat runtime dari S.rival (nama, look, potret Rival), rarity Mythic (indeks 6), grade SS, stat ≈ stat efektif pemain saat itu, spesialisasi 2 topik terkuat Rival, keakraban awal 60, sudah "bertemu".
   - Bisa direkrut ke tim/firma lewat mekanisme karakter penting yang ada. Ciri "Rival Sejati": +8% akurasi tim pada topik keahliannya; Duel Mingguan menjadi "Latihan Bersama" (XP, bukan skor menang–kalah).
   - Kisah 3 langkah "Kisah <Rival>" di CHAINS, dengan baris r20/r50/r80/r100 sesuai watak.
   - Tidak tampil di daftar Relasi sebelum Bab 6.

4. KARAKTER RAHASIA — ARKY RISTIANDICTA (data lengkap di docs/desain/RIVALITAS.md)
   - Entri karakter penting baru id 'arky', n 'Prof. Dr. Arky Ristiandicta', julukan "Sang Arsitek", rarity Mythic (indeks 6) dengan bingkai khusus "Rahasia" (prismatik + mahkota emas + label RAHASIA), grade SS.
   - Stat: ketujuh stat = batas maksimum grade SS untuk rarity Mythic (pakai fungsi batas stat mesin, jangan angka tetap).
   - Gelar lengkap (tampil di kartu profil, baris kedua di bawah nama): "Prof. Dr. Arky Ristiandicta, S.E., S.H., Ak., M.Ak., M.H., M.B.A., LL.M., Ph.D., CA, CPA, CPMA, FCCA, CFA, FCMA, CGMA, CTA, ADIT, CIA, CISA, FRM".
   - Izin & sertifikasi: SEMUA sertifikasi dan izin yang ada di PROGRAMS/EXAMS (tanpa kegiatan seperti menulis artikel), ditambah daftar tetap: Penilai Publik (properti & bisnis), Akuntan Publik, Akuntan Berpraktik, Kuasa Hukum Pengadilan Pajak termasuk kepabeanan & cukai, Advokat, Ahli Kepabeanan. Tampil sebagai daftar lencana di kartu profilnya.
   - Rekam jejak (daftar di kartu profil): "Tak terkalahkan di Pengadilan Pajak — sengketa pajak maupun kepabeanan dan cukai"; "Memimpin perundingan MAP dan APA lintas negara"; "Kuasa dan ahli dalam arbitrase internasional"; "Penilai untuk transaksi lintas negara dan IPO dual listing"; "Advokat sengketa korporasi dan keuangan"; "Pembicara tetap di forum pajak dan keuangan dunia".
   - spec: semua topik yang ada. loc 'lounge', hanya Sabtu malam. likes: buku, kopi. comm 0.3. biz: semua jenis badan usaha.
   - bio: "Mantan pegawai DJP yang menempuh hampir semua sisi dunia pajak dan keuangan: perusahaan swasta nasional, perusahaan PMA, kantor konsultan pajak, hingga BUMN terbuka yang multinasional dan tercatat di dua bursa. Tak pernah kalah di Pengadilan Pajak, memimpin perundingan MAP dan APA lintas negara, dan menjadi kuasa di arbitrase internasional. Kabarnya, dialah yang merancang jalur yang sedang kamu tempuh."
   - lines:
     meet: "Jadi kamu yang menaklukkan rivalmu, lalu mengajaknya berjalan bersama. Duduklah. Tidak banyak yang sampai ke meja ini."
     r20: "Saya pernah duduk di semua sisi meja pajak: pemeriksa, wajib pajak, konsultan, sampai direksi. Pelajarannya sama: integritas lebih mahal daripada tarif."
     r50: "Di Pengadilan Pajak, di meja MAP, di ruang arbitrase — argumen terbaik selalu yang paling jujur."
     r80: "Dua bursa, banyak negara, satu standar kejujuran. Itu pekerjaan saya dulu. Sekarang itu pekerjaan kita."
     r100: "Pena ini menemani saya dari ruang pemeriksaan sampai ruang direksi. Sekarang giliranmu menulis jalannya."
   - gift100: item baru "Pena Sang Arsitek" (aksesori legendaris; +5% semua stat efektif) bila sistem item mendukung; bila tidak, pakai lencana_dirjen.
   - Ciri saat direkrut "Arsitek Segala Lini": +12% akurasi tim untuk semua jenis tugas dan semua badan usaha, dan peluang menang sidang/sengketa naik.
   - unlock (all), syarat paling berat di game:
     · SEMUA sertifikasi & izin di PROGRAMS/EXAMS (cek tiap id; cfa berarti cfa3; upa berarti juga certs.advokat);
     · trofi 'b-court', 'b-adv', 'b-ahli', 'b-apa', 'g-branch', 'j-myth';
     · trofi rival "Juara Peradilan Semu", "Konsultan Muda Terbaik" (dari C2) dan 'r-rekrut';
     · {met:'kirana'} dan {met:'ratu'} (tambahkan kunci baru met ke unlockOK);
     · {rep:800} (tambahkan kunci baru rep ke unlockOK).
   - Visibilitas: sama sekali tidak tampil sebelum 'r-rekrut'. Sesudahnya tampil sebagai "???" berbingkai Rahasia dengan teks "Sang Arsitek — syarat terpenuhi x/N", tanpa menyebut syarat yang belum terpenuhi.
   - Trofi platinum tersembunyi "Bertemu Sang Arsitek".
   - Potret: public/art/portraits/arky/ bila ada (prompt di tab Karakter Jalur Cepat); bila belum, chibi dengan look jas hitam, dasi indigo bergaris emas, mantel di bahu.

5. VALIDASI PACK
   - Validator karakter (game_v35_misc.js / game_v40_core.js) harus menerima 'arky' dan 'rival' (Mythic dengan unlock, kunci unlock baru met/rep).

UJI
- Duel Puncak menang dan kalah (alat uji/konsol); adegan Pengakuan untuk kedua Rival; rekrut sekarang dan rekrut nanti.
- Rival muncul di Relasi sebagai Mythic setelah Bab 6, bisa direkrut, ciri Rival Sejati aktif.
- Arky: tidak tampil sebelum 'r-rekrut'; tampil "???" dengan hitungan syarat; setelah semua syarat terpenuhi, bisa ditemui Sabtu malam di Lounge; stat sama dengan batas SS Mythic.
- Kirana dan Ratu tampil sebagai Legendary; Mythic hanya Rival dan Arky.
- Save lama dari C1–C2 tetap jalan.

Selesai bila: konsol bebas error, ?parity semua ✅, ada unit test untuk syarat Arky (unlockOK dengan met/rep) dan pemicu Bab 5, ada entri CHANGELOG.md "AIS-C3", dan ada ringkasan sederhana untuk pemilik.
```

**Setelah agen selesai:** tab **GitHub** → Commit message `AIS-C3: pengakuan rival + Arky` → **Push changes**, lalu minta Claude mereview.
