// Set potret siap pakai per tokoh: semua ekspresi sudah bebas latar, satu kotak potong, satu skala.
// Hasil disimpan di Map (sesi ini) dan IndexedDB 'll_art_cache' (kunjungan berikutnya).
import { processPortraitSet } from './portraitProcess.js';

const DB_NAME = 'll_art_cache';
const STORE = 'images';
const SCHEMA = 'pset2'; // naikkan bila cara pengolahan berubah (cache lama otomatis diabaikan)

const ready = new Map(); // id → set
const pending = new Map(); // id → Promise
const queue = [];
let worker = null;
let workerBroken = false;
let jobSeq = 0;
const jobs = new Map();
let busy = false;
const readyListeners = new Set();

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

let dbp = null;
function db() {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  if (!dbp) {
    dbp = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE, { keyPath: 'key' });
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }
  return dbp;
}

async function idbGet(key) {
  const d = await db();
  if (!d) return null;
  return new Promise((resolve) => {
    try {
      const r = d.transaction(STORE, 'readonly').objectStore(STORE).get(key);
      r.onsuccess = () => resolve(r.result || null);
      r.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbPut(rec) {
  const d = await db();
  if (!d) return;
  await new Promise((resolve) => {
    try {
      const tx = d.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put({ ...rec, updatedAt: Date.now() });
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

function getWorker() {
  if (worker || workerBroken) return worker;
  try {
    if (typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined' || typeof createImageBitmap === 'undefined') {
      workerBroken = true;
      return null;
    }
    worker = new Worker(new URL('./portraitWorker.js', import.meta.url), { type: 'module' });
    worker.onmessage = (e) => {
      const { jobId } = e.data || {};
      const j = jobs.get(jobId);
      if (!j) return;
      jobs.delete(jobId);
      j.resolve(e.data);
    };
    worker.onerror = () => {
      workerBroken = true;
      worker = null;
      jobs.forEach((j) => j.resolve({ ok: false, error: 'worker' }));
      jobs.clear();
    };
  } catch {
    workerBroken = true;
    worker = null;
  }
  return worker;
}

const mainEnv = {
  loadBitmap(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`gagal memuat ${url}`));
      img.src = url;
    });
  },
  canvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  },
  toBlob(c) {
    return new Promise((resolve) => c.toBlob((b) => resolve(b), 'image/webp', 0.9));
  },
};

function runJob(files, opts) {
  const w = getWorker();
  if (!w) {
    return processPortraitSet(files, opts, mainEnv)
      .then((res) => ({ ok: Boolean(res), res }))
      .catch((err) => ({ ok: false, error: String(err && err.message) }));
  }
  return new Promise((resolve) => {
    const jobId = ++jobSeq;
    jobs.set(jobId, { resolve });
    w.postMessage({ jobId, files, opts });
  }).then((r) => {
    if (!r.ok && r.error === 'worker') return runJob(files, opts); // ulangi di utas utama
    return r;
  });
}

function pump() {
  if (busy || !queue.length) return;
  busy = true;
  const task = queue.shift();
  task
    .run()
    .catch(() => null)
    .finally(() => {
      busy = false;
      pump();
    });
}

function toSet(id, rec) {
  const urls = {};
  for (const [k, b] of Object.entries(rec.items || {})) if (b) urls[k] = URL.createObjectURL(b);
  return {
    id,
    w: rec.w || 0,
    h: rec.h || 0,
    urls,
    face: rec.face ? URL.createObjectURL(rec.face) : null,
    stats: rec.stats || {},
    kind: rec.kind || 'set',
  };
}

export function getPortraitSetSync(id) {
  return ready.get(id) || null;
}

export function isPortraitSetPending(id) {
  return pending.has(id);
}

export function onPortraitSetReady(fn) {
  readyListeners.add(fn);
  return () => readyListeners.delete(fn);
}

/**
 * files: { ekspresi: urlAbsolut } (boleh berisi 'face').
 * opts: { kind: 'set'|'key', maxH, faceRatio, priority }
 */
export function loadPortraitSet(id, files, opts = {}) {
  if (!id || !files) return Promise.resolve(null);
  if (ready.has(id)) return Promise.resolve(ready.get(id));
  if (pending.has(id)) {
    if (opts.priority) {
      const i = queue.findIndex((t) => t.id === id);
      if (i > 0) queue.unshift(queue.splice(i, 1)[0]);
    }
    return pending.get(id);
  }
  const kind = opts.kind || 'set';
  const procOpts = { maxH: opts.maxH || 1024, faceRatio: opts.faceRatio || (kind === 'key' ? 0.16 : 0.3), faceFrom: 'neutral' };
  const list = Object.entries(files)
    .filter(([, u]) => u)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, url]) => ({ name, url }));
  const key = `${SCHEMA}:${id}:${hashStr(JSON.stringify(list) + JSON.stringify(procOpts))}`;

  const p = new Promise((resolve) => {
    const task = {
      id,
      run: async () => {
        let rec = await idbGet(key);
        if (!rec || !rec.items) {
          const r = await runJob(list, procOpts);
          if (!r.ok || !r.res) {
            resolve(null);
            return;
          }
          rec = { key, kind, ...r.res };
          idbPut(rec);
        }
        const set = toSet(id, rec);
        set.kind = kind;
        ready.set(id, set);
        readyListeners.forEach((fn) => {
          try {
            fn(set);
          } catch {
            /* abaikan */
          }
        });
        resolve(set);
      },
    };
    if (opts.priority) queue.unshift(task);
    else queue.push(task);
    pump();
  }).finally(() => pending.delete(id));
  pending.set(id, p);
  return p;
}

/** Jalankan ulang pengolahan tanpa cache (dipakai ?artcheck). */
export async function analyzePortraitSet(files, opts = {}) {
  const list = Object.entries(files)
    .filter(([, u]) => u)
    .map(([name, url]) => ({ name, url }));
  const r = await runJob(list, { maxH: opts.maxH || 512, faceRatio: opts.faceRatio || 0.3, faceFrom: 'neutral' });
  return r.ok ? r.res : null;
}
