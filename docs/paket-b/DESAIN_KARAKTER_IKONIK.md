# Desain ikonik — 41 Karakter Penting & 90 Karakter Spesial

Diperbarui 9 Des 2026: ekspresi berpose sesuai watak tiap tokoh. Sebelumnya 29 Nov 2026: ditambah 16 Karakter Penting tersembunyi (Epic ke atas) dan karakter rahasia **Prof. Dr. Arky Ristiandicta** (Mythic). Rarity mengikuti piramida baru: Mythic hanya Rival dan Arky. Satya dan Aruna (protagonis sekaligus Rival) ada di `PROTAGONIS_IKONIK.md`.

Setiap tokoh punya siluet, palet, benda khas, dan ciri ikonik sendiri, seperti tokoh game gacha kekinian — tetapi dunianya modern dan nyata (Jakarta masa kini, bukan fantasi): tanpa sihir, tanpa benda melayang. Kesan wah datang dari fesyen, pose, dan desain grafis latar kartu. Makin tinggi rarity, makin berkelas busananya: C pakaian kerja sederhana, B satu aksesori khas, A potongan lebih bergaya, S busana desainer (trench, jas mandarin, cape-blazer, beskap modern), SS busana paling berkelas dengan latar kartu paling dramatis.

Katalog interaktif (cari, saring, salin prompt, centang progres) ada di halaman **Jalur Cepat — 本懐 Phantasy**, tab Karakter. Data mesin-bacanya: `docs/desain/karakter_ikonik.json`.

## Cara membuat

1. **Lembar desain** (Karakter Penting dan rarity S/SS): tempel prompt Lembar desain di aplikasi Gemini → ulangi sampai cocok → simpan sebagai `public/art/sheets/<id>.png` (arsip; tidak tampil di game).
2. **Potret dasar**: unggah lembar desain (bila ada) → tempel prompt Potret → `public/art/portraits/<id>/neutral.png`.
3. **Ekspresi berpose** (diperbarui 10 Des 2026). Setiap ekspresi adalah pose kunci baru: badan berputar, kepala miring dan berpindah, rambut ikut bergerak, plus mimik dan gestur tangan sesuai **watak** tokohnya. Karakter Penting: smile, talk, shock, angry, sad, blink. Karakter Spesial: smile, talk, blink. Prompt lengkap per tokoh siap salin ada di Jalur Cepat, tab Karakter.

**Lampiran ekspresi:** lembar desain (`sheets/<id>.png`) bila tokohnya punya, BUKAN `neutral.png`. Percobaan 10 Des: bila neutral.png dilampirkan, Nano menganggapnya tugas mengedit, sehingga kepala dan badan tetap di tempat yang sama dan hanya tangan yang berubah. Tokoh tanpa lembar desain memakai `neutral.png` dengan prompt versi "potret". Kedip (`blink.png`) tetap melampirkan `neutral.png`.

Susunan prompt (versi lembar desain):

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

Versi potret (tokoh tanpa lembar desain) hanya berbeda di paragraf pertama:

```
Create a NEW waist-up portrait illustration of the character in the attached portrait: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. Do not edit or trace the attached image: draw a fresh, clearly different pose. The whole body turns, the head tilts and sits in a clearly different place in the frame, the hair moves.
```

`[BODY]` dan `[HEAD]` = sudut badan dan kepala per emosi (lihat `docs/desain/EKSPRESI.md`), `[AMP]` = besar gerakan menurut watak, `[GESTURE]` = gestur tokoh itu (tabel "Ekspresi" di bawah setiap tokoh), `[PROP]` = benda di tangannya, `[CHROMA]` = warna latar potretnya.

Kedip:

```
Using the attached neutral portrait as the exact base, keep everything identical: face, hairstyle, outfit, pose, hands, framing, size, colors and background. Change ONLY the eyes: fully closed in a natural, relaxed blink. No text, no watermark.
```

Bila pose masih terlalu mirip, balas di percakapan yang sama:

```
The pose is still almost the same as the reference: the head is in the same place. Redraw it with a clearly different pose: turn the whole body to the angle described, tilt the head clearly so it sits in a different place in the frame, and let the hair swing with the movement. Keep the same character, outfit, framing size and background.
```

Bila ada bagian busana yang hilang (mantel, jubah, jaket, syal, aksesori), balas di percakapan yang sama:

```
Keep this exact pose, face, expression, hair, framing and background. Compare the outfit with the attached design sheet: a part of it is missing (for example a coat, cape, jacket, scarf or accessory). Add every missing part back exactly as in the design sheet, worn naturally in this pose. Change nothing else.
```

Bila lengan atau tangan janggal (keluar dari kain, tersambung salah, jari tidak lima), balas di percakapan yang sama:

```
Keep this exact pose, face, expression, hair, outfit, framing and background. Fix only the arms and hands: each arm connects naturally to its own shoulder and reads clearly from shoulder to elbow to wrist inside its own sleeve. If a cape or a draped coat covers the shoulders, the arm comes out through the front opening, never through the fabric; no torn or cut fabric. Each hand has five fingers and holds the props naturally.
```

| Watak | Cara bergerak | Besar gerakan | Jumlah tokoh |
|---|---|---|---|
| Berwibawa | dignified and authoritative; upright posture, small, deliberate, economical movements, never fidgety | small, controlled but clearly visible | 13 |
| Elegan | elegant and graceful; poised posture, flowing lines, refined hand gestures with curved wrists and soft fingertips | graceful and flowing | 14 |
| Ceria | playful and bubbly; big, bouncy, expressive movements, leaning toward the viewer | big and bouncy | 25 |
| Ramah | friendly and warm; open, welcoming body language, relaxed shoulders, leaning gently toward the viewer | warm and open | 13 |
| Analitis | cool and analytical; minimal, precise gestures, steady gaze, contained posture | small and precise but clearly visible | 25 |
| Tegas | sharp, decisive and competitive; strong, direct movements, squared shoulders, intense eyes | strong and sharp | 16 |
| Lembut | gentle and soft-spoken; small, close-to-the-body gestures, slightly lowered head, shy warmth | small and shy but clearly visible | 5 |
| Santai | laid-back and humorous; loose, easygoing posture, lazy shrugs, a relaxed weight shift | loose and lazy | 14 |
| Enerjik | sporty and energetic; bold, physical movements, chest out, broad shoulders | big and athletic | 5 |
| Nyentrik | quirky and eccentric; unusual, theatrical gestures, curious head tilts | theatrical | 1 |

4. **Kartu (opsional)**: prompt Kartu → `public/art/cards/<id>.png` (ilustrasi seluruh badan untuk layar rekrut/daftar tim; bingkai rarity dibuat oleh game).
5. Unggah ke folder di atas, tarik ke AI Studio, jalankan B2 (potret) — kartu akan dipasang oleh tugas kartu karakter.

Urutan saran: Karakter Penting Tahap 1 (8 tokoh) → rarity SS dan S → A → B → C. Kuota ±100 gambar/hari.


---

## Karakter Penting

### Raka Pradipta — "Raja Payroll" · `raka` · B · Uncommon

Konsultan PPh 21 & payroll · Sahabat seangkatan yang santai; kopi tubruk dan jam tangan warisan kakek.

