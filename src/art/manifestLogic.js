// Logika murni daftar aset gambar (dipakai skrip scripts/make-art-manifest.mjs,
// plugin Vite, halaman ?artcheck, dan uji unit). Tanpa akses berkas atau DOM.

export const ART_MANIFEST_VERSION = 1;

export const IMAGE_EXTS = ['png', 'jpg', 'jpeg', 'webp'];

// Ekspresi berpose (lihat docs/desain/EKSPRESI.md). "face" = potongan wajah untuk avatar.
export const PORTRAIT_EXPRS = ['neutral', 'smile', 'talk', 'shock', 'angry', 'sad', 'blink', 'smirk', 'think'];
export const PORTRAIT_EXTRA = ['face'];

// Kunci latar Paket B. Kunci lain tetap diterima (dipakai src/ui/stage/scenes.js) tetapi dilaporkan.
export const BG_KEYS = [
  'kantor', 'sidang', 'rapat', 'lobi', 'kampus', 'kafe',
  'tokobuku', 'gym', 'jazz', 'lounge', 'catur', 'kebun', 'golf', 'arcade', 'pasar', 'mall',
];
// Kunci tambahan yang dikenali panggung bila pemilik mengunggahnya.
export const BG_KEYS_EXTRA = ['seminar', 'panggung', 'rumah', 'kota', 'klarifikasi', 'makan'];

export const HERO_IDS = ['satya', 'aruna', 'aruna-hijab', 'arky'];

const NAME_RE = /^[a-z0-9][a-z0-9_-]*$/;

function splitExt(name) {
  const i = name.lastIndexOf('.');
  if (i <= 0) return { base: name, ext: '' };
  return { base: name.slice(0, i), ext: name.slice(i + 1) };
}

/**
 * Golongkan satu path relatif terhadap public/art/ (pemisah '/').
 * Mengembalikan { kind, id?, key?, expr?, ext, issues: [] } atau null untuk berkas yang diabaikan.
 */
export function classifyArtPath(relPath, { knownIds = null } = {}) {
  const path = String(relPath || '').replace(/\\/g, '/').replace(/^\/+/, '');
  if (!path) return null;
  const parts = path.split('/');
  const file = parts[parts.length - 1];
  if (/^readme/i.test(file) || file.startsWith('.') || /\.(txt|md|json|svg)$/i.test(file)) return null;
  const { base, ext } = splitExt(file);
  const extLow = ext.toLowerCase();
  const issues = [];
  if (!IMAGE_EXTS.includes(extLow)) {
    return { kind: 'unknown', path, ext: extLow, issues: [{ code: 'ext', msg: `Jenis berkas .${ext || '?'} tidak dipakai; gunakan .png, .jpg, atau .webp.` }] };
  }
  const baseLow = base.toLowerCase().trim().replace(/\s+/g, '-');
  if (base !== baseLow || ext !== extLow) {
    issues.push({ code: 'case', msg: `Nama sebaiknya huruf kecil tanpa spasi: ${baseLow}.${extLow}` });
  }
  const top = parts[0];

  if (top === 'portraits') {
    if (parts.length !== 3) {
      return { kind: 'unknown', path, ext: extLow, issues: [...issues, { code: 'folder', msg: 'Potret harus di portraits/<idTokoh>/<ekspresi>.png' }] };
    }
    const idRaw = parts[1];
    const id = idRaw.toLowerCase();
    if (id !== idRaw) issues.push({ code: 'case', msg: `Nama folder sebaiknya huruf kecil: ${id}` });
    if (!NAME_RE.test(id)) issues.push({ code: 'id', msg: `Nama folder "${idRaw}" berisi karakter yang tidak dikenal` });
    if (knownIds && !knownIds.has(id)) issues.push({ code: 'id', msg: `id tokoh "${id}" tidak ada di daftar karakter (cek ejaan)` });
    let expr = baseLow;
    let blinkOf = null;
    const m = /^([a-z]+)-blink$/.exec(expr);
    if (m && PORTRAIT_EXPRS.includes(m[1])) blinkOf = m[1];
    if (!blinkOf && !PORTRAIT_EXPRS.includes(expr) && !PORTRAIT_EXTRA.includes(expr)) {
      return { kind: 'portrait', id, expr, ext: extLow, path, valid: false, issues: [...issues, { code: 'expr', msg: `Ekspresi "${base}" tidak dikenal. Pakai: ${PORTRAIT_EXPRS.join(', ')}` }] };
    }
    return { kind: 'portrait', id, expr, blinkOf, ext: extLow, path, valid: true, issues };
  }

  if (top === 'bg') {
    if (parts.length !== 2) {
      return { kind: 'unknown', path, ext: extLow, issues: [...issues, { code: 'folder', msg: 'Latar harus langsung di bg/<kunci>.jpg' }] };
    }
    const key = baseLow;
    if (!BG_KEYS.includes(key) && !BG_KEYS_EXTRA.includes(key)) {
      issues.push({ code: 'key', msg: `Kunci latar "${key}" tidak dikenal. Pakai: ${BG_KEYS.join(', ')}` });
    }
    return { kind: 'bg', key, ext: extLow, path, valid: NAME_RE.test(key), issues };
  }

  if (top === 'cards') {
    if (parts.length !== 2) {
      return { kind: 'unknown', path, ext: extLow, issues: [...issues, { code: 'folder', msg: 'Kartu harus langsung di cards/<idTokoh>.png' }] };
    }
    const id = baseLow;
    if (knownIds && !knownIds.has(id)) issues.push({ code: 'id', msg: `id tokoh "${id}" tidak ada di daftar karakter (cek ejaan)` });
    return { kind: 'card', id, ext: extLow, path, valid: NAME_RE.test(id), issues };
  }

  if (top === 'hero') {
    if (parts.length === 3) return { kind: 'hero', id: parts[1].toLowerCase(), key: baseLow, ext: extLow, path, valid: true, issues };
    return null;
  }

  return null; // brand/, dll. tidak masuk manifest
}

