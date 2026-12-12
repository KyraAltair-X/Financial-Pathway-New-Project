# B0-L — Logo judul "本懐 PHANTASY: The Financial Pathways"

Nama: **本懐 PHANTASY**. Kanji 本懐 dibaca *honkai*, artinya "cita-cita yang lama didambakan". Subjudulnya **THE FINANCIAL PATHWAYS**.

## Cara kerja (versi 11, 5 Des)

Logo dibuat berlapis. Nano Banana Pro merancang gambarnya, lalu Claude yang menyusun.

| Urutan | Lapisan | Status | Siapa |
|---|---|---|---|
| 1 | **Emblem**: Satya menukik, Aruna jatuh telentang, saling meraih, teknik etsa bergradasi | ✅ selesai | Nano + Claude |
| 2 | **Huruf judul**, dirancang Nano mengikuti gaya logo acuan pilihanmu | berikutnya | Nano |
| 3 | **Bulan sabit** besar di paling belakang | menunggu | Nano |
| 4 | **Logo jadi**: bulan sabit di belakang, lalu Satya dan Aruna, lalu huruf di tengah | Claude | Claude |

Lapisannya dibuat terpisah karena dua hal. Pertama, saat huruf dan ilustrasi diminta dalam satu gambar, Nano berkompromi sehingga hurufnya jadi seperti font biasa. Kedua, animasi pembuka (A0c) bisa menggambar emblem lebih dulu, lalu judul menghantam masuk.

Selama huruf dari Nano belum jadi, game memakai huruf sementara (`logo-text.png`).

## Langkah 1 — Emblem ✅

Selesai 5 Des. Satya dan Aruna jatuh melintasi langit sambil saling meraih, dan judul berdiri di antara tangan mereka: Satya meraih dari atas dengan tangan kanan, Aruna dari bawah juga dengan tangan kanan, seperti jabat tangan dua rival yang saling mengakui.

- Gambar terpilih: `docs/desain/emblem-v11-terpilih.jpg` (edit tangan kanan dengan Flow, Nano Banana Pro, thinking High).
- Claude sudah menyamakan ukuran keduanya dan merenggangkan mereka untuk tempat judul: `docs/desain/logo-komposisi.png` (versi kertas putih). Satya digeser ke kiri dan dimiringkan 8° (Aruna 3°), sehingga lengan keduanya segaris dan tangan masing-masing mengarah tepat ke tangan yang lain, bukan ke kepala. Pusat judul ada di (960, 530) pada kanvas 1920×1080.
- Versi transparan untuk layar gelap: `public/art/brand/logo-emblem.png`.
- Pratinjau dengan huruf sementara: `docs/desain/pratinjau-logo-komposisi.jpg`.

**Catatan untuk edit gambar berikutnya:** edit yang sulit, seperti memindah lengan tanpa mengubah yang lain, gagal di Nano Banana Lite (AI Studio) tetapi berhasil di **Flow dengan Nano Banana Pro, thinking High**. Flow mengunduh hasil sebagai JPG; itu tidak masalah, karena Claude yang mengubahnya menjadi PNG transparan.

## Langkah 2 — Huruf judul dengan logo acuan (v15, utama)

Keputusanmu 5 Des: huruf judul mengikuti gaya logo acuan pilihanmu. Pakai **Flow, Nano Banana Pro, thinking High, 16:9**. **Lampirkan: logo acuan itu saja** (satu gambar). Buat 4 kali, lalu kirim 1–3 favorit ke Claude.

Prompt hanya meminjam cara pembuatan hurufnya: muka huruf putih yang rata, garis tepi indigo tipis, lapisan bayangan ungu muda, huruf geometris yang lebar dan bersudut, goresan yang menyambung dan memanjang, serta kata kecil di atas kata besar. Kata-katanya, bentuk huruf persisnya, garis miringnya, planetnya, dan keretanya tidak boleh ditiru. Claude memeriksa hasilnya supaya tidak terlalu mirip, karena logo acuan itu merek dagang game lain dan bisa bermasalah saat rilis di Play Store.

