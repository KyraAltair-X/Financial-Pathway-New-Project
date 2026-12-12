const DB_NAME = 'll_art_cache';
const STORE_NAME = 'images';
const CACHE_SCHEMA_VERSION = 'v2';

const memoryImageCache = new Map();
const memoryFaceCache = new Map();

function smoothstep(edge0, edge1, x) {
  if (edge1 <= edge0) return x >= edge1 ? 1 : 0;
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function clampByte(n) {
  return Math.max(0, Math.min(255, Math.round(n)));
}

export function computeCornerAverage(rgba, width, height, boxSize = 8) {
  const w = Math.max(1, width | 0);
  const h = Math.max(1, height | 0);
  const bw = Math.min(boxSize, w);
  const bh = Math.min(boxSize, h);

  const corners = [
    { x0: 0, y0: 0 },
    { x0: w - bw, y0: 0 },
    { x0: 0, y0: h - bh },
    { x0: w - bw, y0: h - bh },
  ];

  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  let sumA = 0;
  let count = 0;

  for (const { x0, y0 } of corners) {
    for (let dy = 0; dy < bh; dy++) {
      for (let dx = 0; dx < bw; dx++) {
        const idx = ((y0 + dy) * w + (x0 + dx)) * 4;
        sumR += rgba[idx];
        sumG += rgba[idx + 1];
        sumB += rgba[idx + 2];
        sumA += rgba[idx + 3];
        count++;
      }
    }
  }

  return {
    r: count ? sumR / count : 0,
    g: count ? sumG / count : 0,
    b: count ? sumB / count : 0,
    a: count ? sumA / count : 0,
  };
}

export function detectKeyHue(keyColor) {
  const { r, g, b } = keyColor;
  if (g >= r + 16 && g >= b + 16) return 'green';
  if (b >= r + 16 && b >= g + 16) return 'blue';
  if (r >= g + 16 && b >= g + 16) return 'magenta';
  if (g >= r && g >= b) return 'green';
  if (b >= r && b >= g) return 'blue';
  return 'magenta';
}

function keyStrength(r, g, b, keyHue) {
  if (keyHue === 'green') return g - Math.max(r, b);
  if (keyHue === 'blue') return b - Math.max(r, g);
  return Math.min(r, b) - g;
}

export function computeCornerKeyThreshold(rgba, width, height, keyHue, boxSize = 8) {
  const w = Math.max(1, width | 0);
  const h = Math.max(1, height | 0);
  const bw = Math.min(boxSize, w);
  const bh = Math.min(boxSize, h);

  const corners = [
    { x0: 0, y0: 0 },
    { x0: w - bw, y0: 0 },
    { x0: 0, y0: h - bh },
    { x0: w - bw, y0: h - bh },
  ];

  const vals = [];
  for (const { x0, y0 } of corners) {
    for (let dy = 0; dy < bh; dy++) {
      for (let dx = 0; dx < bw; dx++) {
        const idx = ((y0 + dy) * w + (x0 + dx)) * 4;
        vals.push(keyStrength(rgba[idx], rgba[idx + 1], rgba[idx + 2], keyHue));
      }
    }
  }

  if (vals.length === 0) return 0;
  vals.sort((a, b) => a - b);
  const p20Idx = Math.min(vals.length - 1, Math.max(0, Math.floor((vals.length - 1) * 0.2)));
  return Math.max(0, vals[p20Idx]);
}

/**
 * Perkiraan warna latar polos yang tahan terhadap tokoh yang menyentuh pojok bawah
 * (potret 3/4 badan) dan tanda ✦ di pojok: sampel petak kecil di tepi atas dan sisi
 * kiri/kanan bagian atas, buang petak yang tidak rata atau tidak jenuh, ambil median.
 * Mengembalikan { color, hue, mk, n } atau null bila tidak ada latar polos yang meyakinkan.
 */
export function estimateKeyColor(rgba, width, height, patch = 6) {
  const w = Math.max(1, width | 0);
  const h = Math.max(1, height | 0);
  const p = Math.max(1, Math.min(patch, w, h));
  const xs = [0, w * 0.2, w * 0.4, w * 0.6, w * 0.8, w - p];
  const pts = xs.map((x) => [x, 0]);
  for (const fy of [0.08, 0.2, 0.35, 0.5]) {
    pts.push([0, h * fy]);
    pts.push([w - p, h * fy]);
  }
  const kept = [];
  for (const [fx, fy] of pts) {
    const x0 = Math.max(0, Math.min(w - p, Math.round(fx)));
    const y0 = Math.max(0, Math.min(h - p, Math.round(fy)));
    let sr = 0;
    let sg = 0;
    let sb = 0;
    let sa = 0;
    let sr2 = 0;
    let sg2 = 0;
    let sb2 = 0;
    let n = 0;
    for (let dy = 0; dy < p; dy++) {
      for (let dx = 0; dx < p; dx++) {
        const i = ((y0 + dy) * w + (x0 + dx)) * 4;
        const r = rgba[i];
        const g = rgba[i + 1];
        const b = rgba[i + 2];
        sr += r;
        sg += g;
        sb += b;
        sa += rgba[i + 3];
        sr2 += r * r;
        sg2 += g * g;
        sb2 += b * b;
        n++;
      }
    }
    const mr = sr / n;
    const mg = sg / n;
    const mb = sb / n;
    const ma = sa / n;
    const sd = Math.sqrt(Math.max(0, sr2 / n - mr * mr) + Math.max(0, sg2 / n - mg * mg) + Math.max(0, sb2 / n - mb * mb));
    const sat = Math.max(mr, mg, mb) - Math.min(mr, mg, mb);
    if (ma < 200 || sd > 30 || sat < 70) continue;
    kept.push({ r: mr, g: mg, b: mb, x0, y0 });
  }
  if (kept.length < 2) return null;
  const med = (k) => {
    const v = kept.map((c) => c[k]).sort((a, b) => a - b);
    return v[Math.floor(v.length / 2)];
  };
  const m = { r: med('r'), g: med('g'), b: med('b') };
  const near = kept.filter((c) => Math.hypot(c.r - m.r, c.g - m.g, c.b - m.b) < 60);
  if (near.length < 2) return null;
  const color = {
    r: near.reduce((a, c) => a + c.r, 0) / near.length,
    g: near.reduce((a, c) => a + c.g, 0) / near.length,
    b: near.reduce((a, c) => a + c.b, 0) / near.length,
    a: 255,
  };
  const hue = detectKeyHue(color);
  const vals = [];
  for (const c of near) {
    for (let dy = 0; dy < p; dy++) {
      for (let dx = 0; dx < p; dx++) {
        const i = ((c.y0 + dy) * w + (c.x0 + dx)) * 4;
        vals.push(keyStrength(rgba[i], rgba[i + 1], rgba[i + 2], hue));
      }
    }
  }
  vals.sort((a, b) => a - b);
  const mk = Math.max(0, vals[Math.floor((vals.length - 1) * 0.2)] || 0);
  return { color, hue, mk, n: near.length };
}

export function chromaKeyRows(rgba, width, height, startRow, endRow, keyColor, keyHue, cornerMk = null) {
  const w = width | 0;
  const r0 = Math.max(0, startRow | 0);
  const r1 = Math.min(height | 0, endRow | 0);
  const mk =
    cornerMk != null && Number.isFinite(cornerMk)
      ? Math.max(0, cornerMk)
      : computeCornerKeyThreshold(rgba, w, height, keyHue, 8);

  const low = Math.max(4, 0.18 * mk);
  const high = Math.max(low + 2, 0.55 * mk);

  for (let y = r0; y < r1; y++) {
    let idx = y * w * 4;
    for (let x = 0; x < w; x++, idx += 4) {
      const origA = rgba[idx + 3] / 255;
      if (origA <= 0) continue;

      let r = rgba[idx];
      let g = rgba[idx + 1];
      let b = rgba[idx + 2];

      const m = keyStrength(r, g, b, keyHue);
      const alpha = mk > 12 ? 1 - smoothstep(low, high, m) : 1;

      if (alpha <= 0) {
        rgba[idx + 3] = 0;
        continue;
      }

      if (alpha < 1 && keyColor) {
        r = clampByte((r - (1 - alpha) * keyColor.r) / alpha);
        g = clampByte((g - (1 - alpha) * keyColor.g) / alpha);
        b = clampByte((b - (1 - alpha) * keyColor.b) / alpha);
      }

      // Difference-based spill removal subtracting max(0, m) from key channel(s)
      const postM = keyStrength(r, g, b, keyHue);
      const spill = Math.max(0, postM);
      if (spill > 0) {
        if (keyHue === 'green') {
          g = clampByte(g - spill);
        } else if (keyHue === 'blue') {
          b = clampByte(b - spill);
        } else if (keyHue === 'magenta') {
          r = clampByte(r - spill);
          b = clampByte(b - spill);
        }
      }

      rgba[idx] = r;
      rgba[idx + 1] = g;
      rgba[idx + 2] = b;
      rgba[idx + 3] = clampByte(origA * alpha * 255);
    }
  }
}

/**
 * Removes detached small islands (< minRatio of the largest component's core area).
 * Connectivity is evaluated across alpha > 10 (~0.04) so anti-aliased halos around
 * tiny artifacts (like Gemini corner sparkles) are removed together with the core.
 */
export function removeSmallAlphaComponents(
  rgba,
  width,
  height,
  minRatio = 0.02,
  coreAlphaThreshold = 0.5,
  haloAlphaThreshold = 0.04
) {
  const w = Math.max(1, width | 0);
  const h = Math.max(1, height | 0);
  const total = w * h;
  const coreMin = Math.floor(coreAlphaThreshold * 255);
  const haloMin = Math.floor(haloAlphaThreshold * 255);

  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  const components = [];
  let maxCoreArea = 0;

  for (let start = 0; start < total; start++) {
    if (visited[start]) continue;
    if (rgba[start * 4 + 3] <= haloMin) {
      visited[start] = 1;
      continue;
    }

    let head = 0;
    let tail = 0;
    queue[tail++] = start;
    visited[start] = 1;

    const pixels = [];
    let coreCount = 0;

    while (head < tail) {
      const p = queue[head++];
      pixels.push(p);
      if (rgba[p * 4 + 3] > coreMin) {
        coreCount++;
      }

      const x = p % w;
      const y = (p / w) | 0;

      // 8-connectivity keeps thin hair/collar highlights intact while isolating corner marks
      for (let dy = -1; dy <= 1; dy++) {
        const ny = y + dy;
        if (ny < 0 || ny >= h) continue;
        const rowOff = ny * w;
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue;
          const nx = x + dx;
          if (nx < 0 || nx >= w) continue;
          const np = rowOff + nx;
          if (visited[np]) continue;
          if (rgba[np * 4 + 3] > haloMin) {
            visited[np] = 1;
            queue[tail++] = np;
          } else {
            visited[np] = 1;
          }
        }
      }
    }

    if (coreCount > maxCoreArea) maxCoreArea = coreCount;
    components.push({ pixels, coreCount });
  }

  if (maxCoreArea < 4) {
    return { removedCount: 0, maxCoreArea };
  }

  const cutoff = maxCoreArea * minRatio;
  let removedCount = 0;
  for (const comp of components) {
    if (comp.coreCount < cutoff) {
      for (let i = 0; i < comp.pixels.length; i++) {
        rgba[comp.pixels[i] * 4 + 3] = 0;
      }
      removedCount++;
    }
  }

  return { removedCount, maxCoreArea };
}

