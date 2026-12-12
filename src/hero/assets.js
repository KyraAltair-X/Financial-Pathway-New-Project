import { PORTRAIT_EXPRS } from './heroes.js';
import {
  processImage,
  cropCircleFace,
  computeCornerAverage,
  detectKeyHue,
  computeCornerKeyThreshold,
  estimateKeyColor,
  chromaKeyRows,
  removeSmallAlphaComponents,
} from '../art/chroma.js';

const HERO_IDS = ['satya', 'aruna', 'aruna-hijab', 'arky'];

const probeCache = new Map();
const heroAssetsPromises = new Map();
const resolvedHeroAssets = new Map();
const keyedBlobCache = new Map();
const uncroppedPoseCache = new Map();
const uncroppedPosePromises = new Map();
const preloadedImages = new Map();
const preloadedVideos = new Map();
const faceDataUrlCache = new Map();
const faceWorkPromises = new Map();
let manifestPromise = null;

const MAX_CONCURRENT_PROBES = 4;
let activeProbes = 0;
const probeWaiters = [];

function runThrottledProbe(fn) {
  return new Promise((resolve, reject) => {
    const run = () => {
      activeProbes += 1;
      Promise.resolve()
        .then(fn)
        .then(resolve, reject)
        .finally(() => {
          activeProbes -= 1;
          const next = probeWaiters.shift();
          if (next) next();
        });
    };
    if (activeProbes < MAX_CONCURRENT_PROBES) {
      run();
    } else {
      probeWaiters.push(run);
    }
  });
}

async function fetchWithRetry(url, init, attempt = 0) {
  const res = await fetch(url, init);
  if ((res.status === 429 || res.status === 503) && attempt < 3) {
    const ra = parseInt(res.headers.get('Retry-After') || '', 10);
    const delay = (!Number.isNaN(ra) && ra > 0 ? ra * 1000 : 300 * 2 ** attempt) + Math.random() * 120;
    await new Promise((ok) => setTimeout(ok, delay));
    return fetchWithRetry(url, init, attempt + 1);
  }
  return res;
}

async function probeMedia(url, expectedPrefix) {
  const cacheKey = `${expectedPrefix}:${url}`;
  if (probeCache.has(cacheKey)) {
    return probeCache.get(cacheKey);
  }
  const job = runThrottledProbe(async () => {
    try {
      const res = await fetchWithRetry(url, { method: 'HEAD', cache: 'no-cache' });
      if (!res.ok) return false;
      const ct = (res.headers.get('content-type') || '').toLowerCase();
      return ct.startsWith(expectedPrefix);
    } catch {
      return false;
    }
  });
  probeCache.set(cacheKey, job);
  return job;
}

async function probeFirst(candidates, expectedPrefix) {
  for (const url of candidates) {
    if (await probeMedia(url, expectedPrefix)) {
      return url;
    }
  }
  return null;
}

async function loadOptionalPortraitManifest() {
  if (!manifestPromise) {
    manifestPromise = runThrottledProbe(async () => {
      try {
        const res = await fetchWithRetry('art/portraits/manifest.json', { cache: 'no-cache' });
        if (!res.ok) return null;
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        if (!ct.includes('json')) return null;
        return await res.json();
      } catch {
        return null;
      }
    });
  }
  return manifestPromise;
}

function resolvePortraitUrlFromManifest(manifest, id, expr) {
  if (!manifest || typeof manifest !== 'object') return null;
  const entry = manifest[id] || manifest.characters?.[id] || manifest.portraits?.[id];
  if (!entry || typeof entry !== 'object') return null;
  const rel = entry[expr];
  if (typeof rel === 'string' && rel) {
    return rel.startsWith('art/') || rel.startsWith('/') ? rel : `art/portraits/${id}/${rel}`;
  }
  return null;
}

