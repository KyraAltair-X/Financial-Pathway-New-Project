// Latar sinematik buatan kode untuk #bg: gradasi khas per lokasi × jam game, cahaya lembut,
// bokeh, dan siluet kota samar dari public/art/hero/*/scene.png yang diburamkan kuat.
// Bila ada gambar public/art/bg/<kunci>, gambar itu yang dipakai (dengan lapisan gelap tipis).
import { bgUrlOf, heroSceneUrls, artUrl } from '../../art/manifest.js';
import { bgChainOf, SCENE_LABEL } from './scenesLogic.js';

// Langit per jam: atas → tengah → cakrawala
const SKY = {
  pagi: ['#1b2f52', '#4f6f9e', '#e7c39a'],
  siang: ['#1d4677', '#6d9bc9', '#d9e6f1'],
  sore: ['#2c2147', '#9a4c66', '#f0a35e'],
  malam: ['#03070f', '#0a1528', '#1a2a4a'],
};

/*
 * Suasana per lokasi:
 *  tint  : warna dinding/ruang (dicampur ke langit)
 *  key   : cahaya utama [x%, y%, warna]
 *  rim   : cahaya kedua [x%, y%, warna]
 *  floor : warna lantai/bayangan bawah
 *  bokeh : warna titik cahaya
 *  city  : seberapa terlihat siluet kota (0–1)
 *  beams : sinar jendela miring (0–1)
 */