**PROMPT HURUF ACUAN**
```
Design ONLY the title lettering for an original fantasy RPG. Use the attached logo ONLY as a reference for its lettering craft: flat, clean white letter faces with a thin deep-indigo outline and a soft lilac-grey offset layer below and to the right for depth; very wide, low, geometric capitals with sharp angled cuts; strokes that join neighbouring letters and stretch out into long thin horizontal lines at the start and the end of the word; and a small secondary word sitting above the left part of the large main word. Do not copy its words, its exact letter shapes, its diagonal slash, its planet, its vehicle, its paint splashes or anything else from it: every letterform must be original and designed for this text.

Text, spelled exactly:
- Large main word: PHANTASY (P-H-A-N-T-A-S-Y, with PH).
- Small word above the left part of PHANTASY, about one third of its height: the two kanji 本懐, drawn in the same outlined style with sharp angled strokes, every stroke of both characters exactly correct.
- Small subtitle under the right part of PHANTASY, widely letter-spaced: THE FINANCIAL PATHWAYS (ending in S).
No other text.

Our own details: both A letters have no crossbar, and a small four-pointed star sits inside the counter of each A. The stem of the P extends below the baseline into a sharp point. A long thin horizontal line extends from the P out to the left, and another from the Y out to the right.

Finish: a flat graphic logo of clean vector quality, with no texture, no glow, no illustration and no drawn objects; only the letters, the lines and the two small stars.

Background: perfectly flat, solid pure green (#00FF00) across the whole canvas, with nothing else on it. Wide 16:9, highest resolution, razor-sharp edges.
```

Terlalu mirip logo acuan:
```
This is too close to the attached reference logo. Keep the same lettering craft and finish, but make every letter shape clearly original: different joins, different extensions, no diagonal slash through the letters, and nothing taken from the reference except the style. Same text, same green background.
```

Balasan lain (ejaan, kanji, hapus benda aneh, terlalu tebal, terlalu ramai) ada di bagian v14 di bawah dan berlaku juga untuk hasil ini.

## Langkah 2 (alternatif, v14) — Huruf judul tanpa lampiran

Pakai **Flow, Nano Banana Pro, thinking High, 16:9**. **Lampirkan: tidak ada**, dan jangan lampirkan logo game lain, karena Nano akan menirunya.

Arah barunya: huruf yang **bersih, rata, tajam, dan mewah**, seperti judul RPG anime kelas atas. Kerennya datang dari cara tiap huruf dibangun: huruf yang disambung, goresan yang dipanjangkan, dan bintang kecil. Hurufnya tidak lagi dihias tekstur, api, atau ukiran. Ilustrasinya ada di lapisan sendiri: bulan sabit di belakang (Langkah 3) serta Satya dan Aruna.

Catatan: Nano menggambar perumpamaan secara harfiah. "Seperti tangan yang meraih" pernah menjadi gambar tangan sungguhan di ujung huruf T, sama seperti "pita cahaya" dulu menjadi pita kuning. Karena itu, prompt ini hanya menjelaskan bentuk, tanpa perumpamaan.

Tempel **PROMPT HURUF**, buat 4 kali, lalu kirim 1–3 favorit ke Claude (PNG atau JPG, sama saja).

**PROMPT HURUF**
```
Design ONLY the title lettering of an original fantasy RPG, in the visual language of premium 2020s anime-style RPG title logos by top Asian game studios: sleek, sharp, confident, minimal and expensive-looking. This is a flat, clean graphic logo, like a professionally designed vector logo file, not a painting and not a 3D render. Do not imitate any specific existing logo or typeface; invent every letterform.

Text, spelled exactly: PHANTASY (P-H-A-N-T-A-S-Y, with PH) as the large main word; the two kanji 本懐 (every stroke of both characters exactly correct) as a smaller word; and THE FINANCIAL PATHWAYS (ending in S) as a small subtitle. No other text.

Layout: PHANTASY is very large and wide. 本懐 sits above the left part of PHANTASY, about 40% of its height, tucked close to it. The subtitle sits under the right half of PHANTASY, small and widely letter-spaced, right-aligned with the end of the word.

Letterforms of PHANTASY: very wide, low, geometric capitals with long horizontal proportions and uniform, fairly bold strokes; every corner and stroke end is cut at a sharp angle; no serifs; the letters are fitted tightly and some are joined into one silhouette. Each letter is constructed specifically for this logo:
- P: the bowl is an open angular hook that does not close back onto the stem; the stem continues below the baseline into a sharp tapered spike.
- H: its crossbar sits high and reaches left to touch the bowl of the P, linking P and H.
- Both A letters: no crossbar; a narrow, sharp apex rising slightly above the other letters; a small four-pointed star floats in the counter where the crossbar would be.
- N and T are joined: the right stem of the N rises and becomes the left end of the long top bar of the T.
- S: sharp and angular, built from two mirrored hooks with a narrow diagonal gap between them.
- Y: its right arm shoots far above the word into one long, straight, tapering hairline toward the upper right, ending in a sharp point.
- One long, very thin horizontal line runs beneath the whole word, starting from the spike of the P and ending beyond the Y. The subtitle rests on its right half.
本懐: redesigned with the same angular cuts, chamfered stroke ends and thin indigo outline as PHANTASY, so both words clearly belong to one logo; not brush calligraphy and not a standard font.

Color and finish: PHANTASY has clean pearl-white faces with a very subtle gradient to soft lilac at the bottom edge, a thin deep-indigo outline, and a second thin outline in lilac-grey set slightly lower and to the right, for a crisp layered depth. 本懐 and the stars are warm gold with the same thin indigo outline. The subtitle is pale silver. No textures, no patterns, no engraving, no flames, no ribbons, no glow, and no drawn objects anywhere: no hands, arms, figures or pictures, only letters, lines and the small stars.

Never: chunky 3D extrusion, thick black outlines, plastic shine, esports or sports style, comic style, italic slant.

Background: perfectly flat, solid pure green (#00FF00) across the whole canvas, with nothing else on it. Wide 16:9, highest resolution, razor-sharp edges.
```