export function computeAlphaCropBounds(rgba, width, height, padRatio = 0.02, alphaThreshold = 0.04) {
  const w = Math.max(1, width | 0);
  const h = Math.max(1, height | 0);
  const minByte = Math.floor(alphaThreshold * 255);

  let minX = w;
  let minY = h;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < h; y++) {
    let idx = y * w * 4 + 3;
    for (let x = 0; x < w; x++, idx += 4) {
      if (rgba[idx] > minByte) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    return { x: 0, y: 0, width: w, height: h };
  }

  const contentW = maxX - minX + 1;
  const contentH = maxY - minY + 1;
  const padX = Math.ceil(contentW * padRatio);
  const padY = Math.ceil(contentH * padRatio);

  const cx0 = Math.max(0, minX - padX);
  const cy0 = Math.max(0, minY - padY);
  const cx1 = Math.min(w - 1, maxX + padX);
  const cy1 = Math.min(h - 1, maxY + padY);

  return {
    x: cx0,
    y: cy0,
    width: cx1 - cx0 + 1,
    height: cy1 - cy0 + 1,
  };
}

export function chromaKeyRgbaBuffer(rgba, width, height, options = {}) {
  const { minBlobRatio = 0.02, padRatio = 0.02, alphaThreshold = 0.04 } = options;
  let corner = computeCornerAverage(rgba, width, height, 8);
  const skipped = corner.a < 16;
  let keyHue = detectKeyHue(corner);
  let cornerMk = 0;
  if (!skipped) {
    const est = estimateKeyColor(rgba, width, height);
    if (est) {
      corner = est.color;
      keyHue = est.hue;
      cornerMk = est.mk;
    } else {
      cornerMk = computeCornerKeyThreshold(rgba, width, height, keyHue, 8);
    }
    chromaKeyRows(rgba, width, height, 0, height, corner, keyHue, cornerMk);
  }
  const blobs = removeSmallAlphaComponents(rgba, width, height, minBlobRatio, 0.5, alphaThreshold);
  const crop = computeAlphaCropBounds(rgba, width, height, padRatio, alphaThreshold);
  return { skipped, corner, keyHue, cornerMk, blobs, crop };
}