| | |
|---|---|
| Rambut | dark brown short spiky hair with a stubborn cowlick |
| Wajah | easy grin with a faint dimple |
| Busana | steel-blue suit jacket worn open over a bronze-brown knit vest, white shirt with sleeves rolled to the forearms, loosened warm-gold tie printed with tiny digits |
| Benda khas | an antique gold wristwatch on his left wrist (a family heirloom) and a pocket calculator |
| Ciri ikonik | a small enamel coffee-cup pin on the lapel |
| Pose | one hand loosening his tie, the other holding the calculator |
| Palet | steel blue, bronze, gold (#3f6e8c, #8a6d3b, #e8b04a) |
| Latar potret | green polos |
| Watak | Santai |
| Benda di tangan | the calculator |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | an easygoing grin, eyes half-closed in amusement, one hand scratching the back of the head, the calculator dangling loosely from the other |
| `talk.png` | chatting casually: a lazy shrug with one hand out, head tilted, the calculator held loosely in the other hand |
| `shock.png` | jaw dropped in disbelief, eyebrows high, both hands raised loosely, the calculator slipping |
| `angry.png` | grumpy: arms crossed, a sideways glare, lips pressed together, weight shifted to one side |
| `sad.png` | deflated: head hanging, shoulders slumped forward, a tired sigh, the calculator dangling |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Raka Pradipta, an Indonesian man in his late 20s, Konsultan PPh 21 & payroll.
Hair: dark brown short spiky hair with a stubborn cowlick.
Face: warm tan skin, dark brown eyes, easy grin with a faint dimple.
Outfit: steel-blue suit jacket worn open over a bronze-brown knit vest, white shirt with sleeves rolled to the forearms, loosened warm-gold tie printed with tiny digits.
Signature item: an antique gold wristwatch on his left wrist (a family heirloom) and a pocket calculator. Iconic detail: a small enamel coffee-cup pin on the lapel.
Color palette: steel blue, bronze, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Raka Pradipta, an Indonesian man in his late 20s, Konsultan PPh 21 & payroll.
Hair: dark brown short spiky hair with a stubborn cowlick.
Face: warm tan skin, dark brown eyes, easy grin with a faint dimple.
Outfit: steel-blue suit jacket worn open over a bronze-brown knit vest, white shirt with sleeves rolled to the forearms, loosened warm-gold tie printed with tiny digits.
Signature item: an antique gold wristwatch on his left wrist (a family heirloom) and a pocket calculator. Iconic detail: a small enamel coffee-cup pin on the lapel.
Color palette: steel blue, bronze, gold.
Pose: one hand loosening his tie, the other holding the calculator.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — one hand loosening his tie, the other holding the calculator. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: dark brown short spiky hair with a stubborn cowlick; steel-blue suit jacket worn open over a bronze-brown knit vest, white shirt with sleeves rolled to the forearms, loosened warm-gold tie printed with tiny digits; an antique gold wristwatch on his left wrist (a family heirloom) and a pocket calculator. No text, no card frame, no logo, no watermark.
```

### Nadia Halim — "Mantan AR Legendaris" · `nadia` · A · Rare

Eks Account Representative, spesialis PPN · Eks AR yang membaca PMK baru tiap pekan; tatapan tajam di balik kacamata.

| | |
|---|---|
| Rambut | a deep teal pashmina hijab with a neat structured drape, a thin crimson inner scarf edge showing at the neck |
| Wajah | thin rectangular glasses, sharp knowing gaze |
| Busana | plum longline blazer with strong shoulders over an ivory high-neck blouse |
| Benda khas | a tablet showing a regulation page, bristling with colorful sticky-note tabs |
| Ciri ikonik | a mustard-gold brooch shaped like an official round stamp |
| Pose | pushing up her glasses with one finger, tablet held to her chest |
| Palet | plum, steel blue, gold (#5a4a7a, #2f6f73, #c9a227) |
| Latar potret | blue polos |
| Watak | Tegas |
| Benda di tangan | the tablet |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a confident, triumphant smile, chin up, one fist clenched in a small victory gesture, the tablet raised in the other hand |
| `talk.png` | arguing a point forcefully: leaning forward, pointing straight at the viewer, the tablet gripped firmly in the other hand |
| `shock.png` | sharp surprise: eyes snapping wide, head jerking back, one hand thrust out with the palm open |
| `angry.png` | fierce anger: brows deeply furrowed, teeth clenched, one fist tight, leaning forward aggressively, the tablet gripped hard |
| `sad.png` | frustrated defeat: biting the lip, eyes turned away, one hand clenched at the side, shoulders tense |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Nadia Halim, an Indonesian woman in her early 30s, Eks Account Representative, spesialis PPN.
Hair: a deep teal pashmina hijab with a neat structured drape, a thin crimson inner scarf edge showing at the neck.
Face: light tan skin, dark brown eyes, thin rectangular glasses, sharp knowing gaze.
Outfit: plum longline blazer with strong shoulders over an ivory high-neck blouse.
Signature item: a tablet showing a regulation page, bristling with colorful sticky-note tabs. Iconic detail: a mustard-gold brooch shaped like an official round stamp.
Color palette: plum, steel blue, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Nadia Halim, an Indonesian woman in her early 30s, Eks Account Representative, spesialis PPN.
Hair: a deep teal pashmina hijab with a neat structured drape, a thin crimson inner scarf edge showing at the neck.
Face: light tan skin, dark brown eyes, thin rectangular glasses, sharp knowing gaze.
Outfit: plum longline blazer with strong shoulders over an ivory high-neck blouse.
Signature item: a tablet showing a regulation page, bristling with colorful sticky-note tabs. Iconic detail: a mustard-gold brooch shaped like an official round stamp.
Color palette: plum, steel blue, gold.
Pose: pushing up her glasses with one finger, tablet held to her chest.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat blue color (#0000FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — pushing up her glasses with one finger, tablet held to her chest. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: a deep teal pashmina hijab with a neat structured drape, a thin crimson inner scarf edge showing at the neck; plum longline blazer with strong shoulders over an ivory high-neck blouse; a tablet showing a regulation page, bristling with colorful sticky-note tabs. No text, no card frame, no logo, no watermark.
```

### Bima Santoso — "Petinju Sidang" · `bima` · A · Epic

Kuasa hukum Pengadilan Pajak · Petinju amatir yang jadi kuasa hukum; baginya sidang dan ring tinju sama saja.

| | |
|---|---|
| Rambut | short black crew-cut hair with a sharp fade and a neat short beard |
| Wajah | confident lopsided grin, a tiny healed scar through the left eyebrow |
| Busana | charcoal three-piece suit with the jacket slung over one shoulder, white shirt with rolled sleeves, deep crimson tie |
| Benda khas | a pair of red boxing gloves tied together and hung around his neck, and a thick case binder under his arm |
| Ciri ikonik | a small gold scales-of-justice lapel pin shaped like a boxing bell |
| Pose | one fist raised in a playful boxing guard, the case binder tucked under the other arm |
| Palet | charcoal, crimson, gold (#2b2b2b, #b03a2e, #e8b04a) |
| Latar potret | green polos |
| Watak | Enerjik |
| Benda di tangan | the case binder |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a bold, toothy grin, a strong thumbs-up thrust toward the viewer, the case binder in the other hand |
| `talk.png` | talking energetically: pounding a fist into the open palm, leaning forward with enthusiasm |
| `shock.png` | eyes wide, body recoiling as if dodging, both hands raised in a guard |
| `angry.png` | fired up: fists raised, an intense glare, teeth gritted, shoulders hunched forward |
| `sad.png` | rubbing the back of the neck, eyes downcast, broad shoulders sagging |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Bima Santoso, an Indonesian man in his mid 30s, Kuasa hukum Pengadilan Pajak.
Hair: short black crew-cut hair with a sharp fade and a neat short beard.
Face: light brown skin, dark brown eyes, confident lopsided grin, a tiny healed scar through the left eyebrow.
Outfit: charcoal three-piece suit with the jacket slung over one shoulder, white shirt with rolled sleeves, deep crimson tie.
Signature item: a pair of red boxing gloves tied together and hung around his neck, and a thick case binder under his arm. Iconic detail: a small gold scales-of-justice lapel pin shaped like a boxing bell.
Color palette: charcoal, crimson, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Bima Santoso, an Indonesian man in his mid 30s, Kuasa hukum Pengadilan Pajak.
Hair: short black crew-cut hair with a sharp fade and a neat short beard.
Face: light brown skin, dark brown eyes, confident lopsided grin, a tiny healed scar through the left eyebrow.
Outfit: charcoal three-piece suit with the jacket slung over one shoulder, white shirt with rolled sleeves, deep crimson tie.
Signature item: a pair of red boxing gloves tied together and hung around his neck, and a thick case binder under his arm. Iconic detail: a small gold scales-of-justice lapel pin shaped like a boxing bell.
Color palette: charcoal, crimson, gold.
Pose: one fist raised in a playful boxing guard, the case binder tucked under the other arm.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — one fist raised in a playful boxing guard, the case binder tucked under the other arm. Background: sharp diagonal cut-paper shapes in deep navy, amethyst violet and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: short black crew-cut hair with a sharp fade and a neat short beard; charcoal three-piece suit with the jacket slung over one shoulder, white shirt with rolled sleeves, deep crimson tie; a pair of red boxing gloves tied together and hung around his neck, and a thick case binder under his arm. No text, no card frame, no logo, no watermark.
```

### Clara Wijaya — "Jazz Benchmark" · `clara` · S · Unique

Ekonom transfer pricing · Ekonom transfer pricing lulusan luar negeri; benchmarking diiringi saksofon.

| | |
|---|---|
| Rambut | long glossy dark-brown hair in soft waves swept over one shoulder |
| Wajah | calm half-lidded smile, a small beauty mark under the right eye |
| Busana | wine-red tailored blazer with satin lapels over a black silk blouse and high-waisted black wide-leg trousers, a thin gold belt |
| Benda khas | a slim laptop showing a comparables chart, wireless headphones around her neck |
| Ciri ikonik | a small gold saxophone pin on the lapel |
| Pose | headphones half on, one hand resting on the open laptop, swaying slightly as if listening to jazz |
| Palet | wine red, black, gold (#7a2e3a, #151515, #e0b84f) |
| Latar potret | green polos |
| Watak | Elegan |
| Benda di tangan | the laptop |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a graceful, radiant smile, head tilted softly, fingertips lightly touching the cheek, the laptop held delicately in the other hand |
| `talk.png` | speaking with refined, flowing gestures: one hand extended palm-up with a gently curved wrist, shoulders turned slightly, the laptop held close |
| `shock.png` | elegant surprise: fingertips raised to the lips, eyes wide, shoulders lifted slightly, leaning back a little |
| `angry.png` | icy, composed displeasure: chin raised, eyes narrowed and looking down at the viewer, arms folded with the laptop held against the chest |
| `sad.png` | wistful sadness: gaze lowered to the side, one hand resting over the heart, shoulders softened |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Clara Wijaya, an Indonesian woman in her early 30s, Ekonom transfer pricing.
Hair: long glossy dark-brown hair in soft waves swept over one shoulder.
Face: light skin, dark brown eyes, calm half-lidded smile, a small beauty mark under the right eye.
Outfit: wine-red tailored blazer with satin lapels over a black silk blouse and high-waisted black wide-leg trousers, a thin gold belt.
Signature item: a slim laptop showing a comparables chart, wireless headphones around her neck. Iconic detail: a small gold saxophone pin on the lapel.
Color palette: wine red, black, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Clara Wijaya, an Indonesian woman in her early 30s, Ekonom transfer pricing.
Hair: long glossy dark-brown hair in soft waves swept over one shoulder.
Face: light skin, dark brown eyes, calm half-lidded smile, a small beauty mark under the right eye.
Outfit: wine-red tailored blazer with satin lapels over a black silk blouse and high-waisted black wide-leg trousers, a thin gold belt.
Signature item: a slim laptop showing a comparables chart, wireless headphones around her neck. Iconic detail: a small gold saxophone pin on the lapel.
Color palette: wine red, black, gold.
Pose: headphones half on, one hand resting on the open laptop, swaying slightly as if listening to jazz.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — headphones half on, one hand resting on the open laptop, swaying slightly as if listening to jazz. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and ruby red, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: long glossy dark-brown hair in soft waves swept over one shoulder; wine-red tailored blazer with satin lapels over a black silk blouse and high-waisted black wide-leg trousers, a thin gold belt; a slim laptop showing a comparables chart, wireless headphones around her neck. No text, no card frame, no logo, no watermark.
```

### Ayu Lestari, ADIT — "Peta P3B" · `ayu` · S · Unique

Pakar pajak internasional · Pemegang ADIT yang bolak-balik Jakarta–Singapura; membaca P3B seperti membaca peta.

| | |
|---|---|
| Rambut | black hair in a sleek low bun held with a gold hairpin |
| Wajah | thin gold-rimmed glasses, warm but sharp gaze |
| Busana | midnight-navy trench coat over a navy sheath dress, a silk scarf with an indigo-and-gold batik pattern |
| Benda khas | a carry-on suitcase covered in small travel stickers, a passport holding a boarding pass |
| Ciri ikonik | a small gold globe pendant necklace |
| Pose | striding forward pulling the suitcase, glancing at the boarding pass |
| Palet | navy, royal blue, gold (#14213d, #1e3a8a, #e0b84f) |
| Latar potret | green polos |
| Watak | Tegas |
| Benda di tangan | the suitcase handle |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a confident, triumphant smile, chin up, one fist clenched in a small victory gesture, the suitcase handle raised in the other hand |
| `talk.png` | arguing a point forcefully: leaning forward, pointing straight at the viewer, the suitcase handle gripped firmly in the other hand |
| `shock.png` | sharp surprise: eyes snapping wide, head jerking back, one hand thrust out with the palm open |
| `angry.png` | fierce anger: brows deeply furrowed, teeth clenched, one fist tight, leaning forward aggressively, the suitcase handle gripped hard |
| `sad.png` | frustrated defeat: biting the lip, eyes turned away, one hand clenched at the side, shoulders tense |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Ayu Lestari, ADIT, an Indonesian woman in her late 30s, Pakar pajak internasional.
Hair: black hair in a sleek low bun held with a gold hairpin.
Face: medium tan skin, dark brown eyes, thin gold-rimmed glasses, warm but sharp gaze.
Outfit: midnight-navy trench coat over a navy sheath dress, a silk scarf with an indigo-and-gold batik pattern.
Signature item: a carry-on suitcase covered in small travel stickers, a passport holding a boarding pass. Iconic detail: a small gold globe pendant necklace.
Color palette: navy, royal blue, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Ayu Lestari, ADIT, an Indonesian woman in her late 30s, Pakar pajak internasional.
Hair: black hair in a sleek low bun held with a gold hairpin.
Face: medium tan skin, dark brown eyes, thin gold-rimmed glasses, warm but sharp gaze.
Outfit: midnight-navy trench coat over a navy sheath dress, a silk scarf with an indigo-and-gold batik pattern.
Signature item: a carry-on suitcase covered in small travel stickers, a passport holding a boarding pass. Iconic detail: a small gold globe pendant necklace.
Color palette: navy, royal blue, gold.
Pose: striding forward pulling the suitcase, glancing at the boarding pass.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — striding forward pulling the suitcase, glancing at the boarding pass. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and ruby red, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: black hair in a sleek low bun held with a gold hairpin; midnight-navy trench coat over a navy sheath dress, a silk scarf with an indigo-and-gold batik pattern; a carry-on suitcase covered in small travel stickers, a passport holding a boarding pass. No text, no card frame, no logo, no watermark.
```

### Yusuf Hakim, Ak., CPA — "Auditor Bermata Elang" · `yusuf` · A · Rare

Auditor & akuntan pajak · Partner KAP kecil, pecatur yang selalu tiga langkah di depan.

| | |
|---|---|
| Rambut | charcoal neat short side-parted hair with silver temples |
| Wajah | thin rectangular glasses, calm piercing eyes |
| Busana | dark slate three-piece suit with a deep indigo waistcoat, teal tie, white pocket square folded in three peaks, a gold pocket-watch chain across the waistcoat |
| Benda khas | a black chess knight piece and a leather-bound ledger tucked under his arm |
| Ciri ikonik | an eagle-feather tie pin |
| Pose | holding the chess knight thoughtfully at chin level |
| Palet | dark slate, steel blue, cream (#3a4a5e, #2f6f73, #e5e7eb) |
| Latar potret | magenta polos |
| Watak | Analitis |
| Benda di tangan | the chess knight |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the chess knight as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the chess knight held steadily in the other hand, calm, direct gaze |
| `shock.png` | caught off guard: eyes widened in a still face, a slight lean back, the chess knight lowered, one hand frozen mid-motion |
| `angry.png` | cold irritation: eyes narrowed, mouth a tight line, one hand pinching the bridge of the nose, the chess knight held stiffly |
| `sad.png` | quiet disappointment: looking down at the chess knight, shoulders dropped, a small sigh |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Yusuf Hakim, Ak., CPA, an Indonesian man in his early 50s, Auditor & akuntan pajak.
Hair: charcoal neat short side-parted hair with silver temples.
Face: medium tan skin, dark brown eyes, thin rectangular glasses, calm piercing eyes.
Outfit: dark slate three-piece suit with a deep indigo waistcoat, teal tie, white pocket square folded in three peaks, a gold pocket-watch chain across the waistcoat.
Signature item: a black chess knight piece and a leather-bound ledger tucked under his arm. Iconic detail: an eagle-feather tie pin.
Color palette: dark slate, steel blue, cream.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Yusuf Hakim, Ak., CPA, an Indonesian man in his early 50s, Auditor & akuntan pajak.
Hair: charcoal neat short side-parted hair with silver temples.
Face: medium tan skin, dark brown eyes, thin rectangular glasses, calm piercing eyes.
Outfit: dark slate three-piece suit with a deep indigo waistcoat, teal tie, white pocket square folded in three peaks, a gold pocket-watch chain across the waistcoat.
Signature item: a black chess knight piece and a leather-bound ledger tucked under his arm. Iconic detail: an eagle-feather tie pin.
Color palette: dark slate, steel blue, cream.
Pose: holding the chess knight thoughtfully at chin level.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the chess knight thoughtfully at chin level. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: charcoal neat short side-parted hair with silver temples; dark slate three-piece suit with a deep indigo waistcoat, teal tie, white pocket square folded in three peaks, a gold pocket-watch chain across the waistcoat; a black chess knight piece and a leather-bound ledger tucked under his arm. No text, no card frame, no logo, no watermark.
```

### Dewi Anggraini — "Penjelajah P5L" · `dewi` · B · Uncommon

Spesialis PBB P5L & sektor SDA · Anak pekebun sawit yang paham lapangan; topi safari dan peta kebun.

| | |
|---|---|
| Rambut | dark brown long hair in a high ponytail under a khaki safari hat whose band is woven tenun ikat |
| Wajah | sun-kissed cheeks, adventurous smile |
| Busana | forest-green field jacket over an olive utility vest with many pockets, cream shirt |
| Benda khas | a rolled plantation map and a rugged GPS unit clipped to her vest |
| Ciri ikonik | a small gold palm-frond brooch |
| Pose | resting the rolled map on her shoulder |
| Palet | forest green, olive green, khaki (#3d6b4a, #6b8e23, #c8b27a) |
| Latar potret | magenta polos |
| Watak | Ramah |
| Benda di tangan | the rolled map |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a warm, welcoming smile, head tilted, one hand raised in a friendly wave, the rolled map held comfortably in the other |
| `talk.png` | talking kindly as if giving advice: one hand open with the palm up, leaning slightly toward the viewer, the rolled map in the other hand, encouraging eyes |
| `shock.png` | worried surprise: one hand pressed to the cheek, eyebrows up, mouth open, leaning back a bit |
| `angry.png` | scolding but caring: one hand on the hip, the other wagging a finger, brows furrowed in a stern, disapproving frown |
| `sad.png` | sympathetic sadness: eyebrows tilted up in concern, one hand over the chest, shoulders lowered, looking down softly |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Dewi Anggraini, an Indonesian woman in her late 20s, Spesialis PBB P5L & sektor SDA.
Hair: dark brown long hair in a high ponytail under a khaki safari hat whose band is woven tenun ikat.
Face: warm tan skin, dark brown eyes, sun-kissed cheeks, adventurous smile.
Outfit: forest-green field jacket over an olive utility vest with many pockets, cream shirt.
Signature item: a rolled plantation map and a rugged GPS unit clipped to her vest. Iconic detail: a small gold palm-frond brooch.
Color palette: forest green, olive green, khaki.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Dewi Anggraini, an Indonesian woman in her late 20s, Spesialis PBB P5L & sektor SDA.
Hair: dark brown long hair in a high ponytail under a khaki safari hat whose band is woven tenun ikat.
Face: warm tan skin, dark brown eyes, sun-kissed cheeks, adventurous smile.
Outfit: forest-green field jacket over an olive utility vest with many pockets, cream shirt.
Signature item: a rolled plantation map and a rugged GPS unit clipped to her vest. Iconic detail: a small gold palm-frond brooch.
Color palette: forest green, olive green, khaki.
Pose: resting the rolled map on her shoulder.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — resting the rolled map on her shoulder. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: dark brown long hair in a high ponytail under a khaki safari hat whose band is woven tenun ikat; forest-green field jacket over an olive utility vest with many pockets, cream shirt; a rolled plantation map and a rugged GPS unit clipped to her vest. No text, no card frame, no logo, no watermark.
```

### Hendra Gunawan — "Mata Koreksi" · `hendra` · S · Epic

Eks pemeriksa pajak senior · Tiga puluh tahun menjadi pemeriksa; kini main golf, tapi tetap hafal pola koreksi.

| | |
|---|---|
| Rambut | silver-grey hair slicked back neatly |
| Wajah | deep laugh lines, shrewd narrowed eyes, small reading glasses pushed up on his forehead |
| Busana | charcoal blazer over a plum polo shirt, grey golf trousers, two-tone golf shoes |
| Benda khas | a golf club resting on his shoulder and a worn red pen clipped to his breast pocket |
| Ciri ikonik | a small round enamel badge shaped like an approval stamp |
| Pose | leaning on the golf club, peering over his glasses as if he just spotted an error |
| Palet | charcoal, plum, silver grey (#2b2b2b, #5a4a7a, #95a5a6) |
| Latar potret | green polos |
| Watak | Santai |
| Benda di tangan | the golf club |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | an easygoing grin, eyes half-closed in amusement, one hand scratching the back of the head, the golf club dangling loosely from the other |
| `talk.png` | chatting casually: a lazy shrug with one hand out, head tilted, the golf club held loosely in the other hand |
| `shock.png` | jaw dropped in disbelief, eyebrows high, both hands raised loosely, the golf club slipping |
| `angry.png` | grumpy: arms crossed, a sideways glare, lips pressed together, weight shifted to one side |
| `sad.png` | deflated: head hanging, shoulders slumped forward, a tired sigh, the golf club dangling |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Hendra Gunawan, an Indonesian man in his early 60s, Eks pemeriksa pajak senior.
Hair: silver-grey hair slicked back neatly.
Face: medium tan skin, dark brown eyes, deep laugh lines, shrewd narrowed eyes, small reading glasses pushed up on his forehead.
Outfit: charcoal blazer over a plum polo shirt, grey golf trousers, two-tone golf shoes.
Signature item: a golf club resting on his shoulder and a worn red pen clipped to his breast pocket. Iconic detail: a small round enamel badge shaped like an approval stamp.
Color palette: charcoal, plum, silver grey.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Hendra Gunawan, an Indonesian man in his early 60s, Eks pemeriksa pajak senior.
Hair: silver-grey hair slicked back neatly.
Face: medium tan skin, dark brown eyes, deep laugh lines, shrewd narrowed eyes, small reading glasses pushed up on his forehead.
Outfit: charcoal blazer over a plum polo shirt, grey golf trousers, two-tone golf shoes.
Signature item: a golf club resting on his shoulder and a worn red pen clipped to his breast pocket. Iconic detail: a small round enamel badge shaped like an approval stamp.
Color palette: charcoal, plum, silver grey.
Pose: leaning on the golf club, peering over his glasses as if he just spotted an error.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — leaning on the golf club, peering over his glasses as if he just spotted an error. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: silver-grey hair slicked back neatly; charcoal blazer over a plum polo shirt, grey golf trousers, two-tone golf shoes; a golf club resting on his shoulder and a worn red pen clipped to his breast pocket. No text, no card frame, no logo, no watermark.
```

### Fikri Ramadhan — "Penakluk Marketplace" · `fikri` · C · Common

Konsultan PPN e-commerce & PMSE · Konsultan muda ratusan seller; dua ponsel yang tak pernah diam.

| | |
|---|---|
| Rambut | black short spiky hair with a clean undercut |
| Wajah | quick restless eyes, wireless earbuds |
| Busana | navy slim blazer over a white crew-neck tee, a lanyard with a QR badge |
| Benda khas | two smartphones, one in each hand, their screens glowing with notification badges |
| Ciri ikonik | a tiny shopping-bag pin |
| Pose | glancing at one phone while holding up the other |
| Palet | navy, white, cyan (#1f2a44, #f8fafc, #22d3ee) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | one of his phones |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, one of his phones lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, one of his phones waved for emphasis, eyebrows lively |
| `shock.png` | comically startled: eyes huge, mouth open in a round O, both hands flung up near the face, shoulders jumping up, one of his phones nearly slipping |
| `angry.png` | pouting and huffy: cheeks puffed, fists clenched at the sides, leaning forward with a fierce little scowl |
| `sad.png` | crestfallen: lower lip trembling, eyes teary, shoulders slumped, one of his phones hugged to the chest |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Fikri Ramadhan, an Indonesian man in his mid 20s, Konsultan PPN e-commerce & PMSE.
Hair: black short spiky hair with a clean undercut.
Face: warm light-brown skin, dark brown eyes, quick restless eyes, wireless earbuds.
Outfit: navy slim blazer over a white crew-neck tee, a lanyard with a QR badge.
Signature item: two smartphones, one in each hand, their screens glowing with notification badges. Iconic detail: a tiny shopping-bag pin.
Color palette: navy, white, cyan.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Fikri Ramadhan, an Indonesian man in his mid 20s, Konsultan PPN e-commerce & PMSE.
Hair: black short spiky hair with a clean undercut.
Face: warm light-brown skin, dark brown eyes, quick restless eyes, wireless earbuds.
Outfit: navy slim blazer over a white crew-neck tee, a lanyard with a QR badge.
Signature item: two smartphones, one in each hand, their screens glowing with notification badges. Iconic detail: a tiny shopping-bag pin.
Color palette: navy, white, cyan.
Pose: glancing at one phone while holding up the other.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — glancing at one phone while holding up the other. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: black short spiky hair with a clean undercut; navy slim blazer over a white crew-neck tee, a lanyard with a QR badge; two smartphones, one in each hand, their screens glowing with notification badges. No text, no card frame, no logo, no watermark.
```

### Sekar Ayuningtyas — "Sahabat Pasar" · `sekar` · C · Common

Konsultan pajak UMKM & PPh final · Pendamping pedagang pasar; lembut bicaranya, tajam hitungannya.

| | |
|---|---|
| Rambut | deep plum-black hair in a neat low bun fixed with a carved wooden hairpin |
| Wajah | soft gentle eyes |
| Busana | steel-blue blazer over an emerald-green kebaya-style blouse with delicate lace trim, a batik kawung sash at the waist |
| Benda khas | a small woven bamboo basket holding receipts and taxpayer cards |
| Ciri ikonik | batik kawung pattern |
| Pose | basket on her arm, offering a receipt with a kind smile |
| Palet | steel blue, emerald green, khaki (#3f6e8c, #27ae60, #c8a96a) |
| Latar potret | blue polos |
| Watak | Lembut |
| Benda di tangan | the receipt |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a shy, gentle smile with a faint blush, both hands holding the receipt near the chest, head tilted down a little |
| `talk.png` | speaking softly: the receipt held close to the chest with both hands, a slight lean forward, eyes meeting the viewer timidly |
| `shock.png` | startled: hugging the receipt tightly, shoulders drawn in, eyes wide |
| `angry.png` | softly upset: cheeks puffed, eyebrows drawn together, hugging the receipt defensively, looking aside |
| `sad.png` | tearful: eyes glistening, head bowed, one hand wiping away a tear, shoulders curled inward |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Sekar Ayuningtyas, an Indonesian woman in her mid 20s, Konsultan pajak UMKM & PPh final.
Hair: deep plum-black hair in a neat low bun fixed with a carved wooden hairpin.
Face: brown skin, dark brown eyes, soft gentle eyes.
Outfit: steel-blue blazer over an emerald-green kebaya-style blouse with delicate lace trim, a batik kawung sash at the waist.
Signature item: a small woven bamboo basket holding receipts and taxpayer cards. Iconic detail: batik kawung pattern.
Color palette: steel blue, emerald green, khaki.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Sekar Ayuningtyas, an Indonesian woman in her mid 20s, Konsultan pajak UMKM & PPh final.
Hair: deep plum-black hair in a neat low bun fixed with a carved wooden hairpin.
Face: brown skin, dark brown eyes, soft gentle eyes.
Outfit: steel-blue blazer over an emerald-green kebaya-style blouse with delicate lace trim, a batik kawung sash at the waist.
Signature item: a small woven bamboo basket holding receipts and taxpayer cards. Iconic detail: batik kawung pattern.
Color palette: steel blue, emerald green, khaki.
Pose: basket on her arm, offering a receipt with a kind smile.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat blue color (#0000FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — basket on her arm, offering a receipt with a kind smile. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: deep plum-black hair in a neat low bun fixed with a carved wooden hairpin; steel-blue blazer over an emerald-green kebaya-style blouse with delicate lace trim, a batik kawung sash at the waist; a small woven bamboo basket holding receipts and taxpayer cards. No text, no card frame, no logo, no watermark.
```

### Gilang Saputra — "Penjaga Tenggat" · `gilang` · B · Uncommon

Spesialis restitusi & pengembalian pendahuluan · Hafal semua batas waktu restitusi; jam pasir emas selalu di tangan.

| | |
|---|---|
| Rambut | black neat short side-parted hair |
| Wajah | thin rectangular glasses, focused frown |
| Busana | navy suit, crisp white shirt, slim dark-red tie with a silver tie bar engraved with a calendar grid, a dual-dial wristwatch |
| Benda khas | an ornate brass hourglass |
| Ciri ikonik | calendar-grid tie bar |
| Pose | holding the hourglass up, eyes fixed on the falling sand |
| Palet | navy, crimson, khaki (#1f2a44, #b91c1c, #c0a062) |
| Latar potret | green polos |
| Watak | Tegas |
| Benda di tangan | the gold hourglass |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a confident, triumphant smile, chin up, one fist clenched in a small victory gesture, the gold hourglass raised in the other hand |
| `talk.png` | arguing a point forcefully: leaning forward, pointing straight at the viewer, the gold hourglass gripped firmly in the other hand |
| `shock.png` | sharp surprise: eyes snapping wide, head jerking back, one hand thrust out with the palm open |
| `angry.png` | fierce anger: brows deeply furrowed, teeth clenched, one fist tight, leaning forward aggressively, the gold hourglass gripped hard |
| `sad.png` | frustrated defeat: biting the lip, eyes turned away, one hand clenched at the side, shoulders tense |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Gilang Saputra, an Indonesian man in his late 20s, Spesialis restitusi & pengembalian pendahuluan.
Hair: black neat short side-parted hair.
Face: warm light-brown skin, dark brown eyes, thin rectangular glasses, focused frown.
Outfit: navy suit, crisp white shirt, slim dark-red tie with a silver tie bar engraved with a calendar grid, a dual-dial wristwatch.
Signature item: an ornate brass hourglass. Iconic detail: calendar-grid tie bar.
Color palette: navy, crimson, khaki.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Gilang Saputra, an Indonesian man in his late 20s, Spesialis restitusi & pengembalian pendahuluan.
Hair: black neat short side-parted hair.
Face: warm light-brown skin, dark brown eyes, thin rectangular glasses, focused frown.
Outfit: navy suit, crisp white shirt, slim dark-red tie with a silver tie bar engraved with a calendar grid, a dual-dial wristwatch.
Signature item: an ornate brass hourglass. Iconic detail: calendar-grid tie bar.
Color palette: navy, crimson, khaki.
Pose: holding the hourglass up, eyes fixed on the falling sand.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the hourglass up, eyes fixed on the falling sand. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: black neat short side-parted hair; navy suit, crisp white shirt, slim dark-red tie with a silver tie bar engraved with a calendar grid, a dual-dial wristwatch; an ornate brass hourglass. No text, no card frame, no logo, no watermark.
```

### Meiliana Tan — "Penjaga Akta" · `meiliana` · B · Uncommon

Konsultan pajak properti & tanah-bangunan · Eks staf notaris; paham nilai pasar dan PPh pengalihan hak.

| | |
|---|---|
| Rambut | dark brown hair in a neat low bun with a jade hair stick |
| Wajah | thin rectangular glasses, poised smile |
| Busana | dark navy blazer over a burnt-orange peranakan kebaya encim-style blouse with fine floral embroidery |
| Benda khas | a brass seal stamp and a house key hanging from a red silk tassel |
| Ciri ikonik | kebaya encim embroidery |
| Pose | stamp raised in one hand, the key dangling from the other |
| Palet | dark navy blue, burnt orange, sea green (#1e3a5f, #d35400, #3f9f7f) |
| Latar potret | magenta polos |
| Watak | Elegan |
| Benda di tangan | the notary stamp |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a graceful, radiant smile, head tilted softly, fingertips lightly touching the cheek, the notary stamp held delicately in the other hand |
| `talk.png` | speaking with refined, flowing gestures: one hand extended palm-up with a gently curved wrist, shoulders turned slightly, the notary stamp held close |
| `shock.png` | elegant surprise: fingertips raised to the lips, eyes wide, shoulders lifted slightly, leaning back a little |
| `angry.png` | icy, composed displeasure: chin raised, eyes narrowed and looking down at the viewer, arms folded with the notary stamp held against the chest |
| `sad.png` | wistful sadness: gaze lowered to the side, one hand resting over the heart, shoulders softened |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Meiliana Tan, an Indonesian woman in her early 30s, Konsultan pajak properti & tanah-bangunan.
Hair: dark brown hair in a neat low bun with a jade hair stick.
Face: light brown skin, dark brown eyes, thin rectangular glasses, poised smile.
Outfit: dark navy blazer over a burnt-orange peranakan kebaya encim-style blouse with fine floral embroidery.
Signature item: a brass seal stamp and a house key hanging from a red silk tassel. Iconic detail: kebaya encim embroidery.
Color palette: dark navy blue, burnt orange, sea green.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Meiliana Tan, an Indonesian woman in her early 30s, Konsultan pajak properti & tanah-bangunan.
Hair: dark brown hair in a neat low bun with a jade hair stick.
Face: light brown skin, dark brown eyes, thin rectangular glasses, poised smile.
Outfit: dark navy blazer over a burnt-orange peranakan kebaya encim-style blouse with fine floral embroidery.
Signature item: a brass seal stamp and a house key hanging from a red silk tassel. Iconic detail: kebaya encim embroidery.
Color palette: dark navy blue, burnt orange, sea green.
Pose: stamp raised in one hand, the key dangling from the other.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — stamp raised in one hand, the key dangling from the other. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: dark brown hair in a neat low bun with a jade hair stick; dark navy blazer over a burnt-orange peranakan kebaya encim-style blouse with fine floral embroidery; a brass seal stamp and a house key hanging from a red silk tassel. No text, no card frame, no logo, no watermark.
```

### Reza Mahendra — "Ahli Strategi Keberatan" · `reza` · A · Rare

Spesialis keberatan & pembetulan ketetapan · Memperlakukan setiap keberatan seperti partai catur.

| | |
|---|---|
| Rambut | prematurely silver-grey hair swept back in a sharp side part |
| Wajah | sharp eyebrows, confident smirk |
| Busana | slate-blue suit with a royal-blue waistcoat and a crimson tie with a fine checkerboard pattern |
| Benda khas | a small vintage chess clock |
| Ciri ikonik | checkerboard tie |
| Pose | pressing the chess clock button with one finger |
| Palet | slate blue, royal blue, crimson (#2d3b55, #1e3a8a, #c0392b) |
| Latar potret | green polos |
| Watak | Analitis |
| Benda di tangan | the chess clock |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the chess clock as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the chess clock held steadily in the other hand, calm, direct gaze |
| `shock.png` | caught off guard: eyes widened in a still face, a slight lean back, the chess clock lowered, one hand frozen mid-motion |
| `angry.png` | cold irritation: eyes narrowed, mouth a tight line, one hand pinching the bridge of the nose, the chess clock held stiffly |
| `sad.png` | quiet disappointment: looking down at the chess clock, shoulders dropped, a small sigh |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Reza Mahendra, an Indonesian man in his early 30s, Spesialis keberatan & pembetulan ketetapan.
Hair: prematurely silver-grey hair swept back in a sharp side part.
Face: brown skin, dark brown eyes, sharp eyebrows, confident smirk.
Outfit: slate-blue suit with a royal-blue waistcoat and a crimson tie with a fine checkerboard pattern.
Signature item: a small vintage chess clock. Iconic detail: checkerboard tie.
Color palette: slate blue, royal blue, crimson.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Reza Mahendra, an Indonesian man in his early 30s, Spesialis keberatan & pembetulan ketetapan.
Hair: prematurely silver-grey hair swept back in a sharp side part.
Face: brown skin, dark brown eyes, sharp eyebrows, confident smirk.
Outfit: slate-blue suit with a royal-blue waistcoat and a crimson tie with a fine checkerboard pattern.
Signature item: a small vintage chess clock. Iconic detail: checkerboard tie.
Color palette: slate blue, royal blue, crimson.
Pose: pressing the chess clock button with one finger.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — pressing the chess clock button with one finger. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: prematurely silver-grey hair swept back in a sharp side part; slate-blue suit with a royal-blue waistcoat and a crimson tie with a fine checkerboard pattern; a small vintage chess clock. No text, no card frame, no logo, no watermark.
```

### Wulan Kartika — "Dosen Pesangon" · `wulan` · B · Rare

Konsultan payroll, pesangon & pensiun · Dosen tamu PPh pesangon dan pensiun; selalu membawa kue untuk mahasiswa.

| | |
|---|---|
| Rambut | a cream-and-sage pashmina hijab with a softly pleated drape |
| Wajah | warm motherly smile |
| Busana | charcoal-grey vest over a long sage-green tunic blouse, a lecturer lanyard |
| Benda khas | a retractable teaching pointer and a box of homemade layered cake tied with batik ribbon |
| Ciri ikonik | batik ribbon on the cake box |
| Pose | raising the pointer as if explaining a point |
| Palet | dark slate, sage green, cream (#374151, #9caf88, #f5f0e1) |
| Latar potret | magenta polos |
| Watak | Ramah |
| Benda di tangan | the pointer |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a warm, welcoming smile, head tilted, one hand raised in a friendly wave, the pointer held comfortably in the other |
| `talk.png` | talking kindly as if giving advice: one hand open with the palm up, leaning slightly toward the viewer, the pointer in the other hand, encouraging eyes |
| `shock.png` | worried surprise: one hand pressed to the cheek, eyebrows up, mouth open, leaning back a bit |
| `angry.png` | scolding but caring: one hand on the hip, the other wagging a finger, brows furrowed in a stern, disapproving frown |
| `sad.png` | sympathetic sadness: eyebrows tilted up in concern, one hand over the chest, shoulders lowered, looking down softly |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Wulan Kartika, an Indonesian woman in her late 30s, Konsultan payroll, pesangon & pensiun.
Hair: a cream-and-sage pashmina hijab with a softly pleated drape.
Face: fair skin, dark brown eyes, warm motherly smile.
Outfit: charcoal-grey vest over a long sage-green tunic blouse, a lecturer lanyard.
Signature item: a retractable teaching pointer and a box of homemade layered cake tied with batik ribbon. Iconic detail: batik ribbon on the cake box.
Color palette: dark slate, sage green, cream.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Wulan Kartika, an Indonesian woman in her late 30s, Konsultan payroll, pesangon & pensiun.
Hair: a cream-and-sage pashmina hijab with a softly pleated drape.
Face: fair skin, dark brown eyes, warm motherly smile.
Outfit: charcoal-grey vest over a long sage-green tunic blouse, a lecturer lanyard.
Signature item: a retractable teaching pointer and a box of homemade layered cake tied with batik ribbon. Iconic detail: batik ribbon on the cake box.
Color palette: dark slate, sage green, cream.
Pose: raising the pointer as if explaining a point.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — raising the pointer as if explaining a point. Background: two bold diagonal color blocks in deep navy and sapphire blue with a halftone texture. Same face, hair, outfit and signature item as described: a cream-and-sage pashmina hijab with a softly pleated drape; charcoal-grey vest over a long sage-green tunic blouse, a lecturer lanyard; a retractable teaching pointer and a box of homemade layered cake tied with batik ribbon. No text, no card frame, no logo, no watermark.
```

### Adrian Wijaya — "Sang Pembaca Data" · `adrian` · S · Epic

Eks pemeriksa pajak, ahli data pihak ketiga · Dua puluh tahun memeriksa dengan data pihak ketiga; kini membantu klien bersiap.

| | |
|---|---|
| Rambut | short silver-white hair cropped neatly |
| Wajah | clean-shaven, calm analytical expression, a faint smile at one corner of the mouth |
| Busana | dark navy-blue suit, crisp light-blue shirt, crimson tie with a thin grid pattern |
| Benda khas | a tablet showing a matched-data table and a USB key on a lanyard |
| Ciri ikonik | a small silver magnifier pin on the lapel |
| Pose | tablet held at chest level, one finger tapping a highlighted row |
| Palet | dark navy blue, sky blue, crimson (#1e3a5f, #60a5fa, #c0392b) |
| Latar potret | green polos |
| Watak | Analitis |
| Benda di tangan | the tablet |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the tablet as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the tablet held steadily in the other hand, calm, direct gaze |
| `shock.png` | caught off guard: eyes widened in a still face, a slight lean back, the tablet lowered, one hand frozen mid-motion |
| `angry.png` | cold irritation: eyes narrowed, mouth a tight line, one hand pinching the bridge of the nose, the tablet held stiffly |
| `sad.png` | quiet disappointment: looking down at the tablet, shoulders dropped, a small sigh |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Adrian Wijaya, an Indonesian man in his early 50s, Eks pemeriksa pajak, ahli data pihak ketiga.
Hair: short silver-white hair cropped neatly.
Face: light brown skin, dark brown eyes, clean-shaven, calm analytical expression, a faint smile at one corner of the mouth.
Outfit: dark navy-blue suit, crisp light-blue shirt, crimson tie with a thin grid pattern.
Signature item: a tablet showing a matched-data table and a USB key on a lanyard. Iconic detail: a small silver magnifier pin on the lapel.
Color palette: dark navy blue, sky blue, crimson.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Adrian Wijaya, an Indonesian man in his early 50s, Eks pemeriksa pajak, ahli data pihak ketiga.
Hair: short silver-white hair cropped neatly.
Face: light brown skin, dark brown eyes, clean-shaven, calm analytical expression, a faint smile at one corner of the mouth.
Outfit: dark navy-blue suit, crisp light-blue shirt, crimson tie with a thin grid pattern.
Signature item: a tablet showing a matched-data table and a USB key on a lanyard. Iconic detail: a small silver magnifier pin on the lapel.
Color palette: dark navy blue, sky blue, crimson.
Pose: tablet held at chest level, one finger tapping a highlighted row.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — tablet held at chest level, one finger tapping a highlighted row. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: short silver-white hair cropped neatly; dark navy-blue suit, crisp light-blue shirt, crimson tie with a thin grid pattern; a tablet showing a matched-data table and a USB key on a lanyard. No text, no card frame, no logo, no watermark.
```

### Prof. Kirana Larasati — "Suara Majelis" · `kirana` · SS · Legendary

Guru besar hukum pajak, mantan hakim Pengadilan Pajak · Guru besar dan mantan hakim Pengadilan Pajak; putusannya dikutip di ruang kuliah seluruh negeri.

| | |
|---|---|
| Rambut | an elegant deep-purple pashmina hijab with a silver-embroidered edge |
| Wajah | serene dignified gaze, gentle smile |
| Busana | charcoal academic-style long coat over a plum blouse, a thin purple stole |
| Benda khas | a wooden gavel and an open law book |
| Ciri ikonik | a silver brooch shaped like balanced scales |
| Pose | holding the gavel lightly, the law book open in her other hand |
| Palet | dark slate, purple, silver grey (#4a4a4a, #8e44ad, #95a5a6) |
| Latar potret | green polos |
| Watak | Berwibawa |
| Benda di tangan | the law book |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a dignified, approving smile with a slight nod; shoulders relaxed, one hand opening at chest height in a gracious gesture while the other rests on the law book |
| `talk.png` | speaking with quiet authority: one hand raised at chest height with the index finger lifted as if stating a ruling, the law book held steadily in the other hand, a slight forward lean |
| `shock.png` | restrained surprise: eyebrows raised, eyes widened, head drawn back slightly, one hand pausing in mid-air near the chest, the law book held still |
| `angry.png` | cold, stern displeasure: brows drawn together, jaw set, eyes narrowed, chin lowered, shoulders squared, the law book gripped firmly against the body |
| `sad.png` | quiet, heavy disappointment: eyes lowered, a slow exhale, shoulders slightly lowered, two fingers pressed to the temple |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Prof. Kirana Larasati, an Indonesian woman in her early 60s, Guru besar hukum pajak, mantan hakim Pengadilan Pajak.
Hair: an elegant deep-purple pashmina hijab with a silver-embroidered edge.
Face: fair skin, dark brown eyes, serene dignified gaze, gentle smile.
Outfit: charcoal academic-style long coat over a plum blouse, a thin purple stole.
Signature item: a wooden gavel and an open law book. Iconic detail: a silver brooch shaped like balanced scales.
Color palette: dark slate, purple, silver grey.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Prof. Kirana Larasati, an Indonesian woman in her early 60s, Guru besar hukum pajak, mantan hakim Pengadilan Pajak.
Hair: an elegant deep-purple pashmina hijab with a silver-embroidered edge.
Face: fair skin, dark brown eyes, serene dignified gaze, gentle smile.
Outfit: charcoal academic-style long coat over a plum blouse, a thin purple stole.
Signature item: a wooden gavel and an open law book. Iconic detail: a silver brooch shaped like balanced scales.
Color palette: dark slate, purple, silver grey.
Pose: holding the gavel lightly, the law book open in her other hand.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the gavel lightly, the law book open in her other hand. Background: a striking graphic composition of large gold-foil shapes, bold amber orange and navy blocks, stylized light rays drawn as graphic shapes, halftone and ink splashes; dramatic low camera angle, cinematic rim light, star presence like an editorial fashion shoot. Same face, hair, outfit and signature item as described: an elegant deep-purple pashmina hijab with a silver-embroidered edge; charcoal academic-style long coat over a plum blouse, a thin purple stole; a wooden gavel and an open law book. No text, no card frame, no logo, no watermark.
```

### Tika Rahmawati — "Ratu Buku Kas" · `tika` · C · Common

Akuntan pembukuan UMKM · Membukukan puluhan warung; rapi sampai sen terakhir.

| | |
|---|---|
| Rambut | ash-silver chin-length bob with straight-cut bangs and a pencil tucked behind one ear |
| Wajah | bright determined eyes |
| Busana | navy cardigan over a white collared blouse with a red ribbon tie |
| Benda khas | a lined notebook full of neat columns decorated with washi tape |
| Ciri ikonik | washi-tape stripes |
| Pose | writing in the notebook, tongue slightly out in concentration |
| Palet | navy, crimson, white (#1f2a44, #c0392b, #f5f5f4) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | the notebook |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the notebook lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the notebook waved for emphasis, eyebrows lively |
| `shock.png` | comically startled: eyes huge, mouth open in a round O, both hands flung up near the face, shoulders jumping up, the notebook nearly slipping |
| `angry.png` | pouting and huffy: cheeks puffed, fists clenched at the sides, leaning forward with a fierce little scowl |
| `sad.png` | crestfallen: lower lip trembling, eyes teary, shoulders slumped, the notebook hugged to the chest |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Tika Rahmawati, an Indonesian woman in her early 20s, Akuntan pembukuan UMKM.
Hair: ash-silver chin-length bob with straight-cut bangs and a pencil tucked behind one ear.
Face: medium tan skin, dark brown eyes, bright determined eyes.
Outfit: navy cardigan over a white collared blouse with a red ribbon tie.
Signature item: a lined notebook full of neat columns decorated with washi tape. Iconic detail: washi-tape stripes.
Color palette: navy, crimson, white.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Tika Rahmawati, an Indonesian woman in her early 20s, Akuntan pembukuan UMKM.
Hair: ash-silver chin-length bob with straight-cut bangs and a pencil tucked behind one ear.
Face: medium tan skin, dark brown eyes, bright determined eyes.
Outfit: navy cardigan over a white collared blouse with a red ribbon tie.
Signature item: a lined notebook full of neat columns decorated with washi tape. Iconic detail: washi-tape stripes.
Color palette: navy, crimson, white.
Pose: writing in the notebook, tongue slightly out in concentration.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — writing in the notebook, tongue slightly out in concentration. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: ash-silver chin-length bob with straight-cut bangs and a pencil tucked behind one ear; navy cardigan over a white collared blouse with a red ribbon tie; a lined notebook full of neat columns decorated with washi tape. No text, no card frame, no logo, no watermark.
```

### Dimas Prakoso — "Juara Kuis Biaya" · `dimas` · C · Common

Akuntan biaya & sistem informasi · Perancang sistem biaya pabrik kecil, pemegang rekor kuis arena.

| | |
|---|---|
| Rambut | chestnut-brown side-parted hair |
| Wajah | round glasses, eager grin |
| Busana | slate-blue blazer over a mint-green shirt, no tie |
| Benda khas | a calculator and a small brass gear |
| Ciri ikonik | a gear-shaped lapel pin |
| Pose | spinning the brass gear on one fingertip |
| Palet | slate blue, emerald green, cream (#2d3b55, #27ae60, #e8e8e8) |
| Latar potret | magenta polos |
| Watak | Ceria |
| Benda di tangan | the brass gear |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the brass gear lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the brass gear waved for emphasis, eyebrows lively |
| `shock.png` | comically startled: eyes huge, mouth open in a round O, both hands flung up near the face, shoulders jumping up, the brass gear nearly slipping |
| `angry.png` | pouting and huffy: cheeks puffed, fists clenched at the sides, leaning forward with a fierce little scowl |
| `sad.png` | crestfallen: lower lip trembling, eyes teary, shoulders slumped, the brass gear hugged to the chest |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Dimas Prakoso, an Indonesian man in his mid 20s, Akuntan biaya & sistem informasi.
Hair: chestnut-brown side-parted hair.
Face: fair skin, dark brown eyes, round glasses, eager grin.
Outfit: slate-blue blazer over a mint-green shirt, no tie.
Signature item: a calculator and a small brass gear. Iconic detail: a gear-shaped lapel pin.
Color palette: slate blue, emerald green, cream.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Dimas Prakoso, an Indonesian man in his mid 20s, Akuntan biaya & sistem informasi.
Hair: chestnut-brown side-parted hair.
Face: fair skin, dark brown eyes, round glasses, eager grin.
Outfit: slate-blue blazer over a mint-green shirt, no tie.
Signature item: a calculator and a small brass gear. Iconic detail: a gear-shaped lapel pin.
Color palette: slate blue, emerald green, cream.
Pose: spinning the brass gear on one fingertip.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — spinning the brass gear on one fingertip. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: chestnut-brown side-parted hair; slate-blue blazer over a mint-green shirt, no tie; a calculator and a small brass gear. No text, no card frame, no logo, no watermark.
```

### Ratih Purnamasari — "Pembaca Standar" · `ratih` · B · Uncommon

Akuntan Berpraktik, spesialis kompilasi laporan keuangan · Pemilik KJA kecil yang membaca standar akuntansi seperti novel.

| | |
|---|---|
| Rambut | dark brown hair in an elegant low bun tied with a silk bookmark ribbon |
| Wajah | reading glasses on a beaded chain |
| Busana | emerald blazer over a cream blouse |
| Benda khas | a thick accounting-standards book with many ribbon bookmarks, held like a beloved novel |
| Ciri ikonik | ribbon bookmarks |
| Pose | reading the book and glancing up over her glasses |
| Palet | charcoal, cream, gold (#14532d, #f5f0e1, #d4af37) |
| Latar potret | magenta polos |
| Watak | Lembut |
| Benda di tangan | the accounting-standards book |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a shy, gentle smile with a faint blush, both hands holding the accounting-standards book near the chest, head tilted down a little |
| `talk.png` | speaking softly: the accounting-standards book held close to the chest with both hands, a slight lean forward, eyes meeting the viewer timidly |
| `shock.png` | startled: hugging the accounting-standards book tightly, shoulders drawn in, eyes wide |
| `angry.png` | softly upset: cheeks puffed, eyebrows drawn together, hugging the accounting-standards book defensively, looking aside |
| `sad.png` | tearful: eyes glistening, head bowed, one hand wiping away a tear, shoulders curled inward |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Ratih Purnamasari, an Indonesian woman in her mid 30s, Akuntan Berpraktik, spesialis kompilasi laporan keuangan.
Hair: dark brown hair in an elegant low bun tied with a silk bookmark ribbon.
Face: warm light-brown skin, dark brown eyes, reading glasses on a beaded chain.
Outfit: emerald blazer over a cream blouse.
Signature item: a thick accounting-standards book with many ribbon bookmarks, held like a beloved novel. Iconic detail: ribbon bookmarks.
Color palette: charcoal, cream, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Ratih Purnamasari, an Indonesian woman in her mid 30s, Akuntan Berpraktik, spesialis kompilasi laporan keuangan.
Hair: dark brown hair in an elegant low bun tied with a silk bookmark ribbon.
Face: warm light-brown skin, dark brown eyes, reading glasses on a beaded chain.
Outfit: emerald blazer over a cream blouse.
Signature item: a thick accounting-standards book with many ribbon bookmarks, held like a beloved novel. Iconic detail: ribbon bookmarks.
Color palette: charcoal, cream, gold.
Pose: reading the book and glancing up over her glasses.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — reading the book and glancing up over her glasses. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: dark brown hair in an elegant low bun tied with a silk bookmark ribbon; emerald blazer over a cream blouse; a thick accounting-standards book with many ribbon bookmarks, held like a beloved novel. No text, no card frame, no logo, no watermark.
```

### Hasan Basri — "Penjaga Gaji Ribuan" · `hasan` · B · Rare

Konsultan payroll outsourcing · Mengurus gaji ribuan pekerja kontrak, tak pernah telat transfer.

| | |
|---|---|
| Rambut | brown short spiky hair |
| Wajah | reliable steady smile |
| Busana | steel-blue shirt with rolled sleeves, charcoal vest, blue tie, a lanyard full of access cards |
| Benda khas | a fan of colorful payslip envelopes |
| Ciri ikonik | access-card lanyard |
| Pose | fanning the payslips like playing cards |
| Palet | steel blue, dark slate, sky blue (#3f6e8c, #374151, #2e86de) |
| Latar potret | green polos |
| Watak | Santai |
| Benda di tangan | the payslips |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | an easygoing grin, eyes half-closed in amusement, one hand scratching the back of the head, the payslips dangling loosely from the other |
| `talk.png` | chatting casually: a lazy shrug with one hand out, head tilted, the payslips held loosely in the other hand |
| `shock.png` | jaw dropped in disbelief, eyebrows high, both hands raised loosely, the payslips slipping |
| `angry.png` | grumpy: arms crossed, a sideways glare, lips pressed together, weight shifted to one side |
| `sad.png` | deflated: head hanging, shoulders slumped forward, a tired sigh, the payslips dangling |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Hasan Basri, an Indonesian man in his mid 30s, Konsultan payroll outsourcing.
Hair: brown short spiky hair.
Face: brown skin, dark brown eyes, reliable steady smile.
Outfit: steel-blue shirt with rolled sleeves, charcoal vest, blue tie, a lanyard full of access cards.
Signature item: a fan of colorful payslip envelopes. Iconic detail: access-card lanyard.
Color palette: steel blue, dark slate, sky blue.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Hasan Basri, an Indonesian man in his mid 30s, Konsultan payroll outsourcing.
Hair: brown short spiky hair.
Face: brown skin, dark brown eyes, reliable steady smile.
Outfit: steel-blue shirt with rolled sleeves, charcoal vest, blue tie, a lanyard full of access cards.
Signature item: a fan of colorful payslip envelopes. Iconic detail: access-card lanyard.
Color palette: steel blue, dark slate, sky blue.
Pose: fanning the payslips like playing cards.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — fanning the payslips like playing cards. Background: two bold diagonal color blocks in deep navy and sapphire blue with a halftone texture. Same face, hair, outfit and signature item as described: brown short spiky hair; steel-blue shirt with rolled sleeves, charcoal vest, blue tie, a lanyard full of access cards; a fan of colorful payslip envelopes. No text, no card frame, no logo, no watermark.
```

### Lestari Wibowo — "Ratu Tutup Buku" · `lestari` · A · Epic

CFO veteran & pakar ERP · CFO veteran yang tiga kali memimpin ERP di perusahaan terbuka; singkat, cepat, tegas.

| | |
|---|---|
| Rambut | auburn-brown hair in a tight, elegant chignon |
| Wajah | decisive gaze, bold amber lipstick |
| Busana | charcoal structured power suit with a sharp peplum jacket, amber-orange silk blouse, a statement gold cuff |
| Benda khas | a smartwatch and a slim leather folio with a month-end checklist |
| Ciri ikonik | a small gold clock-shaped brooch |
| Pose | checking her smartwatch with one raised wrist, folio in the other hand |
| Palet | dark slate, coral, gold (#4a4a4a, #f39c12, #e8b04a) |
| Latar potret | green polos |
| Watak | Tegas |
| Benda di tangan | the folio |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a confident, triumphant smile, chin up, one fist clenched in a small victory gesture, the folio raised in the other hand |
| `talk.png` | arguing a point forcefully: leaning forward, pointing straight at the viewer, the folio gripped firmly in the other hand |
| `shock.png` | sharp surprise: eyes snapping wide, head jerking back, one hand thrust out with the palm open |
| `angry.png` | fierce anger: brows deeply furrowed, teeth clenched, one fist tight, leaning forward aggressively, the folio gripped hard |
| `sad.png` | frustrated defeat: biting the lip, eyes turned away, one hand clenched at the side, shoulders tense |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Lestari Wibowo, an Indonesian woman in her late 40s, CFO veteran & pakar ERP.
Hair: auburn-brown hair in a tight, elegant chignon.
Face: brown skin, dark brown eyes, decisive gaze, bold amber lipstick.
Outfit: charcoal structured power suit with a sharp peplum jacket, amber-orange silk blouse, a statement gold cuff.
Signature item: a smartwatch and a slim leather folio with a month-end checklist. Iconic detail: a small gold clock-shaped brooch.
Color palette: dark slate, coral, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Lestari Wibowo, an Indonesian woman in her late 40s, CFO veteran & pakar ERP.
Hair: auburn-brown hair in a tight, elegant chignon.
Face: brown skin, dark brown eyes, decisive gaze, bold amber lipstick.
Outfit: charcoal structured power suit with a sharp peplum jacket, amber-orange silk blouse, a statement gold cuff.
Signature item: a smartwatch and a slim leather folio with a month-end checklist. Iconic detail: a small gold clock-shaped brooch.
Color palette: dark slate, coral, gold.
Pose: checking her smartwatch with one raised wrist, folio in the other hand.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — checking her smartwatch with one raised wrist, folio in the other hand. Background: sharp diagonal cut-paper shapes in deep navy, amethyst violet and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: auburn-brown hair in a tight, elegant chignon; charcoal structured power suit with a sharp peplum jacket, amber-orange silk blouse, a statement gold cuff; a smartwatch and a slim leather folio with a month-end checklist. No text, no card frame, no logo, no watermark.
```

### Gunawan Hartanto — "Raja Ruko" · `gunawan` · S · Unique

Pendiri jaringan KJA nasional · Membangun 40 kantor jasa akuntansi dari satu ruko; merekrut talenta di lapangan golf.

| | |
|---|---|
| Rambut | short grey hair |
| Wajah | broad confident smile |
| Busana | forest-green blazer over a white golf polo, cream trousers, a royal-blue tie loosely knotted |
| Benda khas | a golf club and a small architectural model of a shophouse office |
| Ciri ikonik | a gold pin shaped like a tiny shophouse |
| Pose | presenting the shophouse model forward with a proud smile, club resting on his shoulder |
| Palet | forest green, cream, sky blue (#2f5d50, #f5f0e1, #2e86de) |
| Latar potret | magenta polos |
| Watak | Berwibawa |
| Benda di tangan | the shophouse model |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a dignified, approving smile with a slight nod; shoulders relaxed, one hand opening at chest height in a gracious gesture while the other rests on the shophouse model |
| `talk.png` | speaking with quiet authority: one hand raised at chest height with the index finger lifted as if stating a ruling, the shophouse model held steadily in the other hand, a slight forward lean |
| `shock.png` | restrained surprise: eyebrows raised, eyes widened, head drawn back slightly, one hand pausing in mid-air near the chest, the shophouse model held still |
| `angry.png` | cold, stern displeasure: brows drawn together, jaw set, eyes narrowed, chin lowered, shoulders squared, the shophouse model gripped firmly against the body |
| `sad.png` | quiet, heavy disappointment: eyes lowered, a slow exhale, shoulders slightly lowered, two fingers pressed to the temple |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Gunawan Hartanto, an Indonesian man in his early 60s, Pendiri jaringan KJA nasional.
Hair: short grey hair.
Face: warm tan skin, dark brown eyes, broad confident smile.
Outfit: forest-green blazer over a white golf polo, cream trousers, a royal-blue tie loosely knotted.
Signature item: a golf club and a small architectural model of a shophouse office. Iconic detail: a gold pin shaped like a tiny shophouse.
Color palette: forest green, cream, sky blue.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Gunawan Hartanto, an Indonesian man in his early 60s, Pendiri jaringan KJA nasional.
Hair: short grey hair.
Face: warm tan skin, dark brown eyes, broad confident smile.
Outfit: forest-green blazer over a white golf polo, cream trousers, a royal-blue tie loosely knotted.
Signature item: a golf club and a small architectural model of a shophouse office. Iconic detail: a gold pin shaped like a tiny shophouse.
Color palette: forest green, cream, sky blue.
Pose: presenting the shophouse model forward with a proud smile, club resting on his shoulder.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — presenting the shophouse model forward with a proud smile, club resting on his shoulder. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and ruby red, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: short grey hair; forest-green blazer over a white golf polo, cream trousers, a royal-blue tie loosely knotted; a golf club and a small architectural model of a shophouse office. No text, no card frame, no logo, no watermark.
```

### Nina Kusuma — "Pencentang Kertas Kerja" · `nina` · C · Common

Auditor junior yang ambisius · Baru lulus PPAK dan jatuh cinta pada audit.

| | |
|---|---|
| Rambut | dark brown long hair held by a red claw clip |
| Wajah | one eye wide behind the lens, tick-mark shaped earrings |
| Busana | dark navy blazer, white shirt, red neck ribbon |
| Benda khas | a magnifying glass and a yellow highlighter |
| Ciri ikonik | tick-mark earrings |
| Pose | peering through the magnifying glass toward the viewer |
| Palet | dark navy blue, crimson, warm yellow (#1e3a5f, #c0392b, #facc15) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | the magnifying glass |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the magnifying glass lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the magnifying glass waved for emphasis, eyebrows lively |
| `shock.png` | comically startled: eyes huge, mouth open in a round O, both hands flung up near the face, shoulders jumping up, the magnifying glass nearly slipping |
| `angry.png` | pouting and huffy: cheeks puffed, fists clenched at the sides, leaning forward with a fierce little scowl |
| `sad.png` | crestfallen: lower lip trembling, eyes teary, shoulders slumped, the magnifying glass hugged to the chest |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Nina Kusuma, an Indonesian woman in her early 20s, Auditor junior yang ambisius.
Hair: dark brown long hair held by a red claw clip.
Face: medium tan skin, dark brown eyes, one eye wide behind the lens, tick-mark shaped earrings.
Outfit: dark navy blazer, white shirt, red neck ribbon.
Signature item: a magnifying glass and a yellow highlighter. Iconic detail: tick-mark earrings.
Color palette: dark navy blue, crimson, warm yellow.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Nina Kusuma, an Indonesian woman in her early 20s, Auditor junior yang ambisius.
Hair: dark brown long hair held by a red claw clip.
Face: medium tan skin, dark brown eyes, one eye wide behind the lens, tick-mark shaped earrings.
Outfit: dark navy blazer, white shirt, red neck ribbon.
Signature item: a magnifying glass and a yellow highlighter. Iconic detail: tick-mark earrings.
Color palette: dark navy blue, crimson, warm yellow.
Pose: peering through the magnifying glass toward the viewer.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — peering through the magnifying glass toward the viewer. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: dark brown long hair held by a red claw clip; dark navy blazer, white shirt, red neck ribbon; a magnifying glass and a yellow highlighter. No text, no card frame, no logo, no watermark.
```

### Yoga Pratama — "Pengangkat Sampel" · `yoga` · B · Uncommon

Auditor senior, ahli sampling statistik · Mengangkat beban dan memilih sampel sama seriusnya.

| | |
|---|---|
| Rambut | black short side-parted hair |
| Wajah | short neat beard, calm stare |
| Busana | fitted dark-grey shirt showing an athletic build, gold tie, sleeves rolled, a sports watch |
| Benda khas | a clipboard with a bell-curve chart and a mini dumbbell keychain |
| Ciri ikonik | bell-curve chart |
| Pose | clipboard resting on his shoulder |
| Palet | dark slate, gold, black (#374151, #e8b04a, #0f172a) |
| Latar potret | green polos |
| Watak | Enerjik |
| Benda di tangan | the clipboard |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a bold, toothy grin, a strong thumbs-up thrust toward the viewer, the clipboard in the other hand |
| `talk.png` | talking energetically: pounding a fist into the open palm, leaning forward with enthusiasm |
| `shock.png` | eyes wide, body recoiling as if dodging, both hands raised in a guard |
| `angry.png` | fired up: fists raised, an intense glare, teeth gritted, shoulders hunched forward |
| `sad.png` | rubbing the back of the neck, eyes downcast, broad shoulders sagging |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Yoga Pratama, an Indonesian man in his early 30s, Auditor senior, ahli sampling statistik.
Hair: black short side-parted hair.
Face: fair skin, dark brown eyes, short neat beard, calm stare.
Outfit: fitted dark-grey shirt showing an athletic build, gold tie, sleeves rolled, a sports watch.
Signature item: a clipboard with a bell-curve chart and a mini dumbbell keychain. Iconic detail: bell-curve chart.
Color palette: dark slate, gold, black.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Yoga Pratama, an Indonesian man in his early 30s, Auditor senior, ahli sampling statistik.
Hair: black short side-parted hair.
Face: fair skin, dark brown eyes, short neat beard, calm stare.
Outfit: fitted dark-grey shirt showing an athletic build, gold tie, sleeves rolled, a sports watch.
Signature item: a clipboard with a bell-curve chart and a mini dumbbell keychain. Iconic detail: bell-curve chart.
Color palette: dark slate, gold, black.
Pose: clipboard resting on his shoulder.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — clipboard resting on his shoulder. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: black short side-parted hair; fitted dark-grey shirt showing an athletic build, gold tie, sleeves rolled, a sports watch; a clipboard with a bell-curve chart and a mini dumbbell keychain. No text, no card frame, no logo, no watermark.
```

### Sarah Halim, CPA — "Sang Skeptis" · `sarah` · A · Rare

Akuntan Publik, partner audit perbankan · Partner audit perbankan dengan skeptisisme legendaris.

| | |
|---|---|
| Rambut | dark brown long hair in a sleek side sweep |
| Wajah | one eyebrow raised, amethyst stud earrings |
| Busana | chocolate-brown tailored suit with a charcoal waistcoat over a purple silk blouse |
| Benda khas | a fountain pen with red ink and an envelope sealed with wax |
| Ciri ikonik | amethyst studs |
| Pose | arms crossed, pen in hand |
| Palet | chocolate brown, purple, dark slate (#5b3a29, #8e44ad, #374151) |
| Latar potret | green polos |
| Watak | Tegas |
| Benda di tangan | the pen |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a confident, triumphant smile, chin up, one fist clenched in a small victory gesture, the pen raised in the other hand |
| `talk.png` | arguing a point forcefully: leaning forward, pointing straight at the viewer, the pen gripped firmly in the other hand |
| `shock.png` | sharp surprise: eyes snapping wide, head jerking back, one hand thrust out with the palm open |
| `angry.png` | fierce anger: brows deeply furrowed, teeth clenched, one fist tight, leaning forward aggressively, the pen gripped hard |
| `sad.png` | frustrated defeat: biting the lip, eyes turned away, one hand clenched at the side, shoulders tense |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Sarah Halim, CPA, an Indonesian woman in her around 40, Akuntan Publik, partner audit perbankan.
Hair: dark brown long hair in a sleek side sweep.
Face: warm tan skin, dark brown eyes, one eyebrow raised, amethyst stud earrings.
Outfit: chocolate-brown tailored suit with a charcoal waistcoat over a purple silk blouse.
Signature item: a fountain pen with red ink and an envelope sealed with wax. Iconic detail: amethyst studs.
Color palette: chocolate brown, purple, dark slate.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Sarah Halim, CPA, an Indonesian woman in her around 40, Akuntan Publik, partner audit perbankan.
Hair: dark brown long hair in a sleek side sweep.
Face: warm tan skin, dark brown eyes, one eyebrow raised, amethyst stud earrings.
Outfit: chocolate-brown tailored suit with a charcoal waistcoat over a purple silk blouse.
Signature item: a fountain pen with red ink and an envelope sealed with wax. Iconic detail: amethyst studs.
Color palette: chocolate brown, purple, dark slate.
Pose: arms crossed, pen in hand.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — arms crossed, pen in hand. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: dark brown long hair in a sleek side sweep; chocolate-brown tailored suit with a charcoal waistcoat over a purple silk blouse; a fountain pen with red ink and an envelope sealed with wax. No text, no card frame, no logo, no watermark.
```

### Benny Setiadi, CPA — "Lima Kali Mengapa" · `benny` · S · Unique

Akuntan Publik, spesialis audit forensik · Pernah membongkar faktur fiktif ratusan miliar; selalu bertanya "mengapa" lima kali.

| | |
|---|---|
| Rambut | grey slicked-back hair |
| Wajah | intense stare, one eyebrow raised in suspicion |
| Busana | cognac-brown three-piece suit, emerald-green tie, a pocket-watch chain on the vest |
| Benda khas | a large magnifying glass and an invoice with one line circled in red |
| Ciri ikonik | a small gold question-mark tie bar |
| Pose | peering through the magnifying glass at the circled invoice |
| Palet | cognac brown, emerald green, gold (#704214, #27ae60, #e8b04a) |
| Latar potret | magenta polos |
| Watak | Analitis |
| Benda di tangan | the magnifying glass |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the magnifying glass as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the magnifying glass held steadily in the other hand, calm, direct gaze |
| `shock.png` | caught off guard: eyes widened in a still face, a slight lean back, the magnifying glass lowered, one hand frozen mid-motion |
| `angry.png` | cold irritation: eyes narrowed, mouth a tight line, one hand pinching the bridge of the nose, the magnifying glass held stiffly |
| `sad.png` | quiet disappointment: looking down at the magnifying glass, shoulders dropped, a small sigh |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Benny Setiadi, CPA, an Indonesian man in his mid 50s, Akuntan Publik, spesialis audit forensik.
Hair: grey slicked-back hair.
Face: fair skin, dark brown eyes, intense stare, one eyebrow raised in suspicion.
Outfit: cognac-brown three-piece suit, emerald-green tie, a pocket-watch chain on the vest.
Signature item: a large magnifying glass and an invoice with one line circled in red. Iconic detail: a small gold question-mark tie bar.
Color palette: cognac brown, emerald green, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Benny Setiadi, CPA, an Indonesian man in his mid 50s, Akuntan Publik, spesialis audit forensik.
Hair: grey slicked-back hair.
Face: fair skin, dark brown eyes, intense stare, one eyebrow raised in suspicion.
Outfit: cognac-brown three-piece suit, emerald-green tie, a pocket-watch chain on the vest.
Signature item: a large magnifying glass and an invoice with one line circled in red. Iconic detail: a small gold question-mark tie bar.
Color palette: cognac brown, emerald green, gold.
Pose: peering through the magnifying glass at the circled invoice.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — peering through the magnifying glass at the circled invoice. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and ruby red, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: grey slicked-back hair; cognac-brown three-piece suit, emerald-green tie, a pocket-watch chain on the vest; a large magnifying glass and an invoice with one line circled in red. No text, no card frame, no logo, no watermark.
```

### Margaret Sihombing, CPA — "Dewan Standar" · `margaret` · S · Unique

Mantan partner Big Four, anggota dewan standar audit · Tiga puluh tahun di firma global; kini membina KAP lokal agar naik kelas.

| | |
|---|---|
| Rambut | black hair in a high sleek ponytail with a single silver streak |
| Wajah | cat-eye glasses, poised knowing smile |
| Busana | midnight slate-blue tailored pantsuit with a longline blazer, gold silk shell top, pearl earrings |
| Benda khas | a thick audit standards book with gold-edged pages |
| Ciri ikonik | a gold brooch shaped like a check mark |
| Pose | holding the book against her chest with one hand, the other adjusting her glasses |
| Palet | navy, gold, white (#24323f, #e8b04a, #f8fafc) |
| Latar potret | green polos |
| Watak | Elegan |
| Benda di tangan | the book |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a graceful, radiant smile, head tilted softly, fingertips lightly touching the cheek, the book held delicately in the other hand |
| `talk.png` | speaking with refined, flowing gestures: one hand extended palm-up with a gently curved wrist, shoulders turned slightly, the book held close |
| `shock.png` | elegant surprise: fingertips raised to the lips, eyes wide, shoulders lifted slightly, leaning back a little |
| `angry.png` | icy, composed displeasure: chin raised, eyes narrowed and looking down at the viewer, arms folded with the book held against the chest |
| `sad.png` | wistful sadness: gaze lowered to the side, one hand resting over the heart, shoulders softened |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Margaret Sihombing, CPA, an Indonesian woman in her late 50s, Mantan partner Big Four, anggota dewan standar audit.
Hair: black hair in a high sleek ponytail with a single silver streak.
Face: light brown skin, dark brown eyes, cat-eye glasses, poised knowing smile.
Outfit: midnight slate-blue tailored pantsuit with a longline blazer, gold silk shell top, pearl earrings.
Signature item: a thick audit standards book with gold-edged pages. Iconic detail: a gold brooch shaped like a check mark.
Color palette: navy, gold, white.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Margaret Sihombing, CPA, an Indonesian woman in her late 50s, Mantan partner Big Four, anggota dewan standar audit.
Hair: black hair in a high sleek ponytail with a single silver streak.
Face: light brown skin, dark brown eyes, cat-eye glasses, poised knowing smile.
Outfit: midnight slate-blue tailored pantsuit with a longline blazer, gold silk shell top, pearl earrings.
Signature item: a thick audit standards book with gold-edged pages. Iconic detail: a gold brooch shaped like a check mark.
Color palette: navy, gold, white.
Pose: holding the book against her chest with one hand, the other adjusting her glasses.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the book against her chest with one hand, the other adjusting her glasses. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and ruby red, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: black hair in a high sleek ponytail with a single silver streak; midnight slate-blue tailored pantsuit with a longline blazer, gold silk shell top, pearl earrings; a thick audit standards book with gold-edged pages. No text, no card frame, no logo, no watermark.
```

### Dr. Halim Sudarsono, CPA — "Begawan Audit" · `halim` · SS · Legendary

Begawan audit Indonesia · Menulis buku audit yang dipakai tiga generasi; konon tak pernah salah menilai orang.

| | |
|---|---|
| Rambut | white hair swept back with spiky ends |
| Wajah | round spectacles, kind but piercing eyes, neat white moustache |
| Busana | dark navy three-piece suit with a burgundy vest and a gold tie, a long camel overcoat over the shoulders |
| Benda khas | his own thick audit textbook with a worn leather cover and a fountain pen |
| Ciri ikonik | a gold bookmark ribbon hanging from the book |
| Pose | holding the open book, fountain pen poised as if signing it for a student |
| Palet | navy, burgundy, gold (#1f2a44, #6b2737, #e8b04a) |
| Latar potret | green polos |
| Watak | Berwibawa |
| Benda di tangan | the fountain pen |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a dignified, approving smile with a slight nod; shoulders relaxed, one hand opening at chest height in a gracious gesture while the other rests on the fountain pen |
| `talk.png` | speaking with quiet authority: one hand raised at chest height with the index finger lifted as if stating a ruling, the fountain pen held steadily in the other hand, a slight forward lean |
| `shock.png` | restrained surprise: eyebrows raised, eyes widened, head drawn back slightly, one hand pausing in mid-air near the chest, the fountain pen held still |
| `angry.png` | cold, stern displeasure: brows drawn together, jaw set, eyes narrowed, chin lowered, shoulders squared, the fountain pen gripped firmly against the body |
| `sad.png` | quiet, heavy disappointment: eyes lowered, a slow exhale, shoulders slightly lowered, two fingers pressed to the temple |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Dr. Halim Sudarsono, CPA, an Indonesian man in his late 60s, Begawan audit Indonesia.
Hair: white hair swept back with spiky ends.
Face: warm light-brown skin, dark brown eyes, round spectacles, kind but piercing eyes, neat white moustache.
Outfit: dark navy three-piece suit with a burgundy vest and a gold tie, a long camel overcoat over the shoulders.
Signature item: his own thick audit textbook with a worn leather cover and a fountain pen. Iconic detail: a gold bookmark ribbon hanging from the book.
Color palette: navy, burgundy, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Dr. Halim Sudarsono, CPA, an Indonesian man in his late 60s, Begawan audit Indonesia.
Hair: white hair swept back with spiky ends.
Face: warm light-brown skin, dark brown eyes, round spectacles, kind but piercing eyes, neat white moustache.
Outfit: dark navy three-piece suit with a burgundy vest and a gold tie, a long camel overcoat over the shoulders.
Signature item: his own thick audit textbook with a worn leather cover and a fountain pen. Iconic detail: a gold bookmark ribbon hanging from the book.
Color palette: navy, burgundy, gold.
Pose: holding the open book, fountain pen poised as if signing it for a student.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the open book, fountain pen poised as if signing it for a student. Background: a striking graphic composition of large gold-foil shapes, bold amber orange and navy blocks, stylized light rays drawn as graphic shapes, halftone and ink splashes; dramatic low camera angle, cinematic rim light, star presence like an editorial fashion shoot. Same face, hair, outfit and signature item as described: white hair swept back with spiky ends; dark navy three-piece suit with a burgundy vest and a gold tie, a long camel overcoat over the shoulders; his own thick audit textbook with a worn leather cover and a fountain pen. No text, no card frame, no logo, no watermark.
```

### Agus Firmansyah — "Pengukur Seribu Bidang" · `agus` · C · Common

Surveyor properti lapangan · Surveyor yang hafal harga tanah tiap gang.

| | |
|---|---|
| Rambut | short black hair with grey streaks |
| Wajah | sun-tanned weathered face, friendly squint |
| Busana | khaki field shirt with rolled sleeves under an orange reflective survey vest, a small towel around the neck |
| Benda khas | a long yellow measuring tape and an old handheld GPS |
| Ciri ikonik | reflective vest |
| Pose | pulling the measuring tape out |
| Palet | khaki, coral, warm grey (#c8b27a, #f97316, #4b5563) |
| Latar potret | green polos |
| Watak | Santai |
| Benda di tangan | the measuring tape |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | an easygoing grin, eyes half-closed in amusement, one hand scratching the back of the head, the measuring tape dangling loosely from the other |
| `talk.png` | chatting casually: a lazy shrug with one hand out, head tilted, the measuring tape held loosely in the other hand |
| `shock.png` | jaw dropped in disbelief, eyebrows high, both hands raised loosely, the measuring tape slipping |
| `angry.png` | grumpy: arms crossed, a sideways glare, lips pressed together, weight shifted to one side |
| `sad.png` | deflated: head hanging, shoulders slumped forward, a tired sigh, the measuring tape dangling |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Agus Firmansyah, an Indonesian man in his mid 40s, Surveyor properti lapangan.
Hair: short black hair with grey streaks.
Face: warm light-brown skin, dark brown eyes, sun-tanned weathered face, friendly squint.
Outfit: khaki field shirt with rolled sleeves under an orange reflective survey vest, a small towel around the neck.
Signature item: a long yellow measuring tape and an old handheld GPS. Iconic detail: reflective vest.
Color palette: khaki, coral, warm grey.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Agus Firmansyah, an Indonesian man in his mid 40s, Surveyor properti lapangan.
Hair: short black hair with grey streaks.
Face: warm light-brown skin, dark brown eyes, sun-tanned weathered face, friendly squint.
Outfit: khaki field shirt with rolled sleeves under an orange reflective survey vest, a small towel around the neck.
Signature item: a long yellow measuring tape and an old handheld GPS. Iconic detail: reflective vest.
Color palette: khaki, coral, warm grey.
Pose: pulling the measuring tape out.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — pulling the measuring tape out. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: short black hair with grey streaks; khaki field shirt with rolled sleeves under an orange reflective survey vest, a small towel around the neck; a long yellow measuring tape and an old handheld GPS. No text, no card frame, no logo, no watermark.
```

### Intan Permatasari — "Penimbang Tiga Pembanding" · `intan` · B · Uncommon

Penilai properti residensial · Selalu membandingkan minimal tiga data pasar.

| | |
|---|---|
| Rambut | dark plum-brown chin-length bob |
| Wajah | thoughtful smile |
| Busana | chocolate-brown blazer over a sea-green blouse |
| Benda khas | three tiny house models balanced on her open palm |
| Ciri ikonik | three-house earrings |
| Pose | weighing the three tiny houses on her palm |
| Palet | chocolate brown, sea green, pale gold (#5b3a29, #16a085, #f5d0a9) |
| Latar potret | blue polos |
| Watak | Analitis |
| Benda di tangan | the three tiny house models |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the three tiny house models as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the three tiny house models held steadily in the other hand, calm, direct gaze |
| `shock.png` | caught off guard: eyes widened in a still face, a slight lean back, the three tiny house models lowered, one hand frozen mid-motion |
| `angry.png` | cold irritation: eyes narrowed, mouth a tight line, one hand pinching the bridge of the nose, the three tiny house models held stiffly |
| `sad.png` | quiet disappointment: looking down at the three tiny house models, shoulders dropped, a small sigh |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Intan Permatasari, an Indonesian woman in her late 20s, Penilai properti residensial.
Hair: dark plum-brown chin-length bob.
Face: warm tan skin, dark brown eyes, thoughtful smile.
Outfit: chocolate-brown blazer over a sea-green blouse.
Signature item: three tiny house models balanced on her open palm. Iconic detail: three-house earrings.
Color palette: chocolate brown, sea green, pale gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Intan Permatasari, an Indonesian woman in her late 20s, Penilai properti residensial.
Hair: dark plum-brown chin-length bob.
Face: warm tan skin, dark brown eyes, thoughtful smile.
Outfit: chocolate-brown blazer over a sea-green blouse.
Signature item: three tiny house models balanced on her open palm. Iconic detail: three-house earrings.
Color palette: chocolate brown, sea green, pale gold.
Pose: weighing the three tiny houses on her palm.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat blue color (#0000FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — weighing the three tiny houses on her palm. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: dark plum-brown chin-length bob; chocolate-brown blazer over a sea-green blouse; three tiny house models balanced on her open palm. No text, no card frame, no logo, no watermark.
```

### Teddy Kurniawan, MAPPI — "Penakar Arus Kas" · `teddy` · A · Rare

Penilai Publik, spesialis properti komersial · Penilai mal dan hotel; selalu bertanya berapa arus kasnya.

| | |
|---|---|
| Rambut | dark brown side-parted hair |
| Wajah | thin rectangular glasses, measured smile |
| Busana | cognac-brown three-piece suit with a royal-blue waistcoat and a silver tie |
| Benda khas | an architectural scale model of a glass skyscraper |
| Ciri ikonik | silver tie |
| Pose | holding the glass skyscraper at eye level |
| Palet | cognac brown, royal blue, silver grey (#704214, #1e3a8a, #95a5a6) |
| Latar potret | green polos |
| Watak | Analitis |
| Benda di tangan | the glass skyscraper model |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the glass skyscraper model as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the glass skyscraper model held steadily in the other hand, calm, direct gaze |
| `shock.png` | caught off guard: eyes widened in a still face, a slight lean back, the glass skyscraper model lowered, one hand frozen mid-motion |
| `angry.png` | cold irritation: eyes narrowed, mouth a tight line, one hand pinching the bridge of the nose, the glass skyscraper model held stiffly |
| `sad.png` | quiet disappointment: looking down at the glass skyscraper model, shoulders dropped, a small sigh |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Teddy Kurniawan, MAPPI, an Indonesian man in his early 40s, Penilai Publik, spesialis properti komersial.
Hair: dark brown side-parted hair.
Face: warm tan skin, dark brown eyes, thin rectangular glasses, measured smile.
Outfit: cognac-brown three-piece suit with a royal-blue waistcoat and a silver tie.
Signature item: an architectural scale model of a glass skyscraper. Iconic detail: silver tie.
Color palette: cognac brown, royal blue, silver grey.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Teddy Kurniawan, MAPPI, an Indonesian man in his early 40s, Penilai Publik, spesialis properti komersial.
Hair: dark brown side-parted hair.
Face: warm tan skin, dark brown eyes, thin rectangular glasses, measured smile.
Outfit: cognac-brown three-piece suit with a royal-blue waistcoat and a silver tie.
Signature item: an architectural scale model of a glass skyscraper. Iconic detail: silver tie.
Color palette: cognac brown, royal blue, silver grey.
Pose: holding the glass skyscraper at eye level.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the glass skyscraper at eye level. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: dark brown side-parted hair; cognac-brown three-piece suit with a royal-blue waistcoat and a silver tie; an architectural scale model of a glass skyscraper. No text, no card frame, no logo, no watermark.
```

### Nurul Hidayah — "Penilai Tak Berwujud" · `nurul` · A · Epic

Penilai bisnis & aset tak berwujud · Menilai merek, paten, dan perusahaan rintisan; spreadsheet-nya punya 40 tab.

| | |
|---|---|
| Rambut | black chin-length bob with straight bangs |
| Wajah | bright curious eyes, thoughtful pursed smile |
| Busana | deep forest-teal blazer over a cream turtleneck, high-waisted plaid trousers in teal and red |
| Benda khas | a laptop covered in startup stickers and a small glass trophy shaped like a lightbulb |
| Ciri ikonik | a red enamel pin shaped like a tiny lightbulb |
| Pose | holding the lightbulb trophy up to the light as if appraising it |
| Palet | forest green, cream, crimson (#2f5d50, #f5f0e1, #e74c3c) |
| Latar potret | magenta polos |
| Watak | Ceria |
| Benda di tangan | the lightbulb trophy |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the lightbulb trophy lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the lightbulb trophy waved for emphasis, eyebrows lively |
| `shock.png` | comically startled: eyes huge, mouth open in a round O, both hands flung up near the face, shoulders jumping up, the lightbulb trophy nearly slipping |
| `angry.png` | pouting and huffy: cheeks puffed, fists clenched at the sides, leaning forward with a fierce little scowl |
| `sad.png` | crestfallen: lower lip trembling, eyes teary, shoulders slumped, the lightbulb trophy hugged to the chest |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Nurul Hidayah, an Indonesian woman in her early 30s, Penilai bisnis & aset tak berwujud.
Hair: black chin-length bob with straight bangs.
Face: brown skin, dark brown eyes, bright curious eyes, thoughtful pursed smile.
Outfit: deep forest-teal blazer over a cream turtleneck, high-waisted plaid trousers in teal and red.
Signature item: a laptop covered in startup stickers and a small glass trophy shaped like a lightbulb. Iconic detail: a red enamel pin shaped like a tiny lightbulb.
Color palette: forest green, cream, crimson.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Nurul Hidayah, an Indonesian woman in her early 30s, Penilai bisnis & aset tak berwujud.
Hair: black chin-length bob with straight bangs.
Face: brown skin, dark brown eyes, bright curious eyes, thoughtful pursed smile.
Outfit: deep forest-teal blazer over a cream turtleneck, high-waisted plaid trousers in teal and red.
Signature item: a laptop covered in startup stickers and a small glass trophy shaped like a lightbulb. Iconic detail: a red enamel pin shaped like a tiny lightbulb.
Color palette: forest green, cream, crimson.
Pose: holding the lightbulb trophy up to the light as if appraising it.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the lightbulb trophy up to the light as if appraising it. Background: sharp diagonal cut-paper shapes in deep navy, amethyst violet and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: black chin-length bob with straight bangs; deep forest-teal blazer over a cream turtleneck, high-waisted plaid trousers in teal and red; a laptop covered in startup stickers and a small glass trophy shaped like a lightbulb. No text, no card frame, no logo, no watermark.
```

### Surya Atmaja, MAPPI — "Penakar Tambang" · `surya` · S · Unique

Penilai Publik senior, ahli objek PBB sektor tambang · Menilai tambang dan perkebunan di pelosok negeri; rumus NJOP tambang ada di kepalanya.

| | |
|---|---|
| Rambut | black hair slicked back, slightly windswept |
| Wajah | sun-weathered smile lines, steady gaze |
| Busana | khaki field jacket with many pockets over a white shirt and a sand-colored tie, rugged trousers and leather boots |
| Benda khas | a surveyor measuring wheel and a rolled map tube |
| Ciri ikonik | a small gold compass pin |
| Pose | one hand on the measuring wheel, the map tube over his shoulder |
| Palet | khaki, white, bronze (#c8b27a, #f8fafc, #8a6d3b) |
| Latar potret | green polos |
| Watak | Enerjik |
| Benda di tangan | the map tube |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a bold, toothy grin, a strong thumbs-up thrust toward the viewer, the map tube in the other hand |
| `talk.png` | talking energetically: pounding a fist into the open palm, leaning forward with enthusiasm |
| `shock.png` | eyes wide, body recoiling as if dodging, both hands raised in a guard |
| `angry.png` | fired up: fists raised, an intense glare, teeth gritted, shoulders hunched forward |
| `sad.png` | rubbing the back of the neck, eyes downcast, broad shoulders sagging |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Surya Atmaja, MAPPI, an Indonesian man in his mid 50s, Penilai Publik senior, ahli objek PBB sektor tambang.
Hair: black hair slicked back, slightly windswept.
Face: fair skin, dark brown eyes, sun-weathered smile lines, steady gaze.
Outfit: khaki field jacket with many pockets over a white shirt and a sand-colored tie, rugged trousers and leather boots.
Signature item: a surveyor measuring wheel and a rolled map tube. Iconic detail: a small gold compass pin.
Color palette: khaki, white, bronze.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Surya Atmaja, MAPPI, an Indonesian man in his mid 50s, Penilai Publik senior, ahli objek PBB sektor tambang.
Hair: black hair slicked back, slightly windswept.
Face: fair skin, dark brown eyes, sun-weathered smile lines, steady gaze.
Outfit: khaki field jacket with many pockets over a white shirt and a sand-colored tie, rugged trousers and leather boots.
Signature item: a surveyor measuring wheel and a rolled map tube. Iconic detail: a small gold compass pin.
Color palette: khaki, white, bronze.
Pose: one hand on the measuring wheel, the map tube over his shoulder.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — one hand on the measuring wheel, the map tube over his shoulder. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and ruby red, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: black hair slicked back, slightly windswept; khaki field jacket with many pockets over a white shirt and a sand-colored tie, rugged trousers and leather boots; a surveyor measuring wheel and a rolled map tube. No text, no card frame, no logo, no watermark.
```

### Ratu Anindita — "Ibu Penilaian" · `ratu` · SS · Legendary

Begawan penilai, perumus standar penilaian · Perumus standar penilaian; setiap kata dalam standar pernah melewati mejanya.

| | |
|---|---|
| Rambut | long black hair with silver strands in a graceful low twist |
| Wajah | regal, calm expression |
| Busana | teal-and-gold batik kebaya-style jacket over a cream silk blouse and a long songket-patterned skirt, a gold selendang over one shoulder |
| Benda khas | a jeweler's loupe and a slim gold-bound standards booklet |
| Ciri ikonik | a gold brooch shaped like a balance with a gem |
| Pose | examining something through the loupe, the booklet in her other hand |
| Palet | teal, gold, cream (#0f766e, #e8b04a, #f5f0e1) |
| Latar potret | magenta polos |
| Watak | Berwibawa |
| Benda di tangan | the loupe |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a dignified, approving smile with a slight nod; shoulders relaxed, one hand opening at chest height in a gracious gesture while the other rests on the loupe |
| `talk.png` | speaking with quiet authority: one hand raised at chest height with the index finger lifted as if stating a ruling, the loupe held steadily in the other hand, a slight forward lean |
| `shock.png` | restrained surprise: eyebrows raised, eyes widened, head drawn back slightly, one hand pausing in mid-air near the chest, the loupe held still |
| `angry.png` | cold, stern displeasure: brows drawn together, jaw set, eyes narrowed, chin lowered, shoulders squared, the loupe gripped firmly against the body |
| `sad.png` | quiet, heavy disappointment: eyes lowered, a slow exhale, shoulders slightly lowered, two fingers pressed to the temple |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Ratu Anindita, an Indonesian woman in her early 60s, Begawan penilai, perumus standar penilaian.
Hair: long black hair with silver strands in a graceful low twist.
Face: warm light-brown skin, dark brown eyes, regal, calm expression.
Outfit: teal-and-gold batik kebaya-style jacket over a cream silk blouse and a long songket-patterned skirt, a gold selendang over one shoulder.
Signature item: a jeweler's loupe and a slim gold-bound standards booklet. Iconic detail: a gold brooch shaped like a balance with a gem.
Color palette: teal, gold, cream.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Ratu Anindita, an Indonesian woman in her early 60s, Begawan penilai, perumus standar penilaian.
Hair: long black hair with silver strands in a graceful low twist.
Face: warm light-brown skin, dark brown eyes, regal, calm expression.
Outfit: teal-and-gold batik kebaya-style jacket over a cream silk blouse and a long songket-patterned skirt, a gold selendang over one shoulder.
Signature item: a jeweler's loupe and a slim gold-bound standards booklet. Iconic detail: a gold brooch shaped like a balance with a gem.
Color palette: teal, gold, cream.
Pose: examining something through the loupe, the booklet in her other hand.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — examining something through the loupe, the booklet in her other hand. Background: a striking graphic composition of large gold-foil shapes, bold amber orange and navy blocks, stylized light rays drawn as graphic shapes, halftone and ink splashes; dramatic low camera angle, cinematic rim light, star presence like an editorial fashion shoot. Same face, hair, outfit and signature item as described: long black hair with silver strands in a graceful low twist; teal-and-gold batik kebaya-style jacket over a cream silk blouse and a long songket-patterned skirt, a gold selendang over one shoulder; a jeweler's loupe and a slim gold-bound standards booklet. No text, no card frame, no logo, no watermark.
```

### Joko Susilo — "Penjaga Dokumen Pelabuhan" · `joko` · C · Common

Staf dokumen PIB di pelabuhan · Mengetik dokumen impor sejak era kertas karbon.

| | |
|---|---|
| Rambut | short black hair |
| Wajah | patient kind eyes, a pen tucked behind his ear |
| Busana | light-blue short-sleeve work shirt with plain epaulettes and navy trousers, no logos |
| Benda khas | a stack of carbon-copy forms and a thick tariff-code book full of tabs |
| Ciri ikonik | a small anchor pin |
| Pose | holding the code book open |
| Palet | mint, navy, cream (#93c5fd, #1f2a44, #e5e7eb) |
| Latar potret | green polos |
| Watak | Ramah |
| Benda di tangan | the code book |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a warm, welcoming smile, head tilted, one hand raised in a friendly wave, the code book held comfortably in the other |
| `talk.png` | talking kindly as if giving advice: one hand open with the palm up, leaning slightly toward the viewer, the code book in the other hand, encouraging eyes |
| `shock.png` | worried surprise: one hand pressed to the cheek, eyebrows up, mouth open, leaning back a bit |
| `angry.png` | scolding but caring: one hand on the hip, the other wagging a finger, brows furrowed in a stern, disapproving frown |
| `sad.png` | sympathetic sadness: eyebrows tilted up in concern, one hand over the chest, shoulders lowered, looking down softly |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Joko Susilo, an Indonesian man in his around 50, Staf dokumen PIB di pelabuhan.
Hair: short black hair.
Face: warm light-brown skin, dark brown eyes, patient kind eyes, a pen tucked behind his ear.
Outfit: light-blue short-sleeve work shirt with plain epaulettes and navy trousers, no logos.
Signature item: a stack of carbon-copy forms and a thick tariff-code book full of tabs. Iconic detail: a small anchor pin.
Color palette: mint, navy, cream.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Joko Susilo, an Indonesian man in his around 50, Staf dokumen PIB di pelabuhan.
Hair: short black hair.
Face: warm light-brown skin, dark brown eyes, patient kind eyes, a pen tucked behind his ear.
Outfit: light-blue short-sleeve work shirt with plain epaulettes and navy trousers, no logos.
Signature item: a stack of carbon-copy forms and a thick tariff-code book full of tabs. Iconic detail: a small anchor pin.
Color palette: mint, navy, cream.
Pose: holding the code book open.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the code book open. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: short black hair; light-blue short-sleeve work shirt with plain epaulettes and navy trousers, no logos; a stack of carbon-copy forms and a thick tariff-code book full of tabs. No text, no card frame, no logo, no watermark.
```

### Putri Ayu — "Duta Ekspor UMKM" · `putri` · C · Common

Staf ekspor-impor UMKM · Membantu perajin mengekspor pertama kali; optimismenya menular.

| | |
|---|---|
| Rambut | long black hair with a woven rattan hairband |
| Wajah | beaming smile |
| Busana | coral-and-cream batik mega mendung blouse under a cropped denim jacket |
| Benda khas | a small rattan handicraft box with a shipping label |
| Ciri ikonik | batik mega mendung clouds |
| Pose | proudly presenting the box |
| Palet | coral, royal blue, pale gold (#f97316, #1e40af, #fde68a) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | the export box |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the export box lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the export box waved for emphasis, eyebrows lively |
| `shock.png` | comically startled: eyes huge, mouth open in a round O, both hands flung up near the face, shoulders jumping up, the export box nearly slipping |
| `angry.png` | pouting and huffy: cheeks puffed, fists clenched at the sides, leaning forward with a fierce little scowl |
| `sad.png` | crestfallen: lower lip trembling, eyes teary, shoulders slumped, the export box hugged to the chest |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Putri Ayu, an Indonesian woman in her early 20s, Staf ekspor-impor UMKM.
Hair: long black hair with a woven rattan hairband.
Face: warm light-brown skin, dark brown eyes, beaming smile.
Outfit: coral-and-cream batik mega mendung blouse under a cropped denim jacket.
Signature item: a small rattan handicraft box with a shipping label. Iconic detail: batik mega mendung clouds.
Color palette: coral, royal blue, pale gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Putri Ayu, an Indonesian woman in her early 20s, Staf ekspor-impor UMKM.
Hair: long black hair with a woven rattan hairband.
Face: warm light-brown skin, dark brown eyes, beaming smile.
Outfit: coral-and-cream batik mega mendung blouse under a cropped denim jacket.
Signature item: a small rattan handicraft box with a shipping label. Iconic detail: batik mega mendung clouds.
Color palette: coral, royal blue, pale gold.
Pose: proudly presenting the box.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — proudly presenting the box. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: long black hair with a woven rattan hairband; coral-and-cream batik mega mendung blouse under a cropped denim jacket; a small rattan handicraft box with a shipping label. No text, no card frame, no logo, no watermark.
```

### Lia Marlina — "Pembaca Kode HS" · `lia` · B · Uncommon

Ahli Kepabeanan, spesialis klasifikasi HS & tarif · Bisa menebak kode HS hanya dari foto barang.

| | |
|---|---|
| Rambut | chestnut bob with one side tucked behind the ear |
| Wajah | focused squint |
| Busana | steel-blue blazer with red piping and a red scarf tie |
| Benda khas | a jeweler's loupe and a ring of tariff-code tags |
| Ciri ikonik | red piping |
| Pose | examining a tag through the loupe |
| Palet | steel blue, crimson, white (#3f6e8c, #e74c3c, #f5f5f4) |
| Latar potret | green polos |
| Watak | Analitis |
| Benda di tangan | the loupe |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the loupe as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the loupe held steadily in the other hand, calm, direct gaze |
| `shock.png` | caught off guard: eyes widened in a still face, a slight lean back, the loupe lowered, one hand frozen mid-motion |
| `angry.png` | cold irritation: eyes narrowed, mouth a tight line, one hand pinching the bridge of the nose, the loupe held stiffly |
| `sad.png` | quiet disappointment: looking down at the loupe, shoulders dropped, a small sigh |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Lia Marlina, an Indonesian woman in her around 30, Ahli Kepabeanan, spesialis klasifikasi HS & tarif.
Hair: chestnut bob with one side tucked behind the ear.
Face: brown skin, dark brown eyes, focused squint.
Outfit: steel-blue blazer with red piping and a red scarf tie.
Signature item: a jeweler's loupe and a ring of tariff-code tags. Iconic detail: red piping.
Color palette: steel blue, crimson, white.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Lia Marlina, an Indonesian woman in her around 30, Ahli Kepabeanan, spesialis klasifikasi HS & tarif.
Hair: chestnut bob with one side tucked behind the ear.
Face: brown skin, dark brown eyes, focused squint.
Outfit: steel-blue blazer with red piping and a red scarf tie.
Signature item: a jeweler's loupe and a ring of tariff-code tags. Iconic detail: red piping.
Color palette: steel blue, crimson, white.
Pose: examining a tag through the loupe.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — examining a tag through the loupe. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: chestnut bob with one side tucked behind the ear; steel-blue blazer with red piping and a red scarf tie; a jeweler's loupe and a ring of tariff-code tags. No text, no card frame, no logo, no watermark.
```

### Rudi Siregar — "Penguasa Kawasan Bebas" · `rudi` · A · Rare

Pengusaha forwarder & PPJK di kawasan bebas · Bolak-balik Batam–Jakarta tiap pekan.

| | |
|---|---|
| Rambut | dark plum-black slicked-back hair |
| Wajah | confident grin |
| Busana | slate-blue suit with a rust-red waistcoat and red tie, a Batak ulos-patterned scarf over the shoulders |
| Benda khas | a brass ship compass and a ring of keys with a ferry ticket |
| Ciri ikonik | ulos textile scarf |
| Pose | compass open on his palm |
| Palet | slate blue, rust, crimson (#2d3b55, #7c2d12, #b91c1c) |
| Latar potret | green polos |
| Watak | Santai |
| Benda di tangan | the compass |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | an easygoing grin, eyes half-closed in amusement, one hand scratching the back of the head, the compass dangling loosely from the other |
| `talk.png` | chatting casually: a lazy shrug with one hand out, head tilted, the compass held loosely in the other hand |
| `shock.png` | jaw dropped in disbelief, eyebrows high, both hands raised loosely, the compass slipping |
| `angry.png` | grumpy: arms crossed, a sideways glare, lips pressed together, weight shifted to one side |
| `sad.png` | deflated: head hanging, shoulders slumped forward, a tired sigh, the compass dangling |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Rudi Siregar, an Indonesian man in his early 40s, Pengusaha forwarder & PPJK di kawasan bebas.
Hair: dark plum-black slicked-back hair.
Face: warm tan skin, dark brown eyes, confident grin.
Outfit: slate-blue suit with a rust-red waistcoat and red tie, a Batak ulos-patterned scarf over the shoulders.
Signature item: a brass ship compass and a ring of keys with a ferry ticket. Iconic detail: ulos textile scarf.
Color palette: slate blue, rust, crimson.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Rudi Siregar, an Indonesian man in his early 40s, Pengusaha forwarder & PPJK di kawasan bebas.
Hair: dark plum-black slicked-back hair.
Face: warm tan skin, dark brown eyes, confident grin.
Outfit: slate-blue suit with a rust-red waistcoat and red tie, a Batak ulos-patterned scarf over the shoulders.
Signature item: a brass ship compass and a ring of keys with a ferry ticket. Iconic detail: ulos textile scarf.
Color palette: slate blue, rust, crimson.
Pose: compass open on his palm.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — compass open on his palm. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: dark plum-black slicked-back hair; slate-blue suit with a rust-red waistcoat and red tie, a Batak ulos-patterned scarf over the shoulders; a brass ship compass and a ring of keys with a ferry ticket. No text, no card frame, no logo, no watermark.
```

### Hamid Al-Katiri — "Penjaga Pelabuhan" · `hamid` · S · Epic

Mantan pejabat Bea Cukai, ahli audit kepabeanan · Tiga dekade di bea cukai; kini membantu importir patuh sebelum auditor datang.

| | |
|---|---|
| Rambut | short dark spiky hair with grey at the temples |
| Wajah | rectangular glasses, firm jaw, neatly trimmed moustache |
| Busana | grey suit with an open high-visibility safety vest over it, emerald-green tie |
| Benda khas | a clipboard with a customs declaration and a hard hat under one arm |
| Ciri ikonik | a small gold anchor pin on the lapel |
| Pose | pointing his pen at one line on the clipboard, hard hat under his arm |
| Palet | dark slate, emerald green, warm yellow (#4a4a4a, #27ae60, #facc15) |
| Latar potret | magenta polos |
| Watak | Tegas |
| Benda di tangan | the clipboard |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a confident, triumphant smile, chin up, one fist clenched in a small victory gesture, the clipboard raised in the other hand |
| `talk.png` | arguing a point forcefully: leaning forward, pointing straight at the viewer, the clipboard gripped firmly in the other hand |
| `shock.png` | sharp surprise: eyes snapping wide, head jerking back, one hand thrust out with the palm open |
| `angry.png` | fierce anger: brows deeply furrowed, teeth clenched, one fist tight, leaning forward aggressively, the clipboard gripped hard |
| `sad.png` | frustrated defeat: biting the lip, eyes turned away, one hand clenched at the side, shoulders tense |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Hamid Al-Katiri, an Indonesian man in his late 50s, Mantan pejabat Bea Cukai, ahli audit kepabeanan.
Hair: short dark spiky hair with grey at the temples.
Face: light brown skin, dark brown eyes, rectangular glasses, firm jaw, neatly trimmed moustache.
Outfit: grey suit with an open high-visibility safety vest over it, emerald-green tie.
Signature item: a clipboard with a customs declaration and a hard hat under one arm. Iconic detail: a small gold anchor pin on the lapel.
Color palette: dark slate, emerald green, warm yellow.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Hamid Al-Katiri, an Indonesian man in his late 50s, Mantan pejabat Bea Cukai, ahli audit kepabeanan.
Hair: short dark spiky hair with grey at the temples.
Face: light brown skin, dark brown eyes, rectangular glasses, firm jaw, neatly trimmed moustache.
Outfit: grey suit with an open high-visibility safety vest over it, emerald-green tie.
Signature item: a clipboard with a customs declaration and a hard hat under one arm. Iconic detail: a small gold anchor pin on the lapel.
Color palette: dark slate, emerald green, warm yellow.
Pose: pointing his pen at one line on the clipboard, hard hat under his arm.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — pointing his pen at one line on the clipboard, hard hat under his arm. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: short dark spiky hair with grey at the temples; grey suit with an open high-visibility safety vest over it, emerald-green tie; a clipboard with a customs declaration and a hard hat under one arm. No text, no card frame, no logo, no watermark.
```

### Dirga Samudra — "Raja Pelabuhan" · `dirga` · SS · Legendary

Raja logistik & kawasan berikat · Armada kapal, gudang berikat, dan pelabuhan di tiga negara; jarang tampil di depan publik.

| | |
|---|---|
| Rambut | black spiky hair swept back and a short full beard |
| Wajah | commanding gaze, faint smile |
| Busana | deep navy double-breasted captain-style coat with gold buttons over a black turtleneck, dark trousers |
| Benda khas | a brass telescope and a ring of heavy warehouse keys |
| Ciri ikonik | gold ship-wheel cufflinks |
| Pose | holding the closed telescope like a baton, the keys hanging from the other hand |
| Palet | navy, black, gold (#1f2a44, #151515, #e8b04a) |
| Latar potret | green polos |
| Watak | Berwibawa |
| Benda di tangan | the closed telescope |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a dignified, approving smile with a slight nod; shoulders relaxed, one hand opening at chest height in a gracious gesture while the other rests on the closed telescope |
| `talk.png` | speaking with quiet authority: one hand raised at chest height with the index finger lifted as if stating a ruling, the closed telescope held steadily in the other hand, a slight forward lean |
| `shock.png` | restrained surprise: eyebrows raised, eyes widened, head drawn back slightly, one hand pausing in mid-air near the chest, the closed telescope held still |
| `angry.png` | cold, stern displeasure: brows drawn together, jaw set, eyes narrowed, chin lowered, shoulders squared, the closed telescope gripped firmly against the body |
| `sad.png` | quiet, heavy disappointment: eyes lowered, a slow exhale, shoulders slightly lowered, two fingers pressed to the temple |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Dirga Samudra, an Indonesian man in his mid 50s, Raja logistik & kawasan berikat.
Hair: black spiky hair swept back and a short full beard.
Face: warm light-brown skin, dark brown eyes, commanding gaze, faint smile.
Outfit: deep navy double-breasted captain-style coat with gold buttons over a black turtleneck, dark trousers.
Signature item: a brass telescope and a ring of heavy warehouse keys. Iconic detail: gold ship-wheel cufflinks.
Color palette: navy, black, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Dirga Samudra, an Indonesian man in his mid 50s, Raja logistik & kawasan berikat.
Hair: black spiky hair swept back and a short full beard.
Face: warm light-brown skin, dark brown eyes, commanding gaze, faint smile.
Outfit: deep navy double-breasted captain-style coat with gold buttons over a black turtleneck, dark trousers.
Signature item: a brass telescope and a ring of heavy warehouse keys. Iconic detail: gold ship-wheel cufflinks.
Color palette: navy, black, gold.
Pose: holding the closed telescope like a baton, the keys hanging from the other hand.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the closed telescope like a baton, the keys hanging from the other hand. Background: a striking graphic composition of large gold-foil shapes, bold amber orange and navy blocks, stylized light rays drawn as graphic shapes, halftone and ink splashes; dramatic low camera angle, cinematic rim light, star presence like an editorial fashion shoot. Same face, hair, outfit and signature item as described: black spiky hair swept back and a short full beard; deep navy double-breasted captain-style coat with gold buttons over a black turtleneck, dark trousers; a brass telescope and a ring of heavy warehouse keys. No text, no card frame, no logo, no watermark.
```

### Prof. Dr. Arky Ristiandicta — "Sang Arsitek" · `arky` · SS · Mythic

Sang Arsitek — praktisi seluruh lini pajak & keuangan · Tokoh rahasia: menempuh semua sisi dunia pajak dan keuangan; tak pernah kalah di Pengadilan Pajak; disegani di forum keuangan dunia.

Wajahnya mengikuti wajah pemilik game (diperbarui 9 Des 2026). Lampirkan dua fotomu di langkah Wajah: foto berlatar putih yang bersedekap dan pas foto. Jangan lampirkan foto kartu pegawai, karena ada logo perusahaan yang bisa ikut tergambar. Foto tidak perlu diunggah ke GitHub.

| | |
|---|---|
| Rambut | black hair swept back with volume on top and a natural side part, a high forehead, neatly trimmed sides with sideburns |
| Wajah | an oval face with a defined jaw, straight thick dark eyebrows, calm narrow almond-shaped eyes, a straight nose with a rounded tip, full lips set in a composed line, a faint thin mustache, a calm, confident, knowing look |
| Busana | an impeccable midnight-black three-piece suit with a subtle prismatic sheen, ivory shirt, deep indigo tie with a fine gold pinstripe, a long black overcoat worn over the shoulders with a gold-and-indigo lining |
| Benda khas | a gold fountain pen (the Architect's Pen) and a slim black leather portfolio embossed with a compass mark |
| Ciri ikonik | a small gold compass-and-pen lapel pin |
| Pose | standing tall with his arms folded across his chest, the gold pen held between two fingers of his right hand, chin slightly raised |
| Palet | black, midnight indigo, gold (#151515, #1e1b4b, #e8b04a) |
| Latar potret | green polos |
| Watak | Berwibawa |
| Benda di tangan | the gold pen |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a rare, approving smile with a slight nod, arms still folded across his chest, the gold pen visible between his fingers |
| `talk.png` | unfolding his arms to make a point: one hand raised high holding the gold pen pointed forward, the other hand open at his side |
| `shock.png` | eyebrows raised, arms loosening from their fold, a half-step back, the overcoat on his shoulders swaying |
| `angry.png` | a cold, piercing stare, arms folded tightly, jaw set, chin slightly lowered |
| `sad.png` | a quiet sigh with eyes briefly closed, one hand pressed to his brow, the other arm still across his chest |
| `think.png` (opsional) | one arm folded across his chest, the other hand at his chin holding the gold pen |
| `smirk.png` (opsional) | a knowing smirk, chin raised, arms folded, looking down at the viewer |





**1. Wajah dari foto → `public/art/portraits/arky/face.png`** (lampirkan 2 fotomu)

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
The attached photos show me, the real person this character is based on. Use them only as the likeness reference for the face and hairstyle, redrawn in this anime style (not photorealistic), so that the character is clearly recognizable as me. Do not copy the photos' background, lighting, clothing or any logo.
Create a head-and-shoulders anime portrait of this man, facing the viewer, calm and confident, mouth closed, eyes open.
Hair: black hair swept back with volume on top and a natural side part, a high forehead, neatly trimmed sides with sideburns.
Face: light warm-tan skin, dark brown eyes, an oval face with a defined jaw, straight thick dark eyebrows, calm narrow almond-shaped eyes, a straight nose with a rounded tip, full lips set in a composed line, a faint thin mustache, a calm, confident, knowing look.
Clothing: a midnight-black suit jacket, an ivory shirt and a deep indigo tie with a fine gold pinstripe.
Background: a single solid flat green color (#00FF00) filling the whole canvas, no gradient, no shadow. No text, no logo, no watermark. Square 1:1.
```

**2. Lembar desain → `public/art/sheets/arky.png`** (lampirkan face.png, lalu foto berlatar putih)

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
The first attached image is this character's approved anime face; the second is a photo of the real person he is based on. Keep exactly that face and hairstyle, redrawn in this anime style; do not copy the photo's clothing, background or any logo.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Prof. Dr. Arky Ristiandicta, an Indonesian man in his thirties, Sang Arsitek — praktisi seluruh lini pajak & keuangan.
Hair: black hair swept back with volume on top and a natural side part, a high forehead, neatly trimmed sides with sideburns.
Face: light warm-tan skin, dark brown eyes, an oval face with a defined jaw, straight thick dark eyebrows, calm narrow almond-shaped eyes, a straight nose with a rounded tip, full lips set in a composed line, a faint thin mustache, a calm, confident, knowing look.
Outfit: an impeccable midnight-black three-piece suit with a subtle prismatic sheen, ivory shirt, deep indigo tie with a fine gold pinstripe, a long black overcoat worn over the shoulders with a gold-and-indigo lining.
Signature item: a gold fountain pen (the Architect's Pen) and a slim black leather portfolio embossed with a compass mark. Iconic detail: a small gold compass-and-pen lapel pin.
Color palette: black, midnight indigo, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**3. Potret dasar → neutral.png** (lampirkan lembar desain, boleh ditambah face.png)

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet (and, if attached, exactly the same face as the anime face portrait), create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Prof. Dr. Arky Ristiandicta, an Indonesian man in his thirties, Sang Arsitek — praktisi seluruh lini pajak & keuangan.
Hair: black hair swept back with volume on top and a natural side part, a high forehead, neatly trimmed sides with sideburns.
Face: light warm-tan skin, dark brown eyes, an oval face with a defined jaw, straight thick dark eyebrows, calm narrow almond-shaped eyes, a straight nose with a rounded tip, full lips set in a composed line, a faint thin mustache, a calm, confident, knowing look.
Outfit: an impeccable midnight-black three-piece suit with a subtle prismatic sheen, ivory shirt, deep indigo tie with a fine gold pinstripe, a long black overcoat worn over the shoulders with a gold-and-indigo lining.
Signature item: a gold fountain pen (the Architect's Pen) and a slim black leather portfolio embossed with a compass mark. Iconic detail: a small gold compass-and-pen lapel pin.
Color palette: black, midnight indigo, gold.
Pose: standing tall with his arms folded across his chest, the gold pen held between two fingers of his right hand, chin slightly raised.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)** (lampirkan lembar desain, boleh ditambah face.png)

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet (and, if attached, exactly the same face as the anime face portrait), create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — standing tall with his arms folded across his chest, the gold pen held between two fingers of his right hand, chin slightly raised. Background: a striking graphic composition of large gold-foil shapes, bold hot pink and navy blocks, stylized light rays drawn as graphic shapes, halftone and ink splashes; dramatic low camera angle, cinematic rim light, star presence like an editorial fashion shoot. Same face, hair, outfit and signature item as described: black hair swept back with volume on top and a natural side part, a high forehead, neatly trimmed sides with sideburns; an impeccable midnight-black three-piece suit with a subtle prismatic sheen, ivory shirt, deep indigo tie with a fine gold pinstripe, a long black overcoat worn over the shoulders with a gold-and-indigo lining; a gold fountain pen (the Architect's Pen) and a slim black leather portfolio embossed with a compass mark. No text, no card frame, no logo, no watermark.
```

---

## Karakter Spesial

### Pak Darto — "Penjaga Gerbang" · `darto` · C · Common

Keamanan · Satpam kompleks yang penasaran kenapa gajinya dipotong PPh 21.

| | |
|---|---|
| Rambut | short black hair under a navy security cap |
| Wajah | bushy short beard, alert eyes |
| Busana | navy security uniform shirt with a plain badge and a radio on the shoulder, a lurik-striped towel around the neck |
| Benda khas | a sturdy flashlight |
| Ciri ikonik | lurik stripes |
| Pose | flashlight resting on his shoulder |
| Palet | slate blue, navy, warm yellow (#2f3e5c, #1f2a44, #facc15) |
| Latar potret | green polos |
| Watak | Santai |
| Benda di tangan | the flashlight |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | an easygoing grin, eyes half-closed in amusement, one hand scratching the back of the head, the flashlight dangling loosely from the other |
| `talk.png` | chatting casually: a lazy shrug with one hand out, head tilted, the flashlight held loosely in the other hand |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Pak Darto, an Indonesian man in his mid 40s, a security officer.
Hair: short black hair under a navy security cap.
Face: light brown skin, dark brown eyes, bushy short beard, alert eyes.
Outfit: navy security uniform shirt with a plain badge and a radio on the shoulder, a lurik-striped towel around the neck.
Signature item: a sturdy flashlight. Iconic detail: lurik stripes.
Color palette: slate blue, navy, warm yellow.
Pose: flashlight resting on his shoulder.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — flashlight resting on his shoulder. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: short black hair under a navy security cap; navy security uniform shirt with a plain badge and a radio on the shoulder, a lurik-striped towel around the neck; a sturdy flashlight. No text, no card frame, no logo, no watermark.
```

### Bu Sri — "Dapur Ajaib" · `sri` · C · Common

Kantin · Pemilik warung nasi yang bon-bonnya selalu rapi.

| | |
|---|---|
| Rambut | a maroon instant hijab |
| Wajah | plump cheerful cheeks |
| Busana | brown kebaya-style top under a bright orange apron |
| Benda khas | a ladle and a tiny notebook of tidy receipts |
| Ciri ikonik | orange apron |
| Pose | ladle raised cheerfully |
| Palet | crimson, coral, burnt orange (#b03a2e, #f97316, #b5651d) |
| Latar potret | green polos |
| Watak | Ramah |
| Benda di tangan | the ladle |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a warm, welcoming smile, head tilted, one hand raised in a friendly wave, the ladle held comfortably in the other |
| `talk.png` | talking kindly as if giving advice: one hand open with the palm up, leaning slightly toward the viewer, the ladle in the other hand, encouraging eyes |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Bu Sri, an Indonesian woman in her late 50s, a canteen cook.
Hair: a maroon instant hijab.
Face: warm tan skin, dark brown eyes, plump cheerful cheeks.
Outfit: brown kebaya-style top under a bright orange apron.
Signature item: a ladle and a tiny notebook of tidy receipts. Iconic detail: orange apron.
Color palette: crimson, coral, burnt orange.
Pose: ladle raised cheerfully.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — ladle raised cheerfully. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: a maroon instant hijab; brown kebaya-style top under a bright orange apron; a ladle and a tiny notebook of tidy receipts. No text, no card frame, no logo, no watermark.
```

### Mas Ujang — "Kurir Kopi" · `ujang` · C · Common

Office boy/girl · Barista kafe yang ingin kerja kantoran.

| | |
|---|---|
| Rambut | black short spiky hair under a knit beanie |
| Wajah | cheeky grin |
| Busana | grey polo shirt under a teal barista apron |
| Benda khas | a tray with three coffee cups |
| Ciri ikonik | coffee-bean pin |
| Pose | balancing the tray on one hand |
| Palet | teal, warm grey, khaki (#0e7490, #5a5a5a, #d4a373) |
| Latar potret | magenta polos |
| Watak | Ceria |
| Benda di tangan | the tray |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the tray lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the tray waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Mas Ujang, an Indonesian man in his early 20s, an office helper.
Hair: black short spiky hair under a knit beanie.
Face: light brown skin, dark brown eyes, cheeky grin.
Outfit: grey polo shirt under a teal barista apron.
Signature item: a tray with three coffee cups. Iconic detail: coffee-bean pin.
Color palette: teal, warm grey, khaki.
Pose: balancing the tray on one hand.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — balancing the tray on one hand. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: black short spiky hair under a knit beanie; grey polo shirt under a teal barista apron; a tray with three coffee cups. No text, no card frame, no logo, no watermark.
```

### Bu Wati — "Penjaga Kebersihan" · `wati` · C · Common

Kebersihan · Petugas kebersihan pasar yang hafal barang bebas PPN.

| | |
|---|---|
| Rambut | dark hair in a bun under a simple headscarf band |
| Wajah | sharp-eyed motherly smile |
| Busana | teal work uniform under a green apron |
| Benda khas | a broom and a handwritten checklist |
| Ciri ikonik | green apron |
| Pose | leaning on the broom |
| Palet | steel blue, emerald green, pale gold (#2f6f73, #22c55e, #fde68a) |
| Latar potret | magenta polos |
| Watak | Ramah |
| Benda di tangan | the broom |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a warm, welcoming smile, head tilted, one hand raised in a friendly wave, the broom held comfortably in the other |
| `talk.png` | talking kindly as if giving advice: one hand open with the palm up, leaning slightly toward the viewer, the broom in the other hand, encouraging eyes |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Bu Wati, an Indonesian woman in her mid 50s, a building cleaner.
Hair: dark hair in a bun under a simple headscarf band.
Face: warm tan skin, dark brown eyes, sharp-eyed motherly smile.
Outfit: teal work uniform under a green apron.
Signature item: a broom and a handwritten checklist. Iconic detail: green apron.
Color palette: steel blue, emerald green, pale gold.
Pose: leaning on the broom.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — leaning on the broom. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: dark hair in a bun under a simple headscarf band; teal work uniform under a green apron; a broom and a handwritten checklist. No text, no card frame, no logo, no watermark.
```

### Pak Slamet — "Sopir Kilat" · `slamet` · C · Common

Sopir · Sopir yang hafal setiap jalan pintas Jakarta.

| | |
|---|---|
| Rambut | short grey-black hair under a black cap |
| Wajah | weathered cheerful face |
| Busana | dark grey driver jacket |
| Benda khas | car keys and a folded paper map covered in hand-drawn shortcuts |
| Ciri ikonik | hand-drawn map |
| Pose | spinning the car keys on a finger |
| Palet | dark slate, black, warm yellow (#3a3a3a, #111111, #facc15) |
| Latar potret | green polos |
| Watak | Santai |
| Benda di tangan | the car keys |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | an easygoing grin, eyes half-closed in amusement, one hand scratching the back of the head, the car keys dangling loosely from the other |
| `talk.png` | chatting casually: a lazy shrug with one hand out, head tilted, the car keys held loosely in the other hand |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Pak Slamet, an Indonesian man in his late 50s, a driver.
Hair: short grey-black hair under a black cap.
Face: light brown skin, dark brown eyes, weathered cheerful face.
Outfit: dark grey driver jacket.
Signature item: car keys and a folded paper map covered in hand-drawn shortcuts. Iconic detail: hand-drawn map.
Color palette: dark slate, black, warm yellow.
Pose: spinning the car keys on a finger.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — spinning the car keys on a finger. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: short grey-black hair under a black cap; dark grey driver jacket; car keys and a folded paper map covered in hand-drawn shortcuts. No text, no card frame, no logo, no watermark.
```

### Mbak Lina — "Suara Pertama" · `lina` · B · Uncommon

Resepsionis · Ingat nama setiap pelanggan.

| | |
|---|---|
| Rambut | dark brown long hair |
| Wajah | bright welcoming smile |
| Busana | rose blazer with a magenta silk scarf and a white headset |
| Benda khas | a guest book and a single orchid |
| Ciri ikonik | orchid |
| Pose | greeting with an open palm |
| Palet | pink, rose, gold (#c94f6d, #be185d, #e0b84f) |
| Latar potret | green polos |
| Watak | Ramah |
| Benda di tangan | the order notepad |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a warm, welcoming smile, head tilted, one hand raised in a friendly wave, the order notepad held comfortably in the other |
| `talk.png` | talking kindly as if giving advice: one hand open with the palm up, leaning slightly toward the viewer, the order notepad in the other hand, encouraging eyes |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Mbak Lina, an Indonesian woman in her mid 20s, a receptionist.
Hair: dark brown long hair.
Face: light tan skin, dark brown eyes, bright welcoming smile.
Outfit: rose blazer with a magenta silk scarf and a white headset.
Signature item: a guest book and a single orchid. Iconic detail: orchid.
Color palette: pink, rose, gold.
Pose: greeting with an open palm.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — greeting with an open palm. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: dark brown long hair; rose blazer with a magenta silk scarf and a white headset; a guest book and a single orchid. No text, no card frame, no logo, no watermark.
```

### Dina Rahma — "Arsip Hidup" · `dina` · B · Uncommon

Admin · Tak tahan melihat berkas berantakan.

| | |
|---|---|
| Rambut | black bob |
| Wajah | round glasses, determined pout |
| Busana | steel-blue cardigan over a pink vest |
| Benda khas | a stack of color-coded file folders |
| Ciri ikonik | color tabs |
| Pose | hugging the folders |
| Palet | steel blue, pink, gold (#3f6e8c, #fb7185, #c9a227) |
| Latar potret | green polos |
| Watak | Lembut |
| Benda di tangan | the folders |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a shy, gentle smile with a faint blush, both hands holding the folders near the chest, head tilted down a little |
| `talk.png` | speaking softly: the folders held close to the chest with both hands, a slight lean forward, eyes meeting the viewer timidly |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Dina Rahma, an Indonesian woman in her early 20s, an office administrator.
Hair: black bob.
Face: light tan skin, dark brown eyes, round glasses, determined pout.
Outfit: steel-blue cardigan over a pink vest.
Signature item: a stack of color-coded file folders. Iconic detail: color tabs.
Color palette: steel blue, pink, gold.
Pose: hugging the folders.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — hugging the folders. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: black bob; steel-blue cardigan over a pink vest; a stack of color-coded file folders. No text, no card frame, no logo, no watermark.
```

### Sinta Maharani — "Pemikat Klien" · `sinta` · A · Rare

Pemasaran · Mengubah daftar klien jadi daftar tunggu.

| | |
|---|---|
| Rambut | auburn long wavy hair |
| Wajah | charming confident smile, gold drop earrings |
| Busana | wine-red blazer with a rose silk scarf |
| Benda khas | a sleek wireless microphone |
| Ciri ikonik | gold drop earrings |
| Pose | microphone raised mid-pitch |
| Palet | wine red, pink, gold (#7a2e3a, #f43f5e, #fde047) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | the microphone |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the microphone lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the microphone waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Sinta Maharani, an Indonesian woman in her late 20s, a marketing specialist.
Hair: auburn long wavy hair.
Face: light skin, dark brown eyes, charming confident smile, gold drop earrings.
Outfit: wine-red blazer with a rose silk scarf.
Signature item: a sleek wireless microphone. Iconic detail: gold drop earrings.
Color palette: wine red, pink, gold.
Pose: microphone raised mid-pitch.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — microphone raised mid-pitch. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: auburn long wavy hair; wine-red blazer with a rose silk scarf; a sleek wireless microphone. No text, no card frame, no logo, no watermark.
```

### Bayu Pratama — "Arsitek Sistem" · `bayu` · B · Uncommon

IT · Menulis skrip rekonsiliasi faktur untuk hobi.

| | |
|---|---|
| Rambut | messy black hair |
| Wajah | glasses with a green screen reflection |
| Busana | slate turtleneck with an attached hood and over-ear headset |
| Benda khas | a laptop showing green code |
| Ciri ikonik | green code reflected in his glasses |
| Pose | typing on the laptop held on one arm |
| Palet | dark slate, charcoal, emerald green (#334155, #2b2b2b, #4ade80) |
| Latar potret | magenta polos |
| Watak | Analitis |
| Benda di tangan | the laptop |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the laptop as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the laptop held steadily in the other hand, calm, direct gaze |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Bayu Pratama, an Indonesian man in his mid 20s, an IT specialist.
Hair: messy black hair.
Face: warm tan skin, dark brown eyes, glasses with a green screen reflection.
Outfit: slate turtleneck with an attached hood and over-ear headset.
Signature item: a laptop showing green code. Iconic detail: green code reflected in his glasses.
Color palette: dark slate, charcoal, emerald green.
Pose: typing on the laptop held on one arm.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — typing on the laptop held on one arm. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: messy black hair; slate turtleneck with an attached hood and over-ear headset; a laptop showing green code. No text, no card frame, no logo, no watermark.
```

### Rina Kusuma, S.H. — "Penjaga Kontrak" · `rina` · A · Rare

Legal · Hafal nomor pasal UU KUP di luar kepala.

| | |
|---|---|
| Rambut | a slate-grey pashmina hijab |
| Wajah | serious composed eyes |
| Busana | long black coat over a navy suit, gold scales-of-justice brooch |
| Benda khas | a law book bristling with tabs |
| Ciri ikonik | scales brooch |
| Pose | law book open on her forearm |
| Palet | navy, dark slate, gold (#14213d, #3a4a5e, #d4af37) |
| Latar potret | green polos |
| Watak | Tegas |
| Benda di tangan | the law book |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a confident, triumphant smile, chin up, one fist clenched in a small victory gesture, the law book raised in the other hand |
| `talk.png` | arguing a point forcefully: leaning forward, pointing straight at the viewer, the law book gripped firmly in the other hand |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Rina Kusuma, S.H., an Indonesian woman in her late 20s, a legal officer.
Hair: a slate-grey pashmina hijab.
Face: medium tan skin, dark brown eyes, serious composed eyes.
Outfit: long black coat over a navy suit, gold scales-of-justice brooch.
Signature item: a law book bristling with tabs. Iconic detail: scales brooch.
Color palette: navy, dark slate, gold.
Pose: law book open on her forearm.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — law book open on her forearm. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: a slate-grey pashmina hijab; long black coat over a navy suit, gold scales-of-justice brooch; a law book bristling with tabs. No text, no card frame, no logo, no watermark.
```

### Hana Lim — "Pencari Bakat" · `hana` · B · Uncommon

SDM · Menilai orang dari cara mereka memesan minuman.

| | |
|---|---|
| Rambut | black bob |
| Wajah | perceptive half-smile |
| Busana | plum blazer with a lavender scarf |
| Benda khas | a clipboard of candidate cards and a bubble tea |
| Ciri ikonik | bubble tea |
| Pose | sipping bubble tea while reading a card |
| Palet | plum, lavender, gold (#5a4a7a, #a78bfa, #e8b04a) |
| Latar potret | green polos |
| Watak | Santai |
| Benda di tangan | the bubble tea |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | an easygoing grin, eyes half-closed in amusement, one hand scratching the back of the head, the bubble tea dangling loosely from the other |
| `talk.png` | chatting casually: a lazy shrug with one hand out, head tilted, the bubble tea held loosely in the other hand |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Hana Lim, an Indonesian woman in her late 20s, a recruiter.
Hair: black bob.
Face: light skin, dark brown eyes, perceptive half-smile.
Outfit: plum blazer with a lavender scarf.
Signature item: a clipboard of candidate cards and a bubble tea. Iconic detail: bubble tea.
Color palette: plum, lavender, gold.
Pose: sipping bubble tea while reading a card.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — sipping bubble tea while reading a card. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: black bob; plum blazer with a lavender scarf; a clipboard of candidate cards and a bubble tea. No text, no card frame, no logo, no watermark.
```

### Oki Saputra — "Penjaga Arus Kas" · `oki` · B · Uncommon

Keuangan · Juara lomba hitung cepat.

| | |
|---|---|
| Rambut | short black hair |
| Wajah | sharp quick eyes |
| Busana | forest-green blazer over a royal-blue vest |
| Benda khas | a wooden abacus and a calculator |
| Ciri ikonik | abacus |
| Pose | flicking abacus beads |
| Palet | forest green, royal blue, gold (#3d6b4a, #1e3a8a, #e0b84f) |
| Latar potret | magenta polos |
| Watak | Ceria |
| Benda di tangan | the abacus |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the abacus lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the abacus waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Oki Saputra, an Indonesian man in his mid 20s, a finance officer.
Hair: short black hair.
Face: warm tan skin, dark brown eyes, sharp quick eyes.
Outfit: forest-green blazer over a royal-blue vest.
Signature item: a wooden abacus and a calculator. Iconic detail: abacus.
Color palette: forest green, royal blue, gold.
Pose: flicking abacus beads.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — flicking abacus beads. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: short black hair; forest-green blazer over a royal-blue vest; a wooden abacus and a calculator. No text, no card frame, no logo, no watermark.
```

### Jonathan "Jo" — "Si Semangat" · `jo` · C · Common

Associate · Relawan klinik pajak kampus yang selalu ingin belajar.

| | |
|---|---|
| Rambut | messy brown hair with a red headband |
| Wajah | huge enthusiastic grin |
| Busana | campus volunteer vest over a white shirt |
| Benda khas | a coffee cup and a dog-eared notebook |
| Ciri ikonik | red headband |
| Pose | fist pump |
| Palet | steel blue, crimson, white (#3f6e8c, #ef4444, #f5f5f4) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | the pocket notebook |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the pocket notebook lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the pocket notebook waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Jonathan "Jo", an Indonesian man in his early 20s, a junior tax associate.
Hair: messy brown hair with a red headband.
Face: light tan skin, dark brown eyes, huge enthusiastic grin.
Outfit: campus volunteer vest over a white shirt.
Signature item: a coffee cup and a dog-eared notebook. Iconic detail: red headband.
Color palette: steel blue, crimson, white.
Pose: fist pump.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — fist pump. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: messy brown hair with a red headband; campus volunteer vest over a white shirt; a coffee cup and a dog-eared notebook. No text, no card frame, no logo, no watermark.
```

### Maya Kartika — "Senior Teliti" · `maya` · B · Uncommon

Senior · Meninggalkan Big Four karena lelah lembur.

| | |
|---|---|
| Rambut | black ponytail |
| Wajah | glasses, calm tired-but-kind eyes |
| Busana | rust long coat over a teal blouse |
| Benda khas | a ledger and a two-color pen |
| Ciri ikonik | two-color pen |
| Pose | double-checking a line with the pen |
| Palet | rust, steel blue, gold (#7c2d12, #2f6f73, #c9a227) |
| Latar potret | magenta polos |
| Watak | Analitis |
| Benda di tangan | the two-color pen |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the two-color pen as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the two-color pen held steadily in the other hand, calm, direct gaze |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Maya Kartika, an Indonesian woman in her early 30s, a senior tax associate.
Hair: black ponytail.
Face: light tan skin, dark brown eyes, glasses, calm tired-but-kind eyes.
Outfit: rust long coat over a teal blouse.
Signature item: a ledger and a two-color pen. Iconic detail: two-color pen.
Color palette: rust, steel blue, gold.
Pose: double-checking a line with the pen.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — double-checking a line with the pen. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: black ponytail; rust long coat over a teal blouse; a ledger and a two-color pen. No text, no card frame, no logo, no watermark.
```

### Teguh Wibowo — "Manajer Tenang" · `teguh` · A · Rare

Manajer · Sabar menghadapi pemeriksa paling keras.

| | |
|---|---|
| Rambut | charcoal side-parted hair |
| Wajah | unshakably calm smile |
| Busana | charcoal suit with a plum tie, grey vest and gold pocket square |
| Benda khas | a tablet and a steaming cup of tea |
| Ciri ikonik | steaming tea |
| Pose | sipping tea calmly |
| Palet | charcoal, plum, warm yellow (#2b2b2b, #5a4a7a, #fbbf24) |
| Latar potret | green polos |
| Watak | Analitis |
| Benda di tangan | the cup of tea |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the cup of tea as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the cup of tea held steadily in the other hand, calm, direct gaze |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Teguh Wibowo, an Indonesian man in his early 40s, a tax manager.
Hair: charcoal side-parted hair.
Face: medium tan skin, dark brown eyes, unshakably calm smile.
Outfit: charcoal suit with a plum tie, grey vest and gold pocket square.
Signature item: a tablet and a steaming cup of tea. Iconic detail: steaming tea.
Color palette: charcoal, plum, warm yellow.
Pose: sipping tea calmly.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — sipping tea calmly. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: charcoal side-parted hair; charcoal suit with a plum tie, grey vest and gold pocket square; a tablet and a steaming cup of tea. No text, no card frame, no logo, no watermark.
```

### Larasati Dewi — "Direktur Visioner" · `laras` · S · Epic

Direktur · Mantan direktur pajak grup konglomerat.

| | |
|---|---|
| Rambut | dark brown hair in a sleek chignon |
| Wajah | glasses, pearl earrings, visionary gaze |
| Busana | a deep violet trench coat belted at the waist over a navy pantsuit, a pearl necklace |
| Benda khas | a leather strategy book with a gold-embossed constellation cover |
| Ciri ikonik | constellation cover |
| Pose | holding the book against her chest, gazing ahead |
| Palet | violet, navy, gold (#4c1d95, #14213d, #e0b84f) |
| Latar potret | green polos |
| Watak | Elegan |
| Benda di tangan | the book |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a graceful, radiant smile, head tilted softly, fingertips lightly touching the cheek, the book held delicately in the other hand |
| `talk.png` | speaking with refined, flowing gestures: one hand extended palm-up with a gently curved wrist, shoulders turned slightly, the book held close |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Larasati Dewi, an Indonesian woman in her late 40s, a tax director.
Hair: dark brown hair in a sleek chignon.
Face: light skin, dark brown eyes, glasses, pearl earrings, visionary gaze.
Outfit: a deep violet trench coat belted at the waist over a navy pantsuit, a pearl necklace.
Signature item: a leather strategy book with a gold-embossed constellation cover. Iconic detail: constellation cover.
Color palette: violet, navy, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Larasati Dewi, an Indonesian woman in her late 40s, a tax director.
Hair: dark brown hair in a sleek chignon.
Face: light skin, dark brown eyes, glasses, pearl earrings, visionary gaze.
Outfit: a deep violet trench coat belted at the waist over a navy pantsuit, a pearl necklace.
Signature item: a leather strategy book with a gold-embossed constellation cover. Iconic detail: constellation cover.
Color palette: violet, navy, gold.
Pose: holding the book against her chest, gazing ahead.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the book against her chest, gazing ahead. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: dark brown hair in a sleek chignon; a deep violet trench coat belted at the waist over a navy pantsuit, a pearl necklace; a leather strategy book with a gold-embossed constellation cover. No text, no card frame, no logo, no watermark.
```

### Kenzo Pratama — "Arsitek Harga Transfer" · `kenzo` · S · Epic

Transfer pricing · Analis TP yang terobsesi pada database pembanding.

| | |
|---|---|
| Rambut | black side-parted hair |
| Wajah | intense analytical eyes |
| Busana | a teal mandarin-collar suit with a mint silk scarf loosely knotted |
| Benda khas | a tablet showing a box-plot chart and a thick printed benchmark report |
| Ciri ikonik | mandarin collar |
| Pose | flipping the report open with one hand, tablet in the other |
| Palet | teal, mint, dark slate (#0f766e, #99f6e4, #3a4a5e) |
| Latar potret | magenta polos |
| Watak | Analitis |
| Benda di tangan | the report |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the report as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the report held steadily in the other hand, calm, direct gaze |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Kenzo Pratama, an Indonesian man in his around 30, a transfer-pricing specialist.
Hair: black side-parted hair.
Face: light tan skin, dark brown eyes, intense analytical eyes.
Outfit: a teal mandarin-collar suit with a mint silk scarf loosely knotted.
Signature item: a tablet showing a box-plot chart and a thick printed benchmark report. Iconic detail: mandarin collar.
Color palette: teal, mint, dark slate.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Kenzo Pratama, an Indonesian man in his around 30, a transfer-pricing specialist.
Hair: black side-parted hair.
Face: light tan skin, dark brown eyes, intense analytical eyes.
Outfit: a teal mandarin-collar suit with a mint silk scarf loosely knotted.
Signature item: a tablet showing a box-plot chart and a thick printed benchmark report. Iconic detail: mandarin collar.
Color palette: teal, mint, dark slate.
Pose: flipping the report open with one hand, tablet in the other.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — flipping the report open with one hand, tablet in the other. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: black side-parted hair; a teal mandarin-collar suit with a mint silk scarf loosely knotted; a tablet showing a box-plot chart and a thick printed benchmark report. No text, no card frame, no logo, no watermark.
```

### Puspa Anindita — "Maestro Pajak Internasional" · `puspa` · SS · Unique

Pajak internasional · Negosiator P3B muda yang memilih dunia praktik.

| | |
|---|---|
| Rambut | long dark hair with a gold hair comb |
| Wajah | gold earrings, poised diplomat smile |
| Busana | a deep indigo modern kebaya-inspired blazer with a mandarin collar over a maroon pencil skirt, a gold songket stole |
| Benda khas | a small desk globe tied with a silk ribbon |
| Ciri ikonik | songket stole |
| Pose | spinning the globe with one fingertip |
| Palet | midnight indigo, wine red, warm yellow (#1e1b4b, #7a2e3a, #fbbf24) |
| Latar potret | green polos |
| Watak | Elegan |
| Benda di tangan | the small globe |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a graceful, radiant smile, head tilted softly, fingertips lightly touching the cheek, the small globe held delicately in the other hand |
| `talk.png` | speaking with refined, flowing gestures: one hand extended palm-up with a gently curved wrist, shoulders turned slightly, the small globe held close |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Puspa Anindita, an Indonesian woman in her early 30s, an international tax specialist.
Hair: long dark hair with a gold hair comb.
Face: medium tan skin, dark brown eyes, gold earrings, poised diplomat smile.
Outfit: a deep indigo modern kebaya-inspired blazer with a mandarin collar over a maroon pencil skirt, a gold songket stole.
Signature item: a small desk globe tied with a silk ribbon. Iconic detail: songket stole.
Color palette: midnight indigo, wine red, warm yellow.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Puspa Anindita, an Indonesian woman in her early 30s, an international tax specialist.
Hair: long dark hair with a gold hair comb.
Face: medium tan skin, dark brown eyes, gold earrings, poised diplomat smile.
Outfit: a deep indigo modern kebaya-inspired blazer with a mandarin collar over a maroon pencil skirt, a gold songket stole.
Signature item: a small desk globe tied with a silk ribbon. Iconic detail: songket stole.
Color palette: midnight indigo, wine red, warm yellow.
Pose: spinning the globe with one fingertip.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — spinning the globe with one fingertip. Background: a striking graphic composition of large gold-foil shapes, bold ruby red and navy blocks, stylized light rays drawn as graphic shapes, halftone and ink splashes; dramatic low camera angle, cinematic rim light, star presence like an editorial fashion shoot. Same face, hair, outfit and signature item as described: long dark hair with a gold hair comb; a deep indigo modern kebaya-inspired blazer with a mandarin collar over a maroon pencil skirt, a gold songket stole; a small desk globe tied with a silk ribbon. No text, no card frame, no logo, no watermark.
```

### Pak Bonar — "Ronda Malam" · `bonar` · C · Common

Keamanan · Satpam gedung tua yang hafal semua wajah tamu.

| | |
|---|---|
| Rambut | short dark hair under a navy cap |
| Wajah | round glasses, friendly grin |
| Busana | grey security jacket with reflective strips, an ulos-patterned wristband |
| Benda khas | a lantern-style flashlight and a visitor logbook |
| Ciri ikonik | ulos wristband |
| Pose | holding up the lantern |
| Palet | dark slate, navy, emerald green (#4a4a4a, #1f2a44, #27ae60) |
| Latar potret | green polos |
| Watak | Ramah |
| Benda di tangan | the lantern |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a warm, welcoming smile, head tilted, one hand raised in a friendly wave, the lantern held comfortably in the other |
| `talk.png` | talking kindly as if giving advice: one hand open with the palm up, leaning slightly toward the viewer, the lantern in the other hand, encouraging eyes |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Pak Bonar, an Indonesian man in his late 30s, a security officer.
Hair: short dark hair under a navy cap.
Face: light brown skin, dark brown eyes, round glasses, friendly grin.
Outfit: grey security jacket with reflective strips, an ulos-patterned wristband.
Signature item: a lantern-style flashlight and a visitor logbook. Iconic detail: ulos wristband.
Color palette: dark slate, navy, emerald green.
Pose: holding up the lantern.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding up the lantern. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: short dark hair under a navy cap; grey security jacket with reflective strips, an ulos-patterned wristband; a lantern-style flashlight and a visitor logbook. No text, no card frame, no logo, no watermark.
```

### Tegar Wiratama — "Benteng Hidup" · `tegar` · S · Epic

Keamanan · Mantan atlet bela diri, kini kepala keamanan korporat.

| | |
|---|---|
| Rambut | dark brown short hair under a navy cap |
| Wajah | a small scar across one eyebrow, steady protective gaze |
| Busana | long black tactical coat over a steel-blue shirt and charcoal vest, pencak silat wrist wraps, a gold shield-shaped brooch |
| Benda khas | a tactical flashlight held like a baton, a wireless earpiece |
| Ciri ikonik | shield brooch |
| Pose | standing guard, coat flaring |
| Palet | black, steel blue, gold (#111827, #3f6e8c, #d4af37) |
| Latar potret | green polos |
| Watak | Enerjik |
| Benda di tangan | the earpiece radio |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a bold, toothy grin, a strong thumbs-up thrust toward the viewer, the earpiece radio in the other hand |
| `talk.png` | talking energetically: pounding a fist into the open palm, leaning forward with enthusiasm |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Tegar Wiratama, an Indonesian man in his mid 30s, a security officer.
Hair: dark brown short hair under a navy cap.
Face: light tan skin, dark brown eyes, a small scar across one eyebrow, steady protective gaze.
Outfit: long black tactical coat over a steel-blue shirt and charcoal vest, pencak silat wrist wraps, a gold shield-shaped brooch.
Signature item: a tactical flashlight held like a baton, a wireless earpiece. Iconic detail: shield brooch.
Color palette: black, steel blue, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Tegar Wiratama, an Indonesian man in his mid 30s, a security officer.
Hair: dark brown short hair under a navy cap.
Face: light tan skin, dark brown eyes, a small scar across one eyebrow, steady protective gaze.
Outfit: long black tactical coat over a steel-blue shirt and charcoal vest, pencak silat wrist wraps, a gold shield-shaped brooch.
Signature item: a tactical flashlight held like a baton, a wireless earpiece. Iconic detail: shield brooch.
Color palette: black, steel blue, gold.
Pose: standing guard, coat flaring.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — standing guard, coat flaring. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: dark brown short hair under a navy cap; long black tactical coat over a steel-blue shirt and charcoal vest, pencak silat wrist wraps, a gold shield-shaped brooch; a tactical flashlight held like a baton, a wireless earpiece. No text, no card frame, no logo, no watermark.
```

### Bu Minah — "Nasi Liwet Legendaris" · `minah` · C · Common

Kantin · Warung nasinya selalu habis sebelum jam dua belas.

| | |
|---|---|
| Rambut | an indigo hijab |
| Wajah | proud warm smile |
| Busana | indigo blouse under an orange apron |
| Benda khas | a clay pot of rice wrapped with a banana leaf |
| Ciri ikonik | banana leaf |
| Pose | lifting the lid of the clay pot, steam rising |
| Palet | slate blue, coral, lime green (#3d3a6b, #f97316, #65a30d) |
| Latar potret | magenta polos |
| Watak | Ramah |
| Benda di tangan | the clay-pot lid |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a warm, welcoming smile, head tilted, one hand raised in a friendly wave, the clay-pot lid held comfortably in the other |
| `talk.png` | talking kindly as if giving advice: one hand open with the palm up, leaning slightly toward the viewer, the clay-pot lid in the other hand, encouraging eyes |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Bu Minah, an Indonesian woman in her mid 40s, a canteen cook.
Hair: an indigo hijab.
Face: medium tan skin, dark brown eyes, proud warm smile.
Outfit: indigo blouse under an orange apron.
Signature item: a clay pot of rice wrapped with a banana leaf. Iconic detail: banana leaf.
Color palette: slate blue, coral, lime green.
Pose: lifting the lid of the clay pot, steam rising.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — lifting the lid of the clay pot, steam rising. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: an indigo hijab; indigo blouse under an orange apron; a clay pot of rice wrapped with a banana leaf. No text, no card frame, no logo, no watermark.
```

### Chef Arman — "Menu Bergizi" · `chef` · A · Rare

Kantin · Koki hotel yang bosan dengan dapur mewah.

| | |
|---|---|
| Rambut | short hair under a tall white chef hat |
| Wajah | round glasses, perfectionist look |
| Busana | white double-breasted chef jacket with navy piping and a batik-lined collar, orange apron |
| Benda khas | a plate of colorful healthy food and a pair of chef tweezers |
| Ciri ikonik | batik-lined collar |
| Pose | presenting the plate |
| Palet | white, royal blue, coral (#f8fafc, #1e3a8a, #f97316) |
| Latar potret | green polos |
| Watak | Santai |
| Benda di tangan | the plate |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | an easygoing grin, eyes half-closed in amusement, one hand scratching the back of the head, the plate dangling loosely from the other |
| `talk.png` | chatting casually: a lazy shrug with one hand out, head tilted, the plate held loosely in the other hand |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Chef Arman, an Indonesian man in his around 40, a canteen cook.
Hair: short hair under a tall white chef hat.
Face: warm light-brown skin, dark brown eyes, round glasses, perfectionist look.
Outfit: white double-breasted chef jacket with navy piping and a batik-lined collar, orange apron.
Signature item: a plate of colorful healthy food and a pair of chef tweezers. Iconic detail: batik-lined collar.
Color palette: white, royal blue, coral.
Pose: presenting the plate.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — presenting the plate. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: short hair under a tall white chef hat; white double-breasted chef jacket with navy piping and a batik-lined collar, orange apron; a plate of colorful healthy food and a pair of chef tweezers. No text, no card frame, no logo, no watermark.
```

### Udin — "Teh Manis Pas" · `udin` · C · Common

Office boy/girl · Office boy yang selalu tahu kapan kamu butuh teh.

| | |
|---|---|
| Rambut | short black hair |
| Wajah | kind beard, knowing smile |
| Busana | light-green office uniform shirt |
| Benda khas | a tray with a tall glass of sweet iced tea |
| Ciri ikonik | tea-leaf pin |
| Pose | offering the glass of tea |
| Palet | mint, dark slate, burnt orange (#86efac, #374151, #b45309) |
| Latar potret | magenta polos |
| Watak | Ramah |
| Benda di tangan | the glass of iced tea |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a warm, welcoming smile, head tilted, one hand raised in a friendly wave, the glass of iced tea held comfortably in the other |
| `talk.png` | talking kindly as if giving advice: one hand open with the palm up, leaning slightly toward the viewer, the glass of iced tea in the other hand, encouraging eyes |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Udin, an Indonesian man in his around 40, an office helper.
Hair: short black hair.
Face: warm light-brown skin, dark brown eyes, kind beard, knowing smile.
Outfit: light-green office uniform shirt.
Signature item: a tray with a tall glass of sweet iced tea. Iconic detail: tea-leaf pin.
Color palette: mint, dark slate, burnt orange.
Pose: offering the glass of tea.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — offering the glass of tea. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: short black hair; light-green office uniform shirt; a tray with a tall glass of sweet iced tea. No text, no card frame, no logo, no watermark.
```

### Sumiati — "Kopi Penenang" · `sumi` · B · Common

Office boy/girl · Barista yang ingin bekerja di kantor konsultan.

| | |
|---|---|
| Rambut | chestnut bob |
| Wajah | calm soothing eyes |
| Busana | white shirt under an indigo apron with a latte-art pin |
| Benda khas | a latte with heart-shaped foam art |
| Ciri ikonik | latte-art pin |
| Pose | holding the latte with both hands |
| Palet | slate blue, sky blue, khaki (#3d3a6b, #2e86de, #d4a373) |
| Latar potret | green polos |
| Watak | Lembut |
| Benda di tangan | the latte |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a shy, gentle smile with a faint blush, both hands holding the latte near the chest, head tilted down a little |
| `talk.png` | speaking softly: the latte held close to the chest with both hands, a slight lean forward, eyes meeting the viewer timidly |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Sumiati, an Indonesian woman in her mid 20s, an office helper.
Hair: chestnut bob.
Face: medium tan skin, dark brown eyes, calm soothing eyes.
Outfit: white shirt under an indigo apron with a latte-art pin.
Signature item: a latte with heart-shaped foam art. Iconic detail: latte-art pin.
Color palette: slate blue, sky blue, khaki.
Pose: holding the latte with both hands.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the latte with both hands. Background: two bold diagonal color blocks in deep navy and silver grey with a halftone texture. Same face, hair, outfit and signature item as described: chestnut bob; white shirt under an indigo apron with a latte-art pin; a latte with heart-shaped foam art. No text, no card frame, no logo, no watermark.
```

### Pak Rahmat — "Taman Rapi" · `rahmat` · B · Common

Kebersihan · Penata taman yang membuat lobi terasa sejuk.

| | |
|---|---|
| Rambut | short black hair under a wide-brim gardening hat |
| Wajah | trimmed beard, serene smile |
| Busana | grey work shirt under a green apron |
| Benda khas | pruning shears and a potted monstera plant |
| Ciri ikonik | leaf pattern |
| Pose | cradling the potted plant |
| Palet | warm grey, emerald green, gold (#58606b, #22c55e, #a3e635) |
| Latar potret | magenta polos |
| Watak | Ramah |
| Benda di tangan | the potted plant |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a warm, welcoming smile, head tilted, one hand raised in a friendly wave, the potted plant held comfortably in the other |
| `talk.png` | talking kindly as if giving advice: one hand open with the palm up, leaning slightly toward the viewer, the potted plant in the other hand, encouraging eyes |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Pak Rahmat, an Indonesian man in his mid 40s, a building cleaner.
Hair: short black hair under a wide-brim gardening hat.
Face: medium tan skin, dark brown eyes, trimmed beard, serene smile.
Outfit: grey work shirt under a green apron.
Signature item: pruning shears and a potted monstera plant. Iconic detail: leaf pattern.
Color palette: warm grey, emerald green, gold.
Pose: cradling the potted plant.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — cradling the potted plant. Background: two bold diagonal color blocks in deep navy and silver grey with a halftone texture. Same face, hair, outfit and signature item as described: short black hair under a wide-brim gardening hat; grey work shirt under a green apron; pruning shears and a potted monstera plant. No text, no card frame, no logo, no watermark.
```

### Lily Hartono — "Desain Interior" · `lily` · S · Epic

Kebersihan · Desainer interior yang mengubah kantor menjadi galeri.

| | |
|---|---|
| Rambut | light silver-grey bob with an asymmetric fringe |
| Wajah | artistic confident smile |
| Busana | long black coat over a royal-blue vest and a paint-flecked linen apron, a gold brooch |
| Benda khas | a fanned color-swatch deck and a slim paintbrush |
| Ciri ikonik | paint flecks |
| Pose | fanning the swatches beside her face |
| Palet | black, royal blue, purple (#111827, #1e3a8a, #8e44ad) |
| Latar potret | green polos |
| Watak | Elegan |
| Benda di tangan | the fabric swatches |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a graceful, radiant smile, head tilted softly, fingertips lightly touching the cheek, the fabric swatches held delicately in the other hand |
| `talk.png` | speaking with refined, flowing gestures: one hand extended palm-up with a gently curved wrist, shoulders turned slightly, the fabric swatches held close |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Lily Hartono, an Indonesian woman in her early 30s, a building cleaner.
Hair: light silver-grey bob with an asymmetric fringe.
Face: fair skin, dark brown eyes, artistic confident smile.
Outfit: long black coat over a royal-blue vest and a paint-flecked linen apron, a gold brooch.
Signature item: a fanned color-swatch deck and a slim paintbrush. Iconic detail: paint flecks.
Color palette: black, royal blue, purple.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Lily Hartono, an Indonesian woman in her early 30s, a building cleaner.
Hair: light silver-grey bob with an asymmetric fringe.
Face: fair skin, dark brown eyes, artistic confident smile.
Outfit: long black coat over a royal-blue vest and a paint-flecked linen apron, a gold brooch.
Signature item: a fanned color-swatch deck and a slim paintbrush. Iconic detail: paint flecks.
Color palette: black, royal blue, purple.
Pose: fanning the swatches beside her face.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — fanning the swatches beside her face. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: light silver-grey bob with an asymmetric fringe; long black coat over a royal-blue vest and a paint-flecked linen apron, a gold brooch; a fanned color-swatch deck and a slim paintbrush. No text, no card frame, no logo, no watermark.
```

### Anto — "Jalur Alternatif" · `anto` · B · Common

Sopir · Sopir daring yang hafal jalan tikus ibu kota.

| | |
|---|---|
| Rambut | black hair under a navy cap worn backwards |
| Wajah | quick smile |
| Busana | charcoal bomber jacket over a white tee |
| Benda khas | a phone showing a navigation map and car keys |
| Ciri ikonik | bomber jacket |
| Pose | pointing the phone forward |
| Palet | navy, warm grey, cyan (#1f2a44, #4b5563, #22d3ee) |
| Latar potret | green polos |
| Watak | Santai |
| Benda di tangan | the phone |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | an easygoing grin, eyes half-closed in amusement, one hand scratching the back of the head, the phone dangling loosely from the other |
| `talk.png` | chatting casually: a lazy shrug with one hand out, head tilted, the phone held loosely in the other hand |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Anto, an Indonesian man in his around 30, a driver.
Hair: black hair under a navy cap worn backwards.
Face: fair skin, dark brown eyes, quick smile.
Outfit: charcoal bomber jacket over a white tee.
Signature item: a phone showing a navigation map and car keys. Iconic detail: bomber jacket.
Color palette: navy, warm grey, cyan.
Pose: pointing the phone forward.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — pointing the phone forward. Background: two bold diagonal color blocks in deep navy and silver grey with a halftone texture. Same face, hair, outfit and signature item as described: black hair under a navy cap worn backwards; charcoal bomber jacket over a white tee; a phone showing a navigation map and car keys. No text, no card frame, no logo, no watermark.
```

### Kapten Hary — "Pilot Pribadi" · `kapten` · S · Unique

Sopir · Pensiunan pilot yang kini mengemudikan armada eksekutif.

| | |
|---|---|
| Rambut | silver hair under a navy captain cap with gold braid and no logos |
| Wajah | aviator sunglasses tucked in his pocket, distinguished smile |
| Busana | long teal coat over a dark waistcoat, gold pocket square, a generic gold wings brooch |
| Benda khas | a key fob shaped like a small airplane |
| Ciri ikonik | gold braid |
| Pose | saluting lightly with two fingers |
| Palet | teal, navy, warm yellow (#0f766e, #1f2a44, #fbbf24) |
| Latar potret | magenta polos |
| Watak | Berwibawa |
| Benda di tangan | the pilot cap |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a dignified, approving smile with a slight nod; shoulders relaxed, one hand opening at chest height in a gracious gesture while the other rests on the pilot cap |
| `talk.png` | speaking with quiet authority: one hand raised at chest height with the index finger lifted as if stating a ruling, the pilot cap held steadily in the other hand, a slight forward lean |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Kapten Hary, an Indonesian man in his mid 50s, a driver.
Hair: silver hair under a navy captain cap with gold braid and no logos.
Face: warm light-brown skin, dark brown eyes, aviator sunglasses tucked in his pocket, distinguished smile.
Outfit: long teal coat over a dark waistcoat, gold pocket square, a generic gold wings brooch.
Signature item: a key fob shaped like a small airplane. Iconic detail: gold braid.
Color palette: teal, navy, warm yellow.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Kapten Hary, an Indonesian man in his mid 50s, a driver.
Hair: silver hair under a navy captain cap with gold braid and no logos.
Face: warm light-brown skin, dark brown eyes, aviator sunglasses tucked in his pocket, distinguished smile.
Outfit: long teal coat over a dark waistcoat, gold pocket square, a generic gold wings brooch.
Signature item: a key fob shaped like a small airplane. Iconic detail: gold braid.
Color palette: teal, navy, warm yellow.
Pose: saluting lightly with two fingers.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — saluting lightly with two fingers. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and ruby red, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: silver hair under a navy captain cap with gold braid and no logos; long teal coat over a dark waistcoat, gold pocket square, a generic gold wings brooch; a key fob shaped like a small airplane. No text, no card frame, no logo, no watermark.
```

### Nadine — "Suara Merdu" · `nadine` · B · Uncommon

Resepsionis · Penyiar radio paruh waktu dengan suara menenangkan.

| | |
|---|---|
| Rambut | brown bob |
| Wajah | soft serene smile |
| Busana | burgundy blazer with silver accents and a headset with a tiny microphone |
| Benda khas | a vintage radio microphone |
| Ciri ikonik | sound-wave earrings |
| Pose | speaking softly into the microphone |
| Palet | burgundy, silver grey, white (#6b2737, #95a5a6, #f5f5f4) |
| Latar potret | green polos |
| Watak | Lembut |
| Benda di tangan | the microphone |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a shy, gentle smile with a faint blush, both hands holding the microphone near the chest, head tilted down a little |
| `talk.png` | speaking softly: the microphone held close to the chest with both hands, a slight lean forward, eyes meeting the viewer timidly |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Nadine, an Indonesian woman in her late 20s, a receptionist.
Hair: brown bob.
Face: fair skin, dark brown eyes, soft serene smile.
Outfit: burgundy blazer with silver accents and a headset with a tiny microphone.
Signature item: a vintage radio microphone. Iconic detail: sound-wave earrings.
Color palette: burgundy, silver grey, white.
Pose: speaking softly into the microphone.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — speaking softly into the microphone. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: brown bob; burgundy blazer with silver accents and a headset with a tiny microphone; a vintage radio microphone. No text, no card frame, no logo, no watermark.
```

### Sophia Lim — "Concierge Kelas Dunia" · `sophia` · S · Epic

Resepsionis · Mantan concierge hotel bintang lima.

| | |
|---|---|
| Rambut | an elegant ivory hijab with a pearl pin |
| Wajah | impeccable composed smile |
| Busana | long black coat over a rust vest, white headset, a gold crossed-keys brooch |
| Benda khas | a small silver service bell and a leather guest folio |
| Ciri ikonik | crossed-keys brooch |
| Pose | tapping the service bell |
| Palet | black, rust, gold (#111827, #7c2d12, #d4af37) |
| Latar potret | green polos |
| Watak | Elegan |
| Benda di tangan | the service bell |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a graceful, radiant smile, head tilted softly, fingertips lightly touching the cheek, the service bell held delicately in the other hand |
| `talk.png` | speaking with refined, flowing gestures: one hand extended palm-up with a gently curved wrist, shoulders turned slightly, the service bell held close |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Sophia Lim, an Indonesian woman in her early 30s, a receptionist.
Hair: an elegant ivory hijab with a pearl pin.
Face: warm light-brown skin, dark brown eyes, impeccable composed smile.
Outfit: long black coat over a rust vest, white headset, a gold crossed-keys brooch.
Signature item: a small silver service bell and a leather guest folio. Iconic detail: crossed-keys brooch.
Color palette: black, rust, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Sophia Lim, an Indonesian woman in her early 30s, a receptionist.
Hair: an elegant ivory hijab with a pearl pin.
Face: warm light-brown skin, dark brown eyes, impeccable composed smile.
Outfit: long black coat over a rust vest, white headset, a gold crossed-keys brooch.
Signature item: a small silver service bell and a leather guest folio. Iconic detail: crossed-keys brooch.
Color palette: black, rust, gold.
Pose: tapping the service bell.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — tapping the service bell. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: an elegant ivory hijab with a pearl pin; long black coat over a rust vest, white headset, a gold crossed-keys brooch; a small silver service bell and a leather guest folio. No text, no card frame, no logo, no watermark.
```

### Yanti — "Map Berwarna" · `yanti` · C · Common

Admin · Mengatur arsip dengan kode warna.

| | |
|---|---|
| Rambut | black hair in a bun spiked with colorful pens |
| Wajah | cheerful eyes |
| Busana | grey blouse |
| Benda khas | rainbow binder clips clipped along her sleeve |
| Ciri ikonik | pens in the bun |
| Pose | holding up a binder clip |
| Palet | warm grey, coral, sky blue (#4b5563, #f59e0b, #3b82f6) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | the binder clip |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the binder clip lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the binder clip waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Yanti, an Indonesian woman in her late 20s, an office administrator.
Hair: black hair in a bun spiked with colorful pens.
Face: warm light-brown skin, dark brown eyes, cheerful eyes.
Outfit: grey blouse.
Signature item: rainbow binder clips clipped along her sleeve. Iconic detail: pens in the bun.
Color palette: warm grey, coral, sky blue.
Pose: holding up a binder clip.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding up a binder clip. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: black hair in a bun spiked with colorful pens; grey blouse; rainbow binder clips clipped along her sleeve. No text, no card frame, no logo, no watermark.
```

### Feri Gunadi — "Arsip Digital" · `feri` · A · Rare

Admin · Memindai sepuluh tahun dokumen dalam seminggu.

| | |
|---|---|
| Rambut | short black hair |
| Wajah | glasses, focused calm |
| Busana | royal-blue vest over a white shirt, a USB drive on a cord around his neck |
| Benda khas | a handheld document scanner |
| Ciri ikonik | USB necklace |
| Pose | scanning a page in mid-air |
| Palet | royal blue, white, cyan (#1e3a8a, #f8fafc, #22d3ee) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | the handheld scanner |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the handheld scanner lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the handheld scanner waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Feri Gunadi, an Indonesian man in his early 30s, an office administrator.
Hair: short black hair.
Face: warm light-brown skin, dark brown eyes, glasses, focused calm.
Outfit: royal-blue vest over a white shirt, a USB drive on a cord around his neck.
Signature item: a handheld document scanner. Iconic detail: USB necklace.
Color palette: royal blue, white, cyan.
Pose: scanning a page in mid-air.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — scanning a page in mid-air. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: short black hair; royal-blue vest over a white shirt, a USB drive on a cord around his neck; a handheld document scanner. No text, no card frame, no logo, no watermark.
```

### Kevin Tanoto — "Pitch Deck Maut" · `kevin2` · A · Rare

Pemasaran · Pemasar startup yang ingin menjual jasa profesional.

| | |
|---|---|
| Rambut | chestnut quiff |
| Wajah | trimmed beard, persuasive grin |
| Busana | charcoal suit with no tie and a burnt-orange pocket square |
| Benda khas | a presentation clicker with a laser dot and a tablet showing a slide |
| Ciri ikonik | laser dot |
| Pose | clicking to the next slide |
| Palet | navy, burnt orange, dark slate (#24323f, #d35400, #374151) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | the slide clicker |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the slide clicker lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the slide clicker waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Kevin Tanoto, an Indonesian man in his early 30s, a marketing specialist.
Hair: chestnut quiff.
Face: medium tan skin, dark brown eyes, trimmed beard, persuasive grin.
Outfit: charcoal suit with no tie and a burnt-orange pocket square.
Signature item: a presentation clicker with a laser dot and a tablet showing a slide. Iconic detail: laser dot.
Color palette: navy, burnt orange, dark slate.
Pose: clicking to the next slide.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — clicking to the next slide. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: chestnut quiff; charcoal suit with no tie and a burnt-orange pocket square; a presentation clicker with a laser dot and a tablet showing a slide. No text, no card frame, no logo, no watermark.
```

### Bella Kusnadi — "Ratu Branding" · `bella` · S · Unique

Pemasaran · Membangun merek tiga firma terkenal dari nol.

| | |
|---|---|
| Rambut | silver-grey high ponytail |
| Wajah | dramatic winged eyeliner, gold earrings |
| Busana | a dramatic violet cape-blazer draped over the shoulders, rust silk blouse, oversized gold hoop earrings |
| Benda khas | a microphone with a gold band and a fan of brand mood-board cards |
| Ciri ikonik | cape-blazer silhouette |
| Pose | fanning the mood-board cards beside her face, microphone in the other hand |
| Palet | violet, rust, warm yellow (#4c1d95, #7c2d12, #fbbf24) |
| Latar potret | green polos |
| Watak | Elegan |
| Benda di tangan | the mood-board cards |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a graceful, radiant smile, head tilted softly, fingertips lightly touching the cheek, the mood-board cards held delicately in the other hand |
| `talk.png` | speaking with refined, flowing gestures: one hand extended palm-up with a gently curved wrist, shoulders turned slightly, the mood-board cards held close |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Bella Kusnadi, an Indonesian woman in her mid 30s, a marketing specialist.
Hair: silver-grey high ponytail.
Face: brown skin, dark brown eyes, dramatic winged eyeliner, gold earrings.
Outfit: a dramatic violet cape-blazer draped over the shoulders, rust silk blouse, oversized gold hoop earrings.
Signature item: a microphone with a gold band and a fan of brand mood-board cards. Iconic detail: cape-blazer silhouette.
Color palette: violet, rust, warm yellow.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Bella Kusnadi, an Indonesian woman in her mid 30s, a marketing specialist.
Hair: silver-grey high ponytail.
Face: brown skin, dark brown eyes, dramatic winged eyeliner, gold earrings.
Outfit: a dramatic violet cape-blazer draped over the shoulders, rust silk blouse, oversized gold hoop earrings.
Signature item: a microphone with a gold band and a fan of brand mood-board cards. Iconic detail: cape-blazer silhouette.
Color palette: violet, rust, warm yellow.
Pose: fanning the mood-board cards beside her face, microphone in the other hand.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — fanning the mood-board cards beside her face, microphone in the other hand. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and ruby red, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: silver-grey high ponytail; a dramatic violet cape-blazer draped over the shoulders, rust silk blouse, oversized gold hoop earrings; a microphone with a gold band and a fan of brand mood-board cards. No text, no card frame, no logo, no watermark.
```

### Robi Saputra — "Skrip Otomatis" · `robi` · B · Uncommon

IT · Juara hackathon yang mengotomatisasi rekap bukti potong.

| | |
|---|---|
| Rambut | black spiky hair |
| Wajah | glasses, excited grin |
| Busana | open blazer over a graphic tee, a hackathon lanyard |
| Benda khas | a sticker-covered laptop and a rubber duck |
| Ciri ikonik | rubber duck |
| Pose | holding the rubber duck up triumphantly |
| Palet | black, emerald green, warm yellow (#0f172a, #22c55e, #facc15) |
| Latar potret | magenta polos |
| Watak | Ceria |
| Benda di tangan | the rubber duck |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the rubber duck lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the rubber duck waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Robi Saputra, an Indonesian man in his early 20s, an IT specialist.
Hair: black spiky hair.
Face: warm light-brown skin, dark brown eyes, glasses, excited grin.
Outfit: open blazer over a graphic tee, a hackathon lanyard.
Signature item: a sticker-covered laptop and a rubber duck. Iconic detail: rubber duck.
Color palette: black, emerald green, warm yellow.
Pose: holding the rubber duck up triumphantly.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the rubber duck up triumphantly. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: black spiky hair; open blazer over a graphic tee, a hackathon lanyard; a sticker-covered laptop and a rubber duck. No text, no card frame, no logo, no watermark.
```

### Ines Wardhani — "Arsitek Siber" · `ines` · S · Unique

IT · Pernah menjaga sistem bank sentral.

| | |
|---|---|
| Rambut | long black hair |
| Wajah | glasses, cool composed gaze |
| Busana | cropped teal leather jacket over a dark grey turtleneck, a gold padlock pendant |
| Benda khas | a slim laptop and a hardware security key on a lanyard |
| Ciri ikonik | padlock pendant |
| Pose | closing the laptop with one hand, the security key held up in the other |
| Palet | teal, dark slate, warm yellow (#0f766e, #3b3b5c, #fbbf24) |
| Latar potret | magenta polos |
| Watak | Analitis |
| Benda di tangan | the security key |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the security key as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the security key held steadily in the other hand, calm, direct gaze |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Ines Wardhani, an Indonesian woman in her early 30s, an IT specialist.
Hair: long black hair.
Face: warm light-brown skin, dark brown eyes, glasses, cool composed gaze.
Outfit: cropped teal leather jacket over a dark grey turtleneck, a gold padlock pendant.
Signature item: a slim laptop and a hardware security key on a lanyard. Iconic detail: padlock pendant.
Color palette: teal, dark slate, warm yellow.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Ines Wardhani, an Indonesian woman in her early 30s, an IT specialist.
Hair: long black hair.
Face: warm light-brown skin, dark brown eyes, glasses, cool composed gaze.
Outfit: cropped teal leather jacket over a dark grey turtleneck, a gold padlock pendant.
Signature item: a slim laptop and a hardware security key on a lanyard. Iconic detail: padlock pendant.
Color palette: teal, dark slate, warm yellow.
Pose: closing the laptop with one hand, the security key held up in the other.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — closing the laptop with one hand, the security key held up in the other. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and ruby red, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: long black hair; cropped teal leather jacket over a dark grey turtleneck, a gold padlock pendant; a slim laptop and a hardware security key on a lanyard. No text, no card frame, no logo, no watermark.
```

### Dodi Firmanto, S.H. — "Kontrak Rapi" · `dodi` · B · Uncommon

Legal · Membaca kontrak sampai catatan kaki.

| | |
|---|---|
| Rambut | black spiky hair with reading glasses pushed up on his head |
| Wajah | studious frown |
| Busana | navy suit |
| Benda khas | a contract dense with footnotes and a red pen |
| Ciri ikonik | red pen |
| Pose | circling a footnote |
| Palet | navy, crimson, cream (#1f2a44, #b91c1c, #e5e7eb) |
| Latar potret | green polos |
| Watak | Analitis |
| Benda di tangan | the contract |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the contract as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the contract held steadily in the other hand, calm, direct gaze |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Dodi Firmanto, S.H., an Indonesian man in his late 20s, a legal officer.
Hair: black spiky hair with reading glasses pushed up on his head.
Face: warm light-brown skin, dark brown eyes, studious frown.
Outfit: navy suit.
Signature item: a contract dense with footnotes and a red pen. Iconic detail: red pen.
Color palette: navy, crimson, cream.
Pose: circling a footnote.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — circling a footnote. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: black spiky hair with reading glasses pushed up on his head; navy suit; a contract dense with footnotes and a red pen. No text, no card frame, no logo, no watermark.
```

### Fatma Zahra, S.H., M.H. — "Ahli Litigasi" · `fatma` · S · Unique

Legal · Mantan panitera yang paham seluk-beluk persidangan.

| | |
|---|---|
| Rambut | a deep violet hijab with a gold edge |
| Wajah | pearl earrings, unshakable gaze |
| Busana | violet long coat over a black robe-like jacket and slate vest, gold brooch and gold pocket square |
| Benda khas | a ribbon-bound court file and a fountain pen |
| Ciri ikonik | gold-edged hijab |
| Pose | holding the court file before her like a shield |
| Palet | violet, slate blue, coral (#4c1d95, #2d3b55, #f39c12) |
| Latar potret | green polos |
| Watak | Tegas |
| Benda di tangan | the court file |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a confident, triumphant smile, chin up, one fist clenched in a small victory gesture, the court file raised in the other hand |
| `talk.png` | arguing a point forcefully: leaning forward, pointing straight at the viewer, the court file gripped firmly in the other hand |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Fatma Zahra, S.H., M.H., an Indonesian woman in her mid 40s, a legal officer.
Hair: a deep violet hijab with a gold edge.
Face: warm tan skin, dark brown eyes, pearl earrings, unshakable gaze.
Outfit: violet long coat over a black robe-like jacket and slate vest, gold brooch and gold pocket square.
Signature item: a ribbon-bound court file and a fountain pen. Iconic detail: gold-edged hijab.
Color palette: violet, slate blue, coral.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Fatma Zahra, S.H., M.H., an Indonesian woman in her mid 40s, a legal officer.
Hair: a deep violet hijab with a gold edge.
Face: warm tan skin, dark brown eyes, pearl earrings, unshakable gaze.
Outfit: violet long coat over a black robe-like jacket and slate vest, gold brooch and gold pocket square.
Signature item: a ribbon-bound court file and a fountain pen. Iconic detail: gold-edged hijab.
Color palette: violet, slate blue, coral.
Pose: holding the court file before her like a shield.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the court file before her like a shield. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and ruby red, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: a deep violet hijab with a gold edge; violet long coat over a black robe-like jacket and slate vest, gold brooch and gold pocket square; a ribbon-bound court file and a fountain pen. No text, no card frame, no logo, no watermark.
```

### Rio Ananda — "Jaring Talenta" · `rio` · B · Uncommon

SDM · Selalu punya daftar kandidat di saku.

| | |
|---|---|
| Rambut | silver-white spiky hair |
| Wajah | friendly wink |
| Busana | chocolate-brown blazer with a red tie |
| Benda khas | a fan of business cards |
| Ciri ikonik | business cards |
| Pose | flicking out a business card |
| Palet | chocolate brown, crimson, cream (#5b3a29, #e74c3c, #d0d0d0) |
| Latar potret | green polos |
| Watak | Santai |
| Benda di tangan | the business card |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | an easygoing grin, eyes half-closed in amusement, one hand scratching the back of the head, the business card dangling loosely from the other |
| `talk.png` | chatting casually: a lazy shrug with one hand out, head tilted, the business card held loosely in the other hand |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Rio Ananda, an Indonesian man in his around 30, a recruiter.
Hair: silver-white spiky hair.
Face: warm tan skin, dark brown eyes, friendly wink.
Outfit: chocolate-brown blazer with a red tie.
Signature item: a fan of business cards. Iconic detail: business cards.
Color palette: chocolate brown, crimson, cream.
Pose: flicking out a business card.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — flicking out a business card. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: silver-white spiky hair; chocolate-brown blazer with a red tie; a fan of business cards. No text, no card frame, no logo, no watermark.
```

### Gita Paramitha — "Headhunter Elit" · `gita` · S · Epic

SDM · Memburu eksekutif lintas negara.

| | |
|---|---|
| Rambut | a smoke-grey hijab |
| Wajah | elegant decisive eyes |
| Busana | a camel trench coat over an indigo vest, a gold compass brooch |
| Benda khas | a passport full of colorful entry stamps |
| Ciri ikonik | compass brooch |
| Pose | flipping the passport open |
| Palet | burnt orange, slate blue, gold (#a16207, #3d3a6b, #d4af37) |
| Latar potret | green polos |
| Watak | Elegan |
| Benda di tangan | the passport |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a graceful, radiant smile, head tilted softly, fingertips lightly touching the cheek, the passport held delicately in the other hand |
| `talk.png` | speaking with refined, flowing gestures: one hand extended palm-up with a gently curved wrist, shoulders turned slightly, the passport held close |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Gita Paramitha, an Indonesian woman in her late 30s, a recruiter.
Hair: a smoke-grey hijab.
Face: medium tan skin, dark brown eyes, elegant decisive eyes.
Outfit: a camel trench coat over an indigo vest, a gold compass brooch.
Signature item: a passport full of colorful entry stamps. Iconic detail: compass brooch.
Color palette: burnt orange, slate blue, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Gita Paramitha, an Indonesian woman in her late 30s, a recruiter.
Hair: a smoke-grey hijab.
Face: medium tan skin, dark brown eyes, elegant decisive eyes.
Outfit: a camel trench coat over an indigo vest, a gold compass brooch.
Signature item: a passport full of colorful entry stamps. Iconic detail: compass brooch.
Color palette: burnt orange, slate blue, gold.
Pose: flipping the passport open.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — flipping the passport open. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: a smoke-grey hijab; a camel trench coat over an indigo vest, a gold compass brooch; a passport full of colorful entry stamps. No text, no card frame, no logo, no watermark.
```

### Hendro Kusumo — "Hemat Cermat" · `hendro` · B · Uncommon

Keuangan · Bendahara koperasi yang tak pernah salah sen.

| | |
|---|---|
| Rambut | short black hair |
| Wajah | frugal satisfied smile |
| Busana | plain grey cardigan over a batik shirt |
| Benda khas | an old metal cash box and a coin purse |
| Ciri ikonik | cash box |
| Pose | patting the cash box |
| Palet | warm grey, burnt orange, cream (#4b5563, #a16207, #d6d3d1) |
| Latar potret | green polos |
| Watak | Ramah |
| Benda di tangan | the cash box |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a warm, welcoming smile, head tilted, one hand raised in a friendly wave, the cash box held comfortably in the other |
| `talk.png` | talking kindly as if giving advice: one hand open with the palm up, leaning slightly toward the viewer, the cash box in the other hand, encouraging eyes |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Hendro Kusumo, an Indonesian man in his mid 40s, a finance officer.
Hair: short black hair.
Face: warm light-brown skin, dark brown eyes, frugal satisfied smile.
Outfit: plain grey cardigan over a batik shirt.
Signature item: an old metal cash box and a coin purse. Iconic detail: cash box.
Color palette: warm grey, burnt orange, cream.
Pose: patting the cash box.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — patting the cash box. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: short black hair; plain grey cardigan over a batik shirt; an old metal cash box and a coin purse. No text, no card frame, no logo, no watermark.
```

### Alicia Gunawan — "Treasury Genius" · `alicia` · SS · Legendary

Keuangan · Mantan treasurer konglomerat yang menghemat triliunan.

| | |
|---|---|
| Rambut | dark brown hair in a chic twisted bun |
| Wajah | gold earrings, cool genius smile |
| Busana | a sharply tailored violet double-breasted blazer-dress with gold buttons, chocolate leather gloves, gold earrings |
| Benda khas | a gold-finish financial calculator and a tablet showing exchange rates |
| Ciri ikonik | gold buttons and leather gloves |
| Pose | tapping the calculator with a gloved finger, tablet tucked under her arm |
| Palet | violet, chocolate brown, amber (#4c1d95, #5b3a29, #ff9f43) |
| Latar potret | green polos |
| Watak | Elegan |
| Benda di tangan | the calculator |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a graceful, radiant smile, head tilted softly, fingertips lightly touching the cheek, the calculator held delicately in the other hand |
| `talk.png` | speaking with refined, flowing gestures: one hand extended palm-up with a gently curved wrist, shoulders turned slightly, the calculator held close |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Alicia Gunawan, an Indonesian woman in her early 40s, a finance officer.
Hair: dark brown hair in a chic twisted bun.
Face: medium tan skin, dark brown eyes, gold earrings, cool genius smile.
Outfit: a sharply tailored violet double-breasted blazer-dress with gold buttons, chocolate leather gloves, gold earrings.
Signature item: a gold-finish financial calculator and a tablet showing exchange rates. Iconic detail: gold buttons and leather gloves.
Color palette: violet, chocolate brown, amber.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Alicia Gunawan, an Indonesian woman in her early 40s, a finance officer.
Hair: dark brown hair in a chic twisted bun.
Face: medium tan skin, dark brown eyes, gold earrings, cool genius smile.
Outfit: a sharply tailored violet double-breasted blazer-dress with gold buttons, chocolate leather gloves, gold earrings.
Signature item: a gold-finish financial calculator and a tablet showing exchange rates. Iconic detail: gold buttons and leather gloves.
Color palette: violet, chocolate brown, amber.
Pose: tapping the calculator with a gloved finger, tablet tucked under her arm.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — tapping the calculator with a gloved finger, tablet tucked under her arm. Background: a striking graphic composition of large gold-foil shapes, bold amber orange and navy blocks, stylized light rays drawn as graphic shapes, halftone and ink splashes; dramatic low camera angle, cinematic rim light, star presence like an editorial fashion shoot. Same face, hair, outfit and signature item as described: dark brown hair in a chic twisted bun; a sharply tailored violet double-breasted blazer-dress with gold buttons, chocolate leather gloves, gold earrings; a gold-finish financial calculator and a tablet showing exchange rates. No text, no card frame, no logo, no watermark.
```

### Arya Nugraha — "Rajin Bertanya" · `arya2` · C · Common

Associate · Mencatat semua jawaban di buku saku.

| | |
|---|---|
| Rambut | black slicked hair |
| Wajah | earnest eyes |
| Busana | white shirt with a navy tie |
| Benda khas | a pocket notebook and pen |
| Ciri ikonik | pocket notebook |
| Pose | raising his hand to ask a question |
| Palet | cream, navy, sky blue (#e5e7eb, #1f2a44, #60a5fa) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | the pocket notebook |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the pocket notebook lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the pocket notebook waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Arya Nugraha, an Indonesian man in his early 20s, a junior tax associate.
Hair: black slicked hair.
Face: warm light-brown skin, dark brown eyes, earnest eyes.
Outfit: white shirt with a navy tie.
Signature item: a pocket notebook and pen. Iconic detail: pocket notebook.
Color palette: cream, navy, sky blue.
Pose: raising his hand to ask a question.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — raising his hand to ask a question. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: black slicked hair; white shirt with a navy tie; a pocket notebook and pen. No text, no card frame, no logo, no watermark.
```

### Salsabila — "Cepat Belajar" · `salsa` · B · Uncommon

Associate · Juara olimpiade akuntansi yang memilih jalur pajak.

| | |
|---|---|
| Rambut | chestnut bob |
| Wajah | bright clever eyes |
| Busana | grey blazer with an olympiad medal pin |
| Benda khas | flashcards and a coffee |
| Ciri ikonik | medal pin |
| Pose | fanning the flashcards |
| Palet | warm grey, sea green, warm yellow (#58606b, #16a085, #fbbf24) |
| Latar potret | magenta polos |
| Watak | Ceria |
| Benda di tangan | the flashcards |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the flashcards lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the flashcards waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Salsabila, an Indonesian woman in her early 20s, a junior tax associate.
Hair: chestnut bob.
Face: light tan skin, dark brown eyes, bright clever eyes.
Outfit: grey blazer with an olympiad medal pin.
Signature item: flashcards and a coffee. Iconic detail: medal pin.
Color palette: warm grey, sea green, warm yellow.
Pose: fanning the flashcards.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — fanning the flashcards. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: chestnut bob; grey blazer with an olympiad medal pin; flashcards and a coffee. No text, no card frame, no logo, no watermark.
```

### Irfan Hakim — "Teliti Berlapis" · `irfan` · B · Uncommon

Senior · Memeriksa ulang setiap angka tiga kali.

| | |
|---|---|
| Rambut | short brown hair |
| Wajah | meticulous gaze |
| Busana | grey suit |
| Benda khas | a ledger with three transparent overlay sheets |
| Ciri ikonik | three bookmarks |
| Pose | lifting the overlay sheets |
| Palet | warm grey, white, emerald green (#475569, #f5f5f4, #4ade80) |
| Latar potret | green polos |
| Watak | Analitis |
| Benda di tangan | the overlay sheets |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the overlay sheets as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the overlay sheets held steadily in the other hand, calm, direct gaze |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Irfan Hakim, an Indonesian man in his early 30s, a senior tax associate.
Hair: short brown hair.
Face: fair skin, dark brown eyes, meticulous gaze.
Outfit: grey suit.
Signature item: a ledger with three transparent overlay sheets. Iconic detail: three bookmarks.
Color palette: warm grey, white, emerald green.
Pose: lifting the overlay sheets.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — lifting the overlay sheets. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: short brown hair; grey suit; a ledger with three transparent overlay sheets. No text, no card frame, no logo, no watermark.
```

### Melati Sari — "Faktur Bersih" · `melati` · A · Rare

Senior · Tak pernah meloloskan faktur bermasalah.

| | |
|---|---|
| Rambut | long black hair with a jasmine flower clip |
| Wajah | serene confident smile |
| Busana | royal-blue vest over a white blouse |
| Benda khas | a stack of crisp invoices with a green check stamp |
| Ciri ikonik | jasmine flower clip |
| Pose | stamping an invoice |
| Palet | royal blue, white, mint (#1e3a8a, #f8fafc, #86efac) |
| Latar potret | magenta polos |
| Watak | Tegas |
| Benda di tangan | the stamp |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a confident, triumphant smile, chin up, one fist clenched in a small victory gesture, the stamp raised in the other hand |
| `talk.png` | arguing a point forcefully: leaning forward, pointing straight at the viewer, the stamp gripped firmly in the other hand |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Melati Sari, an Indonesian woman in her late 20s, a senior tax associate.
Hair: long black hair with a jasmine flower clip.
Face: warm light-brown skin, dark brown eyes, serene confident smile.
Outfit: royal-blue vest over a white blouse.
Signature item: a stack of crisp invoices with a green check stamp. Iconic detail: jasmine flower clip.
Color palette: royal blue, white, mint.
Pose: stamping an invoice.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — stamping an invoice. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: long black hair with a jasmine flower clip; royal-blue vest over a white blouse; a stack of crisp invoices with a green check stamp. No text, no card frame, no logo, no watermark.
```

### Bastian Lubis — "Negosiator Ulung" · `bastian` · A · Rare

Manajer · Memenangkan negosiasi fee tanpa mengorbankan etika.

| | |
|---|---|
| Rambut | black spiky hair |
| Wajah | glasses, persuasive smile |
| Busana | navy suit with a rust waistcoat and a Mandailing ulos pocket square |
| Benda khas | a contract and a gold pen |
| Ciri ikonik | ulos pocket square |
| Pose | offering the gold pen |
| Palet | navy, rust, gold (#1f2a44, #7c2d12, #e8b04a) |
| Latar potret | green polos |
| Watak | Elegan |
| Benda di tangan | the gold pen |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a graceful, radiant smile, head tilted softly, fingertips lightly touching the cheek, the gold pen held delicately in the other hand |
| `talk.png` | speaking with refined, flowing gestures: one hand extended palm-up with a gently curved wrist, shoulders turned slightly, the gold pen held close |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Bastian Lubis, an Indonesian man in his late 30s, a tax manager.
Hair: black spiky hair.
Face: fair skin, dark brown eyes, glasses, persuasive smile.
Outfit: navy suit with a rust waistcoat and a Mandailing ulos pocket square.
Signature item: a contract and a gold pen. Iconic detail: ulos pocket square.
Color palette: navy, rust, gold.
Pose: offering the gold pen.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — offering the gold pen. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: black spiky hair; navy suit with a rust waistcoat and a Mandailing ulos pocket square; a contract and a gold pen. No text, no card frame, no logo, no watermark.
```

### Citra Dewanti — "Penjaga Mutu" · `citra` · S · Epic

Manajer · Manajer quality review dengan standar tertinggi.

| | |
|---|---|
| Rambut | brown long hair |
| Wajah | exacting gaze through a monocle-style loupe |
| Busana | a violet cropped tweed jacket over an indigo blouse, gold brooch |
| Benda khas | a quality-review stamp and annotated pages |
| Ciri ikonik | monocle loupe |
| Pose | raising the review stamp |
| Palet | violet, chocolate brown, gold (#4c1d95, #5b3a29, #e8b04a) |
| Latar potret | green polos |
| Watak | Tegas |
| Benda di tangan | the review stamp |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a confident, triumphant smile, chin up, one fist clenched in a small victory gesture, the review stamp raised in the other hand |
| `talk.png` | arguing a point forcefully: leaning forward, pointing straight at the viewer, the review stamp gripped firmly in the other hand |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Citra Dewanti, an Indonesian woman in her late 30s, a tax manager.
Hair: brown long hair.
Face: brown skin, dark brown eyes, exacting gaze through a monocle-style loupe.
Outfit: a violet cropped tweed jacket over an indigo blouse, gold brooch.
Signature item: a quality-review stamp and annotated pages. Iconic detail: monocle loupe.
Color palette: violet, chocolate brown, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Citra Dewanti, an Indonesian woman in her late 30s, a tax manager.
Hair: brown long hair.
Face: brown skin, dark brown eyes, exacting gaze through a monocle-style loupe.
Outfit: a violet cropped tweed jacket over an indigo blouse, gold brooch.
Signature item: a quality-review stamp and annotated pages. Iconic detail: monocle loupe.
Color palette: violet, chocolate brown, gold.
Pose: raising the review stamp.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — raising the review stamp. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: brown long hair; a violet cropped tweed jacket over an indigo blouse, gold brooch; a quality-review stamp and annotated pages. No text, no card frame, no logo, no watermark.
```

### Darmawan Putra — "Pemburu Proyek" · `darmawan` · S · Epic

Direktur · Membawa klien grade tinggi lewat jejaringnya.

| | |
|---|---|
| Rambut | black slicked-back hair |
| Wajah | charismatic smile |
| Busana | long black coat over a dark vest and gold tie, gold brooch |
| Benda khas | a leather portfolio and a golf-ball lapel pin |
| Ciri ikonik | golf-ball pin |
| Pose | portfolio tucked under his arm, hand extended for a handshake |
| Palet | black, dark slate, gold (#111827, #3b3b5c, #e8b04a) |
| Latar potret | green polos |
| Watak | Ramah |
| Benda di tangan | the leather portfolio |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a warm, welcoming smile, head tilted, one hand raised in a friendly wave, the leather portfolio held comfortably in the other |
| `talk.png` | talking kindly as if giving advice: one hand open with the palm up, leaning slightly toward the viewer, the leather portfolio in the other hand, encouraging eyes |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Darmawan Putra, an Indonesian man in his late 40s, a tax director.
Hair: black slicked-back hair.
Face: warm light-brown skin, dark brown eyes, charismatic smile.
Outfit: long black coat over a dark vest and gold tie, gold brooch.
Signature item: a leather portfolio and a golf-ball lapel pin. Iconic detail: golf-ball pin.
Color palette: black, dark slate, gold.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Darmawan Putra, an Indonesian man in his late 40s, a tax director.
Hair: black slicked-back hair.
Face: warm light-brown skin, dark brown eyes, charismatic smile.
Outfit: long black coat over a dark vest and gold tie, gold brooch.
Signature item: a leather portfolio and a golf-ball lapel pin. Iconic detail: golf-ball pin.
Color palette: black, dark slate, gold.
Pose: portfolio tucked under his arm, hand extended for a handshake.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — portfolio tucked under his arm, hand extended for a handshake. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: black slicked-back hair; long black coat over a dark vest and gold tie, gold brooch; a leather portfolio and a golf-ball lapel pin. No text, no card frame, no logo, no watermark.
```

### Kartika Sari Dewi — "Visi Global" · `kartika` · S · Unique

Direktur · Mantan direktur pajak multinasional.

| | |
|---|---|
| Rambut | a black silk hijab with gold embroidery |
| Wajah | gold earrings, regal calm |
| Busana | black long coat with gold trim over a charcoal vest, globe-shaped gold brooch, gold pocket square |
| Benda khas | a world-atlas book |
| Ciri ikonik | gold-embroidered hijab |
| Pose | hand resting on the atlas |
| Palet | black, dark slate, pink (#111827, #374151, #ff4d6d) |
| Latar potret | green polos |
| Watak | Berwibawa |
| Benda di tangan | the atlas |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a dignified, approving smile with a slight nod; shoulders relaxed, one hand opening at chest height in a gracious gesture while the other rests on the atlas |
| `talk.png` | speaking with quiet authority: one hand raised at chest height with the index finger lifted as if stating a ruling, the atlas held steadily in the other hand, a slight forward lean |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Kartika Sari Dewi, an Indonesian woman in her around 50, a tax director.
Hair: a black silk hijab with gold embroidery.
Face: warm light-brown skin, dark brown eyes, gold earrings, regal calm.
Outfit: black long coat with gold trim over a charcoal vest, globe-shaped gold brooch, gold pocket square.
Signature item: a world-atlas book. Iconic detail: gold-embroidered hijab.
Color palette: black, dark slate, pink.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Kartika Sari Dewi, an Indonesian woman in her around 50, a tax director.
Hair: a black silk hijab with gold embroidery.
Face: warm light-brown skin, dark brown eyes, gold earrings, regal calm.
Outfit: black long coat with gold trim over a charcoal vest, globe-shaped gold brooch, gold pocket square.
Signature item: a world-atlas book. Iconic detail: gold-embroidered hijab.
Color palette: black, dark slate, pink.
Pose: hand resting on the atlas.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — hand resting on the atlas. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and ruby red, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: a black silk hijab with gold embroidery; black long coat with gold trim over a charcoal vest, globe-shaped gold brooch, gold pocket square; a world-atlas book. No text, no card frame, no logo, no watermark.
```

### Hiroshi Tanaka — "Analis Kesebandingan" · `hiroshi` · S · Epic

Transfer pricing · Analis TP asal Osaka yang fasih berbahasa Indonesia.

| | |
|---|---|
| Rambut | brown spiky hair |
| Wajah | neat short beard, friendly focus |
| Busana | an indigo chore-coat style blazer over a burgundy knit vest and white shirt, an indigo tie-dye (jumputan and shibori) pocket square |
| Benda khas | a tablet showing a grid of comparable companies |
| Ciri ikonik | indigo tie-dye pocket square |
| Pose | swiping across the tablet |
| Palet | midnight indigo, burgundy, crimson (#1e1b4b, #6b2737, #e74c3c) |
| Latar potret | green polos |
| Watak | Analitis |
| Benda di tangan | the tablet |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the tablet as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the tablet held steadily in the other hand, calm, direct gaze |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Hiroshi Tanaka, a Japanese man in his late 30s, a transfer-pricing specialist.
Hair: brown spiky hair.
Face: light skin, dark brown eyes, neat short beard, friendly focus.
Outfit: an indigo chore-coat style blazer over a burgundy knit vest and white shirt, an indigo tie-dye (jumputan and shibori) pocket square.
Signature item: a tablet showing a grid of comparable companies. Iconic detail: indigo tie-dye pocket square.
Color palette: midnight indigo, burgundy, crimson.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Hiroshi Tanaka, a Japanese man in his late 30s, a transfer-pricing specialist.
Hair: brown spiky hair.
Face: light skin, dark brown eyes, neat short beard, friendly focus.
Outfit: an indigo chore-coat style blazer over a burgundy knit vest and white shirt, an indigo tie-dye (jumputan and shibori) pocket square.
Signature item: a tablet showing a grid of comparable companies. Iconic detail: indigo tie-dye pocket square.
Color palette: midnight indigo, burgundy, crimson.
Pose: swiping across the tablet.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — swiping across the tablet. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: brown spiky hair; an indigo chore-coat style blazer over a burgundy knit vest and white shirt, an indigo tie-dye (jumputan and shibori) pocket square; a tablet showing a grid of comparable companies. No text, no card frame, no logo, no watermark.
```

### Amara Okafor — "Model Nilai Wajar" · `amara` · S · Unique

Transfer pricing · Ekonom TP lulusan London.

| | |
|---|---|
| Rambut | an emerald hijab wrapped in an elegant turban style |
| Wajah | gold earrings, brilliant confident smile |
| Busana | an indigo modern wrap suit with a handwoven amber-and-indigo stole and gold cuff bracelets |
| Benda khas | a tablet showing a valuation curve and a slim fountain pen |
| Ciri ikonik | handwoven stole |
| Pose | presenting the tablet, pen poised |
| Palet | midnight indigo, royal blue, amber (#1e1b4b, #1e3a8a, #ff9f43) |
| Latar potret | magenta polos |
| Watak | Elegan |
| Benda di tangan | the tablet |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a graceful, radiant smile, head tilted softly, fingertips lightly touching the cheek, the tablet held delicately in the other hand |
| `talk.png` | speaking with refined, flowing gestures: one hand extended palm-up with a gently curved wrist, shoulders turned slightly, the tablet held close |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Amara Okafor, a Nigerian-British woman in her late 30s, a transfer-pricing specialist.
Hair: an emerald hijab wrapped in an elegant turban style.
Face: deep brown skin, dark brown eyes, gold earrings, brilliant confident smile.
Outfit: an indigo modern wrap suit with a handwoven amber-and-indigo stole and gold cuff bracelets.
Signature item: a tablet showing a valuation curve and a slim fountain pen. Iconic detail: handwoven stole.
Color palette: midnight indigo, royal blue, amber.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Amara Okafor, a Nigerian-British woman in her late 30s, a transfer-pricing specialist.
Hair: an emerald hijab wrapped in an elegant turban style.
Face: deep brown skin, dark brown eyes, gold earrings, brilliant confident smile.
Outfit: an indigo modern wrap suit with a handwoven amber-and-indigo stole and gold cuff bracelets.
Signature item: a tablet showing a valuation curve and a slim fountain pen. Iconic detail: handwoven stole.
Color palette: midnight indigo, royal blue, amber.
Pose: presenting the tablet, pen poised.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — presenting the tablet, pen poised. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and ruby red, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: an emerald hijab wrapped in an elegant turban style; an indigo modern wrap suit with a handwoven amber-and-indigo stole and gold cuff bracelets; a tablet showing a valuation curve and a slim fountain pen. No text, no card frame, no logo, no watermark.
```

### Lim Wei Jie — "Jalur Treaty" · `wei` · S · Epic

Pajak internasional · Spesialis P3B Asia Pasifik.

| | |
|---|---|
| Rambut | black side-parted hair |
| Wajah | calm diplomatic smile |
| Busana | a violet double-breasted overcoat over a grey vest, a jade tie clip |
| Benda khas | a passport case and a treaty document tied with ribbon |
| Ciri ikonik | jade tie clip |
| Pose | presenting the treaty document |
| Palet | violet, dark slate, sea green (#4c1d95, #374151, #34d399) |
| Latar potret | blue polos |
| Watak | Analitis |
| Benda di tangan | the treaty document |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the treaty document as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the treaty document held steadily in the other hand, calm, direct gaze |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Lim Wei Jie, a Malaysian Chinese man in his mid 30s, an international tax specialist.
Hair: black side-parted hair.
Face: warm light-brown skin, dark brown eyes, calm diplomatic smile.
Outfit: a violet double-breasted overcoat over a grey vest, a jade tie clip.
Signature item: a passport case and a treaty document tied with ribbon. Iconic detail: jade tie clip.
Color palette: violet, dark slate, sea green.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Lim Wei Jie, a Malaysian Chinese man in his mid 30s, an international tax specialist.
Hair: black side-parted hair.
Face: warm light-brown skin, dark brown eyes, calm diplomatic smile.
Outfit: a violet double-breasted overcoat over a grey vest, a jade tie clip.
Signature item: a passport case and a treaty document tied with ribbon. Iconic detail: jade tie clip.
Color palette: violet, dark slate, sea green.
Pose: presenting the treaty document.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat blue color (#0000FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — presenting the treaty document. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: black side-parted hair; a violet double-breasted overcoat over a grey vest, a jade tie clip; a passport case and a treaty document tied with ribbon. No text, no card frame, no logo, no watermark.
```

### Elena Petrova — "Arsitek GloBE" · `elena` · SS · Legendary

Pajak internasional · Pernah menyusun kebijakan pajak minimum global di forum internasional.

| | |
|---|---|
| Rambut | a pale silver hijab |
| Wajah | pearl earrings, cool composed gaze |
| Busana | an icy teal minimalist long coat with a high funnel collar over a dark vest |
| Benda khas | a glass paperweight globe engraved with a ring marked 15% |
| Ciri ikonik | funnel-collar coat |
| Pose | holding the glass globe on her palm, studying it |
| Palet | teal, cream, magenta pink (#0f766e, #e2e8f0, #ff7ad9) |
| Latar potret | magenta polos |
| Watak | Berwibawa |
| Benda di tangan | the glass globe |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a dignified, approving smile with a slight nod; shoulders relaxed, one hand opening at chest height in a gracious gesture while the other rests on the glass globe |
| `talk.png` | speaking with quiet authority: one hand raised at chest height with the index finger lifted as if stating a ruling, the glass globe held steadily in the other hand, a slight forward lean |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Elena Petrova, a Russian-born woman in her early 40s, an international tax specialist.
Hair: a pale silver hijab.
Face: fair skin, grey-blue eyes, pearl earrings, cool composed gaze.
Outfit: an icy teal minimalist long coat with a high funnel collar over a dark vest.
Signature item: a glass paperweight globe engraved with a ring marked 15%. Iconic detail: funnel-collar coat.
Color palette: teal, cream, magenta pink.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Elena Petrova, a Russian-born woman in her early 40s, an international tax specialist.
Hair: a pale silver hijab.
Face: fair skin, grey-blue eyes, pearl earrings, cool composed gaze.
Outfit: an icy teal minimalist long coat with a high funnel collar over a dark vest.
Signature item: a glass paperweight globe engraved with a ring marked 15%. Iconic detail: funnel-collar coat.
Color palette: teal, cream, magenta pink.
Pose: holding the glass globe on her palm, studying it.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the glass globe on her palm, studying it. Background: a striking graphic composition of large gold-foil shapes, bold amber orange and navy blocks, stylized light rays drawn as graphic shapes, halftone and ink splashes; dramatic low camera angle, cinematic rim light, star presence like an editorial fashion shoot. Same face, hair, outfit and signature item as described: a pale silver hijab; an icy teal minimalist long coat with a high funnel collar over a dark vest; a glass paperweight globe engraved with a ring marked 15%. No text, no card frame, no logo, no watermark.
```

### Nita Anggraini — "Buku Kas Rapi" · `nita` · C · Common

Akuntan (KJA) · Pembukuan warung tetangga beres di tangannya.

| | |
|---|---|
| Rambut | ponytail |
| Wajah | cheerful freckles |
| Busana | yellow cardigan over a navy blouse |
| Benda khas | a small cash book and a calculator |
| Ciri ikonik | yellow cardigan |
| Pose | tapping the calculator |
| Palet | pale gold, navy, coral (#fde68a, #1f2a44, #f97316) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | the calculator |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the calculator lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the calculator waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Nita Anggraini, an Indonesian woman in her early 20s, an accountant.
Hair: ponytail.
Face: warm light-brown skin, dark brown eyes, cheerful freckles.
Outfit: yellow cardigan over a navy blouse.
Signature item: a small cash book and a calculator. Iconic detail: yellow cardigan.
Color palette: pale gold, navy, coral.
Pose: tapping the calculator.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — tapping the calculator. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: ponytail; yellow cardigan over a navy blouse; a small cash book and a calculator. No text, no card frame, no logo, no watermark.
```

### Bagas Wicaksono — "Jurnal Kilat" · `bagas` · C · Common

Akuntan (KJA) · Mengetik jurnal secepat kilat.

| | |
|---|---|
| Rambut | black spiky hair |
| Wajah | determined grin |
| Busana | campus varsity jacket |
| Benda khas | a laptop with a lightning-bolt sticker |
| Ciri ikonik | lightning bolt |
| Pose | typing furiously |
| Palet | navy, warm yellow, sky blue (#1f2937, #facc15, #60a5fa) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | the laptop |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the laptop lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the laptop waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Bagas Wicaksono, an Indonesian man in his early 20s, an accountant.
Hair: black spiky hair.
Face: fair skin, dark brown eyes, determined grin.
Outfit: campus varsity jacket.
Signature item: a laptop with a lightning-bolt sticker. Iconic detail: lightning bolt.
Color palette: navy, warm yellow, sky blue.
Pose: typing furiously.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — typing furiously. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: black spiky hair; campus varsity jacket; a laptop with a lightning-bolt sticker. No text, no card frame, no logo, no watermark.
```

### Rosa Lumban — "Rekonsiliasi Jitu" · `rosa` · B · Uncommon

Akuntan (KJA) · Tak pernah membiarkan selisih bank lebih dari sehari.

| | |
|---|---|
| Rambut | a rose-pink hijab |
| Wajah | precise satisfied smile |
| Busana | white blouse with an ulos-trimmed scarf |
| Benda khas | a bank statement and ledger with matching green ticks |
| Ciri ikonik | ulos trim |
| Pose | matching two pages side by side |
| Palet | rose, white, emerald green (#be123c, #f5f5f4, #4ade80) |
| Latar potret | blue polos |
| Watak | Analitis |
| Benda di tangan | the two bank pages |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the two bank pages as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the two bank pages held steadily in the other hand, calm, direct gaze |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Rosa Lumban, an Indonesian woman in her late 20s, an accountant.
Hair: a rose-pink hijab.
Face: fair skin, dark brown eyes, precise satisfied smile.
Outfit: white blouse with an ulos-trimmed scarf.
Signature item: a bank statement and ledger with matching green ticks. Iconic detail: ulos trim.
Color palette: rose, white, emerald green.
Pose: matching two pages side by side.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat blue color (#0000FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — matching two pages side by side. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: a rose-pink hijab; white blouse with an ulos-trimmed scarf; a bank statement and ledger with matching green ticks. No text, no card frame, no logo, no watermark.
```

### Yohanes Bria — "Kompilasi Tepat" · `yohan` · B · Uncommon

Akuntan (KJA) · Penyusun laporan keuangan UMKM yang sabar.

| | |
|---|---|
| Rambut | dark plum-black hair |
| Wajah | patient smile |
| Busana | chocolate blazer with a tenun ikat scarf from Nusa Tenggara |
| Benda khas | a neatly bound financial statement |
| Ciri ikonik | tenun ikat scarf |
| Pose | presenting the bound report |
| Palet | chocolate brown, emerald green, burnt orange (#5b3a29, #27ae60, #b45309) |
| Latar potret | blue polos |
| Watak | Ramah |
| Benda di tangan | the bound report |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a warm, welcoming smile, head tilted, one hand raised in a friendly wave, the bound report held comfortably in the other |
| `talk.png` | talking kindly as if giving advice: one hand open with the palm up, leaning slightly toward the viewer, the bound report in the other hand, encouraging eyes |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Yohanes Bria, an Indonesian man in his early 30s, an accountant.
Hair: dark plum-black hair.
Face: brown skin, dark brown eyes, patient smile.
Outfit: chocolate blazer with a tenun ikat scarf from Nusa Tenggara.
Signature item: a neatly bound financial statement. Iconic detail: tenun ikat scarf.
Color palette: chocolate brown, emerald green, burnt orange.
Pose: presenting the bound report.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat blue color (#0000FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — presenting the bound report. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: dark plum-black hair; chocolate blazer with a tenun ikat scarf from Nusa Tenggara; a neatly bound financial statement. No text, no card frame, no logo, no watermark.
```

### Fitri Handayani — "Penyusutan Presisi" · `fitri` · A · Rare

Akuntan (KJA) · Hafal kelompok harta dan masa manfaatnya.

| | |
|---|---|
| Rambut | brown long hair |
| Wajah | precise confident gaze |
| Busana | grey suit with a royal-blue vest and crimson songket accents |
| Benda khas | a ruler and an asset-group chart |
| Ciri ikonik | songket accents |
| Pose | pointing the ruler at the chart |
| Palet | dark slate, crimson, royal blue (#4a4a4a, #c0392b, #1e3a8a) |
| Latar potret | green polos |
| Watak | Analitis |
| Benda di tangan | the ruler |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the ruler as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the ruler held steadily in the other hand, calm, direct gaze |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Fitri Handayani, an Indonesian woman in her early 30s, an accountant.
Hair: brown long hair.
Face: light tan skin, dark brown eyes, precise confident gaze.
Outfit: grey suit with a royal-blue vest and crimson songket accents.
Signature item: a ruler and an asset-group chart. Iconic detail: songket accents.
Color palette: dark slate, crimson, royal blue.
Pose: pointing the ruler at the chart.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — pointing the ruler at the chart. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: brown long hair; grey suit with a royal-blue vest and crimson songket accents; a ruler and an asset-group chart. No text, no card frame, no logo, no watermark.
```

### Kenneth Halim — "ERP Whisperer" · `ken` · A · Rare

Akuntan (KJA) · Bisa membaca log ERP.

| | |
|---|---|
| Rambut | black spiky hair |
| Wajah | earpiece, cool smirk |
| Busana | royal-blue vest over a white shirt |
| Benda khas | a tablet streaming lines of system logs |
| Ciri ikonik | log stream |
| Pose | listening to the tablet as if it whispers |
| Palet | royal blue, cyan, white (#1e3a8a, #0ea5e9, #f8fafc) |
| Latar potret | green polos |
| Watak | Nyentrik |
| Benda di tangan | the tablet |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a delighted lopsided grin, the tablet held up proudly at eye level, eyes bright |
| `talk.png` | rambling enthusiastically, eyes wide, one hand sketching shapes in the air, the tablet tucked under the arm |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Kenneth Halim, an Indonesian man in his early 30s, an accountant.
Hair: black spiky hair.
Face: warm light-brown skin, dark brown eyes, earpiece, cool smirk.
Outfit: royal-blue vest over a white shirt.
Signature item: a tablet streaming lines of system logs. Iconic detail: log stream.
Color palette: royal blue, cyan, white.
Pose: listening to the tablet as if it whispers.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — listening to the tablet as if it whispers. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: black spiky hair; royal-blue vest over a white shirt; a tablet streaming lines of system logs. No text, no card frame, no logo, no watermark.
```

### Dian Puspita — "Penutup Buku Tercepat" · `dian` · S · Epic

Akuntan (KJA) · Menutup buku 30 anak usaha dalam lima hari kerja.

| | |
|---|---|
| Rambut | plum-brown bob |
| Wajah | energetic sharp eyes |
| Busana | a teal cropped blazer with rolled sleeves over a royal-blue blouse |
| Benda khas | a stopwatch and a tall stack of thirty color-tabbed ledgers balanced on one arm |
| Ciri ikonik | color-tabbed ledgers |
| Pose | clicking the stopwatch while balancing the ledgers |
| Palet | teal, royal blue, sea green (#0f766e, #1e3a8a, #16a085) |
| Latar potret | blue polos |
| Watak | Tegas |
| Benda di tangan | the stopwatch |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a confident, triumphant smile, chin up, one fist clenched in a small victory gesture, the stopwatch raised in the other hand |
| `talk.png` | arguing a point forcefully: leaning forward, pointing straight at the viewer, the stopwatch gripped firmly in the other hand |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Dian Puspita, an Indonesian woman in her mid 30s, an accountant.
Hair: plum-brown bob.
Face: warm tan skin, dark brown eyes, energetic sharp eyes.
Outfit: a teal cropped blazer with rolled sleeves over a royal-blue blouse.
Signature item: a stopwatch and a tall stack of thirty color-tabbed ledgers balanced on one arm. Iconic detail: color-tabbed ledgers.
Color palette: teal, royal blue, sea green.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Dian Puspita, an Indonesian woman in her mid 30s, an accountant.
Hair: plum-brown bob.
Face: warm tan skin, dark brown eyes, energetic sharp eyes.
Outfit: a teal cropped blazer with rolled sleeves over a royal-blue blouse.
Signature item: a stopwatch and a tall stack of thirty color-tabbed ledgers balanced on one arm. Iconic detail: color-tabbed ledgers.
Color palette: teal, royal blue, sea green.
Pose: clicking the stopwatch while balancing the ledgers.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat blue color (#0000FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — clicking the stopwatch while balancing the ledgers. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: plum-brown bob; a teal cropped blazer with rolled sleeves over a royal-blue blouse; a stopwatch and a tall stack of thirty color-tabbed ledgers balanced on one arm. No text, no card frame, no logo, no watermark.
```

### Harun Effendi — "Arsitek Akuntansi" · `harun` · S · Unique

Akuntan (KJA) · Penyusun kebijakan akuntansi grup konglomerasi.

| | |
|---|---|
| Rambut | short grey hair |
| Wajah | gold earring, wise commanding gaze |
| Busana | a teal tailored double-breasted suit with a rust silk tie and a folded blueprint in the breast pocket |
| Benda khas | an unrolled blueprint of a corporate group structure |
| Ciri ikonik | blueprint in the breast pocket |
| Pose | unrolling the blueprint |
| Palet | teal, rust, amber (#0f766e, #7c2d12, #ff9f43) |
| Latar potret | magenta polos |
| Watak | Berwibawa |
| Benda di tangan | the rolled blueprint |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a dignified, approving smile with a slight nod; shoulders relaxed, one hand opening at chest height in a gracious gesture while the other rests on the rolled blueprint |
| `talk.png` | speaking with quiet authority: one hand raised at chest height with the index finger lifted as if stating a ruling, the rolled blueprint held steadily in the other hand, a slight forward lean |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Harun Effendi, an Indonesian man in his early 50s, an accountant.
Hair: short grey hair.
Face: warm light-brown skin, dark brown eyes, gold earring, wise commanding gaze.
Outfit: a teal tailored double-breasted suit with a rust silk tie and a folded blueprint in the breast pocket.
Signature item: an unrolled blueprint of a corporate group structure. Iconic detail: blueprint in the breast pocket.
Color palette: teal, rust, amber.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Harun Effendi, an Indonesian man in his early 50s, an accountant.
Hair: short grey hair.
Face: warm light-brown skin, dark brown eyes, gold earring, wise commanding gaze.
Outfit: a teal tailored double-breasted suit with a rust silk tie and a folded blueprint in the breast pocket.
Signature item: an unrolled blueprint of a corporate group structure. Iconic detail: blueprint in the breast pocket.
Color palette: teal, rust, amber.
Pose: unrolling the blueprint.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — unrolling the blueprint. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and ruby red, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: short grey hair; a teal tailored double-breasted suit with a rust silk tie and a folded blueprint in the breast pocket; an unrolled blueprint of a corporate group structure. No text, no card frame, no logo, no watermark.
```

### Aurelia Wijaya — "Akuntan Masa Depan" · `aurel` · SS · Legendary

Akuntan (KJA) · Pionir otomasi akuntansi berbasis kecerdasan buatan.

| | |
|---|---|
| Rambut | short asymmetric bob with a silver hair clip |
| Wajah | gold earrings, curious smile, AR glasses pushed up on her head |
| Busana | an indigo technical trench coat with subtle reflective piping over a dark turtleneck |
| Benda khas | a sleek tablet showing an automated ledger dashboard |
| Ciri ikonik | AR glasses |
| Pose | swiping on the tablet |
| Palet | midnight indigo, dark slate, amber (#1e1b4b, #3b3b5c, #ff9f43) |
| Latar potret | green polos |
| Watak | Analitis |
| Benda di tangan | the tablet |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the tablet as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the tablet held steadily in the other hand, calm, direct gaze |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Aurelia Wijaya, an Indonesian woman in her around 30, an accountant.
Hair: short asymmetric bob with a silver hair clip.
Face: warm light-brown skin, dark brown eyes, gold earrings, curious smile, AR glasses pushed up on her head.
Outfit: an indigo technical trench coat with subtle reflective piping over a dark turtleneck.
Signature item: a sleek tablet showing an automated ledger dashboard. Iconic detail: AR glasses.
Color palette: midnight indigo, dark slate, amber.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Aurelia Wijaya, an Indonesian woman in her around 30, an accountant.
Hair: short asymmetric bob with a silver hair clip.
Face: warm light-brown skin, dark brown eyes, gold earrings, curious smile, AR glasses pushed up on her head.
Outfit: an indigo technical trench coat with subtle reflective piping over a dark turtleneck.
Signature item: a sleek tablet showing an automated ledger dashboard. Iconic detail: AR glasses.
Color palette: midnight indigo, dark slate, amber.
Pose: swiping on the tablet.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — swiping on the tablet. Background: a striking graphic composition of large gold-foil shapes, bold amber orange and navy blocks, stylized light rays drawn as graphic shapes, halftone and ink splashes; dramatic low camera angle, cinematic rim light, star presence like an editorial fashion shoot. Same face, hair, outfit and signature item as described: short asymmetric bob with a silver hair clip; an indigo technical trench coat with subtle reflective piping over a dark turtleneck; a sleek tablet showing an automated ledger dashboard. No text, no card frame, no logo, no watermark.
```

### Rina Aprilia — "Centang Teliti" · `rina2` · C · Common

Auditor (KAP) · Auditor junior dengan stabilo tiga warna.

| | |
|---|---|
| Rambut | a white hijab |
| Wajah | diligent eyes |
| Busana | navy blazer with three highlighters (yellow, pink, green) clipped to the pocket |
| Benda khas | a clipboard full of tick marks |
| Ciri ikonik | three highlighters |
| Pose | ticking a box |
| Palet | white, gold, pink (#f8fafc, #e8b04a, #ec4899) |
| Latar potret | blue polos |
| Watak | Ceria |
| Benda di tangan | the highlighter |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the highlighter lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the highlighter waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Rina Aprilia, an Indonesian woman in her early 20s, an auditor.
Hair: a white hijab.
Face: fair skin, dark brown eyes, diligent eyes.
Outfit: navy blazer with three highlighters (yellow, pink, green) clipped to the pocket.
Signature item: a clipboard full of tick marks. Iconic detail: three highlighters.
Color palette: white, gold, pink.
Pose: ticking a box.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat blue color (#0000FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — ticking a box. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: a white hijab; navy blazer with three highlighters (yellow, pink, green) clipped to the pocket; a clipboard full of tick marks. No text, no card frame, no logo, no watermark.
```

### Tomi Wijaya — "Stok Opname" · `tomi` · C · Common

Auditor (KAP) · Tahan berdiri seharian menghitung persediaan.

| | |
|---|---|
| Rambut | short black hair |
| Wajah | glasses, tired but proud |
| Busana | yellow safety vest over a shirt |
| Benda khas | a tally counter clicker and a clipboard |
| Ciri ikonik | tally counter |
| Pose | clicking the tally counter |
| Palet | warm yellow, navy, silver grey (#facc15, #1f2a44, #9ca3af) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | the tally counter |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the tally counter lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the tally counter waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Tomi Wijaya, an Indonesian man in his early 20s, an auditor.
Hair: short black hair.
Face: warm light-brown skin, dark brown eyes, glasses, tired but proud.
Outfit: yellow safety vest over a shirt.
Signature item: a tally counter clicker and a clipboard. Iconic detail: tally counter.
Color palette: warm yellow, navy, silver grey.
Pose: clicking the tally counter.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — clicking the tally counter. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: short black hair; yellow safety vest over a shirt; a tally counter clicker and a clipboard. No text, no card frame, no logo, no watermark.
```

### Lusiana — "Konfirmasi Kilat" · `lusi` · B · Uncommon

Auditor (KAP) · Konfirmasi piutangnya selalu kembali tepat waktu.

| | |
|---|---|
| Rambut | a sky-blue hijab |
| Wajah | cheerful smile |
| Busana | white blouse with a gold scarf |
| Benda khas | confirmation letters folded into a paper plane |
| Ciri ikonik | paper plane |
| Pose | launching the paper plane |
| Palet | sky blue, gold, white (#60a5fa, #e8b04a, #f8fafc) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | the paper plane |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the paper plane lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the paper plane waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Lusiana, an Indonesian woman in her mid 20s, an auditor.
Hair: a sky-blue hijab.
Face: warm light-brown skin, dark brown eyes, cheerful smile.
Outfit: white blouse with a gold scarf.
Signature item: confirmation letters folded into a paper plane. Iconic detail: paper plane.
Color palette: sky blue, gold, white.
Pose: launching the paper plane.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — launching the paper plane. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: a sky-blue hijab; white blouse with a gold scarf; confirmation letters folded into a paper plane. No text, no card frame, no logo, no watermark.
```

### Fajar Ramadhan — "Sampling Cermat" · `fajar2` · B · Uncommon

Auditor (KAP) · Memilih sampel seperti memilih langkah catur.

| | |
|---|---|
| Rambut | short black hair |
| Wajah | calculating gaze |
| Busana | grey blazer with a blue shirt |
| Benda khas | a glass jar of numbered marbles |
| Ciri ikonik | numbered marbles |
| Pose | picking a marble from the jar |
| Palet | warm grey, sky blue, white (#58606b, #2e86de, #f5f5f4) |
| Latar potret | green polos |
| Watak | Analitis |
| Benda di tangan | the marble jar |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the marble jar as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the marble jar held steadily in the other hand, calm, direct gaze |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Fajar Ramadhan, an Indonesian man in his mid 20s, an auditor.
Hair: short black hair.
Face: light brown skin, dark brown eyes, calculating gaze.
Outfit: grey blazer with a blue shirt.
Signature item: a glass jar of numbered marbles. Iconic detail: numbered marbles.
Color palette: warm grey, sky blue, white.
Pose: picking a marble from the jar.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — picking a marble from the jar. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: short black hair; grey blazer with a blue shirt; a glass jar of numbered marbles. No text, no card frame, no logo, no watermark.
```

### Winda Pertiwi — "Skeptis Sehat" · `winda` · A · Rare

Auditor (KAP) · Selalu bertanya buktinya mana, dengan senyum.

| | |
|---|---|
| Rambut | brown bob |
| Wajah | question-mark shaped earring, skeptical smile |
| Busana | grey suit with orange accents and a dark vest |
| Benda khas | a magnifying glass |
| Ciri ikonik | question-mark earring |
| Pose | tilting her head with the magnifier raised |
| Palet | dark slate, burnt orange, dark slate (#4a4a4a, #d35400, #3b3b5c) |
| Latar potret | green polos |
| Watak | Santai |
| Benda di tangan | the magnifying glass |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | an easygoing grin, eyes half-closed in amusement, one hand scratching the back of the head, the magnifying glass dangling loosely from the other |
| `talk.png` | chatting casually: a lazy shrug with one hand out, head tilted, the magnifying glass held loosely in the other hand |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Winda Pertiwi, an Indonesian woman in her late 20s, an auditor.
Hair: brown bob.
Face: fair skin, dark brown eyes, question-mark shaped earring, skeptical smile.
Outfit: grey suit with orange accents and a dark vest.
Signature item: a magnifying glass. Iconic detail: question-mark earring.
Color palette: dark slate, burnt orange, dark slate.
Pose: tilting her head with the magnifier raised.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — tilting her head with the magnifier raised. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: brown bob; grey suit with orange accents and a dark vest; a magnifying glass. No text, no card frame, no logo, no watermark.
```

### Erik Santoso — "Data Analytics" · `erik` · A · Rare

Auditor (KAP) · Menguji seluruh populasi transaksi dengan skrip.

| | |
|---|---|
| Rambut | short dark hair |
| Wajah | trimmed beard, focused |
| Busana | dark vest over a rolled-sleeve shirt |
| Benda khas | a laptop showing a scatter plot |
| Ciri ikonik | scatter plot on screen |
| Pose | pointing at an outlier in the plot |
| Palet | dark slate, cyan, white (#3b3b5c, #22d3ee, #f8fafc) |
| Latar potret | green polos |
| Watak | Analitis |
| Benda di tangan | the tablet |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the tablet as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the tablet held steadily in the other hand, calm, direct gaze |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Erik Santoso, an Indonesian man in his early 30s, an auditor.
Hair: short dark hair.
Face: warm light-brown skin, dark brown eyes, trimmed beard, focused.
Outfit: dark vest over a rolled-sleeve shirt.
Signature item: a laptop showing a scatter plot. Iconic detail: scatter plot on screen.
Color palette: dark slate, cyan, white.
Pose: pointing at an outlier in the plot.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — pointing at an outlier in the plot. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: short dark hair; dark vest over a rolled-sleeve shirt; a laptop showing a scatter plot. No text, no card frame, no logo, no watermark.
```

### Maria Tambunan — "Reviewer Tajam" · `maria` · S · Epic

Auditor (KAP) · Menemukan salah saji dalam sekejap.

| | |
|---|---|
| Rambut | dark bob |
| Wajah | sharp knowing smile |
| Busana | an indigo belted trench coat over a rust turtleneck, an ulos-trimmed scarf |
| Benda khas | a red review pen and a page covered in red notes |
| Ciri ikonik | ulos scarf |
| Pose | pen poised over the page |
| Palet | midnight indigo, rust, crimson (#1e1b4b, #7c2d12, #dc2626) |
| Latar potret | green polos |
| Watak | Tegas |
| Benda di tangan | the pen |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a confident, triumphant smile, chin up, one fist clenched in a small victory gesture, the pen raised in the other hand |
| `talk.png` | arguing a point forcefully: leaning forward, pointing straight at the viewer, the pen gripped firmly in the other hand |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Maria Tambunan, an Indonesian woman in her late 30s, an auditor.
Hair: dark bob.
Face: warm light-brown skin, dark brown eyes, sharp knowing smile.
Outfit: an indigo belted trench coat over a rust turtleneck, an ulos-trimmed scarf.
Signature item: a red review pen and a page covered in red notes. Iconic detail: ulos scarf.
Color palette: midnight indigo, rust, crimson.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Maria Tambunan, an Indonesian woman in her late 30s, an auditor.
Hair: dark bob.
Face: warm light-brown skin, dark brown eyes, sharp knowing smile.
Outfit: an indigo belted trench coat over a rust turtleneck, an ulos-trimmed scarf.
Signature item: a red review pen and a page covered in red notes. Iconic detail: ulos scarf.
Color palette: midnight indigo, rust, crimson.
Pose: pen poised over the page.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — pen poised over the page. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: dark bob; an indigo belted trench coat over a rust turtleneck, an ulos-trimmed scarf; a red review pen and a page covered in red notes. No text, no card frame, no logo, no watermark.
```

### Kurniawan Djaja — "Penanggung Jawab Mutu" · `kurniawan` · S · Unique

Auditor (KAP) · Partner pengendalian mutu yang disegani.

| | |
|---|---|
| Rambut | short silver-grey hair |
| Wajah | glasses, stern but fair |
| Busana | a navy three-piece suit with a rust waistcoat, a dark wool overcoat over his shoulders, gold cufflinks |
| Benda khas | a heavy brass company seal stamp |
| Ciri ikonik | overcoat on the shoulders |
| Pose | pressing the seal onto a document |
| Palet | midnight indigo, rust, amber (#1e1b4b, #7c2d12, #ff9f43) |
| Latar potret | green polos |
| Watak | Berwibawa |
| Benda di tangan | the seal |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a dignified, approving smile with a slight nod; shoulders relaxed, one hand opening at chest height in a gracious gesture while the other rests on the seal |
| `talk.png` | speaking with quiet authority: one hand raised at chest height with the index finger lifted as if stating a ruling, the seal held steadily in the other hand, a slight forward lean |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Kurniawan Djaja, an Indonesian man in his mid 50s, an auditor.
Hair: short silver-grey hair.
Face: warm light-brown skin, dark brown eyes, glasses, stern but fair.
Outfit: a navy three-piece suit with a rust waistcoat, a dark wool overcoat over his shoulders, gold cufflinks.
Signature item: a heavy brass company seal stamp. Iconic detail: overcoat on the shoulders.
Color palette: midnight indigo, rust, amber.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Kurniawan Djaja, an Indonesian man in his mid 50s, an auditor.
Hair: short silver-grey hair.
Face: warm light-brown skin, dark brown eyes, glasses, stern but fair.
Outfit: a navy three-piece suit with a rust waistcoat, a dark wool overcoat over his shoulders, gold cufflinks.
Signature item: a heavy brass company seal stamp. Iconic detail: overcoat on the shoulders.
Color palette: midnight indigo, rust, amber.
Pose: pressing the seal onto a document.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — pressing the seal onto a document. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and ruby red, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: short silver-grey hair; a navy three-piece suit with a rust waistcoat, a dark wool overcoat over his shoulders, gold cufflinks; a heavy brass company seal stamp. No text, no card frame, no logo, no watermark.
```

### Naomi Wirjawan — "Auditor Kelas Dunia" · `naomi` · SS · Legendary

Auditor (KAP) · Memimpin audit grup multinasional di 20 negara.

| | |
|---|---|
| Rambut | dark brown hair in a sleek bun |
| Wajah | gold earrings, commanding calm |
| Busana | a black wide-lapel power suit over a royal-blue silk blouse, a gold watch |
| Benda khas | a tablet showing a world map dotted with twenty pins and the handle of a carry-on suitcase |
| Ciri ikonik | carry-on suitcase |
| Pose | walking forward pulling the suitcase, tablet in hand |
| Palet | black, royal blue, magenta pink (#111827, #1e3a8a, #ff7ad9) |
| Latar potret | green polos |
| Watak | Tegas |
| Benda di tangan | the tablet |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a confident, triumphant smile, chin up, one fist clenched in a small victory gesture, the tablet raised in the other hand |
| `talk.png` | arguing a point forcefully: leaning forward, pointing straight at the viewer, the tablet gripped firmly in the other hand |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Naomi Wirjawan, an Indonesian woman in her mid 40s, an auditor.
Hair: dark brown hair in a sleek bun.
Face: medium tan skin, dark brown eyes, gold earrings, commanding calm.
Outfit: a black wide-lapel power suit over a royal-blue silk blouse, a gold watch.
Signature item: a tablet showing a world map dotted with twenty pins and the handle of a carry-on suitcase. Iconic detail: carry-on suitcase.
Color palette: black, royal blue, magenta pink.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Naomi Wirjawan, an Indonesian woman in her mid 40s, an auditor.
Hair: dark brown hair in a sleek bun.
Face: medium tan skin, dark brown eyes, gold earrings, commanding calm.
Outfit: a black wide-lapel power suit over a royal-blue silk blouse, a gold watch.
Signature item: a tablet showing a world map dotted with twenty pins and the handle of a carry-on suitcase. Iconic detail: carry-on suitcase.
Color palette: black, royal blue, magenta pink.
Pose: walking forward pulling the suitcase, tablet in hand.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — walking forward pulling the suitcase, tablet in hand. Background: a striking graphic composition of large gold-foil shapes, bold amber orange and navy blocks, stylized light rays drawn as graphic shapes, halftone and ink splashes; dramatic low camera angle, cinematic rim light, star presence like an editorial fashion shoot. Same face, hair, outfit and signature item as described: dark brown hair in a sleek bun; a black wide-lapel power suit over a royal-blue silk blouse, a gold watch; a tablet showing a world map dotted with twenty pins and the handle of a carry-on suitcase. No text, no card frame, no logo, no watermark.
```

### Yusuf "Ucup" Rahman — "Meteran Andal" · `ucup` · C · Common

Penilai (KJPP) · Surveyor muda yang tidak pernah salah ukur.

| | |
|---|---|
| Rambut | brown slicked hair under a field cap |
| Wajah | glasses, keen grin |
| Busana | chocolate field jacket with a red bandana |
| Benda khas | a laser distance meter |
| Ciri ikonik | red bandana |
| Pose | aiming the laser meter |
| Palet | chocolate brown, crimson, warm yellow (#5b3a29, #e74c3c, #facc15) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | the laser meter |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the laser meter lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the laser meter waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Yusuf "Ucup" Rahman, an Indonesian man in his early 20s, a property and business valuer.
Hair: brown slicked hair under a field cap.
Face: light brown skin, dark brown eyes, glasses, keen grin.
Outfit: chocolate field jacket with a red bandana.
Signature item: a laser distance meter. Iconic detail: red bandana.
Color palette: chocolate brown, crimson, warm yellow.
Pose: aiming the laser meter.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — aiming the laser meter. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: brown slicked hair under a field cap; chocolate field jacket with a red bandana; a laser distance meter. No text, no card frame, no logo, no watermark.
```

### Sari Melinda — "Data Pembanding" · `sari2` · C · Common

Penilai (KJPP) · Mengumpulkan data listing properti setiap pagi.

| | |
|---|---|
| Rambut | a steel-blue hijab |
| Wajah | bright attentive eyes |
| Busana | light blue blouse with a tote bag of flyers |
| Benda khas | a phone scrolling property listings |
| Ciri ikonik | tote bag |
| Pose | showing the phone screen |
| Palet | steel blue, sky blue, white (#3f6e8c, #2e86de, #f5f5f4) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | the phone |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the phone lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the phone waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Sari Melinda, an Indonesian woman in her early 20s, a property and business valuer.
Hair: a steel-blue hijab.
Face: light brown skin, dark brown eyes, bright attentive eyes.
Outfit: light blue blouse with a tote bag of flyers.
Signature item: a phone scrolling property listings. Iconic detail: tote bag.
Color palette: steel blue, sky blue, white.
Pose: showing the phone screen.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — showing the phone screen. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: a steel-blue hijab; light blue blouse with a tote bag of flyers; a phone scrolling property listings. No text, no card frame, no logo, no watermark.
```

### Yudi Hartawan — "Harga Pasar" · `yudi` · B · Uncommon

Penilai (KJPP) · Hafal harga tanah tiap kelurahan.

| | |
|---|---|
| Rambut | black slicked hair |
| Wajah | shrewd smile |
| Busana | grey blazer with a red tie |
| Benda khas | a pocket notebook of land prices and a folded district map |
| Ciri ikonik | district map |
| Pose | reading the notebook |
| Palet | warm grey, crimson, pale gold (#58606b, #e74c3c, #fde68a) |
| Latar potret | green polos |
| Watak | Analitis |
| Benda di tangan | the notebook |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the notebook as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the notebook held steadily in the other hand, calm, direct gaze |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Yudi Hartawan, an Indonesian man in his early 30s, a property and business valuer.
Hair: black slicked hair.
Face: medium tan skin, dark brown eyes, shrewd smile.
Outfit: grey blazer with a red tie.
Signature item: a pocket notebook of land prices and a folded district map. Iconic detail: district map.
Color palette: warm grey, crimson, pale gold.
Pose: reading the notebook.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — reading the notebook. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: black slicked hair; grey blazer with a red tie; a pocket notebook of land prices and a folded district map. No text, no card frame, no logo, no watermark.
```

### Mega Lestari — "Penyesuaian Rapi" · `mega` · B · Uncommon

Penilai (KJPP) · Penyesuaian data pasarnya selalu terdokumentasi.

| | |
|---|---|
| Rambut | tidy bob |
| Wajah | glasses, orderly calm |
| Busana | slate-grey cardigan |
| Benda khas | a tablet showing an adjustment grid |
| Ciri ikonik | adjustment grid |
| Pose | adjusting a slider on the tablet |
| Palet | slate grey, emerald green, white (#64748b, #4ade80, #f5f5f4) |
| Latar potret | magenta polos |
| Watak | Analitis |
| Benda di tangan | the tablet |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the tablet as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the tablet held steadily in the other hand, calm, direct gaze |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Mega Lestari, an Indonesian woman in her late 20s, a property and business valuer.
Hair: tidy bob.
Face: warm light-brown skin, dark brown eyes, glasses, orderly calm.
Outfit: slate-grey cardigan.
Signature item: a tablet showing an adjustment grid. Iconic detail: adjustment grid.
Color palette: slate grey, emerald green, white.
Pose: adjusting a slider on the tablet.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — adjusting a slider on the tablet. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: tidy bob; slate-grey cardigan; a tablet showing an adjustment grid. No text, no card frame, no logo, no watermark.
```

### Bramantyo — "Kapitalisasi Langsung" · `bram` · A · Rare

Penilai (KJPP) · Penilai hotel dan mal yang berpikir dalam arus kas.

| | |
|---|---|
| Rambut | black spiky hair |
| Wajah | confident smile |
| Busana | navy suit with a rust vest |
| Benda khas | a hotel keycard and a small stack of coins |
| Ciri ikonik | coin stack |
| Pose | flipping the keycard |
| Palet | rust, navy, sky blue (#7c2d12, #1f2a44, #4f9dff) |
| Latar potret | green polos |
| Watak | Analitis |
| Benda di tangan | the hotel keycard |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the hotel keycard as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the hotel keycard held steadily in the other hand, calm, direct gaze |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Bramantyo, an Indonesian man in his mid 30s, a property and business valuer.
Hair: black spiky hair.
Face: warm light-brown skin, dark brown eyes, confident smile.
Outfit: navy suit with a rust vest.
Signature item: a hotel keycard and a small stack of coins. Iconic detail: coin stack.
Color palette: rust, navy, sky blue.
Pose: flipping the keycard.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — flipping the keycard. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: black spiky hair; navy suit with a rust vest; a hotel keycard and a small stack of coins. No text, no card frame, no logo, no watermark.
```

### Vina Kurnia — "Biaya Pengganti" · `vina` · A · Rare

Penilai (KJPP) · Ahli pendekatan biaya untuk pabrik dan mesin.

| | |
|---|---|
| Rambut | short practical hair |
| Wajah | glasses, gear-shaped earrings |
| Busana | royal-blue vest over a white work shirt, a white hard hat under her arm |
| Benda khas | a technical drawing of a machine |
| Ciri ikonik | gear earrings |
| Pose | hard hat under one arm, drawing in the other |
| Palet | royal blue, white, coral (#1e3a8a, #f8fafc, #f59e0b) |
| Latar potret | green polos |
| Watak | Tegas |
| Benda di tangan | the drawing |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a confident, triumphant smile, chin up, one fist clenched in a small victory gesture, the drawing raised in the other hand |
| `talk.png` | arguing a point forcefully: leaning forward, pointing straight at the viewer, the drawing gripped firmly in the other hand |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Vina Kurnia, an Indonesian woman in her early 30s, a property and business valuer.
Hair: short practical hair.
Face: warm light-brown skin, dark brown eyes, glasses, gear-shaped earrings.
Outfit: royal-blue vest over a white work shirt, a white hard hat under her arm.
Signature item: a technical drawing of a machine. Iconic detail: gear earrings.
Color palette: royal blue, white, coral.
Pose: hard hat under one arm, drawing in the other.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — hard hat under one arm, drawing in the other. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: short practical hair; royal-blue vest over a white work shirt, a white hard hat under her arm; a technical drawing of a machine. No text, no card frame, no logo, no watermark.
```

### Anwar Sanusi — "Penilai Sektor SDA" · `anwar` · S · Epic

Penilai (KJPP) · Menilai kebun dan tambang di pelosok.

| | |
|---|---|
| Rambut | short hair under a wide-brim field hat |
| Wajah | weathered adventurer smile |
| Busana | a khaki field blazer with many pockets over a grey vest |
| Benda khas | a small glass vial of ore and a palm leaf |
| Ciri ikonik | ore vial |
| Pose | holding the ore vial up to the light |
| Palet | khaki, dark slate, lime green (#c8b27a, #374151, #65a30d) |
| Latar potret | magenta polos |
| Watak | Enerjik |
| Benda di tangan | the ore vial |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a bold, toothy grin, a strong thumbs-up thrust toward the viewer, the ore vial in the other hand |
| `talk.png` | talking energetically: pounding a fist into the open palm, leaning forward with enthusiasm |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Anwar Sanusi, an Indonesian man in his late 40s, a property and business valuer.
Hair: short hair under a wide-brim field hat.
Face: fair skin, dark brown eyes, weathered adventurer smile.
Outfit: a khaki field blazer with many pockets over a grey vest.
Signature item: a small glass vial of ore and a palm leaf. Iconic detail: ore vial.
Color palette: khaki, dark slate, lime green.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Anwar Sanusi, an Indonesian man in his late 40s, a property and business valuer.
Hair: short hair under a wide-brim field hat.
Face: fair skin, dark brown eyes, weathered adventurer smile.
Outfit: a khaki field blazer with many pockets over a grey vest.
Signature item: a small glass vial of ore and a palm leaf. Iconic detail: ore vial.
Color palette: khaki, dark slate, lime green.
Pose: holding the ore vial up to the light.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the ore vial up to the light. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: short hair under a wide-brim field hat; a khaki field blazer with many pockets over a grey vest; a small glass vial of ore and a palm leaf. No text, no card frame, no logo, no watermark.
```

### Dewanti Prameswari — "Penilai Bisnis Elit" · `dewanti` · S · Unique

Penilai (KJPP) · Menilai perusahaan unicorn menjelang IPO.

| | |
|---|---|
| Rambut | a black hijab with a royal-blue underscarf |
| Wajah | gold earrings, discerning smile |
| Busana | a black sharply tailored tuxedo blazer over a royal-blue silk blouse |
| Benda khas | a small crystal unicorn figurine (a startup award trophy) |
| Ciri ikonik | crystal unicorn |
| Pose | holding the crystal unicorn up to the light |
| Palet | black, royal blue, amber (#111827, #1e3a8a, #ff9f43) |
| Latar potret | green polos |
| Watak | Elegan |
| Benda di tangan | the crystal unicorn |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a graceful, radiant smile, head tilted softly, fingertips lightly touching the cheek, the crystal unicorn held delicately in the other hand |
| `talk.png` | speaking with refined, flowing gestures: one hand extended palm-up with a gently curved wrist, shoulders turned slightly, the crystal unicorn held close |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Dewanti Prameswari, an Indonesian woman in her early 40s, a property and business valuer.
Hair: a black hijab with a royal-blue underscarf.
Face: warm tan skin, dark brown eyes, gold earrings, discerning smile.
Outfit: a black sharply tailored tuxedo blazer over a royal-blue silk blouse.
Signature item: a small crystal unicorn figurine (a startup award trophy). Iconic detail: crystal unicorn.
Color palette: black, royal blue, amber.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Dewanti Prameswari, an Indonesian woman in her early 40s, a property and business valuer.
Hair: a black hijab with a royal-blue underscarf.
Face: warm tan skin, dark brown eyes, gold earrings, discerning smile.
Outfit: a black sharply tailored tuxedo blazer over a royal-blue silk blouse.
Signature item: a small crystal unicorn figurine (a startup award trophy). Iconic detail: crystal unicorn.
Color palette: black, royal blue, amber.
Pose: holding the crystal unicorn up to the light.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the crystal unicorn up to the light. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and ruby red, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: a black hijab with a royal-blue underscarf; a black sharply tailored tuxedo blazer over a royal-blue silk blouse; a small crystal unicorn figurine (a startup award trophy). No text, no card frame, no logo, no watermark.
```

### Baskoro Adiwijaya — "Maestro Penilaian" · `baskoro` · SS · Legendary

Penilai (KJPP) · Penilai aset negara bernilai ratusan triliun.

| | |
|---|---|
| Rambut | distinguished grey side-parted hair |
| Wajah | gold earring, wise gaze |
| Busana | a charcoal modern beskap-inspired formal jacket with a high collar, a gold balance-scale pin and a batik parang pocket square |
| Benda khas | a brass drafting compass over a large printed map of the archipelago |
| Ciri ikonik | beskap-inspired jacket |
| Pose | measuring the printed map with the compass |
| Palet | dark slate, gold, amber (#3b3b5c, #d4af37, #ff9f43) |
| Latar potret | green polos |
| Watak | Berwibawa |
| Benda di tangan | the drafting compass |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a dignified, approving smile with a slight nod; shoulders relaxed, one hand opening at chest height in a gracious gesture while the other rests on the drafting compass |
| `talk.png` | speaking with quiet authority: one hand raised at chest height with the index finger lifted as if stating a ruling, the drafting compass held steadily in the other hand, a slight forward lean |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Baskoro Adiwijaya, an Indonesian man in his mid 50s, a property and business valuer.
Hair: distinguished grey side-parted hair.
Face: warm light-brown skin, dark brown eyes, gold earring, wise gaze.
Outfit: a charcoal modern beskap-inspired formal jacket with a high collar, a gold balance-scale pin and a batik parang pocket square.
Signature item: a brass drafting compass over a large printed map of the archipelago. Iconic detail: beskap-inspired jacket.
Color palette: dark slate, gold, amber.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Baskoro Adiwijaya, an Indonesian man in his mid 50s, a property and business valuer.
Hair: distinguished grey side-parted hair.
Face: warm light-brown skin, dark brown eyes, gold earring, wise gaze.
Outfit: a charcoal modern beskap-inspired formal jacket with a high collar, a gold balance-scale pin and a batik parang pocket square.
Signature item: a brass drafting compass over a large printed map of the archipelago. Iconic detail: beskap-inspired jacket.
Color palette: dark slate, gold, amber.
Pose: measuring the printed map with the compass.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — measuring the printed map with the compass. Background: a striking graphic composition of large gold-foil shapes, bold amber orange and navy blocks, stylized light rays drawn as graphic shapes, halftone and ink splashes; dramatic low camera angle, cinematic rim light, star presence like an editorial fashion shoot. Same face, hair, outfit and signature item as described: distinguished grey side-parted hair; a charcoal modern beskap-inspired formal jacket with a high collar, a gold balance-scale pin and a batik parang pocket square; a brass drafting compass over a large printed map of the archipelago. No text, no card frame, no logo, no watermark.
```

### Jaka Pratama — "Dokumen Lengkap" · `jaka` · C · Common

Kepabeanan (PPJK) · Tak pernah lupa melampirkan invoice dan packing list.

| | |
|---|---|
| Rambut | black slicked hair |
| Wajah | earnest smile |
| Busana | white shirt with a gold tie |
| Benda khas | an invoice and a packing list held together by a big paperclip |
| Ciri ikonik | big paperclip |
| Pose | holding the clipped documents up |
| Palet | white, gold, navy (#f8fafc, #e8b04a, #1f2a44) |
| Latar potret | green polos |
| Watak | Ceria |
| Benda di tangan | the clipped documents |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the clipped documents lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the clipped documents waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Jaka Pratama, an Indonesian man in his early 20s, a customs broker.
Hair: black slicked hair.
Face: warm light-brown skin, dark brown eyes, earnest smile.
Outfit: white shirt with a gold tie.
Signature item: an invoice and a packing list held together by a big paperclip. Iconic detail: big paperclip.
Color palette: white, gold, navy.
Pose: holding the clipped documents up.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — holding the clipped documents up. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: black slicked hair; white shirt with a gold tie; an invoice and a packing list held together by a big paperclip. No text, no card frame, no logo, no watermark.
```

### Ani Suryani — "Kode HS Cepat" · `ani` · C · Common

Kepabeanan (PPJK) · Mengetik kode HS tanpa melihat buku tarif.

| | |
|---|---|
| Rambut | an indigo hijab |
| Wajah | glasses, quick smile |
| Busana | sea-green blouse |
| Benda khas | sticky notes covered in tariff codes and a closed tariff book |
| Ciri ikonik | sticky notes |
| Pose | sticking a note in the air |
| Palet | slate blue, sea green, white (#3d3a6b, #16a085, #f5f5f4) |
| Latar potret | magenta polos |
| Watak | Ceria |
| Benda di tangan | the sticky note |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a big beaming grin with happily squeezed eyes, leaning toward the viewer, a cheerful peace sign near the face, the sticky note lifted high in the other hand |
| `talk.png` | chatting excitedly: leaning forward, one hand raised in an animated gesture, the sticky note waved for emphasis, eyebrows lively |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Ani Suryani, an Indonesian woman in her early 20s, a customs broker.
Hair: an indigo hijab.
Face: warm tan skin, dark brown eyes, glasses, quick smile.
Outfit: sea-green blouse.
Signature item: sticky notes covered in tariff codes and a closed tariff book. Iconic detail: sticky notes.
Color palette: slate blue, sea green, white.
Pose: sticking a note in the air.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — sticking a note in the air. Background: a flat silver grey color block with a subtle halftone dot texture. Same face, hair, outfit and signature item as described: an indigo hijab; sea-green blouse; sticky notes covered in tariff codes and a closed tariff book. No text, no card frame, no logo, no watermark.
```

### Firdaus — "Jalur Hijau" · `daus` · B · Uncommon

Kepabeanan (PPJK) · Dokumennya selalu lolos jalur hijau.

| | |
|---|---|
| Rambut | prematurely grey short hair |
| Wajah | neat beard, easy smile |
| Busana | navy blazer with a sea-green tie and a green traffic-light pin |
| Benda khas | a clipboard with a green approval stamp |
| Ciri ikonik | green traffic-light pin |
| Pose | thumbs up |
| Palet | navy, sea green, emerald green (#1f2a44, #16a085, #22c55e) |
| Latar potret | magenta polos |
| Watak | Santai |
| Benda di tangan | the document folder |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | an easygoing grin, eyes half-closed in amusement, one hand scratching the back of the head, the document folder dangling loosely from the other |
| `talk.png` | chatting casually: a lazy shrug with one hand out, head tilted, the document folder held loosely in the other hand |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Firdaus, an Indonesian man in his mid 30s, a customs broker.
Hair: prematurely grey short hair.
Face: fair skin, dark brown eyes, neat beard, easy smile.
Outfit: navy blazer with a sea-green tie and a green traffic-light pin.
Signature item: a clipboard with a green approval stamp. Iconic detail: green traffic-light pin.
Color palette: navy, sea green, emerald green.
Pose: thumbs up.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — thumbs up. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: prematurely grey short hair; navy blazer with a sea-green tie and a green traffic-light pin; a clipboard with a green approval stamp. No text, no card frame, no logo, no watermark.
```

### Linda Sitompul — "Valuasi Pabean" · `linda` · B · Uncommon

Kepabeanan (PPJK) · Paham nilai pabean dan biaya yang harus ditambahkan.

| | |
|---|---|
| Rambut | long dark hair |
| Wajah | sharp focused eyes |
| Busana | white blouse with an ulos-trimmed scarf |
| Benda khas | an invoice with freight and insurance lines highlighted |
| Ciri ikonik | ulos trim |
| Pose | pointing at the highlighted lines |
| Palet | rose, navy, emerald green (#be123c, #1f2a44, #4ade80) |
| Latar potret | green polos |
| Watak | Analitis |
| Benda di tangan | the highlighted pages |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a small, satisfied smile, eyes softening, one finger tapping the highlighted pages as if the numbers finally match |
| `talk.png` | explaining precisely: index finger raised as if counting points, the highlighted pages held steadily in the other hand, calm, direct gaze |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Linda Sitompul, an Indonesian woman in her late 20s, a customs broker.
Hair: long dark hair.
Face: warm light-brown skin, dark brown eyes, sharp focused eyes.
Outfit: white blouse with an ulos-trimmed scarf.
Signature item: an invoice with freight and insurance lines highlighted. Iconic detail: ulos trim.
Color palette: rose, navy, emerald green.
Pose: pointing at the highlighted lines.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — pointing at the highlighted lines. Background: two bold diagonal color blocks in deep navy and jade green with a halftone texture. Same face, hair, outfit and signature item as described: long dark hair; white blouse with an ulos-trimmed scarf; an invoice with freight and insurance lines highlighted. No text, no card frame, no logo, no watermark.
```

### Bobby Nainggolan — "Pelabuhan Batam" · `bobby` · A · Rare

Kepabeanan (PPJK) · Lima belas tahun di kawasan perdagangan bebas.

| | |
|---|---|
| Rambut | brown spiky hair |
| Wajah | beard, hearty laugh |
| Busana | slate suit with a royal-blue vest, purple tie, ulos-patterned pocket square |
| Benda khas | a miniature shipping container |
| Ciri ikonik | ulos pocket square |
| Pose | tossing the mini container in his hand |
| Palet | slate blue, purple, sky blue (#2d3b55, #8e44ad, #4f9dff) |
| Latar potret | green polos |
| Watak | Santai |
| Benda di tangan | the miniature shipping container |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | an easygoing grin, eyes half-closed in amusement, one hand scratching the back of the head, the miniature shipping container dangling loosely from the other |
| `talk.png` | chatting casually: a lazy shrug with one hand out, head tilted, the miniature shipping container held loosely in the other hand |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Bobby Nainggolan, an Indonesian man in his around 40, a customs broker.
Hair: brown spiky hair.
Face: light brown skin, dark brown eyes, beard, hearty laugh.
Outfit: slate suit with a royal-blue vest, purple tie, ulos-patterned pocket square.
Signature item: a miniature shipping container. Iconic detail: ulos pocket square.
Color palette: slate blue, purple, sky blue.
Pose: tossing the mini container in his hand.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — tossing the mini container in his hand. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: brown spiky hair; slate suit with a royal-blue vest, purple tie, ulos-patterned pocket square; a miniature shipping container. No text, no card frame, no logo, no watermark.
```

### Rahmawati — "Fasilitas Impor" · `rahma` · A · Rare

Kepabeanan (PPJK) · Ahli pembebasan dan fasilitas impor.

| | |
|---|---|
| Rambut | silver-white high ponytail |
| Wajah | confident smile |
| Busana | steel-blue blazer over a dark vest with a purple scarf |
| Benda khas | a gold-sealed exemption certificate with a ribbon |
| Ciri ikonik | gold seal certificate |
| Pose | unfurling the certificate |
| Palet | steel blue, purple, cream (#3f6e8c, #8e44ad, #d0d0d0) |
| Latar potret | green polos |
| Watak | Elegan |
| Benda di tangan | the certificate |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a graceful, radiant smile, head tilted softly, fingertips lightly touching the cheek, the certificate held delicately in the other hand |
| `talk.png` | speaking with refined, flowing gestures: one hand extended palm-up with a gently curved wrist, shoulders turned slightly, the certificate held close |





**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Rahmawati, an Indonesian woman in her mid 30s, a customs broker.
Hair: silver-white high ponytail.
Face: brown skin, dark brown eyes, confident smile.
Outfit: steel-blue blazer over a dark vest with a purple scarf.
Signature item: a gold-sealed exemption certificate with a ribbon. Iconic detail: gold seal certificate.
Color palette: steel blue, purple, cream.
Pose: unfurling the certificate.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using the same character, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — unfurling the certificate. Background: sharp diagonal cut-paper shapes in deep navy, sapphire blue and white with halftone and thin gold ledger lines; slightly dynamic camera angle. Same face, hair, outfit and signature item as described: silver-white high ponytail; steel-blue blazer over a dark vest with a purple scarf; a gold-sealed exemption certificate with a ribbon. No text, no card frame, no logo, no watermark.
```

### Purnomo Sidi — "Mantan Pemeriksa Barang" · `purnomo` · S · Epic

Kepabeanan (PPJK) · Pernah memeriksa ribuan kontainer.

| | |
|---|---|
| Rambut | dark plum-black short hair |
| Wajah | beard, seasoned stern look |
| Busana | burgundy jacket over a royal-blue vest, gold brooch |
| Benda khas | a heavy flashlight and a container seal tool |
| Ciri ikonik | container seal |
| Pose | shining the flashlight sideways |
| Palet | burgundy, royal blue, lavender (#6b2737, #1e3a8a, #c084fc) |
| Latar potret | green polos |
| Watak | Tegas |
| Benda di tangan | the flashlight |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a confident, triumphant smile, chin up, one fist clenched in a small victory gesture, the flashlight raised in the other hand |
| `talk.png` | arguing a point forcefully: leaning forward, pointing straight at the viewer, the flashlight gripped firmly in the other hand |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Purnomo Sidi, an Indonesian man in his early 50s, a customs broker.
Hair: dark plum-black short hair.
Face: brown skin, dark brown eyes, beard, seasoned stern look.
Outfit: burgundy jacket over a royal-blue vest, gold brooch.
Signature item: a heavy flashlight and a container seal tool. Iconic detail: container seal.
Color palette: burgundy, royal blue, lavender.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Purnomo Sidi, an Indonesian man in his early 50s, a customs broker.
Hair: dark plum-black short hair.
Face: brown skin, dark brown eyes, beard, seasoned stern look.
Outfit: burgundy jacket over a royal-blue vest, gold brooch.
Signature item: a heavy flashlight and a container seal tool. Iconic detail: container seal.
Color palette: burgundy, royal blue, lavender.
Pose: shining the flashlight sideways.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — shining the flashlight sideways. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and amethyst violet, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: dark plum-black short hair; burgundy jacket over a royal-blue vest, gold brooch; a heavy flashlight and a container seal tool. No text, no card frame, no logo, no watermark.
```

### Veronika Sembiring — "Kawasan Berikat" · `veronika` · S · Unique

Kepabeanan (PPJK) · Mengelola gudang berikat terbesar di timur Jakarta.

| | |
|---|---|
| Rambut | sleek bob |
| Wajah | glasses, gold earrings, no-nonsense smile |
| Busana | charcoal vest over a white blouse with an uis karo textile sash, gold brooch and pocket square |
| Benda khas | a ring of bonded-warehouse keycards |
| Ciri ikonik | uis karo sash |
| Pose | keycards fanned in one hand |
| Palet | dark slate, crimson, amber (#374151, #b91c1c, #ff9f43) |
| Latar potret | green polos |
| Watak | Tegas |
| Benda di tangan | the keycards |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a confident, triumphant smile, chin up, one fist clenched in a small victory gesture, the keycards raised in the other hand |
| `talk.png` | arguing a point forcefully: leaning forward, pointing straight at the viewer, the keycards gripped firmly in the other hand |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Veronika Sembiring, an Indonesian woman in her early 40s, a customs broker.
Hair: sleek bob.
Face: warm light-brown skin, dark brown eyes, glasses, gold earrings, no-nonsense smile.
Outfit: charcoal vest over a white blouse with an uis karo textile sash, gold brooch and pocket square.
Signature item: a ring of bonded-warehouse keycards. Iconic detail: uis karo sash.
Color palette: dark slate, crimson, amber.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Veronika Sembiring, an Indonesian woman in her early 40s, a customs broker.
Hair: sleek bob.
Face: warm light-brown skin, dark brown eyes, glasses, gold earrings, no-nonsense smile.
Outfit: charcoal vest over a white blouse with an uis karo textile sash, gold brooch and pocket square.
Signature item: a ring of bonded-warehouse keycards. Iconic detail: uis karo sash.
Color palette: dark slate, crimson, amber.
Pose: keycards fanned in one hand.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — keycards fanned in one hand. Background: layered cut-paper shapes and a stylized Jakarta skyline silhouette in deep navy and ruby red, gold-foil accents and halftone; dramatic low camera angle and strong rim light. Same face, hair, outfit and signature item as described: sleek bob; charcoal vest over a white blouse with an uis karo textile sash, gold brooch and pocket square; a ring of bonded-warehouse keycards. No text, no card frame, no logo, no watermark.
```

### Samudra Hutagalung — "Raja Pelabuhan" · `samudra` · SS · Legendary

Kepabeanan (PPJK) · Membangun jaringan PPJK di 30 pelabuhan.

| | |
|---|---|
| Rambut | swept-back dark hair |
| Wajah | gold earring, commanding grin |
| Busana | a navy double-breasted peacoat-style long coat with gold buttons over a dark vest, an ulos sash across the chest |
| Benda khas | a ship's-wheel compass pendant and a rolled nautical chart of port routes |
| Ciri ikonik | ulos sash |
| Pose | one hand on the rolled chart, coat collar turned up against the sea wind |
| Palet | violet, dark slate, magenta pink (#4c1d95, #3b3b5c, #ff7ad9) |
| Latar potret | green polos |
| Watak | Berwibawa |
| Benda di tangan | the rolled chart |

**Ekspresi (gestur)**

| Berkas | Gestur |
|---|---|
| `smile.png` | a dignified, approving smile with a slight nod; shoulders relaxed, one hand opening at chest height in a gracious gesture while the other rests on the rolled chart |
| `talk.png` | speaking with quiet authority: one hand raised at chest height with the index finger lifted as if stating a ruling, the rolled chart held steadily in the other hand, a slight forward lean |





**Lembar desain**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Character design sheet on a clean light-gray background: the same character shown four times side by side — full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Consistent proportions and a memorable, iconic silhouette.
Character: Samudra Hutagalung, an Indonesian man in his early 50s, a customs broker.
Hair: swept-back dark hair.
Face: fair skin, dark brown eyes, gold earring, commanding grin.
Outfit: a navy double-breasted peacoat-style long coat with gold buttons over a dark vest, an ulos sash across the chest.
Signature item: a ship's-wheel compass pendant and a rolled nautical chart of port routes. Iconic detail: ulos sash.
Color palette: violet, dark slate, magenta pink.
No text labels, no logos, no watermark. Landscape 16:9.
```

**Potret dasar → neutral.png**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a half-body portrait from the waist up for visual novel dialogue, facing slightly to the left, centered, whole head visible with empty space above it.
Character: Samudra Hutagalung, an Indonesian man in his early 50s, a customs broker.
Hair: swept-back dark hair.
Face: fair skin, dark brown eyes, gold earring, commanding grin.
Outfit: a navy double-breasted peacoat-style long coat with gold buttons over a dark vest, an ulos sash across the chest.
Signature item: a ship's-wheel compass pendant and a rolled nautical chart of port routes. Iconic detail: ulos sash.
Color palette: violet, dark slate, magenta pink.
Pose: one hand on the rolled chart, coat collar turned up against the sea wind.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no shadow, no floor, no props behind, no glow on the background. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Kartu (opsional)**

```
Original contemporary anime character art for a modern-day urban life-sim RPG set in present-day Jakarta, Indonesia: polished, stylish gacha-quality illustration with a slice-of-life urban JRPG mood — crisp line art, cel shading with soft gradients, fashionable realistic modern clothing with bold color blocking. Grounded real world: no fantasy, no magic, no armor, no weapons, no glowing powers, no floating objects.
Using exactly the same character from the uploaded design sheet, create a full-body character card illustration for a recruitment screen, tall 2:3 portrait, stylish poster-like composition. Pose: a dynamic, confident version of — one hand on the rolled chart, coat collar turned up against the sea wind. Background: a striking graphic composition of large gold-foil shapes, bold amber orange and navy blocks, stylized light rays drawn as graphic shapes, halftone and ink splashes; dramatic low camera angle, cinematic rim light, star presence like an editorial fashion shoot. Same face, hair, outfit and signature item as described: swept-back dark hair; a navy double-breasted peacoat-style long coat with gold buttons over a dark vest, an ulos sash across the chest; a ship's-wheel compass pendant and a rolled nautical chart of port routes. No text, no card frame, no logo, no watermark.
```

