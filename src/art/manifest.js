// Pemuat manifest aset di peramban. Bila public/art/manifest.json tidak ada atau kosong,
// semua fungsi mengembalikan null → panggung memakai cadangan buatan kode.
import { resolvePortraitExpr, isManifestEmpty } from './manifestLogic.js';

const EMPTY = Object.freeze({ v: 0, portraits: {}, bg: {}, cards: {}, hero: {}, issues: [] });
let manifest = null;
let loading = null;
const listeners = new Set();

export function artUrl(rel) {
  if (!rel) return null;
  try {
    return new URL(rel, document.baseURI).href;
  } catch {
    return rel;
  }
}

export function loadArtManifest({ force = false } = {}) {
  if (manifest && !force) return Promise.resolve(manifest);
  if (loading && !force) return loading;
  // ?noart → uji mode tanpa gambar
  const noArt = /[?&]noart\b/.test(location.search);
  loading = (noArt ? Promise.resolve(EMPTY) : fetch(artUrl('art/manifest.json'), { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : EMPTY))
    .catch(() => EMPTY))
    .then((m) => {
      manifest = m && typeof m === 'object' ? { ...EMPTY, ...m } : EMPTY;
      listeners.forEach((fn) => {
        try {
          fn(manifest);
        } catch {
          /* abaikan */
        }
      });
      return manifest;
    });
  return loading;
}

export function onArtManifest(fn) {
  listeners.add(fn);
  if (manifest) fn(manifest);
  return () => listeners.delete(fn);
}

export function getArtManifestSync() {
  return manifest || EMPTY;
}

export function hasArtManifest() {
  return Boolean(manifest) && !isManifestEmpty(manifest);
}

/** { ekspresi: urlAbsolut } untuk tokoh, atau null. */
export function portraitFilesOf(id) {
  const set = id && manifest && manifest.portraits ? manifest.portraits[id] : null;
  if (!set || !Object.keys(set).length) return null;
  const out = {};
  for (const [k, v] of Object.entries(set)) out[k] = artUrl(v);
  return out;
}

export function hasPortraits(id) {
  const set = id && manifest && manifest.portraits ? manifest.portraits[id] : null;
  if (!set) return false;
  return Boolean(resolvePortraitExpr(set, 'neutral'));
}

export function bgUrlOf(key) {
  const rel = key && manifest && manifest.bg ? manifest.bg[key] : null;
  return rel ? artUrl(rel) : null;
}

export function cardUrlOf(id) {
  const rel = id && manifest && manifest.cards ? manifest.cards[id] : null;
  return rel ? artUrl(rel) : null;
}

export function heroArtOf(id, key) {
  const rel = id && manifest && manifest.hero && manifest.hero[id] ? manifest.hero[id][key] : null;
  return rel ? artUrl(rel) : null;
}

export function heroSceneUrls() {
  const h = (manifest && manifest.hero) || {};
  return Object.keys(h)
    .map((id) => h[id].scene)
    .filter(Boolean)
    .map(artUrl);
}
