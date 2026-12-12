# Protagonis ikonik — Satya & Aruna

Pemain memilih salah satu dari dua tokoh utama di awal permainan — Satya atau Aruna — dan tokoh yang tidak dipilih menjadi **Rival** sepanjang cerita (lihat `docs/desain/RIVALITAS.md`), seperti pola game RPG anime modern. Dunianya Jakarta masa kini yang nyata (bukan fantasi): tokoh tampil bergaya lewat fesyen, pose, dan cahaya kota — tanpa sihir atau benda melayang. Wajah dan busana mereka tetap (ikonik), nama boleh diganti pemain. Tokoh yang dipilih tampil besar di layar mulai saat pemain kembali bermain, dan punya animasi khusus saat menekan "Ketuk untuk Memulai".

Gambar dibuat di **aplikasi Gemini** (Create images / Nano Banana) atau di **Playground AI Studio** — keduanya termasuk langganan Google AI Pro. Pemasangan dan animasinya sudah dikerjakan agen AI Studio (B5, selesai); gambar baru dengan nama berkas yang sama langsung dipakai game.

## Lembar desain

| | **Satya** — "Sang Penjaga Neraca" | **Aruna** — "Sang Fajar" |
|---|---|---|
| Arti nama | kejujuran, integritas | fajar |
| Profil | 23 tahun, lulusan akuntansi, mulai sebagai Magang | 23 tahun, lulusan perpajakan, mulai sebagai Magang |
| Watak | tenang, berprinsip, jenaka diam-diam | ceria, cerdas, pantang menyerah — digambar dengan gaya anime yang manis (wajah lembut, mata besar), tetap jelas perempuan dewasa |
| Kalimat khas | "Angka tidak pernah berbohong. Kita pastikan orang juga tidak." | "Setiap pagi adalah neraca baru." |
| Rambut | hitam dengan kilau biru tua, sedang-pendek dan ringan, helai runcing terpisah, poni acak di antara mata, beberapa helai panjang di tengkuk, satu helai emas gelap di sisi poni | cokelat susu (milk-tea) panjang dan ringan, ujungnya memudar ke karamel keemasan, helai runcing yang melayang, poni tipis di antara mata; ikat setengah ke atas dengan sanggul kecil, pita biru tua berekor panjang, dan jepit emas berbentuk mata pena berhias bintang kecil |
| Mata & kulit | mata almond tenang, iris bergradasi amber ke emas; kulit cerah hangat dengan nuansa persik | mata besar lembut berbentuk almond, iris bergradasi amber ke emas madu; kulit cerah hangat dengan nuansa persik; pipi merona tipis |
| Busana | setelan tiga potong **merah crimson**; rompi bergaris emas halus; kemeja putih; dasi emas pudar bermotif segi enam kecil; mantel panjang merah crimson terbuka dengan list emas; lapisan dalam mantel bermotif batik parang jingga bara-emas | blus putih kerah tinggi berpita biru tua dengan kancing bintang emas; jaket pendek biru tua berlist emas, bahu sedikit mengembang, manset berlapis biru langit; **rok lipit biru tua selutut** di atas lapisan sifon biru langit tembus pandang berkilau bintang emas; ekor pita sabuk biru tua bertepi emas dengan bandul buku kecil; **stoking hitam buram penuh**; sepatu Mary Jane bergesper bintang emas; mantel biru tua disampirkan di bahu, lapisan dalam bergradasi biru tua ke biru langit dengan garis batik parang emas. Motif berulang: bintang emas bersudut empat |
| Benda khas | pena emas di saku dada; map kulit tipis | tablet tipis dengan aplikasi buku besar bernuansa emas; jepit pena emas di rambut |
| Lencana | pin segi enam emas berhias bintang kecil bersudut empat di kerah — bintang dari logo 本懐 (sama untuk keduanya) | |
| Varian | — | Model berhijab **dihapus (29 Nov)**: Satya dan Aruna adalah rival, jadi hanya ada dua protagonis. Yang tidak dipilih pemain menjadi Rival. |

Warna rival: **Satya merah crimson** #9b1c2c + emas; **Aruna biru tua** #1b2a4a + biru langit + emas. Keduanya berbagi emas #e8c272 dan putih, sama dengan logo 本懐 Phantasy.

## Daftar berkas

| Berkas | Wajib? | Dipakai untuk |
|---|---|---|
| `public/art/hero/satya/sheet.png` | acuan | Lembar desain (tidak tampil di game; dipakai agar semua gambar konsisten) |
| `public/art/hero/satya/key.png` | **wajib** | Layar pilih tokoh dan tokoh berpose di layar mulai (latar hijau polos, dihapus otomatis) |
| `public/art/portraits/satya/neutral.png` … `blink.png` (7 berkas) | boleh menyusul | Dialog di dalam game |
| `public/art/hero/satya/phone.png` | disarankan | Pose akhir saat Ponsel Karier dibuka: dekat, setengah badan, melihat ponsel (A1c) |
| `public/video/hero/satya-ponsel.mp4` | disarankan | Kamera memutar & mendekat ke wajah saat ikon ponsel diketuk. Claude mengubahnya menjadi video transparan buka & tutup |
| `public/art/hero/satya/scene.png` | **sangat disarankan** | Layar mulai sinematik: Satya di atap gedung saat fajar; juga gambar awal video |
| `public/video/hero/satya-idle.mp4` | **sangat disarankan** | Tokoh bergerak hidup di layar mulai (rambut & mantel tertiup angin, bernapas, berkedip) |
| `public/video/hero/satya-lanjut.mp4` | **sangat disarankan** | Aksi tokoh saat layar mulai diketuk |

Untuk Aruna sama persis, dengan `aruna` menggantikan `satya`.

## Jalur cepat layar mulai (kerjakan ini dulu)

Untuk layar mulai bertokoh utama yang berpose lalu beraksi saat diketuk:

| Hari | Satya | Aruna |
|---|---|---|
| 1 | `sheet.png` → `key.png` → `scene.png` → `scene-akhir.png` (4 gambar) | sama, per model (4 gambar per model) |
| 1–2 | `satya-idle.mp4`, `satya-lanjut.mp4` (2 video di Flow) | `aruna-idle.mp4`, `aruna-lanjut.mp4` |

**Video dibuat di Flow (labs.google/flow), bukan di aplikasi Gemini.** Flow punya **Frames to Video** dengan gambar pertama DAN terakhir:
- **Video diam** memakai `scene.png` sebagai gambar pertama sekaligus terakhir. Hasilnya loop sempurna, tanpa "lompat balik".
- **Video aksi** dimulai dari `scene.png` (frame yang sama dengan video diam), jadi perpindahan saat layar diketuk tersambung mulus. Video ini berakhir di `scene-akhir.png`, jadi wajah tokoh tetap sesuai desain.

Pilih durasi 8 detik. Flow memakai kredit bulanan Google AI Pro, terpisah dari kuota video harian aplikasi Gemini.

Bila Flow tidak tersedia: aplikasi Gemini → Video → lampirkan `scene.png` (hanya gambar pertama). Hasilnya kurang mulus, tapi kamera diam tetap membantu, dan Claude bisa merapikan loop-nya. B5 boleh ditempel setelah 6 gambar jadi. Video yang menyusul langsung dipakai setelah diunggah dan di-Pull, tanpa prompt baru.

Potret dialog (7 ekspresi per tokoh) boleh dibuat kemudian. Potret ini juga dipakai saat tokoh itu tampil sebagai Rival.

> **Kuota Nano Banana di aplikasi Gemini habis?** Flow (labs.google/flow) juga menyediakan **Nano Banana Pro** untuk gambar. Pilih mode gambar, tambahkan gambar acuan lewat tombol +, lalu tempel prompt yang sama. Flow memakai kredit Flow, terpisah dari kuota aplikasi Gemini.

## Kamera ponsel ala HSR (Ponsel Karier)

Di lobby tokoh berdiri di tengah layar. Saat ikon ponsel di pojok kiri atas diketuk, kamera memutar dan mendekat ke wajah tokoh yang mengangkat ponselnya, lalu menu Ponsel Karier muncul di kanan. Saat ditutup, gerakannya diputar mundur.

Bahannya, per tokoh/model, sesudah `key.png` jadi:

