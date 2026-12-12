# Ekspresi berpose — sistem ekspresi karakter

Diperbarui 9 Des 2026. Sebelumnya prompt ekspresi hanya mengubah mimik ("Change ONLY the facial expression"), sehingga postur, tangan, dan pose tidak berubah. Sekarang **setiap ekspresi adalah pose penuh: mimik + bahasa tubuh**, disesuaikan dengan **watak** tiap tokoh.

## Aturan

1. **Pose kunci baru, bukan editan** (diperbarui 10 Des). Setiap ekspresi digambar sebagai pose baru dari **lembar desain**, bukan dengan mengedit `neutral.png`. Dua percobaan Aruna 10 Des: selama neutral.png yang dilampirkan, Nano memperlakukannya sebagai tugas mengedit, sehingga kepala dan badan tetap persis di tempat dan hanya tangan serta mimik yang berubah, walau prompt meminta kepala bergerak. Yang tetap sama hanya ukuran tokoh dan posisi pinggang di tepi bawah. Sudut badan dan kepala per emosi ditulis dengan angka derajat, dan rambut ikut bergerak. Game menghaluskan pergantian pose dengan crossfade.
2. **Benda khas ikut beraksi.** Setiap tokoh punya "benda di tangan" (kalkulator, tablet, buku, pena emas, …) yang dipakai dalam gestur: diacungkan saat menang, dipeluk saat sedih, nyaris terlepas saat kaget.
3. **Tanpa simbol komik** (tetes keringat, tanda marah, kilau), tanpa balon kata, tanpa teks.
4. **blink.png tetap teknis:** satu-satunya ekspresi yang melampirkan `neutral.png`: pose sama persis, hanya mata terpejam. Game memakainya hanya saat ekspresi aktif neutral.
5. **Tanpa perumpamaan benda** di gestur, karena Nano menggambar perumpamaan secara harfiah ("seperti tongkat dirigen" bisa jadi tongkat sungguhan).
6. **Busana khas dikunci di prompt protagonis** (10 Des). Pada uji Aruna talk, mantel yang disampirkan di bahu hilang ketika lengan terentang, dan pada uji think tangan keluar dari kain mantel. Prompt Satya & Aruna kini punya baris `Outfit:` yang menyebut mantelnya dan cara lengan keluar dari bukaan depan mantel. Pose tangan di pinggang dihapus dari Aruna (think, smirk, angry): di bawah mantel yang disampirkan, Nano tidak bisa memutuskan lengan itu di dalam atau di luar mantel, sehingga tangan tampak keluar dari kain. Gantinya, kedua lengan selalu di depan badan. Bila tetap terjadi, pakai balasan busana hilang atau lengan janggal di bawah.

## Berkas per tokoh

| Kelompok | Berkas |
|---|---|
| Satya & Aruna | neutral, smile, talk, think, smirk, shock, angry, sad, blink |
| Karakter Penting | neutral, smile, talk, shock, angry, sad, blink (Arky: + think, smirk opsional) |
| Karakter Spesial | neutral, smile, talk, blink |

## Watak

| Watak | Cara bergerak | Jumlah | Contoh tokoh |
|---|---|---|---|
| **Berwibawa** | dignified and authoritative; upright posture, small, deliberate, economical movements, never fidgety | 13 | Prof. Kirana Larasati, Gunawan Hartanto, Dr. Halim Sudarsono, CPA, Ratu Anindita, Dirga Samudra, Prof. Dr. Arky Ristiandicta … |
| **Elegan** | elegant and graceful; poised posture, flowing lines, refined hand gestures with curved wrists and soft fingertips | 14 | Clara Wijaya, Meiliana Tan, Margaret Sihombing, CPA, Larasati Dewi, Puspa Anindita, Lily Hartono … |
| **Ceria** | playful and bubbly; big, bouncy, expressive movements, leaning toward the viewer | 25 | Fikri Ramadhan, Tika Rahmawati, Dimas Prakoso, Nina Kusuma, Nurul Hidayah, Putri Ayu … |
| **Ramah** | friendly and warm; open, welcoming body language, relaxed shoulders, leaning gently toward the viewer | 13 | Dewi Anggraini, Wulan Kartika, Joko Susilo, Bu Sri, Bu Wati, Mbak Lina … |
| **Analitis** | cool and analytical; minimal, precise gestures, steady gaze, contained posture | 25 | Yusuf Hakim, Ak., CPA, Reza Mahendra, Adrian Wijaya, Benny Setiadi, CPA, Intan Permatasari, Teddy Kurniawan, MAPPI … |
| **Tegas** | sharp, decisive and competitive; strong, direct movements, squared shoulders, intense eyes | 16 | Nadia Halim, Ayu Lestari, ADIT, Gilang Saputra, Lestari Wibowo, Sarah Halim, CPA, Hamid Al-Katiri … |
| **Lembut** | gentle and soft-spoken; small, close-to-the-body gestures, slightly lowered head, shy warmth | 5 | Sekar Ayuningtyas, Ratih Purnamasari, Dina Rahma, Sumiati, Nadine |
| **Santai** | laid-back and humorous; loose, easygoing posture, lazy shrugs, a relaxed weight shift | 14 | Raka Pradipta, Hendra Gunawan, Hasan Basri, Agus Firmansyah, Rudi Siregar, Pak Darto … |
| **Enerjik** | sporty and energetic; bold, physical movements, chest out, broad shoulders | 5 | Bima Santoso, Yoga Pratama, Surya Atmaja, MAPPI, Tegar Wiratama, Anwar Sanusi |
| **Nyentrik** | quirky and eccentric; unusual, theatrical gestures, curious head tilts | 1 | Kenneth Halim |

