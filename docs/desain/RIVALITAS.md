# Rivalitas Satya × Aruna — desain

Keputusan pemilik (29 Nov 2026):
- Hanya dua protagonis, **Satya** dan **Aruna**. Model Aruna berhijab dihapus.
- Tokoh yang tidak dipilih pemain menjadi **Rival** sepanjang cerita.
- Rivalitas terasa di hampir semua menu, bukan hanya di peringkat kantor.
- Di puncak cerita, Rival mengakui kekalahan, lalu bisa direkrut sebagai karakter penting tier **Mythic**.
- **Mythic hanya dua: Rival dan Arky.** Prof. Kirana Larasati dan Ratu Anindita tetap ada, tetapi turun menjadi **Legendary**. Piramida rarity dirapikan (sudah diterapkan Claude di `R5_MAP`, `public/engine/game_v50_core.js`):
  - Karakter penting (40 + Rival + Arky): Common 8 · Uncommon 8 · Rare 8 · Epic 6 · Unique 6 · Legendary 4 · Mythic 2.
  - Karakter spesial (90): Common 22 · Uncommon 21 · Rare 16 · Epic 14 · Unique 11 · Legendary 6 · Mythic 0.
- Ada satu karakter rahasia baru, **Prof. Dr. Arky Ristiandicta**: Mythic, semua stat maksimum grade SS, memegang **semua** gelar dan sertifikasi tertinggi, dan syarat temunya paling berat di seluruh game.
- Rival **seangkatan Brevet dan sekantor** di awal, lalu pindah ke firma pesaing saat persaingan memanas.

## Siapa Rival-nya

Warna rival: **Satya merah crimson**, **Aruna biru tua + biru langit**; keduanya berbagi emas. Di emblem logo, Satya di sisi hangat dan Aruna di sisi sejuk.

| Pemain memilih | Rival | Watak Rival | Firma Rival (Bab 3+) |
|---|---|---|---|
| Satya | **Aruna**, Sang Fajar | Cerah, tajam, pantang menyerah; menantang terang-terangan | Fajar Aruna & Rekan |
| Aruna | **Satya**, Sang Penjaga Neraca | Tenang, berprinsip, jenaka diam-diam; menantang dengan data | Satya Neraca & Rekan |

Rival memakai aset tokoh yang sama: `key.png`, potret dialog `portraits/<id>/`, chibi, dan scene. Nama Rival tetap bawaan (Satya/Aruna), walaupun pemain mengganti nama tokohnya sendiri.

## Alur cerita: "Jalan Dua Pena"

| Bab | Nama | Kapan mulai | Inti |
|---|---|---|---|
| 1 | Seangkatan | Hari pertama | Rival diperkenalkan di kantor pertama, satu meja, satu angkatan Brevet. Rival menyatakan tidak mau jadi nomor dua. |
| 2 | Satu Atap | Minggu ke-2 | Duel Mingguan di kantor; adu cepat naik pangkat; Rival ikut kelas dan ujian yang sama. |
| 3 | Berpisah Jalan | Pemain naik ke pangkat ke-3, atau hari ke-120 | Rival keluar, bergabung ke lalu memimpin firma pesaing. Mulai muncul di peringkat firma akhir tahun. |
| 4 | Arena | Setelah Bab 3 | Bentrok di banyak arena: ujian, tender klien, peradilan semu, penghargaan tahunan, berebut karakter penting, portofolio. |
| 5 | Puncak | Grade pemain ≥ S, menang ≥ 8 duel, dan sudah tahun ke-2 | **Duel Puncak** 3 babak: ujian kilat, presentasi kasus, sidang semu final. Kalah = tantang ulang tahun depan. |
| 6 | Pengakuan | Menang Duel Puncak | Rival mengakui kekalahan. Pilihan **Rekrut Rival** terbuka; Rival menjadi karakter penting Mythic. |

## Lambang rivalitas di logo