**Balasan perbaikan huruf** (di percakapan yang sama)

Ejaan salah:
```
The text is not exact. Spell exactly PHANTASY (P-H-A-N-T-A-S-Y) and THE FINANCIAL PATHWAYS (ending in S). Keep the logo design and change nothing else.
```

Kanji salah (lampirkan `logo-acuan-phantasy.png` dari `docs/desain/`):
```
The kanji are wrong. The attached image shows the correct strokes of 本懐: copy only the stroke structure of those two characters into my logo's style, and ignore everything else in the attached image (its plain font, white color and layout). Change nothing else.
```

Masih seperti font biasa:
```
The letters still look like a standard font. Rebuild them exactly as constructed in the brief: the open P bowl with its spike, the H bar linking to the P, both A letters without a crossbar and with a star, the N joined to the T, the angular S made of two hooks, the Y arm shooting up into a hairline, and the long thin line under the word. Keep it flat, clean and sleek.
```

Terlalu tebal atau seperti logo esports:
```
It is too bulky, like an esports logo. Make the letters sleeker, wider and more refined: slightly thinner strokes, longer horizontals, sharper and more elegant cuts, lighter outlines and more breathing room. Same text and layout.
```

Ada tangan atau gambar benda (misalnya tangan di ujung palang T), sekaligus merapikan kanji:
```
Two changes only. First, remove the hand and arm drawn at the end of the top bar of the T: the bar simply ends in a sharp angled point. Second, redesign 本懐 to match PHANTASY: the same angular cuts, chamfered stroke ends and thin indigo outline, in warm gold, slightly larger, with every stroke of both characters exactly correct, not a standard font. Keep everything else exactly the same.
```

Terlalu ramai atau sulit dibaca:
```
Simplify: keep only the main constructed details, make every letter clearer and easier to read at small size. Same text, same green background.
```

## Langkah 3 — Bulan sabit di belakang semuanya

Usul dari kamu, 5 Des. Susunannya berlapis seperti key art: **bulan sabit besar di paling belakang**, Satya di atas, Aruna di bawah, dan judul di tengah. Bulan dibuat sebagai gambar terpisah, lalu Claude yang menyusun lapisannya.

Bentuknya: lengkung bulan memeluk judul dari kiri bawah, dan kedua ujungnya mengarah ke kanan atas. Ujung atas dekat Satya berwarna emas, lengkung bawahnya merah muda, dan ujung bawah dekat Aruna biru keunguan. Jadi bulan itu sendiri menjadi jalur yang menghubungkan mereka.

Pakai **Flow, Nano Banana Pro, thinking High, 16:9**. **Lampirkan:** `logo-komposisi.png` (`docs/desain/`) saja, sebagai acuan teknik etsa dan warna. Tokohnya tidak ikut digambar. Buat 3–4 kali, lalu kirim yang terbaik ke Claude.