Watak, benda di tangan, dan gestur setiap ekspresi per tokoh: `docs/desain/karakter_ikonik.json` (kolom `temper`, `prop`, `gest`) dan `docs/paket-b/DESAIN_KARAKTER_IKONIK.md`. Prompt siap salin: Jalur Cepat, tab Karakter dan tab Aset Satya/Aruna.

## Sudut badan, kepala, dan rambut per emosi

Arah hadap tetap ke kiri gambar (seperti potret dasar); yang berubah besar putaran, condong, miring kepala, arah pandang, dan gerak rambut. Besar gerakannya mengikuti watak (`[AMP]`).

| Emosi | Badan | Kepala & rambut |
|---|---|---|
| smile | turned to a three-quarter view facing the left side of the image (about 30 degrees), leaning slightly toward the viewer | tilted about 15 degrees toward one shoulder, looking at the viewer; the hair swings to one side with the movement |
| talk | almost facing the viewer (turned only about 15 degrees to the left), leaning forward toward the viewer | pushed slightly forward and turned toward the viewer; the hair swings forward over one shoulder |
| think | turned further to a three-quarter view facing left (about 45 degrees), weight shifted back | tilted about 20 degrees and turned away, eyes looking up and to the side; the hair falls to one side |
| smirk | turned to a three-quarter view facing left (about 30 degrees), shoulders pulled back, chest out | chin raised, tilted back a little, looking down at the viewer from the corner of the eyes; the hair flicked back over the shoulder |
| shock | recoiling backward and twisting further to the left (about 45 degrees), shoulders lifted high | pulled back and turned slightly away, eyes wide on the viewer; the hair flares out from the sudden movement |
| angry | square to the viewer, leaning forward | lowered with the chin down, glaring up at the viewer; loose strands of hair swing forward |
| sad | turned away to the left (about 60 degrees, close to profile), shoulders slumped and curled inward | bowed low and turned aside, eyes downcast; the hair falls forward, partly shading the face |

Bila pose masih terlalu mirip, balas:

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

## Protagonis

**Satya** — calm and principled with a quiet, dry sense of humor; precise, economical gestures, upright posture. Benda di tangan: the gold fountain pen. Besar gerakan: controlled but clearly visible.

| Ekspresi | Gestur |
|---|---|
| smile | a quiet, genuine smile, eyes softening; he draws the gold fountain pen from his breast pocket and turns it once between his fingers, the other hand relaxed in his trouser pocket |
| talk | explaining with calm precision: the gold fountain pen held up between two fingers and pointed slightly forward, the other hand in his trouser pocket, a slight forward lean, steady eye contact |
| think | one arm across his chest supporting the other elbow, the gold fountain pen resting against his lower lip, eyes half-lidded and turned aside, a faint crease between the brows, calculating |
| smirk | a quietly amused half-smile, one eyebrow raised, straightening a gold cufflink with the other hand, chin lifted a little |
| shock | eyes widened, a half-step back, the gold fountain pen frozen in mid-air, the open overcoat swinging |
| angry | controlled anger: jaw set, eyes narrowed, one hand tightening the knot of his gold tie, the other gripping the gold fountain pen |
| sad | eyes lowered, one hand pressed to his forehead, shoulders dropped, the overcoat hanging heavy |

**Aruna** — bright, sharp and never willing to give up; sweet but openly competitive; lively, open, challenging gestures. Benda di tangan: the tablet. Besar gerakan: lively and big.

| Ekspresi | Gestur |
|---|---|
| smile | a bright, sparkling smile with a playful wink, a small peace sign near her cheek, the tablet hugged to her chest with the other arm, ribbon tails bouncing |
| talk | challenging openly with a confident grin: leaning forward, pointing straight at the viewer, the tablet held out in the other hand |
| think | one arm folded across her waist, its hand cupping the elbow of the other arm; that hand raises the tablet so its top corner rests against her chin, below the lips; eyes narrowed in calculation and glancing sideways at the viewer, the corner of her mouth curling into a small, confident smile as an idea forms |
| smirk | a cheeky, confident grin, chin up, arms crossed loosely in front of her chest, one hand holding the tablet upright against her upper arm |
| shock | both hands flung up, the tablet nearly slipping, eyes huge, ribbon tails and hair strands flicking up |
| angry | a fiery glare with puffed cheeks, leaning forward, one arm pointing accusingly at the viewer, the other hand clutching the tablet tightly against her chest, hair strands bristling |
| sad | hugging the tablet tightly, eyes teary, looking down, shoulders curled inward, ribbon tails drooping |

## Susunan prompt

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

Versi potret (tokoh tanpa lembar desain), paragraf pertama diganti:

```
Create a NEW waist-up portrait illustration of the character in the attached portrait: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. Do not edit or trace the attached image: draw a fresh, clearly different pose. The whole body turns, the head tilts and sits in a clearly different place in the frame, the hair moves.
```

```
Using the attached neutral portrait as the exact base, keep everything identical: face, hairstyle, outfit, pose, hands, framing, size, colors and background. Change ONLY the eyes: fully closed in a natural, relaxed blink. No text, no watermark.
```

## Perilaku di game (A3 dan B2)

- Ganti ekspresi dengan crossfade 180–220 ms + "mendarat" halus; kotak potong dan skala sama untuk semua ekspresi satu tokoh, rata bawah-tengah. Kepala dan badan memang berpindah antarpose; crossfade yang membuatnya terasa seperti gerakan.
- Bicara tidak lagi bergantian frame talk ↔ neutral; diganti ayunan halus seirama ketikan.
- Kedip hanya saat ekspresi neutral.
- Ekspresi yang belum ada: think → neutral, smirk → smile, lainnya → neutral.
