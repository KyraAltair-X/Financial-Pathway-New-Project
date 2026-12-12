export const HERO_VIEW_KEY = 'll_hero_view';
export const SAVE_KEY = 'taxpro_story_v2';
export const PORTRAIT_EXPRS = ['neutral', 'smile', 'talk', 'shock', 'angry', 'sad', 'blink'];

function getRank0Suit() {
  try {
    const suit = (0, eval)('typeof RANK_SUIT !== "undefined" && RANK_SUIT[0]');
    if (typeof suit === 'string' && suit) return suit;
  } catch {
    // Non-engine / unit-test fallback
  }
  return '#4b6584';
}

export const HEROES = {
  satya: {
    id: 'satya',
    name: 'Satya',
    epithet: 'Sang Penjaga Neraca',
    line: 'Angka tidak pernah berbohong. Kita pastikan orang juga tidak.',
    continueSpeech: 'Ayo, kembali bekerja.',
    bio: 'Lulusan akuntansi, 23 tahun. Tenang, berprinsip, jenaka diam-diam.',
    item: 'Pena emas',
    icon: 'pen',
    g: 'm',
    look: {
      g: 'm',
      hair: 'side',
      hc: '#2b1b17',
      skin: '#e9b88e',
      eye: '#4b2e1f',
      suit: '#4b6584',
      tie: '#c9a04a',
    },
  },
  aruna: {
    id: 'aruna',
    name: 'Aruna',
    epithet: 'Sang Fajar',
    line: 'Setiap pagi adalah neraca baru.',
    continueSpeech: 'Pagi baru, kesempatan baru.',
    bio: 'Lulusan perpajakan, 23 tahun. Cerah, tajam, pantang menyerah.',
    item: 'Tablet buku besar',
    icon: 'tablet',
    g: 'f',
    look: {
      g: 'f',
      hair: 'pony',
      hc: '#2b1b17',
      skin: '#e9b88e',
      eye: '#4b2e1f',
      suit: '#4b6584',
      tie: '#c9a04a',
    },
  },
  'aruna-hijab': {
    id: 'aruna-hijab',
    variantOf: 'aruna',
    label: 'Berhijab',
    name: 'Aruna',
    epithet: 'Sang Fajar',
    line: 'Setiap pagi adalah neraca baru.',
    continueSpeech: 'Pagi baru, kesempatan baru.',
    bio: 'Lulusan perpajakan, 23 tahun. Cerah, tajam, pantang menyerah.',
    item: 'Tablet buku besar',
    icon: 'tablet',
    g: 'f',
    look: {
      g: 'f',
      hair: 'hijab',
      hc: '#2b1b17',
      hij: '#1f2a44',
      skin: '#e9b88e',
      eye: '#4b2e1f',
      suit: '#4b6584',
      tie: '#c9a04a',
    },
  },
};

export function getHeroDef(id) {
  const def = HEROES[id];
  if (!def) return null;
  const suit = getRank0Suit();
  return {
    ...def,
    look: {
      ...def.look,
      suit,
    },
  };
}

export function heroOf(save, { hasHijabAssets = true } = {}) {
  if (!save || typeof save !== 'object') return null;
  const look = save.look && typeof save.look === 'object' ? save.look : null;
  const gender = look?.g || save.g;
  if (!gender) return null;

  if (gender === 'm') return 'satya';
  if (gender === 'f' && look?.hair === 'hijab') {
    return hasHijabAssets ? 'aruna-hijab' : 'aruna';
  }
  return 'aruna';
}

export function chooseHeroDisplayMode(heroAssets) {
  if (!heroAssets || typeof heroAssets !== 'object') return null;
  if (heroAssets.idle) return 'video';
  if (heroAssets.scene) return 'scene';
  if (heroAssets.key) return 'key';
  return null;
}

export function resolveHeroPortraitExpr(portraits, expr = 'neutral') {
  if (!portraits || typeof portraits !== 'object') return null;
  const key = String(expr || 'neutral').toLowerCase();
  if (portraits[key]) return key;
  if (key === 'smirk' && portraits.smile) return 'smile';
  if (key === 'think' && portraits.neutral) return 'neutral';
  if (portraits.neutral) return 'neutral';
  return null;
}

export function getHeroViewPref() {
  try {
    if (localStorage.getItem(HERO_VIEW_KEY) === 'legacy') {
      localStorage.removeItem(HERO_VIEW_KEY);
    }
  } catch {
    // Ignore storage quota/access errors
  }
  return 'iconic';
}

export function setHeroViewPref() {
  try {
    localStorage.setItem(HERO_VIEW_KEY, 'iconic');
  } catch {
    // Ignore storage quota errors
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('ll-hero-view-changed', { detail: { mode: 'iconic' } }));
  }
  return 'iconic';
}

export function readCurrentOrSavedState() {
  try {
    const active = window.__T?.S;
    if (active && typeof active === 'object') return active;
  } catch {
    // Fall back to storage
  }
  try {
    const fn = (0, eval)('typeof loadSave === "function" ? loadSave : null');
    if (typeof fn === 'function') {
      const sv = fn();
      if (sv) return sv;
    }
  } catch {
    // Fall back to raw localStorage
  }
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && (parsed.v === 2 || parsed.v === 3)) return parsed;
  } catch {
    // Ignore parse error
  }
  return null;
}

export function isHeroReducedMotion() {
  try {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
  } catch {
    // Ignore
  }
  try {
    const raw = localStorage.getItem('ll_intro_prefs');
    if (raw) {
      const p = JSON.parse(raw);
      if (p && p.reduceMotion) return true;
    }
  } catch {
    // Ignore
  }
  try {
    if (document.body.classList.contains('rm50')) return true;
  } catch {
    // Ignore
  }
  return false;
}
