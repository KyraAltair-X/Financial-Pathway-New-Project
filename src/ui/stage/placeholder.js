// Placeholder elegan untuk tokoh yang belum punya gambar: siluet setengah badan bergradasi
// warna palet tokoh dengan cahaya tepi warna aura. Bukan chibi, tanpa garis wajah.
// Dibuat dari lapisan HTML bermasker SVG (data URI) supaya markup selalu sama (tanpa id unik).

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

// Sosok 3/4 badan (viewBox 300×600, proporsi sama dengan potret asli): kepala di atas,
// bahu di sekitar 30%, jas sampai bawah. Semua path rata tengah di x=150.
const P = {
  head: 'M150 42C174 42 190 62 190 92C190 122 172 142 150 142C128 142 110 122 110 92C110 62 126 42 150 42Z',
  neck: 'M133 128L133 172Q150 182 167 172L167 128Z',
  torso: 'M118 168C96 172 66 180 54 196C40 214 36 250 38 300L44 470C46 530 52 570 58 600L242 600C248 570 254 530 256 470L262 300C264 250 260 214 246 196C234 180 204 172 182 168L150 216Z',
  arms: 'M54 196C40 214 36 250 38 300L44 470C46 500 50 522 56 542L80 542C75 470 72 380 76 300C78 262 75 228 68 206ZM246 196C260 214 264 250 262 300L256 470C254 500 250 522 244 542L220 542C225 470 228 380 224 300C222 262 225 228 232 206Z',
  shirt: 'M126 170L150 216L174 170Z',
  lapel: 'M118 168L150 216L141 292L104 198ZM182 168L150 216L159 292L196 198Z',
  tie: 'M145 214L155 214L160 300L150 316L140 300Z',
  hairShort: 'M107 98C103 56 124 33 152 33C182 33 199 56 194 100C190 84 182 71 166 64C150 72 128 75 114 72C110 80 108 89 107 98Z',
  hairLongBack: 'M104 96C98 46 124 26 152 26C182 26 206 48 200 100C204 160 208 200 222 236C204 236 190 226 182 212L118 212C110 226 96 236 78 236C92 200 98 160 104 96Z',
  hairLongFront: 'M108 94C106 54 126 36 152 36C180 36 198 56 194 92C184 72 170 62 150 62C132 62 116 74 108 94Z',
  hijab: 'M104 100C100 46 126 28 150 28C174 28 200 46 196 100C200 150 208 190 236 222C214 230 192 222 176 208L124 208C108 222 86 230 64 222C92 190 100 150 104 100Z',
  face: 'M150 56C169 56 181 73 181 96C181 121 168 139 150 139C132 139 119 121 119 96C119 73 131 56 150 56Z',
};

function svgUri(paths) {
  const body = paths.map((d) => `<path d='${d}'/>`).join('');
  return `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 600'>${body}</svg>")`;
}

const MASKS = {
  'all-short': [P.torso, P.neck, P.head, P.hairShort],
  'all-long': [P.hairLongBack, P.torso, P.neck, P.head],
  'all-hijab': [P.torso, P.neck, P.hijab],
  skin: [P.neck, P.head],
  face: [P.face],
  suit: [P.torso],
  arms: [P.arms],
  'hair-short': [P.hairShort],
  'hair-long-back': [P.hairLongBack],
  'hair-long-front': [P.hairLongFront],
  hijab: [P.hijab],
  lapel: [P.lapel],
  shirt: [P.shirt],
  tie: [P.tie],
};

let installed = false;
export function installSilhouetteMasks() {
  if (installed) return;
  installed = true;
  const root = document.documentElement.style;
  for (const [k, paths] of Object.entries(MASKS)) root.setProperty(`--u-m-${k}`, svgUri(paths));
}

/** Siluet: variant short | long | hijab. tie: dasi (pakaian pria). */
export function silhouetteHtml(variant = 'short', tie = false) {
  const v = variant === 'hijab' || variant === 'long' ? variant : 'short';
  const layers = [`<i class="u-ph-glow"></i>`, `<i class="u-ph-rim" style="--m:var(--u-m-all-${v})"></i>`];
  if (v === 'long') layers.push(`<i class="u-ph-hair" style="--m:var(--u-m-hair-long-back)"></i>`);
  if (v !== 'hijab') layers.push(`<i class="u-ph-skin" style="--m:var(--u-m-skin)"></i>`);
  layers.push(`<i class="u-ph-suit" style="--m:var(--u-m-suit)"></i>`);
  layers.push(`<i class="u-ph-arms" style="--m:var(--u-m-arms)"></i>`);
  layers.push(`<i class="u-ph-shirt" style="--m:var(--u-m-shirt)"></i>`);
  layers.push(`<i class="u-ph-lapel" style="--m:var(--u-m-lapel)"></i>`);
  if (tie) layers.push(`<i class="u-ph-tie" style="--m:var(--u-m-tie)"></i>`);
  if (v === 'hijab') {
    layers.push(`<i class="u-ph-hair" style="--m:var(--u-m-hijab)"></i>`);
    layers.push(`<i class="u-ph-skin" style="--m:var(--u-m-face)"></i>`);
  } else {
    layers.push(`<i class="u-ph-hair" style="--m:var(--u-m-hair-${v === 'long' ? 'long-front' : 'short'})"></i>`);
  }
  layers.push(`<i class="u-ph-sheen" style="--m:var(--u-m-all-${v})"></i>`);
  return `<div class="u-ph" data-v="${v}">${layers.join('')}</div>`;
}

export function monogramHtml(initials) {
  return `<span class="u-mono">${esc(initials)}</span>`;
}

export { esc };
