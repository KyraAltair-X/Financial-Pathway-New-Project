// AIS-U0 — Logika murni ikon (tanpa DOM, bisa diuji di node).

/** Buang variation selector (FE0F/FE0E) supaya '⚠️' dan '⚠' memakai kunci yang sama. */
export function normalizeEmoji(s) {
  return String(s || '').replace(/[︎️]/g, '');
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Regex global yang menangkap setiap kunci emoji, dengan FE0F/FE0E opsional sesudah tiap kode.
 * Kunci terpanjang didahulukan supaya urutan ZWJ (👨‍🏫) menang dari komponennya (👨).
 */
export function buildEmojiRegex(keys) {
  const parts = [...new Set(keys.map(normalizeEmoji))]
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .map((k) => [...k].map((ch) => escapeRe(ch) + '[\\uFE0E\\uFE0F]?').join(''));
  return new RegExp(parts.join('|'), 'gu');
}

/** Pecah teks menjadi potongan teks biasa dan emoji yang dikenal. */
export function tokenizeEmoji(text, re) {
  const out = [];
  const s = String(text || '');
  re.lastIndex = 0;
  let last = 0;
  let m;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ t: 'text', v: s.slice(last, m.index) });
    out.push({ t: 'emoji', v: m[0], key: normalizeEmoji(m[0]) });
    last = m.index + m[0].length;
    if (m[0].length === 0) re.lastIndex++;
  }
  if (last < s.length) out.push({ t: 'text', v: s.slice(last) });
  re.lastIndex = 0;
  return out;
}

/** Emoji bergambar yang tersisa (belum terpetakan) di dalam teks. */
export function findUnmappedPictographs(text) {
  const found = String(text || '').match(/\p{Extended_Pictographic}/gu);
  return found ? [...new Set(found)] : [];
}
