import { normalizeIntroPrefs, INTRO_PREFS_VERSION } from './logic.js';

const SEEN_KEY = 'll_intro_seen';
const PREFS_KEY = 'll_intro_prefs';
const LOGO_SESSION_KEY = 'll_logo_session_seen';

const DEFAULT_PREFS = {
  v: INTRO_PREFS_VERSION,
  skipIntro: false,
  alwaysWarn: true, // AIS-A0d: peringatan setiap kali game dibuka
  reduceMotion: false,
};

export function resetIntroStorage() {
  try {
    localStorage.removeItem(SEEN_KEY);
    localStorage.removeItem(PREFS_KEY);
    sessionStorage.removeItem(LOGO_SESSION_KEY);
  } catch {
    // Ignore storage restriction
  }
}

export function isIntroSeen() {
  try {
    return localStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

export function markIntroSeen() {
  try {
    localStorage.setItem(SEEN_KEY, '1');
  } catch {
    // Ignore storage restriction
  }
}

export function isLogoSessionSeen() {
  try {
    return sessionStorage.getItem(LOGO_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function markLogoSessionSeen() {
  try {
    sessionStorage.setItem(LOGO_SESSION_KEY, '1');
  } catch {
    // Ignore storage restriction
  }
}

export function loadIntroPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    return normalizeIntroPrefs(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export function saveIntroPrefs(prefs) {
  const clean = {
    v: INTRO_PREFS_VERSION,
    skipIntro: !!prefs?.skipIntro,
    alwaysWarn: !!prefs?.alwaysWarn,
    reduceMotion: !!prefs?.reduceMotion,
  };
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(clean));
  } catch {
    // Ignore storage restriction
  }
  return clean;
}

export function isReducedMotionActive(prefs) {
  const osReduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return !!(osReduced || prefs?.reduceMotion);
}