export const MOODS = {
  kantor: { tint: '#1c2c48', key: [18, 26, 'rgba(170,205,255,.42)'], rim: [86, 18, 'rgba(232,194,114,.18)'], floor: '#0a0f1c', bokeh: ['#9cc4ff', '#e8c272'], city: 0.85, beams: 0.55 },
  rapat: { tint: '#1b2a3e', key: [50, 12, 'rgba(255,236,200,.36)'], rim: [12, 40, 'rgba(120,170,255,.2)'], floor: '#090e19', bokeh: ['#ffe3a3', '#9cc4ff'], city: 0.6, beams: 0.35 },
  klarifikasi: { tint: '#1f2a33', key: [28, 18, 'rgba(210,235,225,.32)'], rim: [84, 30, 'rgba(255,214,150,.14)'], floor: '#0a0f14', bokeh: ['#cfe8dd', '#9cc4ff'], city: 0.35, beams: 0.4 },
  sidang: { tint: '#2a1a14', key: [50, 4, 'rgba(255,214,150,.5)'], rim: [10, 30, 'rgba(255,170,90,.18)'], floor: '#0d0806', bokeh: ['#ffcf86', '#ffe3a3'], city: 0.12, beams: 0.75 },
  lobi: { tint: '#17243c', key: [70, 18, 'rgba(255,226,170,.34)'], rim: [12, 30, 'rgba(140,190,255,.2)'], floor: '#090e1a', bokeh: ['#ffe3a3', '#9cc4ff'], city: 0.9, beams: 0.3 },
  kampus: { tint: '#1d2b2a', key: [22, 20, 'rgba(255,244,214,.42)'], rim: [82, 26, 'rgba(140,220,190,.18)'], floor: '#0a1110', bokeh: ['#fff1c9', '#a8e6cf'], city: 0.55, beams: 0.6 },
  seminar: { tint: '#14182c', key: [50, 6, 'rgba(160,190,255,.45)'], rim: [50, 60, 'rgba(232,194,114,.16)'], floor: '#070912', bokeh: ['#9cc4ff', '#c4b5fd'], city: 0.1, beams: 0.8 },
  panggung: { tint: '#2a0f1f', key: [50, 2, 'rgba(255,220,150,.55)'], rim: [50, 70, 'rgba(255,90,120,.18)'], floor: '#0c0508', bokeh: ['#ffd76a', '#ff9db5'], city: 0.05, beams: 0.9 },
  rumah: { tint: '#2a2218', key: [24, 24, 'rgba(255,214,160,.4)'], rim: [84, 30, 'rgba(255,170,120,.16)'], floor: '#0d0a07', bokeh: ['#ffd9a0', '#ffe9c9'], city: 0.7, beams: 0.35 },
  kota: { tint: '#101a30', key: [60, 30, 'rgba(255,200,140,.3)'], rim: [18, 20, 'rgba(120,170,255,.25)'], floor: '#060a14', bokeh: ['#ffcf86', '#9cc4ff', '#ff9db5'], city: 1, beams: 0 },
  makan: { tint: '#2b2116', key: [30, 18, 'rgba(255,226,170,.42)'], rim: [80, 32, 'rgba(255,190,120,.18)'], floor: '#0e0a06', bokeh: ['#ffe0a3', '#ffc98a'], city: 0.6, beams: 0.5 },
  investasi: { tint: '#0f1730', key: [78, 22, 'rgba(120,170,255,.36)'], rim: [18, 50, 'rgba(232,194,114,.22)'], floor: '#05080f', bokeh: ['#9cc4ff', '#e8c272'], city: 1, beams: 0.15 },
  kafe: { tint: '#2a1d14', key: [26, 22, 'rgba(255,200,130,.46)'], rim: [80, 36, 'rgba(255,150,100,.18)'], floor: '#0e0906', bokeh: ['#ffcf86', '#ffb37a', '#ffe3a3'], city: 0.5, beams: 0.25 },
  tokobuku: { tint: '#26201a', key: [30, 20, 'rgba(255,230,180,.4)'], rim: [84, 30, 'rgba(200,170,120,.16)'], floor: '#0d0a08', bokeh: ['#ffe9c2', '#e8c272'], city: 0.35, beams: 0.45 },
  gym: { tint: '#14202c', key: [50, 8, 'rgba(200,230,255,.42)'], rim: [10, 40, 'rgba(80,220,200,.2)'], floor: '#070b10', bokeh: ['#a8f0ff', '#7dd3fc'], city: 0.4, beams: 0.5 },
  jazz: { tint: '#1a1030', key: [70, 14, 'rgba(190,140,255,.4)'], rim: [18, 36, 'rgba(255,170,90,.24)'], floor: '#07040d', bokeh: ['#c4b5fd', '#ffb37a', '#7dd3fc'], city: 0.25, beams: 0.6 },
  lounge: { tint: '#14142a', key: [76, 20, 'rgba(255,200,140,.32)'], rim: [16, 30, 'rgba(140,160,255,.26)'], floor: '#06060e', bokeh: ['#e8c272', '#9cc4ff', '#c4b5fd'], city: 0.9, beams: 0.15 },
  catur: { tint: '#1c1c22', key: [50, 10, 'rgba(255,240,210,.4)'], rim: [86, 40, 'rgba(160,180,220,.16)'], floor: '#09090c', bokeh: ['#f5f0e6', '#c9d4ea'], city: 0.3, beams: 0.5 },
  kebun: { tint: '#14261c', key: [30, 10, 'rgba(255,246,200,.48)'], rim: [80, 30, 'rgba(140,230,160,.22)'], floor: '#07100a', bokeh: ['#e9ffd0', '#b6f0a8', '#fff1c9'], city: 0.2, beams: 0.7 },
  golf: { tint: '#17301f', key: [68, 8, 'rgba(255,246,210,.5)'], rim: [14, 40, 'rgba(160,230,180,.2)'], floor: '#08120b', bokeh: ['#fff6d6', '#c9f7c9'], city: 0.25, beams: 0.5 },
  arcade: { tint: '#160d2a', key: [30, 30, 'rgba(255,90,200,.36)'], rim: [76, 30, 'rgba(80,200,255,.34)'], floor: '#06040c', bokeh: ['#ff7ad9', '#7dd3fc', '#fde68a'], city: 0.2, beams: 0 },
  pasar: { tint: '#2a1f12', key: [40, 12, 'rgba(255,214,140,.46)'], rim: [86, 30, 'rgba(255,140,90,.2)'], floor: '#0e0a05', bokeh: ['#ffcf86', '#ff9a6b', '#ffe3a3'], city: 0.45, beams: 0.35 },
  mall: { tint: '#1a2034', key: [50, 6, 'rgba(240,240,255,.42)'], rim: [12, 30, 'rgba(255,200,230,.2)'], floor: '#080a12', bokeh: ['#ffffff', '#ffd1e8', '#bde0ff'], city: 0.4, beams: 0.4 },
  umum: { tint: '#17223a', key: [30, 20, 'rgba(180,205,255,.34)'], rim: [80, 30, 'rgba(232,194,114,.16)'], floor: '#080d18', bokeh: ['#9cc4ff', '#e8c272'], city: 0.7, beams: 0.3 },
};

// Malam di dalam ruangan: lebih gelap, kota lebih menyala
const TOD_CITY = { pagi: 0.5, siang: 0.45, sore: 0.6, malam: 0.75 };

let cityCache = null;
let cityLoading = null;