| Urutan | Berkas | Dibuat oleh |
|---|---|---|
| 1 | `<id>-ponsel-awal.png` — gambar pertama video: `key.png` di tengah bingkai 16:9, persis seperti posisinya di lobby, latar polos | Claude (di `docs/paket-b/bahan-video/`) |
| 2 | `phone.png` — gambar terakhir: setengah badan, dekat, melihat ponsel, tokoh di kiri, kanan kosong | Nano Banana: lampirkan `sheet.png` + `<id>-ponsel-awal.png` |
| 3 | `<id>-ponsel.mp4` — gerakan kamera | Flow → Frames to Video: pertama `<id>-ponsel-awal.png`, terakhir `phone.png` |
| 4 | `<id>-ponsel-buka.webm`, `<id>-ponsel-tutup.webm` — versi transparan, dipercepat ±1 dtk, dan versi mundurnya | Claude, setelah nomor 2 dan 3 diunggah |

Unggah `phone.png` ke `public/art/hero/<id>/` dan `<id>-ponsel.mp4` ke `public/video/hero/`. Kode game-nya dipasang dengan prompt A1c. Tanpa video, game tetap mendekatkan kamera ke wajah lalu berpindah ke `phone.png`.

## Cara membuat (per tokoh, ±30 menit)

1. **Lembar desain.** Buka percakapan baru di aplikasi Gemini → tempel prompt Lembar desain → buat 2–4 kali sampai cocok → unduh sebagai `sheet.png`. Ini langkah terpenting: semua gambar berikutnya mengacu ke sini.
2. **Key art.** Di percakapan yang sama (atau unggah `sheet.png` di percakapan baru), tempel prompt Key art → unduh sebagai `key.png`.
3. **Potret dialog.** Unggah `sheet.png`, tempel prompt Potret dasar → `neutral.png`. Lalu untuk SETIAP ekspresi lampirkan `sheet.png` (bukan neutral.png) dan tempel prompt Ekspresi berpose di bagian tokohnya (smile, talk, think, smirk, shock, angry, sad); kedip melampirkan `neutral.png`. Setiap ekspresi adalah pose baru: badan berputar, kepala dan rambut bergerak.
4. **(Sangat disarankan) Scene, scene akhir, video.**
   - Unggah `key.png`, tempel prompt Scene → `scene.png`.
   - Lampirkan `sheet.png` + `scene.png`, tempel prompt Scene akhir → `scene-akhir.png`.
   - Di **Flow → Frames to Video**, buat Video diam (pertama & terakhir = `scene.png`) dan Video aksi (pertama `scene.png`, terakhir `scene-akhir.png`), lalu unduh.
5. Unggah ke folder sesuai tabel (lihat `UNGGAH_KE_GITHUB.md`, selalu di dalam `public/`), lalu Pull di AI Studio. Tidak perlu prompt pemasang: B5 sudah terpasang, jadi game langsung memakai berkas baru dengan nama yang sama.

Bila wajah mulai melenceng: unggah `sheet.png` lagi dan tulis "keep exactly the same face, hair and outfit as this design sheet".

---

## Supaya hasilnya secantik karakter game gacha papan atas

- **Model:** pakai model gambar tertinggi yang tersedia (Nano Banana Pro bila ada), bukan versi Lite. Atur resolusi tertinggi.
- **Mulai dari wajah:** buat **Potret wajah** dulu 3–6 kali, pilih yang paling manis, lalu lampirkan saat membuat lembar desain. Wajah yang menentukan "cute"-nya, dan lembar desain cenderung menggambar lebih datar bila tidak diberi acuan wajah.
- **Perbaiki dengan kalimat pendek:** setelah gambar jadi, minta perbaikan spesifik di percakapan yang sama, misalnya:
  - `make her eyes bigger and more sparkling, keep everything else`
  - `softer, cuter face with a smaller chin, keep the outfit`
  - `more glossy hair highlights and a stronger rim light`
- **Jangan melampirkan gambar karakter dari game lain** sebagai acuan. Hasilnya bisa menjiplak desain berhak cipta. Gaya "game gacha papan atas" sudah dijelaskan dengan kata-kata di setiap prompt.

## Prompt — Satya

Versi kedua: desain kostum tetap, tetapi **warnanya menjadi merah crimson** (senada dengan api di emblem logo, dan berlawanan dengan biru Aruna — warna rival). Wajah, kulit, dan gaya gambar diperbarui agar setara Aruna.

**Urutan scene:** kerjakan dulu *Scene + Satya* milik Aruna (bagian Aruna di bawah), baru Scene Satya. Kedua scene adalah momen yang sama dari dua sisi kota:
- **Scene Aruna:** kamera menghadap utara, jadi Monas ada di kejauhan. Aruna di balkon kanan memandang Satya di gedung kiri, dan matahari terbit (timur) ada di sisi kanan.
- **Scene Satya:** kamera menghadap ke arah sebaliknya, selatan, jadi Bundaran HI ada di kejauhan. Karena arah pandang berbalik, **kiri-kanan ikut tertukar**: Satya di balkon **kanan** memandang Aruna di gedung **kiri**, dan matahari terbit ada di sisi **kiri**, di belakang gedung Aruna.

**Gambar Satya lama TIDAK dilampirkan lagi.** Percobaan 29 Nov: dengan `sheet.png` lama terlampir, Nano hanya mengganti warna baju dan tetap memakai wajah lama. Alurnya sekarang sama dengan Aruna: semua dimulai dari `face.png` baru (sudah ada di repo: `public/art/hero/satya/face.png`). Mulai di **percakapan baru**, karena gambar lama di percakapan sebelumnya bisa ikut terbawa.

**Potret wajah (mulai di sini)** → `hero/satya/face.png` — ulangi 3–6 kali sampai wajahnya benar-benar kamu suka

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy silhouette with fine floating hair strands and flowing coat tails, a limited harmonious palette (crimson red, white, soft gold, deep charcoal). Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Close-up portrait, head and shoulders, of the male protagonist of a modern-day urban life-sim RPG set in present-day Jakarta. Handsome, refined anime face: a slim face with an elegant, gently sharp V-shaped jaw and a small chin; calm almond-shaped eyes with a thin dark upper lash line, slightly narrowed, with gradient irises from deep amber at the top to bright gold at the bottom and small crisp highlights; a slim nose drawn with a single soft line; a small mouth with a faint confident smile; light, warm skin with a soft peach undertone. He is an adult man in his early twenties. Black hair with a subtle deep-blue sheen, medium-short and airy, drawn in many separated tapered locks: messy bangs falling between the eyes, a few longer strands at the nape, a small cowlick on top, and one thin dark-gold streak at the side of the fringe; soft glossy highlights. He wears a crisp white shirt, a muted gold tie and a crimson-red suit jacket with gold piping. Bright, soft morning light; a light, airy pastel background with gentle out-of-focus city bokeh. Square 1:1. No text, no logo, no watermark.
```

**Lembar desain** → `hero/satya/sheet.png` — lampirkan `face.png` saja (percakapan baru)

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy silhouette with fine floating hair strands and flowing coat tails, a limited harmonious palette (crimson red, white, soft gold, deep charcoal). Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Character design sheet for the same character as in the attached portrait — use exactly that face, hair, light skin tone and drawing style in every view. Show him four times side by side on a clean, softly lit light background: full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Tall, slim and elegant proportions (about 7.5 heads tall), every view rendered in the same polished splash-art quality.
Character: a 23-year-old Indonesian man, a fresh accounting graduate starting as an intern at a tax consultancy in Jakarta. Calm, principled, quietly confident.
Face and hair: Handsome, refined anime face: a slim face with an elegant, gently sharp V-shaped jaw and a small chin; calm almond-shaped eyes with a thin dark upper lash line, slightly narrowed, with gradient irises from deep amber at the top to bright gold at the bottom and small crisp highlights; a slim nose drawn with a single soft line; a small mouth with a faint confident smile; light, warm skin with a soft peach undertone. He is an adult man in his early twenties. Black hair with a subtle deep-blue sheen, medium-short and airy, drawn in many separated tapered locks: messy bangs falling between the eyes, a few longer strands at the nape, a small cowlick on top, and one thin dark-gold streak at the side of the fringe; soft glossy highlights.
Outfit: slim deep crimson-red three-piece suit; waistcoat with fine gold pinstripes; crisp white shirt; muted gold tie with a tiny hexagon pattern; a knee-length crimson-red overcoat worn open with thin gold piping on the lapels and hem; the coat's inner lining shows a subtle ember-orange-and-gold parang batik pattern; a small gold hexagon lapel pin with a tiny four-pointed star; dark brown leather shoes. Signature item: a gold fountain pen clipped to the breast pocket. He carries a slim dark leather portfolio.
Grounded modern world: no fantasy, no magic. No text labels, no logos, no watermark. Landscape 16:9.
```

