// Logika murni: menebak "suasana" latar dari argumen generator SVG mesin (room, courtBG, homeScene…)
// dan menentukan urutan gambar public/art/bg/<kunci> yang dicoba.

// Lokasi malam (LOC_BG di game_v3.js) dipakai langsung sebagai kunci.
export const LOC_KEYS = ['kafe', 'tokobuku', 'gym', 'jazz', 'lounge', 'catur', 'kebun', 'golf', 'arcade', 'pasar', 'mall', 'kampus'];

/** Kunci suasana → urutan berkas latar yang dicoba (yang pertama ada dipakai). */
export const BG_CHAIN = {
  kantor: ['kantor'],
  rapat: ['rapat', 'kantor'],
  klarifikasi: ['klarifikasi', 'rapat', 'kantor'],
  sidang: ['sidang'],
  lobi: ['lobi'],
  kampus: ['kampus'],
  seminar: ['seminar', 'kampus'],
  panggung: ['panggung', 'lobi'],
  rumah: ['rumah'],
  kota: ['kota'],
  makan: ['makan', 'kafe'],
  investasi: ['lounge', 'kantor'],
  umum: ['kantor'],
};
for (const k of LOC_KEYS) if (!BG_CHAIN[k]) BG_CHAIN[k] = [k];

export function bgChainOf(key) {
  return BG_CHAIN[key] || [key, 'kantor'];
}

function has(arr, v) {
  return Array.isArray(arr) && arr.includes(v);
}

/** Opsi room(o) → kunci suasana. */
export function classifyRoom(o) {
  const r = o || {};
  const sign = String(r.sign || '').toUpperCase();
  const props = r.props || [];
  if (/KLARIFIKASI|PENYIDIK|PABEAN/.test(sign)) return 'klarifikasi';
  if (/KEBERATAN|PENGADILAN|SIDANG/.test(sign)) return 'sidang';
  if (/QUALITY ASSURANCE|RAPAT/.test(sign)) return 'rapat';
  if (has(props, 'audience') || has(props, 'podium') || has(props, 'screen')) return 'seminar';
  if (has(props, 'curtain')) return 'panggung';
  if (has(props, 'whiteboard')) return 'kampus';
  if (r.desk === 'table') {
    if (String(r.wall || '').toLowerCase() === '#f1e3c8') return 'makan';
    return 'rapat';
  }
  if (r.win === 'pano' && r.night && r.desk === 'glass' && !sign) return 'investasi';
  if (r.desk || has(props, 'bed')) return 'kantor';
  return 'umum';
}

export function classifyCourt(kind) {
  return kind === 'apa' ? 'rapat' : 'sidang';
}

/** Label kecil di pojok saat lokasi berganti. */
export const SCENE_LABEL = {
  kantor: 'Kantor',
  rapat: 'Ruang Perundingan',
  klarifikasi: 'Ruang Klarifikasi',
  sidang: 'Ruang Sidang',
  lobi: 'Lobi',
  kampus: 'Kampus',
  seminar: 'Aula Seminar',
  panggung: 'Panggung Penghargaan',
  rumah: 'Rumah',
  kota: 'Kota',
  makan: 'Istirahat Siang',
  investasi: 'Ruang Investasi',
  kafe: 'Kafe',
  tokobuku: 'Toko Buku',
  gym: 'Pusat Kebugaran',
  jazz: 'Klub Jazz',
  lounge: 'Lounge',
  catur: 'Klub Catur',
  kebun: 'Kebun Raya',
  golf: 'Lapangan Golf',
  arcade: 'Arena Permainan',
  pasar: 'Pasar',
  mall: 'Pusat Belanja',
  umum: '',
};

/** Jam game → pagi | siang | sore | malam. */
export function timeOfDayFrom(state, hint) {
  if (hint && /^(pagi|siang|sore|malam)$/.test(hint)) return hint;
  const s = state || {};
  if (s.phase === 'malam') return 'malam';
  if (s.phase === 'kerja') return 'siang';
  if (s.phase === 'libur') return 'siang';
  return 'pagi';
}

/** Ambil tanda yang kami sisipkan ke SVG: <svg data-u-scene="kunci" data-u-tod=".." data-u-label=".."> */
export function readSceneStamp(svg) {
  const s = String(svg || '');
  const m = /^\s*<svg[^>]*\sdata-u-scene="([a-z0-9_-]+)"/i.exec(s);
  if (!m) return null;
  const tod = /\sdata-u-tod="([a-z]+)"/.exec(s.slice(0, 400));
  const lab = /\sdata-u-label="([^"]*)"/.exec(s.slice(0, 600));
  return { key: m[1], tod: tod ? tod[1] : null, label: lab ? lab[1] : null };
}

export function stampSvg(svg, key, { tod = null, label = null } = {}) {
  const s = String(svg || '');
  if (!/^\s*<svg/i.test(s) || /\sdata-u-scene="/.test(s.slice(0, 400))) return s;
  const attrs = ` data-u-scene="${key}"` + (tod ? ` data-u-tod="${tod}"` : '') + (label ? ` data-u-label="${String(label).replace(/[<>"&]/g, '')}"` : '');
  return s.replace(/<svg/i, '<svg' + attrs);
}
