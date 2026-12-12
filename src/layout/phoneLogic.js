export function computeCareerId(save) {
  if (!save || typeof save !== 'object') return 'FP-0000';
  const look = save.look || {};
  const seed = [
    String(save.name || 'Profesi').trim(),
    String(look.g || save.g || 'm'),
    String(look.skin || ''),
    String(look.eye || ''),
    String(look.hair || ''),
  ].join('|');

  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const num = ((h >>> 0) % 9000) + 1000;
  return `FP-${num}`;
}

const SHORT_CERT_LABELS = {
  d3: 'D3',
  se: 'S.E.',
  sh: 'S.H.',
  s2: 'M.Ak./M.H.',
  s3: 'Dr.',
  phd: 'Ph.D.',
  mba: 'MBA',
  llm: 'LL.M.',
  ca: 'Ak.',
  brevetAB: 'Brevet A&B',
  brevetC: 'Brevet C',
  ukpA: 'UKP A',
  ukpB: 'UKP B',
  ukpC: 'UKP C',
  kuasa: 'Kuasa Hukum',
  kuasabc: 'KH Pabean',
  pkpa: 'PKPA',
  upa: 'UPA',
  advokat: 'Advokat',
  cpa: 'CPA',
  cfa1: 'CFA I',
  cfa2: 'CFA II',
  adit: 'ADIT',
  izinab: 'AB',
  izinap: 'AP',
  izinpp: 'MAPPI',
  ahlikpb: 'Ahli KPB',
};

export function formatCertSummary(certs, certNames = {}) {
  if (!certs || typeof certs !== 'object') return 'Belum ada gelar/izin';
  const earned = Object.keys(certs).filter((k) => Boolean(certs[k]));
  if (!earned.length) return 'Belum ada gelar/izin';

  const mapped = earned.map((id) => {
    if (SHORT_CERT_LABELS[id]) return SHORT_CERT_LABELS[id];
    const full = String(certNames[id] || id).trim();
    const paren = full.match(/\(([^)]{2,12})\)/);
    if (paren) return paren[1];
    return full.length > 16 ? `${full.slice(0, 15)}…` : full;
  });

  if (mapped.length <= 3) return mapped.join(' · ');
  return `${mapped.slice(0, 3).join(' · ')} +${mapped.length - 3}`;
}

const HUB_META = {
  inv: { icon: 'inv', label: 'Investasi', tone: 'emerald' },
  edu: { icon: 'edu', label: 'Pendidikan', tone: 'blue' },
  car: { icon: 'car', label: 'Karier', tone: 'amber' },
  hr: { icon: 'hr', label: 'Tim & SDM', tone: 'indigo' },
  rel: { icon: 'rel', label: 'Relasi', tone: 'rose' },
  gear: { icon: 'gear', label: 'Perlengkapan', tone: 'slate' },
  shop: { icon: 'shop', label: 'Belanja', tone: 'orange' },
  asset: { icon: 'asset', label: 'Aset', tone: 'teal' },
  kodeks: { icon: 'kodeks', label: 'Kodeks', tone: 'gold' },
  quest: { icon: 'quest', label: 'Quest', tone: 'violet' },
  trophy: { icon: 'trophy', label: 'Trofi', tone: 'yellow' },
  holding: { icon: 'holding', label: 'Holding', tone: 'cyan' },
  proj: { icon: 'proj', label: 'Proyek', tone: 'purple' },
  sim: { icon: 'sim', label: 'Simulasi', tone: 'pink' },
  rival: { icon: 'rival', label: 'Rival', tone: 'crimson' },
};

export function mapHubAppMeta(key, fallbackLabel = '') {
  const k = String(key || '').trim();
  if (HUB_META[k]) return HUB_META[k];
  return {
    icon: 'default',
    label: fallbackLabel || k || 'Menu',
    tone: 'blue',
  };
}

export function extractActiveQuestCard(save, objTextFn, progressFn) {
  const rq = save && save.rq;
  const active = Array.isArray(rq?.active) ? rq.active : [];
  const offers = Array.isArray(rq?.offers) ? rq.offers : [];

  if (!active.length) {
    return {
      hasActive: false,
      title: 'Belum ada quest aktif',
      detail:
        offers.length > 0
          ? `${offers.length} tawaran quest menunggu — ketuk untuk lihat`
          : 'Ketuk untuk lihat daftar quest',
      count: 0,
      offerCount: offers.length,
    };
  }

  const q = active[0];
  const o = q.obj || {};
  let detail = '';
  try {
    detail = typeof objTextFn === 'function' ? String(objTextFn(o) || '') : '';
  } catch {
    detail = '';
  }
  if (['work', 'clue', 'self'].includes(o.type) && Number(o.n) > 0) {
    let pr = Number(o.have || 0);
    if (typeof progressFn === 'function') {
      try {
        pr = Number(progressFn(q) || 0);
      } catch {
        // Keep fallback have
      }
    }
    const clamped = Math.min(pr, Number(o.n));
    detail = detail ? `${detail} (${clamped}/${o.n})` : `Progres ${clamped}/${o.n}`;
  } else if (!detail) {
    detail = q.who ? `Dari ${q.who}` : 'Ketuk untuk lanjutkan quest';
  }

  return {
    hasActive: true,
    title: q.title || 'Quest aktif',
    detail,
    count: active.length,
    offerCount: offers.length,
  };
}

export function detectSwipeIntent({ dx, dy, startX, viewportWidth, phoneOpen }) {
  const absX = Math.abs(dx || 0);
  const absY = Math.abs(dy || 0);
  if (absX < 48 || absX < absY * 1.25) return null;

  if (!phoneOpen) {
    const distFromRight = Number(viewportWidth || 0) - Number(startX || 0);
    if (distFromRight <= 56 && dx <= -48) {
      return 'open';
    }
    return null;
  }

  if (dx >= 48) {
    return 'close';
  }
  return null;
}