/* ==================== BROWSER ASSET LOADER + INDEXEDDB CACHE ==================== */

let dbPromise = null;

function openCacheDb() {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  if (!dbPromise) {
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'key' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }
  return dbPromise;
}

async function readDbCache(key, stamp) {
  const db = await openCacheDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => {
        const rec = req.result;
        if (rec && rec.blob && (!stamp || rec.stamp === stamp)) {
          resolve(rec);
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeDbCache(key, record) {
  const db = await openCacheDb();
  if (!db) return;
  await new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put({ key, ...record, updatedAt: Date.now() });
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

function scheduleIdleChunk() {
  return new Promise((resolve) => {
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(() => resolve(), { timeout: 32 });
    } else {
      setTimeout(resolve, 0);
    }
  });
}

function loadHtmlImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image ${url}`));
    img.src = url;
  });
}

async function getAssetStamp(url, attempt = 0) {
  try {
    const res = await fetch(url, { method: 'HEAD', cache: 'no-cache' });
    if ((res.status === 429 || res.status === 503) && attempt < 3) {
      await new Promise((ok) => setTimeout(ok, 300 * 2 ** attempt));
      return getAssetStamp(url, attempt + 1);
    }
    if (!res.ok) return '';
    return [
      res.headers.get('etag') || '',
      res.headers.get('last-modified') || '',
      res.headers.get('content-length') || '',
    ].join('|');
  } catch {
    return '';
  }
}

export async function processImage(url, options = {}) {
  const {
    maxWidth = 1400,
    maxHeight = 1400,
    padRatio = 0.02,
    useCache = true,
  } = options;
  const cacheKey = `${CACHE_SCHEMA_VERSION}:${url}:${maxWidth}x${maxHeight}:${padRatio}`;

  if (memoryImageCache.has(cacheKey)) {
    return memoryImageCache.get(cacheKey);
  }

  const job = (async () => {
    try {
      const stamp = useCache ? await getAssetStamp(url) : '';
      if (useCache) {
        const cached = await readDbCache(cacheKey, stamp);
        if (cached && cached.blob) {
          return {
            blob: cached.blob,
            blobUrl: URL.createObjectURL(cached.blob),
            width: cached.width || 0,
            height: cached.height || 0,
          };
        }
      }

      const img = await loadHtmlImage(url);
      const natW = img.naturalWidth || img.width;
      const natH = img.naturalHeight || img.height;
      if (!natW || !natH) return null;

      const scale = Math.min(1, maxWidth / natW, maxHeight / natH);
      const w = Math.max(1, Math.round(natW * scale));
      const h = Math.max(1, Math.round(natH * scale));

      const workCanvas = document.createElement('canvas');
      workCanvas.width = w;
      workCanvas.height = h;
      const ctx = workCanvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return null;

      ctx.drawImage(img, 0, 0, w, h);
      const imgData = ctx.getImageData(0, 0, w, h);
      const rgba = imgData.data;

      let corner = computeCornerAverage(rgba, w, h, 8);
      if (corner.a >= 16) {
        const est = estimateKeyColor(rgba, w, h);
        if (est) corner = est.color;
        const keyHue = est ? est.hue : detectKeyHue(corner);
        const cornerMk = est ? est.mk : computeCornerKeyThreshold(rgba, w, h, keyHue, 8);
        const chunkRows = Math.max(80, Math.min(240, Math.ceil(h / 4)));
        for (let y = 0; y < h; y += chunkRows) {
          chromaKeyRows(rgba, w, h, y, Math.min(h, y + chunkRows), corner, keyHue, cornerMk);
          if (y + chunkRows < h) {
            await scheduleIdleChunk();
          }
        }
      }

      removeSmallAlphaComponents(rgba, w, h, 0.02, 0.5, 0.04);
      ctx.putImageData(imgData, 0, 0);

      const crop = computeAlphaCropBounds(rgba, w, h, padRatio, 0.04);
      const outCanvas = document.createElement('canvas');
      outCanvas.width = crop.width;
      outCanvas.height = crop.height;
      const outCtx = outCanvas.getContext('2d');
      if (!outCtx) return null;

      outCtx.drawImage(
        workCanvas,
        crop.x,
        crop.y,
        crop.width,
        crop.height,
        0,
        0,
        crop.width,
        crop.height
      );

      const blob = await new Promise((resolve) => outCanvas.toBlob(resolve, 'image/png'));
      if (!blob) return null;

      if (useCache) {
        await writeDbCache(cacheKey, {
          blob,
          width: crop.width,
          height: crop.height,
          stamp,
        });
      }

      return {
        blob,
        blobUrl: URL.createObjectURL(blob),
        width: crop.width,
        height: crop.height,
      };
    } catch {
      return null;
    }
  })();

  memoryImageCache.set(cacheKey, job);
  const res = await job;
  if (!res) memoryImageCache.delete(cacheKey);
  return res;
}

export async function cropCircleFace(url, { fromFullBody = false, size = 160 } = {}) {
  const cacheKey = `${CACHE_SCHEMA_VERSION}:face:${url}:${fromFullBody ? 'body' : 'bust'}:${size}`;
  if (memoryFaceCache.has(cacheKey)) {
    return memoryFaceCache.get(cacheKey);
  }

  const job = (async () => {
    try {
      const processed = await processImage(url, { maxWidth: 1024, maxHeight: 1400, padRatio: 0.01 });
      if (!processed?.blobUrl) return null;
      const img = await loadHtmlImage(processed.blobUrl);
      const w = img.naturalWidth || processed.width;
      const h = img.naturalHeight || processed.height;
      if (!w || !h) return null;

      // Focus circular crop onto head & upper shoulders cleanly
      const cropSize = fromFullBody ? Math.min(w * 0.72, h * 0.3) : Math.min(w * 0.74, h * 0.56);
      const sx = Math.max(0, (w - cropSize) * 0.5);
      const sy = fromFullBody ? Math.max(0, h * 0.015) : Math.max(0, h * 0.02);
      const sw = Math.min(w - sx, cropSize);
      const sh = Math.min(h - sy, cropSize);

      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2 - 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      const bgGrad = ctx.createRadialGradient(size * 0.5, size * 0.35, 6, size * 0.5, size * 0.5, size * 0.65);
      bgGrad.addColorStop(0, '#233b6e');
      bgGrad.addColorStop(1, '#0b1426');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, size, size);

      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, size, size);
      return canvas.toDataURL('image/png');
    } catch {
      return null;
    }
  })();

  memoryFaceCache.set(cacheKey, job);
  const res = await job;
  if (!res) memoryFaceCache.delete(cacheKey);
  return res;
}
