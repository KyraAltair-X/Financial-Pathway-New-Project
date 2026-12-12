# B5d — Latar layar "Pilih Protagonis" tanpa tokoh

> **Tidak perlu ditempel terpisah.** Isi B5d sudah digabung ke **A1r** (`docs/arsip/PROMPT_A1_landscape.md`, poin 7). Berkas ini disimpan sebagai catatan.

Perbaikan kecil hasil review. Saat Mulai baru, layar Pilih Protagonis memakai `scene.png` milik Satya, diburamkan, sebagai latar awal. Akibatnya siluet Satya tampak di belakang, padahal pemain belum memilih siapa pun.

```
Tugas AIS-B5d: perbaiki latar layar "Pilih Protagonis". Hanya src/hero/select.js (dan styles.css bila perlu). Jangan mengubah hal lain.

1. Saat layar dibuka, latar = kota fajar A0 yang diburamkan dan digelapkan, TANPA tokoh. Hapus pemanggilan awal setBackdropForHero('satya').
2. Latar baru berganti ke scene.png sebuah tokoh setelah pemain menyorot/hover atau memilih kartunya (crossfade 0,6 dtk, seperti sekarang). Saat sorotan hilang dan belum ada yang dipilih, kembali ke kota tanpa tokoh.
3. Model berhijab (aruna-hijab) hanya memakai scene.png miliknya sendiri. Bila belum ada, pakai kota tanpa tokoh. Hapus cadangan ke scene.png Aruna tanpa hijab.
4. Layar mulai tanpa simpanan tetap tanpa tokoh, seperti sekarang.

UJI
- Hapus simpanan → layar mulai tanpa tokoh → ketuk → layar Pilih Protagonis: latar kota tanpa siluet siapa pun.
- Sorot Satya → latar Satya. Sorot Aruna → latar Aruna, atau kota bila scene-nya belum ada.
- Pilih model Berhijab tanpa aset hijab → latar kota.

Selesai bila: konsol bebas error, ?parity semua ✅, ada entri CHANGELOG.md "AIS-B5d", dan ada ringkasan singkat untuk pemilik.
```

**Setelah agen selesai:** buka tab **GitHub**, isi Commit message `AIS-B5d: latar pilih tokoh`, lalu tekan **Push changes**.
