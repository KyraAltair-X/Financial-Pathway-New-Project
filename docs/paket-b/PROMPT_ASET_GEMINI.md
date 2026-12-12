# B0 — Prompt aset Paket B untuk aplikasi Gemini

Semua aset di bawah dibuat di **aplikasi Gemini** (langganan Google AI Pro). Tidak perlu API key, tidak perlu AI Studio untuk langkah ini.

Aturan umum:

- Salin prompt apa adanya (bahasa Inggris memberi hasil paling konsisten). Teks di luar kotak adalah petunjuk untukmu.
- Unduh hasil, **ganti nama berkas persis seperti tertulis**, lalu unggah ke folder yang disebut (lihat `UNGGAH_KE_GITHUB.md`).
- Semua karakter dan tempat orisinal. Jangan menambahkan nama game lain, logo, merek, atau tokoh nyata ke prompt.
- Kuota Google AI Pro per hari terbatas (gambar, video, musik). Kerjakan bertahap; Tahap 1 cukup untuk uji coba.
- Bila hasil kurang pas, minta ulang ("Regenerate") atau perbaiki dengan kalimat pendek, mis. "same image, but the tie is darker red".

## Daftar periksa Tahap 1 (uji coba)

- [ ] Potret 8 Karakter Penting (desain ikonik, lihat Arsip Desain Karakter): Raka Pradipta, Nadia Halim, Yusuf Hakim, Ak., CPA, Dewi Anggraini, Fikri Ramadhan, Sekar Ayuningtyas, Gilang Saputra, Meiliana Tan — masing-masing 7 berkas (netral, senyum, bicara, kaget, marah, sedih, kedip) = 56 gambar
- [ ] **Paling dulu** — Protagonis Satya & Aruna, jalur cepat layar mulai: `sheet`, `key`, `scene` + video `idle` & `lanjut` per tokoh = 6 gambar + 4 video (prompt di `PROTAGONIS_IKONIK.md`); 7 potret dialog per tokoh menyusul
- [ ] 6 latar: kantor, sidang, rapat, lobi, kampus, kafe
- [ ] 11 lagu: title, lobby, work, quest, study, tense, court, mini, gala, menang, kalah
- [ ] 5 klip video pembuka
- [ ] Logo judul premium 本懐 (`PROMPT_LOGO_JUDUL.md`)

Tahap 2 (setelah uji coba lancar): 16 Karakter Penting lain, 90 Karakter Spesial (mulai dari SS dan S), 12 latar tambahan, lagu tambahan.

---

## 0. Logo judul & layar mulai (opsional, dipakai otomatis oleh A0/A0b)

**Logo judul premium** `public/art/brand/logo-title.png` dan ikon `icon-1024.png`: prompt dan cara memeriksa kanji ada di `PROMPT_LOGO_JUDUL.md`.

Tanpa prompt pemasang: cukup unggah, tarik ke AI Studio, lalu muat ulang pratinjau.

| Berkas | Dibuat dengan | Prompt |
|---|---|---|
| `public/art/bg/start.png` | Create images | `Original key art for a modern-day urban life-sim game set in present-day Jakarta, polished contemporary anime style, landscape 16:9, no characters, no text, no logos, no fantasy elements. Jakarta skyline seen from a high vantage point just before sunrise: deep blue night sky fading to violet and warm orange at the horizon, the sun about to rise behind the towers, thousands of lit windows, a small silhouette of the National Monument in the distance. One winding elevated road streaked with golden car-headlight trails rises from the lower-left foreground through the city toward a tall tower on the right, with five bright street-lamp points spaced along it. A few loose sheets of paper drift in the wind. Keep the upper-left corner and the right edge calm and darker (space for UI). Painterly cel-shaded anime background, cinematic lighting, high detail.` |
| `public/video/start-loop.mp4` | Video (Veo) | `Seamless looping 8-second shot, camera almost still with a very slow push-in: Jakarta skyline before sunrise, windows twinkling, thin clouds drifting, car headlights stream as golden light trails along a winding elevated road from the lower left toward a tall tower on the right, a few paper sheets drifting in the wind, no people, no text, no logos.` Bila aplikasi Gemini mengizinkan, unggah `start.png` sebagai gambar awal supaya videonya sama dengan gambar kunci. |

Ganti nama persis seperti kolom Berkas. Bila keduanya ada, video dipakai lebih dulu; gambar menjadi cadangan.

---

## 1. Potret karakter (Nano Banana) — desain ikonik

Semua 24 Karakter Penting dan 90 Karakter Spesial kini punya desain ikonik sendiri (siluet, palet, benda khas, ciri unik; makin tinggi rarity makin megah). Prompt lengkap per tokoh ada di:

- **Artifact "Arsip Desain Karakter"** — cari/saring tokoh, salin prompt dengan satu klik, centang berkas yang sudah jadi (paling nyaman dipakai di laptop).
- `docs/paket-b/DESAIN_KARAKTER_IKONIK.md` — isi yang sama dalam satu dokumen.
- `docs/desain/karakter_ikonik.json` — data untuk agen AI Studio.

Cara kerja per tokoh:

