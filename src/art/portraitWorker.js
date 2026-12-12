// Web Worker: olah set potret di luar utas utama supaya game tidak tersendat.
import { processPortraitSet } from './portraitProcess.js';

const env = {
  async loadBitmap(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
    return createImageBitmap(await res.blob());
  },
  canvas(w, h) {
    return new OffscreenCanvas(w, h);
  },
  async toBlob(c) {
    try {
      const b = await c.convertToBlob({ type: 'image/webp', quality: 0.9 });
      if (b && b.type === 'image/webp') return b;
    } catch {
      /* jatuh ke PNG */
    }
    return c.convertToBlob({ type: 'image/png' });
  },
};

self.onmessage = async (e) => {
  const { jobId, files, opts } = e.data || {};
  try {
    const res = await processPortraitSet(files, opts, env);
    self.postMessage({ jobId, ok: Boolean(res), res });
  } catch (err) {
    self.postMessage({ jobId, ok: false, error: String((err && err.message) || err) });
  }
};