Balasan bila hasilnya belum pas (di percakapan yang sama):

- Wajah masih melenceng → lampirkan `face.png` lagi dan tulis:

```
The face does not match. Redraw all four views with exactly the face, eyes, hair, light skin tone and drawing style of the attached portrait. Keep the outfit and the four-view layout as they are now.
```

- Busana melenceng → lampirkan lembar merah hasil percobaan sebelumnya (yang wajahnya lama) dan tulis:

```
Keep this exact face, hair, skin tone and drawing style. Change only the outfit so it matches the attached image exactly; ignore the face, skin tone and drawing style of the attached image.
```

**Key art** → `hero/satya/key.png` — lampirkan `sheet.png` baru

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy silhouette with fine floating hair strands and flowing coat tails, a limited harmonious palette (crimson red, white, soft gold, deep charcoal). Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using exactly the same character from the attached design sheet (same refined face, light warm skin, airy black hair with the thin dark-gold streak, crimson-red three-piece suit with gold pinstriped waistcoat, gold tie, open crimson-red overcoat with gold piping and parang batik lining, gold fountain pen) and the same drawing style, create a full-body splash illustration. He stands in a three-quarter view facing slightly left, one hand in his trouser pocket, the other hand holding the gold fountain pen near his chest, the overcoat tails, tie and fine hair strands moving gently in the wind, confident gentle smile, looking at the viewer. Warm golden rim light from the right like sunrise, cool blue fill light from the left. The whole body is visible from head to shoes with some empty margin around it.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no floor, no shadow, no props, no floating particles. No text, no logo, no watermark. Tall portrait aspect ratio 9:16.
```

**Potret dasar** → `portraits/satya/neutral.png` — lampirkan `sheet.png` baru

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy silhouette with fine floating hair strands and flowing coat tails, a limited harmonious palette (crimson red, white, soft gold, deep charcoal). Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using exactly the same character from the attached new design sheet, create a half-body portrait from the waist up for a visual novel game, facing slightly to the left, centered, whole head visible with empty space above it. Same refined face, airy black hair with the gold streak, crimson-red three-piece suit, gold tie, open crimson-red overcoat and gold fountain pen in the breast pocket.
Expression: calm and neutral, mouth closed, eyes open.
Background: a single solid flat green color (#00FF00) — no gradient, no shadow. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Ekspresi berpose** — setiap ekspresi adalah pose kunci baru: badan berputar, kepala miring dan berpindah, rambut bergerak, plus mimik dan gestur sesuai watak Satya. Untuk SETIAP ekspresi lampirkan `hero/satya/sheet.png` (BUKAN neutral.png: bila neutral dilampirkan, Nano hanya mengedit tangan dan kepala tidak bergerak). Kedip tetap melampirkan `neutral.png`. `think` dan `smirk` dipakai banyak dialog, jadi sebaiknya dibuat juga. Bila pose masih terlalu mirip, pakai balasan di bawah.

**Ekspresi smile (senyum)** → `portraits/satya/smile.png` — lampirkan `hero/satya/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: calm and principled with a quiet, dry sense of humor; precise, economical gestures, upright posture.
Emotion: happy.
Body (controlled but clearly visible movement): turned to a three-quarter view facing the left side of the image (about 30 degrees), leaning slightly toward the viewer.
Head and hair: tilted about 15 degrees toward one shoulder, looking at the viewer; the hair swings to one side with the movement.
Face, arms and hands: a quiet, genuine smile, eyes softening; he draws the gold fountain pen from his breast pocket and turns it once between his fingers, the other hand relaxed in his trouser pocket.
Outfit: His knee-length crimson-red overcoat stays on in this pose, worn open with his arms in its sleeves, the gold piping on the lapels and hem and the ember-orange parang batik lining visible as it swings.
Keep the gold fountain pen with the character (held, or tucked under an arm when both hands are busy); the hands and the gold fountain pen stay inside the frame; no new props.
Background: a perfectly flat, solid pure green (#00FF00) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi talk (bicara)** → `portraits/satya/talk.png` — lampirkan `hero/satya/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: calm and principled with a quiet, dry sense of humor; precise, economical gestures, upright posture.
Emotion: speaking, in the middle of a sentence.
Body (controlled but clearly visible movement): almost facing the viewer (turned only about 15 degrees to the left), leaning forward toward the viewer.
Head and hair: pushed slightly forward and turned toward the viewer; the hair swings forward over one shoulder.
Face, arms and hands: explaining with calm precision: the gold fountain pen held up between two fingers and pointed slightly forward, the other hand in his trouser pocket, a slight forward lean, steady eye contact.
Outfit: His knee-length crimson-red overcoat stays on in this pose, worn open with his arms in its sleeves, the gold piping on the lapels and hem and the ember-orange parang batik lining visible as it swings.
Keep the gold fountain pen with the character (held, or tucked under an arm when both hands are busy); the hands and the gold fountain pen stay inside the frame; no new props.
Background: a perfectly flat, solid pure green (#00FF00) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi think (berpikir)** → `portraits/satya/think.png` — lampirkan `hero/satya/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: calm and principled with a quiet, dry sense of humor; precise, economical gestures, upright posture.
Emotion: thinking it over.
Body (controlled but clearly visible movement): turned further to a three-quarter view facing left (about 45 degrees), weight shifted back.
Head and hair: tilted about 20 degrees and turned away, eyes looking up and to the side; the hair falls to one side.
Face, arms and hands: one arm across his chest supporting the other elbow, the gold fountain pen resting against his lower lip, eyes half-lidded and turned aside, a faint crease between the brows, calculating.
Outfit: His knee-length crimson-red overcoat stays on in this pose, worn open with his arms in its sleeves, the gold piping on the lapels and hem and the ember-orange parang batik lining visible as it swings.
Keep the gold fountain pen with the character (held, or tucked under an arm when both hands are busy); the hands and the gold fountain pen stay inside the frame; no new props.
Background: a perfectly flat, solid pure green (#00FF00) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi smirk (menyeringai)** → `portraits/satya/smirk.png` — lampirkan `hero/satya/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: calm and principled with a quiet, dry sense of humor; precise, economical gestures, upright posture.
Emotion: smug and confident.
Body (controlled but clearly visible movement): turned to a three-quarter view facing left (about 30 degrees), shoulders pulled back, chest out.
Head and hair: chin raised, tilted back a little, looking down at the viewer from the corner of the eyes; the hair flicked back over the shoulder.
Face, arms and hands: a quietly amused half-smile, one eyebrow raised, straightening a gold cufflink with the other hand, chin lifted a little.
Outfit: His knee-length crimson-red overcoat stays on in this pose, worn open with his arms in its sleeves, the gold piping on the lapels and hem and the ember-orange parang batik lining visible as it swings.
Keep the gold fountain pen with the character (held, or tucked under an arm when both hands are busy); the hands and the gold fountain pen stay inside the frame; no new props.
Background: a perfectly flat, solid pure green (#00FF00) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi shock (kaget)** → `portraits/satya/shock.png` — lampirkan `hero/satya/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: calm and principled with a quiet, dry sense of humor; precise, economical gestures, upright posture.
Emotion: surprised.
Body (controlled but clearly visible movement): recoiling backward and twisting further to the left (about 45 degrees), shoulders lifted high.
Head and hair: pulled back and turned slightly away, eyes wide on the viewer; the hair flares out from the sudden movement.
Face, arms and hands: eyes widened, a half-step back, the gold fountain pen frozen in mid-air, the open overcoat swinging.
Outfit: His knee-length crimson-red overcoat stays on in this pose, worn open with his arms in its sleeves, the gold piping on the lapels and hem and the ember-orange parang batik lining visible as it swings.
Keep the gold fountain pen with the character (held, or tucked under an arm when both hands are busy); the hands and the gold fountain pen stay inside the frame; no new props.
Background: a perfectly flat, solid pure green (#00FF00) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi angry (marah)** → `portraits/satya/angry.png` — lampirkan `hero/satya/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: calm and principled with a quiet, dry sense of humor; precise, economical gestures, upright posture.
Emotion: angry.
Body (controlled but clearly visible movement): square to the viewer, leaning forward.
Head and hair: lowered with the chin down, glaring up at the viewer; loose strands of hair swing forward.
Face, arms and hands: controlled anger: jaw set, eyes narrowed, one hand tightening the knot of his gold tie, the other gripping the gold fountain pen.
Outfit: His knee-length crimson-red overcoat stays on in this pose, worn open with his arms in its sleeves, the gold piping on the lapels and hem and the ember-orange parang batik lining visible as it swings.
Keep the gold fountain pen with the character (held, or tucked under an arm when both hands are busy); the hands and the gold fountain pen stay inside the frame; no new props.
Background: a perfectly flat, solid pure green (#00FF00) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi sad (sedih)** → `portraits/satya/sad.png` — lampirkan `hero/satya/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: calm and principled with a quiet, dry sense of humor; precise, economical gestures, upright posture.
Emotion: sad.
Body (controlled but clearly visible movement): turned away to the left (about 60 degrees, close to profile), shoulders slumped and curled inward.
Head and hair: bowed low and turned aside, eyes downcast; the hair falls forward, partly shading the face.
Face, arms and hands: eyes lowered, one hand pressed to his forehead, shoulders dropped, the overcoat hanging heavy.
Outfit: His knee-length crimson-red overcoat stays on in this pose, worn open with his arms in its sleeves, the gold piping on the lapels and hem and the ember-orange parang batik lining visible as it swings.
Keep the gold fountain pen with the character (held, or tucked under an arm when both hands are busy); the hands and the gold fountain pen stay inside the frame; no new props.
Background: a perfectly flat, solid pure green (#00FF00) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi blink (kedip)** → `portraits/satya/blink.png` — lampirkan `neutral.png`

```
Using the attached neutral portrait as the exact base, keep everything identical: face, hairstyle, outfit, pose, hands, framing, size, colors and background. Change ONLY the eyes: fully closed in a natural, relaxed blink. No text, no watermark.
```

**Balasan: pose ekspresi masih sama** → di percakapan yang sama

```
The pose is still almost the same as the reference: the head is in the same place. Redraw it with a clearly different pose: turn the whole body to the angle described, tilt the head clearly so it sits in a different place in the frame, and let the hair swing with the movement. Keep the same character, outfit, framing size and background.
```

**Balasan: busana hilang** → di percakapan yang sama, bila mantel atau bagian busana lain tidak tergambar

```
Keep this exact pose, face, expression, hair, framing and background. Add back his knee-length crimson-red overcoat from the design sheet, worn open with his arms in its sleeves, gold piping on the lapels and hem, the ember-orange parang batik lining showing as the coat swings with the movement. Keep the gold fountain pen. Change nothing else.
```

**Balasan: lengan atau tangan janggal** → di percakapan yang sama

```
Keep this exact pose, face, expression, hair, outfit, framing and background. Fix only the arms and hands: each arm connects naturally to its own shoulder and reads clearly from shoulder to elbow to wrist inside its own sleeve. If a cape or a draped coat covers the shoulders, the arm comes out through the front opening, never through the fabric; no torn or cut fabric. Each hand has five fingers and holds the props naturally.
```


**Scene** → `hero/satya/scene.png` — lampirkan berurutan: `sheet.png` Satya, lalu `sheet.png` Aruna. **Jangan lampirkan `scene.png` Aruna**: percobaan 5 Des menunjukkan Nano menyalin gedung kiri dan sosok kecil bermantel merah dari gambar itu. Juga gambar pertama & terakhir video

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy silhouette with fine floating hair strands and flowing coat tails, a limited harmonious palette (crimson red, white, soft gold, deep charcoal). Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using the same character from the first attached design sheet (same face, hair, light skin tone, crimson-red outfit and drawing style), create a cinematic landscape 16:9 illustration, looking south over central Jakarta just before sunrise.
He stands on a glass-railed balcony high up on a Jakarta skyscraper on the RIGHT side of the frame just before sunrise, in a three-quarter view facing left, one hand resting on the railing, the wind moving his hair and long overcoat tails, the gold fountain pen in his breast pocket catching the first light. His face is seen in a clear three-quarter view and drawn exactly like the design sheet: calm almond-shaped eyes with a thin dark upper lash line, amber-to-gold irises, dark pupils and small white highlights, clearly visible even at this size; no glasses, no visor, no mask, no glowing eyes and no colored band across the eyes. He looks straight across (not down) at a modern glass tower on the LEFT side of the frame. That tower has a balcony with a clear glass railing and a dark metal handrail, with tall windows in thin light-gray frames behind it. On that balcony, at about the same height as him, small in the distance, stands the young woman from the second attached design sheet: long milk-tea brown hair in a half-up bun with a navy ribbon, white shirt, navy jacket, long navy overcoat draped over her shoulders with light-blue lining, navy pleated skirt with a light-blue sheer underskirt, black tights. She holds her tablet and looks back at him; her face is not detailed at this distance. She wears no red at all; red belongs only to him.
Between them, far below and in the distance, lies the Bundaran HI roundabout in central Jakarta: a large round fountain and the tall Selamat Datang Monument, a slender pillar topped by bronze statues of a man and a woman waving in welcome, surrounded by skyscrapers along a wide boulevard; a winding road streaked with golden car-headlight trails runs through the city toward it. The sun is about to rise on the LEFT side of the horizon, behind the young woman's building, so the warm orange glow is strongest at the left and the sky turns to violet and deep blue toward the upper right; city lights are still glowing. The upper-right corner is shadowed building wall or dark sky that grows naturally darker toward the corner (a smooth gradient only — no boxes, panels or shapes). Landscape 16:9. No text, no logo, no watermark.
```

**Balasan: Aruna atau gedungnya salah** → di percakapan yang sama; lampirkan `sheet.png` Aruna

```
Change only the left part of the image: replace the tall building on the left and the small figure on its balcony. The building is a different modern glass tower: a balcony with a clear glass railing and a dark metal handrail, and tall windows in thin light-gray frames behind it. On that balcony, small in the distance and at about the same height as him, stands the young woman from the attached character sheet: long milk-tea brown hair in a half-up bun with a navy ribbon, white shirt, navy jacket, long navy overcoat draped over her shoulders with light-blue lining, navy pleated skirt with a light-blue sheer underskirt, black tights. She holds a tablet and looks back at him. She wears no red at all. Keep the young man, the roundabout, the city, the roads, the sky and the lighting exactly the same.
```

**Balasan: mata Satya seperti visor atau kacamata** → di percakapan yang sama; lampirkan `face.png` Satya

```
Change only the young man's face and head; keep everything else in the image exactly the same. Draw his eyes exactly like the attached portrait: calm almond-shaped eyes with a thin dark upper lash line, amber-to-gold irises, dark pupils and small white highlights, clearly visible. Remove the red band across his eyes: no glasses, no visor, no mask, no glowing eyes. He looks straight across at the young woman on the far balcony at the left, not down, with a calm, determined expression and the faintest smile.
```

**Balasan: Satya belum memandang Aruna** → di percakapan yang sama

```
Change only the young man's head and eyes: he turns his head toward the young woman on the far balcony at the left, so that his face and eyes look directly at her; the line of his gaze clearly goes from his eyes to her, not to the city. A calm, determined expression with the faintest smile. Keep everything else exactly the same.
```

**Scene akhir (bahan video, tidak diunggah)** → `scene-akhir.png` — lampirkan `sheet.png` DAN `scene.png` baru

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy silhouette with fine floating hair strands and flowing coat tails, a limited harmonious palette (crimson red, white, soft gold, deep charcoal). Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using the attached new design sheet for the character and the attached new scene for the location, light and style, create the same moment a few seconds later: the young man has turned to face the camera in a confident three-quarter view, chest-up, with a calm smile, tucking the gold fountain pen into his breast pocket. The sun has just broken over the horizon at the left, behind the young woman's building, and warm golden light falls on his face. Same camera position and framing as the attached scene; the young woman on the far balcony at the left stays where she is. Same as the character exactly as in the attached design sheet: the same refined face with calm amber-gold eyes, airy black hair with a deep-blue sheen and one thin dark-gold streak, crimson-red three-piece suit with a gold pinstriped waistcoat, muted gold tie, open crimson-red overcoat with gold piping and ember-orange-and-gold parang batik lining, gold hexagon lapel pin with a tiny star, gold fountain pen. Landscape 16:9. No text, no logo, no watermark.
```

**Video diam** → `video/hero/satya-idle.mp4` — **Flow → Frames to Video: gambar pertama `scene.png` baru, gambar terakhir `scene.png` baru (sama)**

```
Original fictional anime character, not a real person. A perfectly seamless 8-second loop that starts and ends on the exact same frame as the provided image. Locked-off static camera on a tripod: no zoom, no pan, no dolly, no camera shake. The young man keeps exactly the same pose and position for the whole clip. Only subtle natural motion: hair and coat flutter gently in a steady breeze, slow breathing, one natural blink, the small figure of the young woman on the far balcony at the left stays in place with only her hair fluttering, city windows twinkle, car headlights flow along the winding road as golden light trails. No cuts, no new objects, no text, no logos.
```

**Video aksi** → `video/hero/satya-lanjut.mp4` — **Flow → Frames to Video: gambar pertama `scene.png` baru, gambar terakhir `scene-akhir.png` baru**

```
Original fictional anime character, not a real person. Starts exactly on the provided first frame and holds perfectly still for half a second, then he turns toward the camera with a calm, confident smile, clicks the gold fountain pen and tucks it into his breast pocket while the streetlights along the winding road switch off one by one as the sun breaks over the horizon at the left; the young woman on the far balcony at the left stays in place. The camera slowly pushes in and ends exactly on the provided last frame. Keep the character exactly as in the attached design sheet: the same refined face with calm amber-gold eyes, airy black hair with a deep-blue sheen and one thin dark-gold streak, crimson-red three-piece suit with a gold pinstriped waistcoat, muted gold tie, open crimson-red overcoat with gold piping and ember-orange-and-gold parang batik lining, gold hexagon lapel pin with a tiny star, gold fountain pen; keep the face and outfit identical to the last frame the whole time. Smooth, natural, cinematic, 8 seconds. No cuts, no text, no logos.
```

**Pose ponsel (gambar terakhir video ponsel)** → `hero/satya/phone.png` — lampirkan `sheet.png` baru + `satya-ponsel-awal.png` (dibuat Claude dari `key.png` versi kedua; muncul di `docs/paket-b/bahan-video/` setelah key.png baru diunggah)

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy silhouette with fine floating hair strands and flowing coat tails, a limited harmonious palette (crimson red, white, soft gold, deep charcoal). Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using exactly the same character from the attached design sheet, create the closing shot of a camera move that starts on the attached wide frame: the camera has swung slightly around him and pushed in close. Upper-body shot from the waist up, his body turned three-quarters toward the right side of the frame, placed in the left half of the frame with his face in the upper third. He holds a smartphone in his right hand at chest height and looks down at its screen with a calm, focused expression; the soft blue light of the screen lights his face. His gold fountain pen is clipped in his breast pocket. Same refined face, airy black hair with a deep-blue sheen and the thin dark-gold streak, crimson-red three-piece suit with a gold pinstriped waistcoat, muted gold tie, open crimson-red overcoat with gold piping, gold hexagon lapel pin. The right half of the frame is empty background.
Background: the same single solid flat green color (#00FF00) as the attached frame — no gradient, no shadow, no floor. No text, no logo, no watermark. Landscape 16:9.
```

**Video buka ponsel** → `video/hero/satya-ponsel.mp4` — **Flow → Frames to Video: gambar pertama `satya-ponsel-awal.png`, gambar terakhir `phone.png`**

```
Original fictional anime character, not a real person. Starts exactly on the provided first frame and ends exactly on the provided last frame. One smooth, quick, continuous camera move like a game menu opening: the camera swings slightly around the character and pushes in to a close upper-body shot, while the young man slips the fountain pen into his breast pocket, takes out his smartphone and looks down at its glowing screen with a calm expression. The whole move takes about two seconds; after that the pose is held with only gentle breathing and one blink. Face, hair and outfit stay exactly as in the two frames. The background is one perfectly flat solid green color (#00FF00) for the whole video — no floor, no shadow, no room, no light spill, no particles. Clean anime cel shading identical to the frames. No cuts, no text, no logos.
```


### Kostum jenjang Satya (untuk lemari kostum A6b)

Kerjakan setelah `key.png` Satya versi merah jadi. Lampirkan key art hasil Nano yang masih berlatar hijau (atau `key.png` dari repo). Kirim hasilnya ke Claude untuk dihapus latarnya.

**Kostum Sidang** → `hero/satya/key-sidang.png` — lampirkan `key.png` Satya (versi merah)

```
Edit the attached key art. Keep exactly the same character, face, hair, pose, framing, proportions and art style. Change only the outfit, to this costume: a serious courtroom look for a tax court hearing: a charcoal-black three-piece suit with thin crimson pinstripes, black waistcoat, crisp white shirt, deep crimson tie with a small gold four-pointed-star tie pin, a long black overcoat worn open with crimson piping and a crimson parang batik lining, the same gold fountain pen in the breast pocket and the gold star lapel pin, polished black leather shoes, a slim black document folder in hand.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no floor, no shadow, no props, no floating particles. No text, no logo, no watermark. Tall portrait aspect ratio 9:16.
```

**Kostum Gala** → `hero/satya/key-gala.png` — lampirkan `key.png` Satya (versi merah)

```
Edit the attached key art. Keep exactly the same character, face, hair, pose, framing, proportions and art style. Change only the outfit, to this costume: a luxurious managing-partner gala look: an ivory-white three-piece suit with crimson satin lapels and fine gold parang embroidery along the lapels and cuffs, a crimson waistcoat, white shirt, gold silk tie, a long crimson overcoat worn draped over the shoulders like a cape with a gold-embroidered parang hem and a thin gold chain clasp, the gold star lapel pin and gold fountain pen, polished dark brown shoes.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no floor, no shadow, no props, no floating particles. No text, no logo, no watermark. Tall portrait aspect ratio 9:16.
```

## Prompt — Aruna

**Potret wajah (mulai di sini)** → `hero/aruna/face.png` — ulangi 3–6 kali sampai wajahnya benar-benar kamu suka

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft pastel gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy flowing silhouette with many fine floating hair strands and fabric pieces, delicate small ornaments, a limited harmonious palette (navy, white, sky blue, soft gold) with gradient fabrics. Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Close-up beauty portrait, head and shoulders, of the female protagonist of a modern-day urban life-sim RPG set in present-day Jakarta. Very cute, beautiful anime face: a small, narrow face with a delicate pointed chin; large, gentle almond-shaped eyes with a thin dark upper lash line and gradient irises from warm amber at the top to bright honey-gold at the bottom with small crisp highlights; an almost invisible tiny nose; a tiny mouth with a soft smile; a faint pink blush; light, warm skin with a soft peach undertone. She is an adult woman in her early twenties with a sweet, cute look. Long, airy hair in soft milk-tea brown that fades to light caramel-gold at the ends, drawn as long ribbon-like locks with sharp tapered tips and many fine strands floating in the air, a small cowlick on top, wispy bangs falling between the eyes and long face-framing strands; styled half-up with a small bun tied by a navy ribbon with long flowing tails and pierced by a gold hair pin shaped like a fountain-pen nib, with a tiny gold star charm dangling from it. She wears a white high-collar blouse with a navy ribbon bow under a navy jacket collar with gold piping. Bright, soft morning light; a light, airy pastel background with gentle out-of-focus city bokeh. Square 1:1. No text, no logo, no watermark.
```

**Lembar desain** → `hero/aruna/sheet.png` — lampirkan `face.png`

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft pastel gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy flowing silhouette with many fine floating hair strands and fabric pieces, delicate small ornaments, a limited harmonious palette (navy, white, sky blue, soft gold) with gradient fabrics. Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Character design sheet for the same character as in the attached portrait — use exactly that face. Show her four times side by side on a clean, softly lit light background: full-body front view, full-body three-quarter view, full-body back view, and a large head-and-shoulders close-up. Slender, graceful proportions (about 7 heads tall), charming iconic silhouette, every view rendered in the same polished splash-art quality.
Character: a 23-year-old Indonesian woman, a fresh taxation graduate starting as an intern at a tax consultancy in Jakarta. Cheerful, bright and determined.
Face and hair: Very cute, beautiful anime face: a small, narrow face with a delicate pointed chin; large, gentle almond-shaped eyes with a thin dark upper lash line and gradient irises from warm amber at the top to bright honey-gold at the bottom with small crisp highlights; an almost invisible tiny nose; a tiny mouth with a soft smile; a faint pink blush; light, warm skin with a soft peach undertone. She is an adult woman in her early twenties with a sweet, cute look. Long, airy hair in soft milk-tea brown that fades to light caramel-gold at the ends, drawn as long ribbon-like locks with sharp tapered tips and many fine strands floating in the air, a small cowlick on top, wispy bangs falling between the eyes and long face-framing strands; styled half-up with a small bun tied by a navy ribbon with long flowing tails and pierced by a gold hair pin shaped like a fountain-pen nib, with a tiny gold star charm dangling from it.
Outfit: white high-collar blouse with a navy ribbon bow and small gold star buttons; cropped navy tailored jacket with gold piping, softly puffed shoulders and cuffs lined in sky blue; a gold hexagon lapel pin with a tiny four-pointed star; high-waisted knee-length navy pleated skirt with a gold hem line over a layer of sheer sky-blue chiffon that peeks out at the hem with tiny gold star sparkles; long navy ribbon sash tails with gold edges flowing from the waist, one carrying a small ledger-book charm; opaque matte black tights that fully cover the legs from waist to toes (no bare skin on the legs); navy Mary Jane shoes with small gold star buckles; a long navy overcoat draped over the shoulders like a cape, its lining a navy-to-sky-blue gradient with fine gold parang batik lines, its tails ending in small gold tips. Recurring motif: small gold four-pointed stars. Modest, professional, non-revealing outfit.
Signature item: a slim tablet whose screen shows a gold-and-navy ledger app.
Grounded modern world: no fantasy, no magic. No text labels, no logos, no watermark. Landscape 16:9.
```

**Key art** → `hero/aruna/key.png` — lampirkan `sheet.png`

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft pastel gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy flowing silhouette with many fine floating hair strands and fabric pieces, delicate small ornaments, a limited harmonious palette (navy, white, sky blue, soft gold) with gradient fabrics. Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using exactly the same character from the attached design sheet (same very cute face, half-up milk-tea brown hair with caramel-gold ends, navy ribbon with long tails and the gold pen-nib hair pin with a tiny star charm, outfit with the knee-length pleated skirt and opaque black tights, and colors), create a full-body splash illustration. A graceful, lively pose: she turns slightly to the right with a light step on one foot, one hand hugging the tablet to her chest and the other raised in a small cheerful wave near her cheek, her silhouette forming a big graceful S-curve, the draped overcoat tails, ribbon sash tails, chiffon hem and long hair flowing gracefully in the wind with many fine floating strands, bright sparkling smile, looking at the viewer. Warm golden rim light from the left like sunrise, cool blue fill light from the right. The whole body is visible from head to shoes with some empty margin around it.
Background: a single solid flat magenta color (#FF00FF) filling the whole canvas — no gradient, no floor, no shadow, no props, no floating particles. No text, no logo, no watermark. Tall portrait aspect ratio 9:16.
```

**Potret dasar** → `portraits/aruna/neutral.png` — lampirkan `sheet.png`

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft pastel gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy flowing silhouette with many fine floating hair strands and fabric pieces, delicate small ornaments, a limited harmonious palette (navy, white, sky blue, soft gold) with gradient fabrics. Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using exactly the same character from the attached design sheet, create a half-body portrait from the waist up for a visual novel game, facing slightly to the left, centered, whole head visible with empty space above it. Same very cute face, half-up milk-tea brown hair with caramel-gold ends, navy ribbon with long tails and the gold pen-nib hair pin with a tiny star charm, white high-collar blouse with the navy ribbon bow, cropped navy jacket with gold piping, overcoat draped on the shoulders.
Expression: calm and friendly with a soft smile, mouth closed, eyes open.
Background: a single solid flat magenta color (#FF00FF) — no gradient, no shadow. No text, no logo, no watermark. Portrait orientation, aspect ratio 3:4.
```

**Ekspresi berpose** — setiap ekspresi adalah pose kunci baru: badan berputar, kepala miring dan berpindah, rambut bergerak, plus mimik dan gestur sesuai watak Aruna. Untuk SETIAP ekspresi lampirkan `hero/aruna/sheet.png` (BUKAN neutral.png: bila neutral dilampirkan, Nano hanya mengedit tangan dan kepala tidak bergerak). Kedip tetap melampirkan `neutral.png`. `think` dan `smirk` dipakai banyak dialog, jadi sebaiknya dibuat juga. Bila pose masih terlalu mirip, pakai balasan di bawah.

**Ekspresi smile (senyum)** → `portraits/aruna/smile.png` — lampirkan `hero/aruna/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: bright, sharp and never willing to give up; sweet but openly competitive; lively, open, challenging gestures.
Emotion: happy.
Body (lively and big movement): turned to a three-quarter view facing the left side of the image (about 30 degrees), leaning slightly toward the viewer.
Head and hair: tilted about 15 degrees toward one shoulder, looking at the viewer; the hair swings to one side with the movement.
Face, arms and hands: a bright, sparkling smile with a playful wink, a small peace sign near her cheek, the tablet hugged to her chest with the other arm, ribbon tails bouncing.
Outfit: Her long navy overcoat stays on in this pose, draped over her shoulders like a cape with her arms outside its sleeves: the lining is a gradient from navy to sky blue with fine gold parang batik lines, and its empty sleeves hang down limply at her sides behind her arms and its tails sway a little. Both arms are in front of her body, coming out through the front opening of the overcoat, each whole forearm visible in the cropped navy jacket sleeve with the sky-blue cuff; nothing passes through the overcoat fabric. No hand on the hip.
Keep the tablet with the character (held, or tucked under an arm when both hands are busy); the hands and the tablet stay inside the frame; no new props.
Background: a perfectly flat, solid pure magenta (#FF00FF) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi talk (bicara)** → `portraits/aruna/talk.png` — lampirkan `hero/aruna/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: bright, sharp and never willing to give up; sweet but openly competitive; lively, open, challenging gestures.
Emotion: speaking, in the middle of a sentence.
Body (lively and big movement): almost facing the viewer (turned only about 15 degrees to the left), leaning forward toward the viewer.
Head and hair: pushed slightly forward and turned toward the viewer; the hair swings forward over one shoulder.
Face, arms and hands: challenging openly with a confident grin: leaning forward, pointing straight at the viewer, the tablet held out in the other hand.
Outfit: Her long navy overcoat stays on in this pose, draped over her shoulders like a cape with her arms outside its sleeves: the lining is a gradient from navy to sky blue with fine gold parang batik lines, and its empty sleeves hang down limply at her sides behind her arms and its tails sway a little. Both arms are in front of her body, coming out through the front opening of the overcoat, each whole forearm visible in the cropped navy jacket sleeve with the sky-blue cuff; nothing passes through the overcoat fabric. No hand on the hip.
Keep the tablet with the character (held, or tucked under an arm when both hands are busy); the hands and the tablet stay inside the frame; no new props.
Background: a perfectly flat, solid pure magenta (#FF00FF) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi think (berpikir)** → `portraits/aruna/think.png` — lampirkan `hero/aruna/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: bright, sharp and never willing to give up; sweet but openly competitive; lively, open, challenging gestures.
Emotion: thinking it over.
Body (lively and big movement): turned further to a three-quarter view facing left (about 45 degrees), weight shifted back.
Head and hair: tilted about 20 degrees and turned slightly away, but the eyes slide back toward the viewer; the hair falls to one side.
Face, arms and hands: one arm folded across her waist, its hand cupping the elbow of the other arm; that hand raises the tablet so its top corner rests against her chin, below the lips; eyes narrowed in calculation and glancing sideways at the viewer, the corner of her mouth curling into a small, confident smile as an idea forms.
Outfit: Her long navy overcoat stays on in this pose, draped over her shoulders like a cape with her arms outside its sleeves: the lining is a gradient from navy to sky blue with fine gold parang batik lines, and its empty sleeves hang down limply at her sides behind her arms and its tails sway a little. Both arms are in front of her body, coming out through the front opening of the overcoat, each whole forearm visible in the cropped navy jacket sleeve with the sky-blue cuff; nothing passes through the overcoat fabric. No hand on the hip.
Keep the tablet with the character (held, or tucked under an arm when both hands are busy); the hands and the tablet stay inside the frame; no new props.
Background: a perfectly flat, solid pure magenta (#FF00FF) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi smirk (menyeringai)** → `portraits/aruna/smirk.png` — lampirkan `hero/aruna/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: bright, sharp and never willing to give up; sweet but openly competitive; lively, open, challenging gestures.
Emotion: smug and confident.
Body (lively and big movement): turned to a three-quarter view facing left (about 30 degrees), shoulders pulled back, chest out.
Head and hair: chin raised, tilted back a little, looking down at the viewer from the corner of the eyes; the hair flicked back over the shoulder.
Face, arms and hands: a cheeky, confident grin, chin up, arms crossed loosely in front of her chest, one hand holding the tablet upright against her upper arm.
Outfit: Her long navy overcoat stays on in this pose, draped over her shoulders like a cape with her arms outside its sleeves: the lining is a gradient from navy to sky blue with fine gold parang batik lines, and its empty sleeves hang down limply at her sides behind her arms and its tails sway a little. Both arms are in front of her body, coming out through the front opening of the overcoat, each whole forearm visible in the cropped navy jacket sleeve with the sky-blue cuff; nothing passes through the overcoat fabric. No hand on the hip.
Keep the tablet with the character (held, or tucked under an arm when both hands are busy); the hands and the tablet stay inside the frame; no new props.
Background: a perfectly flat, solid pure magenta (#FF00FF) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi shock (kaget)** → `portraits/aruna/shock.png` — lampirkan `hero/aruna/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: bright, sharp and never willing to give up; sweet but openly competitive; lively, open, challenging gestures.
Emotion: surprised.
Body (lively and big movement): recoiling backward and twisting further to the left (about 45 degrees), shoulders lifted high.
Head and hair: pulled back and turned slightly away, eyes wide on the viewer; the hair flares out from the sudden movement.
Face, arms and hands: both hands flung up, the tablet nearly slipping, eyes huge, ribbon tails and hair strands flicking up.
Outfit: Her long navy overcoat stays on in this pose, draped over her shoulders like a cape with her arms outside its sleeves: the lining is a gradient from navy to sky blue with fine gold parang batik lines, and its empty sleeves hang down limply at her sides behind her arms and its tails sway a little. Both arms are in front of her body, coming out through the front opening of the overcoat, each whole forearm visible in the cropped navy jacket sleeve with the sky-blue cuff; nothing passes through the overcoat fabric. No hand on the hip.
Keep the tablet with the character (held, or tucked under an arm when both hands are busy); the hands and the tablet stay inside the frame; no new props.
Background: a perfectly flat, solid pure magenta (#FF00FF) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi angry (marah)** → `portraits/aruna/angry.png` — lampirkan `hero/aruna/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: bright, sharp and never willing to give up; sweet but openly competitive; lively, open, challenging gestures.
Emotion: angry.
Body (lively and big movement): square to the viewer, leaning forward.
Head and hair: lowered with the chin down, glaring up at the viewer; loose strands of hair swing forward.
Face, arms and hands: a fiery glare with puffed cheeks, leaning forward, one arm pointing accusingly at the viewer, the other hand clutching the tablet tightly against her chest, hair strands bristling.
Outfit: Her long navy overcoat stays on in this pose, draped over her shoulders like a cape with her arms outside its sleeves: the lining is a gradient from navy to sky blue with fine gold parang batik lines, and its empty sleeves hang down limply at her sides behind her arms and its tails sway a little. Both arms are in front of her body, coming out through the front opening of the overcoat, each whole forearm visible in the cropped navy jacket sleeve with the sky-blue cuff; nothing passes through the overcoat fabric. No hand on the hip.
Keep the tablet with the character (held, or tucked under an arm when both hands are busy); the hands and the tablet stay inside the frame; no new props.
Background: a perfectly flat, solid pure magenta (#FF00FF) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi sad (sedih)** → `portraits/aruna/sad.png` — lampirkan `hero/aruna/sheet.png`

```
Create a NEW waist-up portrait illustration of the character shown in the attached design sheet: exactly the same face, hairstyle, outfit, accessories and colors, in the same anime art style. It is one frame of a set of dialogue expressions, so the character strikes a fresh, clearly different pose, not a copy of any pose in the sheet: the whole body turns, the head tilts and moves, the hair moves.
Framing: portrait 3:4, waist-up, the same camera distance and character size as a standard dialogue portrait, the waist at the bottom edge, the whole head and hair inside the frame with a little space above.
Personality: bright, sharp and never willing to give up; sweet but openly competitive; lively, open, challenging gestures.
Emotion: sad.
Body (lively and big movement): turned away to the left (about 60 degrees, close to profile), shoulders slumped and curled inward.
Head and hair: bowed low and turned aside, eyes downcast; the hair falls forward, partly shading the face.
Face, arms and hands: hugging the tablet tightly, eyes teary, looking down, shoulders curled inward, ribbon tails drooping.
Outfit: Her long navy overcoat stays on in this pose, draped over her shoulders like a cape with her arms outside its sleeves: the lining is a gradient from navy to sky blue with fine gold parang batik lines, and its empty sleeves hang down limply at her sides behind her arms and its tails sway a little. Both arms are in front of her body, coming out through the front opening of the overcoat, each whole forearm visible in the cropped navy jacket sleeve with the sky-blue cuff; nothing passes through the overcoat fabric. No hand on the hip.
Keep the tablet with the character (held, or tucked under an arm when both hands are busy); the hands and the tablet stay inside the frame; no new props.
Background: a perfectly flat, solid pure magenta (#FF00FF) filling the whole canvas, with no gradient and no shadow. No comic symbols (no sweat drops, anger marks or sparkles), no speech bubbles, no text, no watermark.
```

**Ekspresi blink (kedip)** → `portraits/aruna/blink.png` — lampirkan `neutral.png`

```
Using the attached neutral portrait as the exact base, keep everything identical: face, hairstyle, outfit, pose, hands, framing, size, colors and background. Change ONLY the eyes: fully closed in a natural, relaxed blink. No text, no watermark.
```

**Balasan: pose ekspresi masih sama** → di percakapan yang sama

```
The pose is still almost the same as the reference: the head is in the same place. Redraw it with a clearly different pose: turn the whole body to the angle described, tilt the head clearly so it sits in a different place in the frame, and let the hair swing with the movement. Keep the same character, outfit, framing size and background.
```

**Balasan: busana hilang** → di percakapan yang sama, bila mantel atau bagian busana lain tidak tergambar

```
Keep this exact pose, face, expression, hair, framing and background. Add back her long navy overcoat from the design sheet, draped over her shoulders like a cape with her arms outside its sleeves: the lining a gradient from navy to sky blue with fine gold parang batik lines, the empty sleeves and the long tails swinging behind her with the movement. Both arms stay in front of the overcoat, coming out through its front opening. Keep the gold pen-nib hair pin in her bun. Change nothing else.
```

**Balasan: lengan atau tangan janggal** → di percakapan yang sama

```
Keep this exact pose, face, expression, hair, outfit, framing and background. Fix only the arms and hands: each arm connects naturally to its own shoulder and reads clearly from shoulder to elbow to wrist inside its own sleeve. If a cape or a draped coat covers the shoulders, the arm comes out through the front opening, never through the fabric; no torn or cut fabric. Each hand has five fingers and holds the props naturally.
```


**Scene** → `hero/aruna/scene.png` — lampirkan `sheet.png` Aruna, lalu `sheet.png` Satya; juga gambar pertama & terakhir video

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft pastel gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy flowing silhouette with many fine floating hair strands and fabric pieces, delicate small ornaments, a limited harmonious palette (navy, white, sky blue, soft gold) with gradient fabrics. Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using the same character from the first attached design sheet, create a cinematic landscape 16:9 illustration: she stands on a glass-railed balcony high up on a Jakarta skyscraper on the right side of the frame just before sunrise, seen from the side, facing left, her draped overcoat, pleated skirt and long hair swaying in the wind, holding her tablet lowered at her waist, its screen glowing softly. Her face and eyes are clearly fixed on the tall glass building on the left side of the frame, not on the tablet: on a balcony of that building, at about the same height, small in the distance, stands the young man from the second attached design sheet (crimson-red suit, long crimson-red overcoat with gold piping, black hair), facing her, one hand on the railing, his overcoat tails fluttering; his face is not detailed at this distance. Below, a winding road streaked with golden car-headlight trails runs through the city up to a tall monument tower on the horizon. Sky from deep blue to violet to warm orange. No text, no logo, no watermark.
```

**Scene + Satya (edit scene yang sudah jadi)** → `hero/aruna/scene.png` — percakapan baru; lampirkan `scene.png` Aruna yang sudah jadi, lalu `sheet.png` Satya

```
Edit the first attached image, a finished illustration. Keep the young woman exactly as she is: same face, hair, outfit, tablet, pose and place on the balcony on the right. Keep the city, the winding road of golden light trails, the monument tower, the sky, the lighting and the art style exactly the same.
Change only the tall glass building at the left edge: bring it a little further into the frame (up to about 15 percent of the width) and give it a glass-railed balcony at about the same height as hers. On that balcony, small in the distance, stands the young man from the second attached design sheet: black hair, crimson-red suit and long crimson-red overcoat with gold piping. He faces her, one hand on the railing, his overcoat tails fluttering in the wind; his face is not detailed at this distance. The young woman lowers the tablet to her waist (its screen still glowing softly) and turns her head toward him: her face and eyes are clearly fixed on him across the gap, not on the tablet and not on the city, with a subtle, determined little smile.
Landscape 16:9. No text, no logo, no watermark.
```

**Balasan: Aruna belum memandang Satya** → di percakapan yang sama dengan hasil editnya

```
Change only the young woman's head, eyes and the tablet. She lowers the tablet to her waist, its screen still glowing softly, and turns her head further to the left and slightly down, so that her face and eyes look directly at the young man on the far balcony at the left; the line of her gaze clearly goes from her eyes to him, not to the tablet and not to the city. A subtle, determined little smile. Keep everything else exactly the same: her face design, hair, outfit and body pose, the young man, the buildings, the city, the road, the monument, the sky and the lighting.
```

**Scene akhir (bahan video, tidak diunggah)** → `scene-akhir.png` — lampirkan `sheet.png` DAN `scene.png`

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft pastel gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy flowing silhouette with many fine floating hair strands and fabric pieces, delicate small ornaments, a limited harmonious palette (navy, white, sky blue, soft gold) with gradient fabrics. Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using the attached design sheet for the character and the attached scene for the location, light and style, create the same moment a few seconds later: the young woman has turned to face the camera in a three-quarter view, chest-up, with a bright, sparkling smile, holding the tablet against her chest. The sun has just broken over the horizon behind the tall tower and warm golden light falls on her face. Same camera position and framing as the attached scene; the young man on the far balcony at the left stays where he is. Same as the character exactly as in the attached design sheet: the same very cute face with big sparkling amber eyes, half-up milk-tea brown hair with caramel-gold ends, navy ribbon with long tails and the gold pen-nib hair pin with a tiny star charm, white blouse with a navy ribbon bow, cropped navy jacket with gold piping, knee-length navy pleated skirt with opaque black tights, navy overcoat draped over the shoulders with navy-and-gold parang batik lining, slim tablet. Landscape 16:9. No text, no logo, no watermark.
```

**Video diam** → `video/hero/aruna-idle.mp4` — **Flow → Frames to Video: gambar pertama `scene.png`, gambar terakhir `scene.png` (sama)**

```
Original fictional anime character, not a real person. A perfectly seamless 8-second loop that starts and ends on the exact same frame as the provided image. Locked-off static camera on a tripod: no zoom, no pan, no dolly, no camera shake. The young woman keeps exactly the same pose and position for the whole clip; the tablet screen glows softly. Only subtle natural motion: hair, coat and skirt flutter gently in a steady breeze, slow breathing, one natural blink, the small figure of the young man on the far balcony at the left stays in place with only his coat fluttering, city windows twinkle, car headlights flow along the winding road as golden light trails. No cuts, no new objects, no text, no logos.
```

**Video aksi** → `video/hero/aruna-lanjut.mp4` — **Flow → Frames to Video: gambar pertama `scene.png`, gambar terakhir `scene-akhir.png`**

```
Original fictional anime character, not a real person. Starts exactly on the provided first frame and holds perfectly still for half a second, then she turns toward the camera with a bright, sparkling smile and raises the tablet slightly as if presenting it to the city, while the sun breaks over the horizon and traffic light-trails stream along the winding road; the young man on the far balcony at the left stays in place. The camera slowly pushes in and ends exactly on the provided last frame. Keep the character exactly as in the attached design sheet: the same very cute face with big sparkling amber eyes, half-up milk-tea brown hair with caramel-gold ends, navy ribbon with long tails and the gold pen-nib hair pin with a tiny star charm, white blouse with a navy ribbon bow, cropped navy jacket with gold piping, knee-length navy pleated skirt with opaque black tights, navy overcoat draped over the shoulders with navy-and-gold parang batik lining, slim tablet; keep the face and outfit identical to the last frame the whole time. Smooth, natural, cinematic, 8 seconds. No cuts, no text, no logos.
```

**Pose ponsel (gambar terakhir video ponsel)** → `hero/aruna/phone.png` — lampirkan `sheet.png` + `aruna-ponsel-awal.png` (dari Claude, sudah ada di `docs/paket-b/bahan-video/`)

```
Original fictional anime character, not a real person. Art style: official character splash art of a modern top-tier anime gacha RPG — bright high-key lighting, clean cel shading with soft pastel gradient overlays, very thin colored line art (warm brown on skin, deeper tones on hair), crisp sharp edges, an airy flowing silhouette with many fine floating hair strands and fabric pieces, delicate small ornaments, a limited harmonious palette (navy, white, sky blue, soft gold) with gradient fabrics. Clean, light, luminous and elegant. Not painterly, not semi-realistic, not a storybook or airbrushed look, no heavy dark shading.
Using exactly the same character from the attached design sheet, create the closing shot of a camera move that starts on the attached wide frame: the camera has swung slightly around her and pushed in close. Upper-body shot from the waist up, her body turned three-quarters toward the right side of the frame, placed in the left half of the frame with her face in the upper third. She holds a smartphone in her right hand at chest height and looks down at its screen with a focused little smile; the soft blue light of the screen lights her face. Her tablet is tucked under her left arm. Same very cute face, half-up milk-tea brown hair with caramel-gold ends, navy ribbon with long tails and the gold pen-nib hair pin with a tiny star charm, white blouse with the navy ribbon bow, cropped navy jacket with gold piping and gold star buttons. The right half of the frame is empty background.
Background: the same single solid flat magenta color (#FF00FF) as the attached frame — no gradient, no shadow, no floor. No text, no logo, no watermark. Landscape 16:9.
```

**Video buka ponsel** → `video/hero/aruna-ponsel.mp4` — **Flow → Frames to Video: gambar pertama `aruna-ponsel-awal.png`, gambar terakhir `phone.png`**

```
Original fictional anime character, not a real person. Starts exactly on the provided first frame and ends exactly on the provided last frame. One smooth, quick, continuous camera move like a game menu opening: the camera swings slightly around the character and pushes in to a close upper-body shot, while the young woman lowers her waving hand, takes out her smartphone and looks down at its glowing screen with a little smile, the tablet tucked under her arm. The whole move takes about two seconds; after that the pose is held with only gentle breathing and one blink. Face, hair and outfit stay exactly as in the two frames. The background is one perfectly flat solid magenta color (#FF00FF) for the whole video — no floor, no shadow, no room, no light spill, no particles. Clean anime cel shading identical to the frames. No cuts, no text, no logos.
```

### Kostum jenjang Aruna (untuk lemari kostum A6b)

Lampirkan key art hasil Nano yang masih berlatar hijau (atau `key.png` dari repo). Kirim hasilnya ke Claude untuk dihapus latarnya.

**Kostum Sidang** → `hero/aruna/key-sidang.png` — lampirkan `key.png` Aruna

```
Edit the attached key art. Keep exactly the same character, face, hair, pose, framing, proportions and art style. Change only the outfit, to this costume: a serious courtroom look for a tax court hearing: a black tailored short jacket with navy piping and the gold star pin, white shirt with a navy neck ribbon, a black pleated knee-length skirt with a sheer navy underlayer, opaque black tights, black Mary Jane shoes with gold star buckles, a long black coat draped over the shoulders with light-blue lining and small gold tassels, the same navy hair ribbon and gold star hair pin, the tablet in a black case.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no floor, no shadow, no props, no floating particles. No text, no logo, no watermark. Tall portrait aspect ratio 9:16.
```

**Kostum Gala** → `hero/aruna/key-gala.png` — lampirkan `key.png` Aruna

```
Edit the attached key art. Keep exactly the same character, face, hair, pose, framing, proportions and art style. Change only the outfit, to this costume: an elegant, modest midnight-blue gala look: a fitted midnight-blue jacket with a high collar, long sleeves and fine gold star embroidery, a long flowing midnight-blue skirt reaching the ankles with sheer light-blue layers sparkling with tiny stars, a long sheer light-blue cape draped from the shoulders with gold tassels, the same navy hair ribbon and gold star hair pin, navy heels with gold star buckles. Shoulders and legs stay covered.
Background: a single solid flat green color (#00FF00) filling the whole canvas — no gradient, no floor, no shadow, no props, no floating particles. No text, no logo, no watermark. Tall portrait aspect ratio 9:16.
```