export async function resolveHeroAssets(id) {
  if (!HERO_IDS.includes(id)) return null;
  if (heroAssetsPromises.has(id)) {
    return heroAssetsPromises.get(id);
  }

  const job = (async () => {
    const manifest = await loadOptionalPortraitManifest();

    const [
      key,
      scene,
      phone,
      idle,
      idlePoster,
      lanjut,
      phoneOpenVideo,
      phoneCloseVideo,
      portraitEntries,
    ] = await Promise.all([
      probeFirst([`art/hero/${id}/key.png`, `art/hero/${id}/key.webp`], 'image/'),
      probeFirst([`art/hero/${id}/scene.png`, `art/hero/${id}/scene.webp`, `art/hero/${id}/scene.jpg`], 'image/'),
      probeFirst([`art/hero/${id}/phone.png`, `art/hero/${id}/phone.webp`], 'image/'),
      probeFirst([`video/hero/${id}-idle.mp4`, `video/${id}-idle.mp4`], 'video/'),
      // AIS-A0d: poster = bingkai pertama video diam (bukan scene.png)
      probeFirst([`video/hero/${id}-idle-poster.jpg`, `video/hero/${id}-idle-poster.webp`, `video/${id}-idle-poster.jpg`], 'image/'),
      probeFirst([`video/hero/${id}-lanjut.mp4`, `video/${id}-lanjut.mp4`], 'video/'),
      probeFirst([`video/hero/${id}-ponsel-buka.webm`, `video/${id}-ponsel-buka.webm`], 'video/'),
      probeFirst([`video/hero/${id}-ponsel-tutup.webm`, `video/${id}-ponsel-tutup.webm`], 'video/'),
      Promise.all(
        PORTRAIT_EXPRS.map(async (expr) => {
          const fromManifest = resolvePortraitUrlFromManifest(manifest, id, expr);
          if (fromManifest && (await probeMedia(fromManifest, 'image/'))) {
            return [expr, fromManifest];
          }
          const direct = await probeFirst(
            [`art/portraits/${id}/${expr}.png`, `art/portraits/${id}/${expr}.webp`],
            'image/'
          );
          return direct ? [expr, direct] : null;
        })
      ),
    ]);

    const portraits = {};
    for (const item of portraitEntries) {
      if (item) portraits[item[0]] = item[1];
    }

    const result = {
      id,
      key,
      scene,
      phone,
      idle,
      idlePoster,
      lanjut,
      phoneOpenVideo,
      phoneCloseVideo,
      portraits,
    };
    resolvedHeroAssets.set(id, result);
    return result;
  })();

  heroAssetsPromises.set(id, job);
  return job;
}

export function getHeroAssetsSync(id) {
  return resolvedHeroAssets.get(id) || null;
}

export async function resolveAllHeroAssets() {
  const [satya, aruna, arunaHijab] = await Promise.all([
    resolveHeroAssets('satya'),
    resolveHeroAssets('aruna'),
    resolveHeroAssets('aruna-hijab'),
  ]);
  return { satya, aruna, 'aruna-hijab': arunaHijab };
}

export function hasAnyHeroVisual(assets) {
  return !!(assets && (assets.idle || assets.scene || assets.key));
}

export function hasAnyHijabAsset(assets) {
  return !!(
    assets &&
    (assets.idle || assets.scene || assets.key || Object.keys(assets.portraits || {}).length > 0)
  );
}

export async function getKeyedUrl(rawUrl, options = {}) {
  if (!rawUrl) return null;
  const maxWidth = options.maxWidth || 1200;
  const maxHeight = options.maxHeight || 1600;
  const padRatio = options.padRatio ?? 0.02;
  const cacheKey = `${rawUrl}:${maxWidth}x${maxHeight}:${padRatio}`;

  if (keyedBlobCache.has(cacheKey)) {
    return keyedBlobCache.get(cacheKey);
  }

  const processed = await processImage(rawUrl, { maxWidth, maxHeight, padRatio, useCache: true });
  const finalUrl = processed?.blobUrl || rawUrl;
  keyedBlobCache.set(cacheKey, finalUrl);
  return finalUrl;
}

export function peekKeyedUrl(rawUrl, options = {}) {
  if (!rawUrl) return null;
  const maxWidth = options.maxWidth || 1200;
  const maxHeight = options.maxHeight || 1600;
  const padRatio = options.padRatio ?? 0.02;
  const cacheKey = `${rawUrl}:${maxWidth}x${maxHeight}:${padRatio}`;
  return keyedBlobCache.get(cacheKey) || null;
}

function loadRawImage(url) {
  if (preloadedImages.has(url)) {
    return preloadedImages.get(url);
  }
  const job = new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
  preloadedImages.set(url, job);
  return job;
}

/**
 * Loads an image without cropping transparent padding (crucial for exact 16:9
 * video / phone.png / key.png alignment), while removing a solid chroma background
 * via chroma.js when corners are opaque, and scaling down oversized images for mobile.
 */
