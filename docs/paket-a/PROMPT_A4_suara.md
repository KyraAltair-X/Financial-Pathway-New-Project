# A4 — Suara karakter dari perangkat

Tanpa aset dan tanpa biaya: memakai mesin suara (TTS) bawaan HP/laptop lewat Web Speech API. Kualitas seperti suara asisten ponsel, bukan pengisi suara profesional.

```
Tugas AIS-A4: dialog dibacakan dengan suara bahasa Indonesia dari perangkat (Web Speech API, speechSynthesis). Tanpa layanan AI, tanpa API key, tanpa berkas audio.

1. Pilih suara id-ID yang tersedia di perangkat (speechSynthesis.getVoices(), tunggu event voiceschanged). Bila tidak ada suara id-ID, fitur otomatis nonaktif dengan pesan ramah di ⚙️ ("Pasang suara Bahasa Indonesia di pengaturan Text-to-speech perangkatmu").
2. Profil suara per tokoh, diturunkan otomatis dari data mesin (jangan diketik ulang): jenis kelamin dari look.g (pilih suara perempuan/laki-laki bila ada lebih dari satu suara id-ID), pitch 0.85–1.2 dan rate 0.95–1.1 yang konsisten per id tokoh (hash dari id), tokoh senior (look.age==='o') sedikit lebih rendah dan pelan. Narator ('narr') netral; pemain ('me') sesuai look pemain.
3. Bungkus say(): saat baris tampil, bacakan L.t (bersihkan emoji, simbol, dan singkatan umum: "PPh" → "pe pe ha", "PPN" → "pe pe en", "UU" → "undang-undang", "Rp" → "rupiah", "%" → "persen"). Mengetuk untuk melewati teks juga menghentikan suara (speechSynthesis.cancel()). Mulut tokoh bergerak selama suara diputar (event onstart/onend/onboundary), menyatu dengan A3 bila sudah ada.
4. Musik latar diturunkan ±40% (ducking) selama suara berbunyi lalu kembali halus.
5. Pengaturan ⚙️ (localStorage 'll_voice', bukan di save): Suara dialog (mati/hanya cerita/semua dialog), Kecepatan (0.8–1.3), tombol "Uji suara". Default: hanya cerita & quest (bukan soal kuis).
6. Soal kuis/ujian TIDAK dibacakan otomatis (bentuknya dinamis); boleh ada tombol kecil 🔊 "Bacakan soal" di layar soal.

Uji di Chrome desktop dan Chrome Android: dialog quest, sidang, lewati di tengah kalimat, ganti tokoh cepat, matikan suara.

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, commit & push "AIS-A4: suara perangkat", lalu ringkasan sederhana untuk pemilik.
```
