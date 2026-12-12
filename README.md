# 本懐 Phantasy: The Financial Pathways (v6.0.3)

> Dulu "本懐: Financial Pathway". Kanji 本懐 dibaca *honkai*, artinya "cita-cita yang lama didambakan".

Game edukasi karier profesi keuangan & perpajakan Indonesia bergaya visual novel anime. Repo ini adalah jembatan ke **Google AI Studio (Build)**: agen AI Studio meningkatkan game yang sudah jadi, lalu hasilnya direview Claude lewat GitHub.

Mulai dari **`docs/ai-studio/LANGKAH.md`** — panduan langkah demi langkah untuk non-programmer.

## Jalur peningkatan

- **Paket U — rombak total tampilan** (`docs/paket-u/`): U0 fondasi desain sampai U5 poles akhir.
- **Paket A — tanpa aset** (`docs/paket-a/`): A0d perbaikan pembuka · A3 potret hidup (dipakai U2) · A4 suara dialog · A6 sosok & perlengkapan (A6b dipakai U4).
- **Paket B — aset dari Gemini/Flow** (`docs/paket-b/`): prompt gambar, video, logo, dan cara unggah ke `public/`; prompt pemasang B2–B6.
- **Akhir**: `docs/ai-studio/PROMPT_Z_apk.md` — APK Android offline.
- **Arsip** (`docs/arsip/`): prompt yang sudah selesai (A0–A1, B5, C1–C3r).

Tanpa API key: game tidak memanggil AI saat dimainkan; aset dibuat sekali di aplikasi Gemini lalu disimpan di repo.

## Isi repo

| Folder | Isi |
|---|---|
| `public/engine/` | Mesin game (art.js + 40 berkas game_*.js) — jangan diubah urutannya |
| `public/data/packs/` | Isi game (fakta, kasus, karakter, buku, aturan) |
| `public/data/parity.json` | Angka minimum isi (cek dengan `?parity`) |
| `public/lib/` | pdf.js untuk Kitab Aturan |
| `public/aturan/` | Tempat 68 PDF aturan (diunggah saat tahap APK) |
| `public/art/`, `public/audio/bgm/`, `public/video/` | Tempat aset Paket B |
| `docs/ai-studio/` | System Instructions, L0 impor, LANGKAH, Z APK |
| `docs/paket-u/`, `docs/paket-a/`, `docs/paket-b/` | Prompt yang belum dijalankan, prompt aset Gemini, cara unggah |
| `docs/desain/` | Rancangan yang masih berlaku: Rival, ekspresi tokoh, data 131 tokoh, logo |
| `docs/arsip/` | Prompt yang sudah selesai (catatan, jangan ditempel lagi) |
| `docs/REVIEW_DENGAN_CLAUDE.md` | Cara meminta review |

Jalankan lokal (opsional): `npm install` lalu `npm run dev`.
