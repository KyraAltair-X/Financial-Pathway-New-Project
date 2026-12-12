// AIS-U0 — Masuk sistem desain "Neraca Malam": token, huruf, gaya global, komponen, ikon pengganti emoji.
// Dimuat paling akhir di index.html supaya gayanya menimpa gaya modul lain dengan spesifisitas sama.
import './fonts.css';
import './tokens.css';
import './base.css';
import './components.css';
import './frame/frame.css';
import { installEmojiIcons, icon, iconEl, emojiIconHtml, replaceEmojiInString } from './icons.js';
import * as C from './components/index.js';
import { heroOf, readCurrentOrSavedState } from '../hero/heroes.js';
import { bootFrame } from './frame/index.js';
import { bootStage } from './stage/index.js';
import { bootPlay } from './play/index.js';
import { bootCollect } from './collect/index.js';

const isUikit = /[?&]uikit\b/.test(location.search);
const isArtcheck = /[?&]artcheck\b/.test(location.search);

// Ikon pengganti emoji: pasang secepatnya (sebelum mesin merender) di seluruh <body>.
installEmojiIcons(document.body);

// Aksen warna mengikuti tokoh utama (Satya merah tua, Aruna biru langit).
function syncHeroAccent() {
  try {
    const id = heroOf(readCurrentOrSavedState());
    const key = id && id.startsWith('aruna') ? 'aruna' : id === 'satya' ? 'satya' : '';
    if (key) document.body.dataset.uHero = key;
    else delete document.body.dataset.uHero;
  } catch {
    // abaikan
  }
}
syncHeroAccent();
window.addEventListener('ll-hero-view-changed', syncHeroAccent);
window.addEventListener('ll-hero-selected', syncHeroAccent);
setInterval(syncHeroAccent, 4000);

// API untuk modul lain (U1–U5) dan alat bantu.
window.LLUI = { icon, iconEl, emojiIconHtml, replaceEmojiInString, ...C };

// AIS-U1: bingkai game (antrean notifikasi, pengaturan berkelompok, geser tab, wallpaper ponsel)
if (!isUikit) bootFrame();

// AIS-B2 + AIS-U2: panggung cerita (latar, potret hidup, kotak dialog, sorotan momen besar)
if (!isUikit && !isArtcheck) bootStage();

// AIS-U3: layar permainan inti (papan kerja, kuis, sidang, versus, imbalan, cut-in)
if (!isUikit && !isArtcheck) bootPlay();

// AIS-U4: layar sistem & koleksi (perlengkapan, relasi, aset, trofi, pemuatan bertahap)
if (!isUikit && !isArtcheck) bootCollect();

// AIS-B2: ?artcheck = laporan gambar untuk pemilik
if (isArtcheck) {
  import('./artcheck.js').then((m) => m.mountArtcheck());
}

if (isUikit) {
  import('./uikit.js').then((m) => m.mountUikit());
}