1. **Lembar desain** (Karakter Penting dan rarity S/SS) → ulangi sampai cocok → `public/art/sheets/<id>.png` (arsip).
2. **Potret dasar**: unggah lembar desain, tempel prompt Potret → `public/art/portraits/<id>/neutral.png`. Latar polos hijau/magenta/biru sesuai prompt — game menghapusnya otomatis; jangan dihapus sendiri.
3. **Ekspresi berpose** (diperbarui 10 Des 2026): setiap ekspresi adalah pose kunci baru — badan berputar, kepala miring dan berpindah, rambut bergerak — plus mimik dan gestur tangan sesuai watak tokohnya. **Lampirkan lembar desain** (`sheets/<id>.png`) bila ada, bukan `neutral.png`: dengan neutral.png Nano hanya mengedit tangan dan kepala tetap di tempat. Tokoh tanpa lembar desain memakai `neutral.png` dengan prompt versi potret. Kedip tetap melampirkan `neutral.png`. Karakter Penting: smile, talk, shock, angry, sad, blink; Karakter Spesial: smile, talk, blink. Prompt siap salin per tokoh ada di Jalur Cepat, tab Karakter.
4. **Kartu rekrut (opsional)** → `public/art/cards/<id>.png`.

**Susunan prompt ekspresi** (Jalur Cepat sudah mengisinya untuk setiap tokoh; isi gestur per tokoh ada di `DESAIN_KARAKTER_IKONIK.md` dan `docs/desain/karakter_ikonik.json`, kolom `gest`):

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: [MANNER].
Emotion: [EMOTION].
Body ([AMP] movement): [BODY].
Head and hair: [HEAD].
Face, arms and hands: [GESTURE].
Keep [PROP] with the character (held, or tucked under an arm when both hands are busy); the hands and [PROP] stay inside the frame; no new props.
Background: a perfectly flat, solid [CHROMA] filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Kedip** (`blink.png`) tetap bingkai teknis: pose sama persis dengan neutral, hanya mata terpejam.

```
Using the attached neutral portrait as the exact base, keep everything identical: face, hairstyle, outfit, pose, hands, framing, size, colors and background. Change ONLY the eyes: fully closed in a natural, relaxed blink. No text, no watermark.
```

Yang sama di semua ekspresi hanya ukuran tokoh dan posisi pinggang di tepi bawah. Sudut badan dan kepala per emosi ditulis dengan angka derajat (lihat `docs/desain/EKSPRESI.md`), karena Nano lebih patuh pada angka. Bila pose masih terlalu mirip, balas:

```
The pose is still almost the same as the reference: the head is in the same place. Redraw it with a clearly different pose: turn the whole body to the angle described, tilt the head clearly so it sits in a different place in the frame, and let the hair swing with the movement. Keep the same character, outfit, framing size and background.
```

Bila ada bagian busana yang hilang (mantel, jubah, jaket, syal, aksesori), balas:

```
Keep this exact pose, face, expression, hair, framing and background. Compare the outfit with the attached design sheet: a part of it is missing (for example a coat, cape, jacket, scarf or accessory). Add every missing part back exactly as in the design sheet, worn naturally in this pose. Change nothing else.
```

Bila lengan atau tangan janggal (keluar dari kain, tersambung salah, jari tidak lima), balas:

```
Keep this exact pose, face, expression, hair, outfit, framing and background. Fix only the arms and hands: each arm connects naturally to its own shoulder and reads clearly from shoulder to elbow to wrist inside its own sleeve. If a cape or a draped coat covers the shoulders, the arm comes out through the front opening, never through the fabric; no torn or cut fabric. Each hand has five fingers and holds the props naturally.
```

Bila wajah mulai melenceng: unggah lagi lembar desain (atau `neutral.png`) dan tulis "keep exactly the same face, hair and outfit as this image".

---

## 2. Latar lokasi (Nano Banana)

Unduh → ganti nama → unggah ke `public/art/bg/`. Tidak perlu latar polos untuk gambar latar.

