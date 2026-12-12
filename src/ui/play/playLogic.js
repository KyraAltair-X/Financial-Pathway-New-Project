// Logika murni U3 (tanpa DOM): jam kuis, grade & bintang, angka untuk animasi hitung,
// rincian kartu tugas, nada cut-in, dan jenis kartu imbalan.

/** "⏱ 3:59" → 239 detik; null bila tidak terbaca. */
export function parseClock(text) {
  const m = /(\d+):(\d{2})/.exec(String(text || ''));
  if (!m) return null;
  return Number(m[1]) * 60 + Number(m[2]);
}

/** Skor 0–100 → grade & bintang (hanya tampilan; kelulusan tetap ditentukan mesin). */
export function gradeOf(score) {
  const s = Math.max(0, Math.min(100, Number(score) || 0));
  if (s >= 90) return { g: 'S', stars: 3 };
  if (s >= 80) return { g: 'A', stars: 3 };
  if (s >= 70) return { g: 'B', stars: 2 };
  if (s >= 60) return { g: 'C', stars: 1 };
  return { g: 'D', stars: 0 };
}

/**
 * Baca skor dari teks verdict hasil ujian: "85 · LULUS", "72", "7/10", "7/10 tepat · +40 XP".
 * Mengembalikan { pct, pass } atau null.
 */
export function parseScoreVerdict(text) {
  const t = String(text || '').trim();
  let m = /^(\d{1,3})\s*\/\s*(\d{1,3})\b/.exec(t);
  if (m && Number(m[2]) > 0) {
    const pct = Math.round((Number(m[1]) / Number(m[2])) * 100);
    return { pct, pass: null };
  }
  m = /^(\d{1,3})(?:\s*·\s*(LULUS|TIDAK LULUS))?/.exec(t);
  if (m && Number(m[1]) <= 100) {
    return { pct: Number(m[1]), pass: m[2] ? m[2] === 'LULUS' : null };
  }
  return null;
}

/**
 * Pecah teks menjadi bagian teks & angka supaya angka bisa dihitung naik tanpa mengubah format.
 * "Rp12,5 jt" → [{t:'Rp'},{n:12.5,dec:1,sep:','},{t:' jt'}]. Ribuan bertitik "1.250" → 1250.
 */
export function numberTokens(text) {
  const s = String(text == null ? '' : text);
  const out = [];
  const re = /\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g;
  let last = 0;
  let m;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ t: s.slice(last, m.index) });
    const raw = m[0];
    const thousands = /\.\d{3}/.test(raw);
    const [intPart, decPart] = raw.split(',');
    const n = Number(intPart.replace(/\./g, '') + (decPart ? '.' + decPart : ''));
    out.push({ n, dec: decPart ? decPart.length : 0, thousands });
    last = m.index + raw.length;
  }
  if (last < s.length) out.push({ t: s.slice(last) });
  return out;
}

function fmtNum(v, dec, thousands) {
  const fixed = v.toFixed(dec);
  let [i, d] = fixed.split('.');
  if (thousands) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return d ? `${i},${d}` : i;
}

/** Susun ulang teks dengan semua angka dikali p (0..1). p=1 → teks asli. */
export function renderTokens(tokens, p) {
  const k = Math.max(0, Math.min(1, p));
  return tokens.map((x) => (x.t != null ? x.t : fmtNum(x.n * k, x.dec, x.thousands))).join('');
}

const TASK_TYPES = { kepatuhan: 'kepatuhan', konsultasi: 'konsultasi', pendampingan: 'pendampingan', sengketa: 'sengketa', litigasi: 'sengketa' };

/**
 * Rincian kartu tugas dari baris ".mut" mesin:
 * "PT Maju · Konsultasi · 2 jam · tenggat 3 hari · fee ~Rp4,5 jt"
 */
export function parseTaskMeta(text) {
  const parts = String(text || '')
    .split('·')
    .map((x) => x.trim())
    .filter(Boolean);
  if (parts.length < 3) return null;
  const meta = { client: parts[0], type: null, typeLabel: '', hours: null, due: null, dueDays: null, urgent: false, reward: null, extra: [] };
  for (const p of parts.slice(1)) {
    const low = p.toLowerCase();
    if (!meta.type && TASK_TYPES[low]) {
      meta.type = TASK_TYPES[low];
      meta.typeLabel = p;
    } else if (/^\d+(?:[.,]\d+)?\s*jam$/.test(low)) meta.hours = p;
    else if (/tenggat/.test(low)) {
      meta.due = p;
      const d = /tenggat\s+(\d+)\s+hari/.exec(low);
      meta.dueDays = d ? Number(d[1]) : 0;
      meta.urgent = /hari ini|lewat|terlambat/.test(low) || meta.dueDays <= 1;
    } else if (/^(fee|bonus)\s*~/.test(low)) meta.reward = p;
    else meta.extra.push(p);
  }
  return meta;
}

/** Nada cut-in sinematik dari teksnya. */
export function cutinTone(text) {
  const t = String(text || '').toUpperCase();
  if (/KEBERATAN!|INTERUPSI|TUNGGU|OBJECTION/.test(t) && !/DITERIMA/.test(t)) return 'stop';
  if (/BATTLE|DUEL|VS/.test(t)) return 'vs';
  if (/TEPAT|TELAK|ASSIST|DITERIMA|LULUS|SIAP/.test(t)) return 'win';
  if (/RANK|PROMOSI|PARTNER|BINTANG|FIRMA|KANTOR|QUEST|LEVEL|BARU/.test(t)) return 'gold';
  if (/^(SS|S|A)!$/.test(t)) return 'gold';
  return 'win';
}

/** Jenis kartu imbalan dari teksnya ("Fee: Rp…", "KPI +3", "Reputasi +2", "XP +40 · LEVEL UP!", topik). */
export function rewardKind(text) {
  const t = String(text || '').trim();
  if (/^(fee|bonus)\b/i.test(t)) return 'money';
  if (/^kpi\b/i.test(t)) return 'kpi';
  if (/^reputasi\b/i.test(t)) return 'rep';
  if (/^xp\b/i.test(t)) return 'xp';
  if (/\(\s*[+-]?\d/.test(t)) return 'skill';
  return null;
}

/** Pisah label & nilai kartu imbalan. */
export function splitReward(text) {
  const t = String(text || '').trim();
  let m = /^(Fee|Bonus)\s*:\s*(.+)$/i.exec(t);
  if (m) return { label: m[1], value: m[2], up: false };
  m = /^(XP)\s*(.+?)(\s*·\s*LEVEL UP!)?$/i.exec(t);
  if (m) return { label: 'XP', value: m[2].trim(), up: Boolean(m[3]) };
  m = /^(KPI|Reputasi)\s*(.+)$/i.exec(t);
  if (m) return { label: m[1], value: m[2].trim(), up: false };
  m = /^(.+?)\s+(\d+\s*\([^)]*\))$/.exec(t);
  if (m) return { label: m[1], value: m[2], up: false };
  return { label: '', value: t, up: false };
}
