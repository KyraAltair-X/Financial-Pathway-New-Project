# Z — APK Android (landscape, offline)

Kerjakan paling akhir, setelah Paket A dan aset Paket B yang kamu inginkan sudah terpasang. Sebelumnya unggah 68 PDF dari paket offline v6.0 (folder `aturan/`) ke `public/aturan/` lewat github.com (maks. 100 berkas & 25 MB per berkas sekali unggah). Dokumen UN tidak diunggah (hak cipta UN).

```
Tugas AIS-Z: bungkus game menjadi APK Android dengan Capacitor, tanpa mengubah game.

1. Tambahkan Capacitor (@capacitor/core, @capacitor/cli, @capacitor/android). appId "id.byonds.financialpathway", appName "本懐 Phantasy: The Financial Pathways" (nama pendek di layar ponsel: "本懐 Phantasy"), webDir "dist".
2. "npm run build" menghasilkan dist/ yang memuat index.html, boot.js, engine/, data/, lib/, aturan/ (68 PDF), art/, audio/, video/ — semuanya jalan offline tanpa internet (tidak ada skrip dari CDN; pdf.js dari lib/; tanpa panggilan API AI).
3. Android: orientasi landscape (android:screenOrientation="sensorLandscape"), layar penuh imersif, warna splash sesuai tema, ikon dari public/art/brand/icon-1024.png bila ada (latar polos dihapus seperti logo A0b, lalu ditaruh di atas latar navy #0b1426 untuk ikon adaptif), bila tidak dari public/art/brand/emblem-title.svg.
4. Tombol kembali Android: tutup modal/kembali ke menu sebelumnya; di lobby tanya "Keluar dari game?".
5. Save tetap di localStorage WebView dengan kunci 'taxpro_story_v2'. Tambahkan di ⚙️ "Ekspor save" (bagikan/simpan .json) dan "Impor save".
6. Suara A4 memakai TTS Android (pastikan speechSynthesis berjalan di WebView; bila tidak, pakai plugin TTS Capacitor yang setara).
7. GitHub Actions .github/workflows/android-apk.yml: checkout → Node 20 & JDK 21 → npm ci (commit package-lock.json) → npm run build → npx cap add android bila belum ada → npx cap sync android → ./gradlew assembleDebug → unggah app-debug.apk sebagai artifact. Jalan saat push ke main dan manual (workflow_dispatch).
8. Dokumentasikan cara memasang APK debug di docs/APK.md (bahasa sederhana).

Selesai: konsol bebas error, ?parity semua ✅, save lama tetap bisa Lanjutkan, entri CHANGELOG.md, commit & push "AIS-Z: APK", lalu ringkasan sederhana untuk pemilik.
```

Setelah workflow hijau: tab **Actions** di repo GitHub → run terakhir → unduh **app-debug.apk** → pasang di ponsel (izinkan "instal dari sumber tidak dikenal").