export async function getPhonePoseUrl(rawUrl, options = {}) {
  if (!rawUrl) return null;
  const maxWidth = options.maxWidth || 1920;
  const maxHeight = options.maxHeight || 1080;
  const cacheKey = `${rawUrl}:${maxWidth}x${maxHeight}`;

  if (uncroppedPoseCache.has(cacheKey)) {
    return uncroppedPoseCache.get(cacheKey);
  }
  if (uncroppedPosePromises.has(cacheKey)) {
    return uncroppedPosePromises.get(cacheKey);
  }

  const job = (async () => {
    const img = await loadRawImage(rawUrl);
    if (!img) return rawUrl;
    const natW = img.naturalWidth || img.width;
    const natH = img.naturalHeight || img.height;
    if (!natW || !natH) return rawUrl;

    const scale = Math.min(1, maxWidth / natW, maxHeight / natH);
    const w = Math.max(1, Math.round(natW * scale));
    const h = Math.max(1, Math.round(natH * scale));

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return rawUrl;

    ctx.drawImage(img, 0, 0, w, h);
    let hasSolidChroma = false;
    try {
      const imgData = ctx.getImageData(0, 0, w, h);
      const rgba = imgData.data;
      let corner = computeCornerAverage(rgba, w, h, 8);
      if (corner.a >= 16) {
        // Latar polos ditaksir dari tepi atas (tokoh 3/4 badan menyentuh pojok bawah)
        const est = estimateKeyColor(rgba, w, h);
        if (est) corner = est.color;
        const keyHue = est ? est.hue : detectKeyHue(corner);
        const cornerMk = est ? est.mk : computeCornerKeyThreshold(rgba, w, h, keyHue, 8);
        if (cornerMk > 12) {
          hasSolidChroma = true;
          chromaKeyRows(rgba, w, h, 0, h, corner, keyHue, cornerMk);
          removeSmallAlphaComponents(rgba, w, h, 0.02, 0.5, 0.04);
          ctx.putImageData(imgData, 0, 0);
        }
      }
    } catch {
      return rawUrl;
    }

    if (!hasSolidChroma && scale >= 1) {
      uncroppedPoseCache.set(cacheKey, rawUrl);
      return rawUrl;
    }

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    const outUrl = blob ? URL.createObjectURL(blob) : rawUrl;
    uncroppedPoseCache.set(cacheKey, outUrl);
    return outUrl;
  })();

  uncroppedPosePromises.set(cacheKey, job);
  return job;
}

export function peekPhonePoseUrl(rawUrl, options = {}) {
  if (!rawUrl) return null;
  const maxWidth = options.maxWidth || 1920;
  const maxHeight = options.maxHeight || 1080;
  const cacheKey = `${rawUrl}:${maxWidth}x${maxHeight}`;
  return uncroppedPoseCache.get(cacheKey) || null;
}

function prewarmVideoElement(url) {
  if (!url || typeof document === 'undefined') return;
  if (preloadedVideos.has(url)) return;
  try {
    const v = document.createElement('video');
    v.preload = 'auto';
    v.muted = true;
    v.playsInline = true;
    v.src = url;
    v.load();
    preloadedVideos.set(url, v);
  } catch {
    // Non-fatal
  }
}

export async function prewarmLobbyAssets(id, { webmAlphaSupported = false } = {}) {
  const assets = await resolveHeroAssets(id);
  if (!assets) return null;

  const tasks = [];
  if (assets.key) {
    tasks.push(loadRawImage(assets.key));
  }
  if (assets.phone) {
    tasks.push(getPhonePoseUrl(assets.phone, { maxWidth: 1920, maxHeight: 1080 }));
  }
  if (webmAlphaSupported) {
    if (assets.phoneOpenVideo) prewarmVideoElement(assets.phoneOpenVideo);
    if (assets.phoneCloseVideo) prewarmVideoElement(assets.phoneCloseVideo);
  }
  await Promise.all(tasks);
  return assets;
}

export async function prewarmHeroPortraits(id) {
  const assets = await resolveHeroAssets(id);
  if (!assets) return;
  const jobs = [];
  if (assets.key) {
    jobs.push(getKeyedUrl(assets.key, { maxWidth: 1200, maxHeight: 1600, padRatio: 0.02 }));
  }
  for (const url of Object.values(assets.portraits || {})) {
    jobs.push(getKeyedUrl(url, { maxWidth: 720, maxHeight: 960, padRatio: 0.015 }));
  }
  jobs.push(warmFaceUrl(id));
  await Promise.all(jobs);
}

export async function warmFaceUrl(id) {
  if (!id) return null;
  if (faceDataUrlCache.has(id)) {
    return faceDataUrlCache.get(id);
  }
  if (faceWorkPromises.has(id)) {
    return faceWorkPromises.get(id);
  }

  const job = (async () => {
    const assets = await resolveHeroAssets(id);
    if (!assets) return null;
    const sourceUrl = assets.portraits?.neutral || assets.key;
    if (!sourceUrl) return null;

    const fromFullBody = !assets.portraits?.neutral && !!assets.key;
    const dataUrl = await cropCircleFace(sourceUrl, { fromFullBody, size: 160 });
    if (dataUrl) {
      faceDataUrlCache.set(id, dataUrl);
    }
    return dataUrl;
  })();

  faceWorkPromises.set(id, job);
  return job;
}

export function getFaceUrlSync(id) {
  if (!id) return null;
  if (faceDataUrlCache.has(id)) {
    return faceDataUrlCache.get(id);
  }
  warmFaceUrl(id);
  return null;
}