const EXT_RANK = { webp: 0, png: 1, jpg: 2, jpeg: 3 };

/**
 * Susun manifest dari daftar { path, hash } (path relatif terhadap public/art/).
 * Berkas ganda (mis. neutral.png dan neutral.webp) → dipilih satu, sisanya dilaporkan.
 */
export function buildArtManifest(entries, { knownIds = null } = {}) {
  const out = { v: ART_MANIFEST_VERSION, portraits: {}, bg: {}, cards: {}, hero: {}, issues: [] };
  const seen = new Map();
  const sorted = [...(entries || [])].sort((a, b) => String(a.path).localeCompare(String(b.path)));
  for (const e of sorted) {
    const c = classifyArtPath(e.path, { knownIds });
    if (!c) continue;
    for (const iss of c.issues || []) out.issues.push({ path: c.path, code: iss.code, msg: iss.msg });
    if (c.kind === 'unknown' || c.valid === false) continue;
    const url = 'art/' + c.path + (e.hash ? `?v=${e.hash}` : '');
    let slotKey;
    if (c.kind === 'portrait') slotKey = `p:${c.id}:${c.expr}`;
    else if (c.kind === 'bg') slotKey = `b:${c.key}`;
    else if (c.kind === 'card') slotKey = `c:${c.id}`;
    else slotKey = `h:${c.id}:${c.key}`;
    const prev = seen.get(slotKey);
    if (prev) {
      const keepNew = (EXT_RANK[c.ext] ?? 9) < (EXT_RANK[prev.ext] ?? 9);
      const dropped = keepNew ? prev.path : c.path;
      out.issues.push({ path: dropped, code: 'dup', msg: 'Ada dua berkas untuk slot yang sama; yang ini tidak dipakai.' });
      if (!keepNew) continue;
    }
    seen.set(slotKey, c);
    if (c.kind === 'portrait') {
      (out.portraits[c.id] ||= {})[c.expr] = url;
    } else if (c.kind === 'bg') {
      out.bg[c.key] = url;
    } else if (c.kind === 'card') {
      out.cards[c.id] = url;
    } else {
      (out.hero[c.id] ||= {})[c.key] = url;
    }
  }
  // Tokoh yang punya potret tetapi tanpa neutral → laporkan
  for (const [id, set] of Object.entries(out.portraits)) {
    if (!set.neutral) out.issues.push({ path: `portraits/${id}/`, code: 'noneutral', msg: 'Belum ada neutral.png; ekspresi lain tetap dipakai, tetapi neutral adalah cadangan utama.' });
  }
  return out;
}

export function isManifestEmpty(m) {
  if (!m || typeof m !== 'object') return true;
  return !Object.keys(m.portraits || {}).length && !Object.keys(m.bg || {}).length && !Object.keys(m.cards || {}).length;
}

/** Urutan cadangan ekspresi (A3/B2): think → neutral, smirk → smile, lainnya → neutral. */
export function resolvePortraitExpr(set, expr) {
  if (!set) return null;
  const want = String(expr || 'neutral').toLowerCase();
  if (set[want]) return want;
  if (want === 'smirk' && set.smile) return 'smile';
  if (set.neutral) return 'neutral';
  const order = ['smile', 'talk', 'think', 'smirk', 'shock', 'sad', 'angry'];
  return order.find((k) => set[k]) || null;
}

/** Berkas kedip untuk ekspresi aktif: <ekspresi>-blink, atau blink hanya untuk neutral. */
export function blinkFrameFor(set, activeExpr) {
  if (!set || !activeExpr) return null;
  if (set[`${activeExpr}-blink`]) return `${activeExpr}-blink`;
  if (activeExpr === 'neutral' && set.blink) return 'blink';
  return null;
}