Emblem logo menggambarkan inti hubungan mereka. Satya dan Aruna jatuh melintasi langit sambil **saling meraih tangan**, dan **judul game berdiri tepat di antara tangan mereka**: Satya meraih dari atas, Aruna dari bawah. Mereka tidak bertarung. Mereka saling mengejar, masing-masing ingin diakui oleh yang lain, dengan perasaan yang tidak terucap di balik persaingan profesional. Judul 本懐 ("cita-cita yang lama didambakan") adalah hal yang sama-sama mereka raih.

Di Bab 6, saat Rival mengakui kekalahan dan bergabung, adegan pengakuannya boleh menggemakan momen ini: dua tangan yang akhirnya bersentuhan. Prompt lengkapnya ada di `docs/paket-b/PROMPT_LOGO_JUDUL.md`.

## Arena rivalitas (menu yang sudah ada)

| Menu | Bentuk rivalitas |
|---|---|
| **Kantor / Berangkat kerja** | Bab 2: Duel Mingguan tiap Jumat. Atasan memberi kasus yang sama; jawab 3 soal, lalu skormu dibandingkan dengan skor Rival. Pemenang mendapat bonus KPI dan reputasi. |
| **Karier** | Adu naik pangkat. Bila Rival naik lebih dulu, ada adegan singkat. Kartu karier menampilkan pangkat Rival di samping pangkatmu. |
| **Pendidikan** | Rival mengambil ujian yang sama di minggu yang sama. Hasil ujian menampilkan perbandingan nilai dan peringkat angkatan. Rival juga mengumpulkan sertifikatnya sendiri. |
| **Proyek / Bisnis / Holding** | Bab 4: **Tender klien besar** ±3 minggu sekali. Duel 3 soal ditambah satu pilihan strategi negosiasi; pemenang mendapat klien dengan fee ×3. Firma Rival masuk peringkat firma akhir tahun. |
| **Pengadilan Pajak** | Sekali setahun: **Kompetisi Peradilan Semu Pajak Nasional**. Memakai modul sidang yang ada, dengan Rival sebagai kuasa pihak lawan. |
| **Relasi** | Saat pemain pertama kali bertemu karakter penting Rare ke atas, kadang Rival sudah lebih dulu mendekatinya. Karakter itu meminta pembuktian kecil sebelum keakraban bisa naik di atas 20. |
| **Investasi** | Akhir tahun: perbandingan imbal hasil portofolio dengan Rival. |
| **Simulasi** | Mode "Tantangan Rival": kuis berwaktu melawan skor Rival. |
| **Akhir tahun** | Penghargaan **Konsultan Muda Terbaik**: skor gabungan pemain melawan Rival (reputasi, sertifikat, pendapatan, rekor duel). |
| **Ponsel Karier** | Aplikasi baru **Rival**: potret, firma, pangkat, grade, rekor menang–kalah, bab & progres, jadwal bentrok berikutnya, perbandingan, dan pesan Rival. |
| **Kabar / Berita** | "Kabar Rival" mingguan: Rival lulus ujian, menang tender, naik pangkat, dan sebagainya. |
| **Trofi** | Trofi baru: Duel Pertama, 10 Kemenangan Duel, Juara Peradilan Semu, Konsultan Muda Terbaik, **Pengakuan Sang Rival** (platinum), Rekan Sejati (rekrut Rival). |

## Kekuatan Rival (supaya selalu menegangkan)

- Rival punya 7 stat, level, grade, pangkat, dan sertifikat sendiri, yang tumbuh harian.
- Kekuatan Rival **mengikuti** kekuatan pemain dengan pita ketat: Bab 1–3 sekitar 3–10% di atas pemain, Bab 4–5 sekitar 0–5% di atas. Tidak pernah lebih dari 15% di atas atau 20% di bawah.
- Skor duel Rival = peluang jawab benar dari kekuatannya ± acak kecil. Pemain menang karena jawabannya sendiri, bukan karena dadu.
- Kalah duel tidak menghukum berat: hanya kehilangan bonus atau klien tender, tanpa denda uang besar.

## Rekrut Rival (Bab 6)