**BULAN SABIT**
```
Using the attached image only as a reference for drawing technique and colors (fine etched hatching lines with a warm gold to rose to violet-blue gradient), draw ONLY one large crescent moon to sit behind a game title logo. Do not draw any people, figures, hands, letters or text.
The crescent is big and bold, filling most of the height of the image. Its two sharp horns point toward the upper right, so its thick curved back faces the lower left. Its surface is rendered in fine etched hatching with a few soft craters and delicate cross-hatched shading, like an engraving. Colors flow along the crescent: warm golden yellow at the upper horn, coral and rose pink along the curved back, cool violet and blue at the lower horn.
Its outer edge breaks into a few small fragments and specks of stardust drifting away, and a few soft ink-wash splashes in the same colors bleed out from behind it, like watercolor on paper. Keep the inside of the crescent's curve empty.
Plain pure white background, nothing else. Wide 16:9, high resolution.
```

**Balasan perbaikan bulan** (di percakapan yang sama)

Ada tokoh atau tulisan:
```
Remove every figure, hand, letter and writing-like mark. Keep only the crescent moon, exactly as it is.
```

Terlalu gelap atau ramai:
```
Make the moon lighter and more delicate: finer hatching, fewer splashes, more untouched white paper. Keep its shape and colors.
```

Arah bulan salah:
```
Turn the crescent so that its two horns point toward the upper right and its thick curved back faces the lower left. Keep everything else the same.
```

## Langkah 4 — Claude menggabungkan

Kirim hasil huruf dan bulan ke Claude. Claude akan:
- menghapus latar hijau huruf dan latar putih bulan;
- menyusun lapisan: bulan sabit paling belakang, lalu Satya dan Aruna, lalu huruf di tengah; Satya dan Aruna direnggangkan sehingga tangan mereka meraih sudut judul;
- memperbarui `logo-emblem.png` (bulan + emblem), `logo-text.png`, dan `logo-title.png`, semuanya di kanvas 16:9 yang sama;
- menyiapkan gambar pertama dan terakhir untuk video kemunculan logo.

## Video kemunculan logo (Flow, setelah logo jadi)

**Flow → Frames to Video**: gambar pertama `logo-awal-hitam.png`, gambar terakhir `logo-akhir-hitam.png` (keduanya dari Claude), durasi 8 detik.

```
Epic title reveal for an original fantasy RPG, perfectly static camera. It starts on pure black. A thin golden line of light ignites across the center, where the title will stand; glowing hatching strokes and embers swirl out from both ends of it and build the two figures reaching toward it from above and below, stroke by stroke, the colors flowing from golden yellow through orange, crimson and magenta to violet and indigo; a burst of light flashes, and the title letters forge out of molten light and settle exactly into the final frame, which then holds still. The background stays pure black the whole time. No camera movement, no extra text.
```

Simpan sebagai `logo-muncul.mp4` lalu unggah ke `public/video/brand/`. Claude memangkas dan mengatur temponya.

## Ikon aplikasi (untuk APK nanti, opsional)

Lampirkan `logo-emblem.png` (dari Claude), lalu tempel:

```
Using the attached emblem, create a premium square app icon: only the two reaching hands from the emblem, his coming down from the upper left and hers rising from the lower right, fingertips almost touching around a small four-pointed golden star, drawn in the same fine hatching technique and warm-to-cool gradient (golden orange on his side, violet on hers), simplified and centered inside a rounded square of deep navy with a thin polished gold rim and a soft inner glow. Square 1:1, solid pure green background (#00FF00) around the rounded square, no text, no watermark, crisp clean edges.
```

Unduh, ganti nama menjadi **`icon-1024.png`**, lalu unggah ke `public/art/brand/`.

## Daftar periksa

- [x] Emblem Satya × Aruna (`docs/desain/emblem-v11-terpilih.jpg` → `docs/desain/logo-komposisi.png`)
- [x] Aruna meraih dengan tangan kanan
- [ ] `logo-huruf-mentah.png`: huruf dari Nano, latar hijau, ejaan benar → kirim ke Claude
- [ ] Bulan sabit dari Nano, latar putih → kirim ke Claude
- [x] `logo-emblem.png` (Claude) · `logo-text.png` dan `logo-title.png` sudah terpasang dengan huruf sementara; diganti setelah huruf Nano jadi
- [ ] `public/video/brand/logo-muncul.mp4` (opsional)
- [ ] Prompt A0c dijalankan di AI Studio
