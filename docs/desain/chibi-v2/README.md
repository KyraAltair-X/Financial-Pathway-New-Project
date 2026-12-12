# Chibi pahlawan v2 — Satya & Aruna (usulan, TIDAK dipakai)

**29 Nov:** pemilik memilih sosok yang bukan chibi, dan desainnya diserahkan ke AI Studio lewat prompt A6a (`docs/paket-a/PROMPT_A6_sosok_perlengkapan.md`). Berkas di folder ini tetap disimpan sebagai acuan warna (objek `PAL`) dan pemetaan perlengkapan untuk A6a.

`chibi_hero.js` menggambar chibi Satya dan Aruna dengan SVG, mengikuti `sheet.png` masing-masing. Pratinjaunya: `docs/desain/pratinjau-chibi-v2.png`.

- Fungsi: `chibiHero(id, eqv, {ex, myth})`, dengan `id` berisi `'satya'` atau `'aruna'`. Ukurannya viewBox 120×172, sama dengan chibi lama. Kelas `cb-body`, `cb-ring`, dan `cb-spark` dipertahankan supaya animasi CSS lama tetap berjalan.
- `eqv` memakai bentuk yang sama dengan `eqVisual()` di `public/engine/game_v34_art.js`, jadi ke-13 slot perlengkapan langsung terlihat:

| Slot | Tampilannya di chibi |
|---|---|
| Kacamata | bingkai dan warna lensa |
| Dasi | jepit dasi dan garis motif (Satya) / bros pita leher (Aruna) |
| Jas | warna kerah, kancing, dan pin tambahan |
| Kemeja | warna kemeja |
| Jam | jam tangan |
| Cincin | cincin berkilau |
| Pena | pena di saku |
| Ponsel | ponsel di tangan |
| Laptop | laptop (Satya) / cangkang dan cahaya tablet (Aruna) |
| Tas | tas selempang atau ransel |
| Sepatu | warna sepatu |
| Parfum | kilau di sekitar tokoh |
| Pusaka | benda yang melayang di samping tokoh |

- Aura berupa cincin dan cahaya dengan warna rarity, muncul mulai rarity Unique. Rarity Mythic menambah partikel.
- Ciri khas dari `sheet.png` tidak berubah oleh perlengkapan:
  - **Satya:** jas merah crimson, rompi bergaris emas, dasi emas, mantel panjang berlapis batik jingga, helai rambut emas, pena emas, pin bintang.
  - **Aruna:** rambut cokelat susu bersanggul dengan pita navy dan jepit bintang, jaket dan jubah navy berlapis biru muda, rok lipit dengan rok dalam transparan, stoking hitam, sepatu Mary Jane navy, tablet.
- Ekspresi yang tersedia: neutral, smile, happy, sad, angry, think, smirk, talk, shock.