/** Gambar kota diperkecil + diburamkan sekali, lalu dipakai ulang (dataURL kecil). */
export function loadCityBlur() {
  if (cityCache) return Promise.resolve(cityCache);
  if (cityLoading) return cityLoading;
  const list = heroSceneUrls();
  const urls = list.length ? list : [artUrl('art/hero/satya/scene.png')];
  cityLoading = new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      try {
        const W = 320;
        const H = 180;
        const c = document.createElement('canvas');
        c.width = W;
        c.height = H;
        const ctx = c.getContext('2d');
        const small = document.createElement('canvas');
        small.width = 40;
        small.height = 22;
        const sctx = small.getContext('2d');
        sctx.imageSmoothingQuality = 'high';
        sctx.drawImage(img, 0, 0, 40, 22);
        if ('filter' in ctx) ctx.filter = 'blur(6px) saturate(1.1)';
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(small, -12, -12, W + 24, H + 24);
        cityCache = c.toDataURL('image/jpeg', 0.72);
      } catch {
        cityCache = '';
      }
      resolve(cityCache);
    };
    img.onerror = () => {
      cityCache = '';
      resolve('');
    };
    img.src = urls[0];
  });
  return cityLoading;
}

export function getCityBlurSync() {
  return cityCache || '';
}

function bokehHtml(colors, n = 11, seed = 1) {
  let s = seed;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  let out = '';
  for (let i = 0; i < n; i++) {
    const size = Math.round(18 + rnd() * 70);
    const x = Math.round(rnd() * 100);
    const y = Math.round(8 + rnd() * 62);
    const c = colors[i % colors.length];
    const d = (14 + rnd() * 16).toFixed(1);
    const dl = (-rnd() * 20).toFixed(1);
    const o = (0.18 + rnd() * 0.32).toFixed(2);
    out += `<i style="--x:${x}%;--y:${y}%;--z:${size}px;--c:${c};--d:${d}s;--dl:${dl}s;--o:${o}"></i>`;
  }
  return out;
}

function hashKey(k) {
  let h = 7;
  for (let i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) % 9973;
  return h || 1;
}

/** HTML lengkap #bg untuk satu adegan. */
export function sceneHtml(key, tod = 'pagi') {
  const chain = bgChainOf(key);
  const photo = chain.map((k) => bgUrlOf(k)).find(Boolean);
  if (photo) {
    return (
      `<div class="u-scn u-scn--img" data-scn="${key}" data-tod="${tod}">` +
      `<img class="u-scn-photo" src="${photo}" alt="" decoding="async" draggable="false">` +
      `<div class="u-scn-shade"></div><div class="u-scn-vig"></div></div>`
    );
  }
  const m = MOODS[key] || MOODS.umum;
  const sky = SKY[tod] || SKY.pagi;
  const city = getCityBlurSync();
  const cityOp = (m.city * (TOD_CITY[tod] || 0.5)).toFixed(2);
  const style = [
    `--s1:${sky[0]}`,
    `--s2:${sky[1]}`,
    `--s3:${sky[2]}`,
    `--tint:${m.tint}`,
    `--kx:${m.key[0]}%`,
    `--ky:${m.key[1]}%`,
    `--kc:${m.key[2]}`,
    `--rx:${m.rim[0]}%`,
    `--ry:${m.rim[1]}%`,
    `--rc:${m.rim[2]}`,
    `--floor:${m.floor}`,
    `--city:${cityOp}`,
    `--beams:${m.beams}`,
  ].join(';');
  return (
    `<div class="u-scn" data-scn="${key}" data-tod="${tod}" style="${style}">` +
    `<div class="u-scn-sky"></div>` +
    `<div class="u-scn-city"${city ? ` style="background-image:url(${city})"` : ''}></div>` +
    `<div class="u-scn-tint"></div>` +
    `<div class="u-scn-beams"></div>` +
    `<div class="u-scn-light"></div>` +
    `<div class="u-scn-bokeh">${bokehHtml(m.bokeh, 11, hashKey(key + tod))}</div>` +
    `<div class="u-scn-floor"></div>` +
    `<div class="u-scn-vig"></div>` +
    `</div>`
  );
}

export function sceneLabel(key, label) {
  if (label) return label.charAt(0) + label.slice(1).toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  return SCENE_LABEL[key] || '';
}

/** Pramuat semua gambar latar di waktu senggang (satu per satu). */
export function preloadBackgrounds(keys) {
  const urls = [...new Set(keys.map((k) => bgUrlOf(k)).filter(Boolean))];
  let i = 0;
  const step = () => {
    if (i >= urls.length) return;
    const img = new Image();
    img.decoding = 'async';
    img.onload = img.onerror = () => {
      i++;
      schedule();
    };
    img.src = urls[i];
  };
  const schedule = () => (typeof requestIdleCallback === 'function' ? requestIdleCallback(step, { timeout: 2500 }) : setTimeout(step, 400));
  schedule();
}