- Rival menjadi karakter penting **Mythic**, grade SS, dengan stat ≈ stat pemain saat itu. Keakraban awal 60.
- Rival bisa direkrut ke tim atau firma seperti karakter penting lain.
- Kisah 3 langkah "Kisah <Rival>".
- Ciri khusus **Rival Sejati**: +8% akurasi tim pada topik keahlian Rival, dan Duel Mingguan berubah menjadi Latihan Bersama yang memberi XP.
- Kirana dan Ratu tidak berubah.

## Karakter rahasia: Arky Ristiandicta

| Bidang | Isi |
|---|---|
| Nama tampil | **Prof. Dr. Arky Ristiandicta** |
| Gelar lengkap | Prof. Dr. Arky Ristiandicta, S.E., S.H., Ak., M.Ak., M.H., M.B.A., LL.M., Ph.D., CA, CPA, CPMA, FCCA, CFA, FCMA, CGMA, CTA, ADIT, CIA, CISA, FRM |
| Izin & sertifikasi Indonesia | Brevet A, B, C · Konsultan Pajak Sertifikat C (UKP A–C) · Kuasa Hukum Pengadilan Pajak, termasuk bidang kepabeanan & cukai · Advokat · Penilai Publik (properti & bisnis) · Akuntan Publik · Akuntan Berpraktik · Ahli Kepabeanan · anggota asosiasi profesi |
| Julukan | Sang Arsitek |
| Kelompok / tier | Karakter penting · **Mythic** · bingkai khusus "Rahasia" |
| Grade & stat | SS; ketujuh stat = batas maksimum grade SS untuk Mythic |
| Rekam jejak | Tak terkalahkan di Pengadilan Pajak, baik sengketa pajak maupun kepabeanan dan cukai · memimpin perundingan MAP dan APA lintas negara · kuasa dan ahli dalam arbitrase internasional · penilai untuk transaksi lintas negara dan IPO dual listing · advokat sengketa korporasi dan keuangan · pembicara tetap di forum pajak dan keuangan dunia |
| Karier | Mantan pegawai DJP, lalu perusahaan swasta nasional, perusahaan PMA, kantor konsultan pajak, hingga BUMN terbuka yang multinasional dan tercatat di dua bursa |
| Bio | Mantan pegawai DJP yang menempuh hampir semua sisi dunia pajak dan keuangan. Tak pernah kalah di Pengadilan Pajak, memimpin perundingan MAP dan APA lintas negara, dan menjadi kuasa di arbitrase internasional. Namanya disegani di forum keuangan dunia. Kabarnya, dialah yang merancang jalur yang sedang kamu tempuh. |
| Muncul | Hanya Sabtu malam di Lounge |
| Syarat bertemu | **Semua** syarat berikut: (1) **semua** sertifikasi dan izin yang ada di game; (2) trofi Dikabulkan (menang di Pengadilan Pajak), Disumpah (Advokat), Ahli yang Dipercaya Majelis, Sepakat di Muka (APA), Lintas Benua (cabang di 3 negara), dan Panggilan Legenda (perusahaan Mythic); (3) trofi rival Juara Peradilan Semu, Konsultan Muda Terbaik, dan Rekan Sejati (Rival direkrut); (4) sudah bertemu Prof. Kirana dan Ratu; (5) reputasi ≥ 800 |
| Tampil di daftar Relasi | Sama sekali tidak tampil sebelum Rival direkrut. Sesudahnya tampil sebagai "???" bingkai Rahasia dengan hitungan syarat terpenuhi, tanpa membuka syarat yang belum terpenuhi. |

## Penyimpanan

- Kunci save tetap `taxpro_story_v2`, dan `?parity` tidak berubah.
- Data baru ada di `S.rival` dan trofi baru.
- Save lama otomatis mendapat Rival (dari `S.look.g`: laki-laki → Aruna, perempuan → Satya). Babnya ditentukan dari kemajuan pemain, tanpa adegan Bab 1 bila save sudah lewat hari ke-7.