| Berkas | Prompt |
|---|---|
| `kantor.png` ⭐ | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a modern tax consultancy office on a high floor of a Jakarta skyscraper at golden hour, glass walls, city skyline view, tidy desks with documents and monitors, indoor plants. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `sidang.png` ⭐ | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a formal tax court hearing room, raised judges’ bench of dark wood, lectern for the parties, rows of seats, tall windows with soft daylight, neutral decor without national emblems. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `rapat.png` ⭐ | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: an international negotiation meeting room with a large round table, leather chairs, plain colored desk flags without any real country design, glass wall overlooking the city at dusk. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `lobi.png` ⭐ | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: the grand lobby of a modern office tower in Jakarta, marble floor, warm lights, reception desk, morning light through tall windows. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `kampus.png` ⭐ | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a university campus plaza in Indonesia with modern faculty buildings, trees, students’ benches, bright afternoon. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `kafe.png` ⭐ | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a cozy specialty coffee shop in Jakarta with wooden tables, warm lamps, laptop-friendly corner, rainy window. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `tokobuku.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a large bookstore with tall shelves of professional and academic books. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `gym.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a modern fitness gym at night with city view. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `jazz.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: an intimate jazz bar with a small stage and warm spotlight. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `lounge.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: an executive rooftop lounge at night overlooking Jakarta. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `catur.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a quiet chess club room with wooden boards and lamps. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `kebun.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a lush urban rooftop garden with flowers. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `golf.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a green golf course at sunrise with a clubhouse. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `arcade.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a colorful arcade game center with neon lights. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `pasar.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a lively traditional Indonesian market with fruit stalls. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |
| `mall.png` | `Original background art for an anime visual novel game. Landscape 16:9, no characters, no people, no text, no logos. Scene: a bright modern shopping mall atrium. Painterly cel-shaded anime background, cinematic lighting, high detail, depth and atmosphere.` |

---

## 3. Musik (Lyria di aplikasi Gemini)

Di aplikasi Gemini: **Upload & tools → Create music**, pilih model **Pro** (lagu penuh ±2–3 menit), matikan vokal (*instrumental*). Unduh MP3 → ganti nama → unggah ke `public/audio/bgm/`. Buat 2–3 versi per lagu lalu pilih yang paling enak; versi lain tidak perlu diunggah.

| Berkas | Dipakai saat | Prompt |
|---|---|---|
| `title.mp3` | Layar judul | `Grand hopeful orchestral anime opening theme, sunrise over a big Asian city, soaring strings, warm brass, piano motif, light taiko drums, 100 BPM, instrumental, ends softly so it can loop` |
| `lobby.mp3` | Lobi/rumah | `Relaxed lo-fi city pop with soft electric piano, mellow bass and light drums, cozy evening mood, 85 BPM, instrumental, loopable` |
| `work.mp3` | Bekerja di kantor | `Focused upbeat corporate electronic with plucked synths, soft piano and steady beat, productive office mood, 110 BPM, instrumental, loopable` |
| `quest.mp3` | Petualangan/quest | `Light adventurous anime game exploration theme with pizzicato strings, flute and marimba, curious and optimistic, 105 BPM, instrumental, loopable` |
| `study.mp3` | Belajar/ujian | `Calm study music with gentle piano, soft strings and subtle ambient pads, concentrated and peaceful, 75 BPM, instrumental, loopable` |
| `tense.mp3` | Pemeriksaan/SP2DK | `Tense investigative suspense music with low strings ostinato, ticking percussion and dark synth pulses, building pressure, 120 BPM, instrumental, loopable` |
| `court.mp3` | Sidang | `Serious courtroom drama theme with solemn strings, deep piano chords and timpani, dignified and suspenseful, 90 BPM, instrumental, loopable` |
| `mini.mp3` | Mini-game | `Playful bouncy chiptune-meets-orchestra mini game music, cheerful and quick, 130 BPM, instrumental, loopable` |
| `gala.mp3` | Gala ITR / penghargaan | `Elegant black-tie award gala music with jazz big band, brass fanfares and swing rhythm, celebratory and classy, 120 BPM, instrumental` |
| `menang.mp3` | Menang (pendek) | `Short triumphant orchestral victory fanfare, bright brass and cymbal swell, about 10 seconds, instrumental` |
| `kalah.mp3` | Kalah (pendek) | `Short gentle melancholic piano sting, hopeful last chord, about 8 seconds, instrumental` |

Untuk dua lagu pendek (menang, kalah) pilih panjang *short*; lagu yang lebih panjang dari 15 detik tetap boleh — game memotongnya.

---

## 4. Klip video pembuka (Veo di aplikasi Gemini)

Di aplikasi Gemini pilih **Video** (kuota Google AI Pro ±3 klip per hari, masing-masing ±8 detik). Unduh MP4 → ganti nama → unggah ke `public/video/`. Bila aplikasi mengizinkan unggah gambar sebagai acuan, unggah `kantor.png` atau potret tokoh yang relevan agar gayanya konsisten. Logo dan judul game TIDAK dibuat di video — game menambahkannya sendiri.

| Berkas | Prompt |
|---|---|
| `pembuka-1.mp4` | `Cinematic anime-style opening shot: night-time Jakarta skyline from high above, thousands of window lights, slow camera dolly forward, thin golden light lines drifting like constellations across the sky, gentle particles, no text, no logos.` |
| `pembuka-2.mp4` | `Cinematic anime-style shot: golden ledger lines and numbers float in the night sky and gather into a glowing balance-scale shape, slow orbiting camera, magical but elegant, no text, no logos.` |
| `pembuka-3.mp4` | `Cinematic anime-style shot: dawn breaks behind glass skyscrapers, warm sunlight sweeps across the city, birds fly past, slow crane shot upward, hopeful mood, no text, no logos.` |
| `pembuka-4.mp4` | `Cinematic anime-style shot: a young Indonesian professional in a navy business suit walks confidently into a bright office tower lobby, seen from behind, morning light, papers fluttering, slow tracking shot, no text, no logos.` |
| `pembuka-5.mp4` | `Cinematic anime-style montage feel in one shot: a modern office meeting room at sunrise, documents and a laptop on the table, the camera pulls back through the glass wall to reveal the whole city in golden light, no text, no logos.` |

