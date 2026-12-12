// Pengolah satu set potret: hapus latar polos (src/art/chroma.js), lalu potong SEMUA ekspresi
// dengan kotak GABUNGAN yang sama dan skala yang sama (rata bawah-tengah) supaya pergantian
// pose tidak melompat. Dipakai di Web Worker (OffscreenCanvas) dan, bila tidak ada, di utas utama.
import { chromaKeyRgbaBuffer } from './chroma.js';

const WORK_MAX_H = 1600;

function residualKeyRatio(rgba, w, h, corner) {
  if (!corner || corner.a < 16) return 0;
  let n = 0;
  let opaque = 0;
  const step = 3; // sampel jarang supaya cepat
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const i = (y * w + x) * 4;
      if (rgba[i + 3] < 128) continue;
      opaque++;
      const dr = rgba[i] - corner.r;
      const dg = rgba[i + 1] - corner.g;
      const db = rgba[i + 2] - corner.b;
      if (dr * dr + dg * dg + db * db < 70 * 70) n++;
    }
  }
  return opaque ? n / opaque : 0;
}

/**
 * Tanda ✦ yang ditempel aplikasi Gemini di pojok kanan bawah bisa menimpa tubuh tokoh
 * (bukan latar) sehingga tidak ikut terhapus. Cari titik terang kecil tak berwarna di pojok
 * itu lalu tambal dengan warna sekitarnya (interpolasi mendatar). Konservatif: hanya bila kecil.
 */
export function removeCornerSparkle(rgba, w, h) {
  const x0 = Math.floor(w * 0.84);
  const y0 = Math.floor(h * 0.84);
  const lum = (i) => 0.299 * rgba[i] + 0.587 * rgba[i + 1] + 0.114 * rgba[i + 2];
  const vals = [];
  for (let y = y0; y < h; y += 2) for (let x = x0; x < w; x += 2) {
    const i = (y * w + x) * 4;
    if (rgba[i + 3] > 200) vals.push(lum(i));
  }
  if (vals.length < 50) return 0;
  vals.sort((a, b) => a - b);
  const med = vals[Math.floor(vals.length / 2)];
  const rw = w - x0;
  const rh = h - y0;
  const mask = new Uint8Array(rw * rh);
  for (let y = y0; y < h; y++) for (let x = x0; x < w; x++) {
    const i = (y * w + x) * 4;
    if (rgba[i + 3] < 128) continue;
    const r = rgba[i];
    const g = rgba[i + 1];
    const b = rgba[i + 2];
    const sat = Math.max(r, g, b) - Math.min(r, g, b);
    if (lum(i) > med + 45 && sat < 70) mask[(y - y0) * rw + (x - x0)] = 1;
  }
  // komponen terhubung; pilih yang kecil, padat, dan paling dekat pojok
  const seen = new Uint8Array(rw * rh);
  const area = w * h;
  let best = null;
  const stack = [];
  for (let k = 0; k < mask.length; k++) {
    if (!mask[k] || seen[k]) continue;
    let cnt = 0;
    let ax0 = rw;
    let ax1 = 0;
    let ay0 = rh;
    let ay1 = 0;
    stack.length = 0;
    stack.push(k);
    seen[k] = 1;
    while (stack.length) {
      const q = stack.pop();
      const qx = q % rw;
      const qy = (q - qx) / rw;
      cnt++;
      if (qx < ax0) ax0 = qx;
      if (qx > ax1) ax1 = qx;
      if (qy < ay0) ay0 = qy;
      if (qy > ay1) ay1 = qy;
      const nb = [q - 1, q + 1, q - rw, q + rw];
      for (let t = 0; t < 4; t++) {
        const z = nb[t];
        if (z < 0 || z >= mask.length) continue;
        if ((t === 0 && qx === 0) || (t === 1 && qx === rw - 1)) continue;
        if (mask[z] && !seen[z]) {
          seen[z] = 1;
          stack.push(z);
        }
      }
    }
    const bw = ax1 - ax0 + 1;
    const bh = ay1 - ay0 + 1;
    const fill = cnt / (bw * bh);
    const okSize = cnt >= area * 0.00004 && cnt <= area * 0.003 && bw <= w * 0.06 && bh <= h * 0.06;
    const okShape = bw / bh > 0.6 && bw / bh < 1.6 && fill > 0.25 && fill < 0.8; // bintang 4 sudut: tidak penuh kotak
    if (!okSize || !okShape) continue;
    const dist = Math.hypot(rw - (ax0 + ax1) / 2, rh - (ay0 + ay1) / 2);
    if (!best || dist < best.dist) best = { ax0, ax1, ay0, ay1, cnt, dist };
  }
  if (!best) return 0;
  const pad = 2;
  const bx0 = x0 + best.ax0;
  const bx1 = x0 + best.ax1;
  const by0 = y0 + best.ay0;
  const by1 = y0 + best.ay1;
  const opaqueAt = (x, y) => rgba[(y * w + x) * 4 + 3] > 200;
  for (let y = Math.max(0, by0 - pad); y <= Math.min(h - 1, by1 + pad); y++) {
    let xl = Math.max(0, bx0 - pad - 1);
    let xr = Math.min(w - 1, bx1 + pad + 1);
    while (xl > 0 && xl > bx0 - 12 && !opaqueAt(xl, y)) xl--;
    while (xr < w - 1 && xr < bx1 + 12 && !opaqueAt(xr, y)) xr++;
    const okL = opaqueAt(xl, y);
    const okR = opaqueAt(xr, y);
    if (!okL && !okR) continue;
    const il = (y * w + (okL ? xl : xr)) * 4;
    const ir = (y * w + (okR ? xr : xl)) * 4;
    for (let x = Math.max(xl + 1, bx0 - pad); x < Math.min(xr, bx1 + pad + 1); x++) {
      const i = (y * w + x) * 4;
      if (rgba[i + 3] < 128) continue; // jangan mengisi latar yang sudah transparan
      const t = (x - xl) / Math.max(1, xr - xl);
      for (let c = 0; c < 3; c++) rgba[i + c] = Math.round(rgba[il + c] * (1 - t) + rgba[ir + c] * t);
    }
  }
  return best.cnt;
}

function headBox(rgba, w, h, faceRatio) {
  // baris teratas yang berisi tokoh
  let y0 = 0;
  const minPx = Math.max(3, Math.round(w * 0.01));
  for (let y = 0; y < h; y++) {
    let c = 0;
    for (let x = 0; x < w; x++) if (rgba[(y * w + x) * 4 + 3] > 128 && ++c >= minPx) break;
    if (c >= minPx) {
      y0 = y;
      break;
    }
  }
  const side = Math.max(16, Math.min(w, Math.round(h * faceRatio)));
  const band = Math.round(side * 0.7);
  const centers = [];
  for (let y = y0; y < Math.min(h, y0 + band); y += 2) {
    let lo = -1;
    let hi = -1;
    for (let x = 0; x < w; x++) {
      if (rgba[(y * w + x) * 4 + 3] > 128) {
        if (lo < 0) lo = x;
        hi = x;
      }
    }
    if (lo >= 0) centers.push((lo + hi) / 2);
  }
  centers.sort((a, b) => a - b);
  const cx = centers.length ? centers[Math.floor(centers.length / 2)] : w / 2;
  const top = Math.max(0, Math.round(y0 - side * 0.06));
  const left = Math.max(0, Math.min(w - side, Math.round(cx - side / 2)));
  return { x: left, y: top, size: Math.min(side, h - top) };
}

/**
 * files: [{ name, url }]. opts: { maxH, faceRatio, faceFrom }.
 * env: { loadBitmap(url) → ImageBitmap|HTMLImageElement, canvas(w,h), toBlob(canvas) → Blob }
 * Hasil: { w, h, items: { name: Blob }, face: Blob|null, stats: { name: {...} } }
 */
export async function processPortraitSet(files, opts, env) {
  const { maxH = 1024, faceRatio = 0.3, faceFrom = 'neutral' } = opts || {};
  const list = (files || []).filter((f) => f && f.url && f.name !== 'face');
  const faceFile = (files || []).find((f) => f && f.name === 'face');
  if (!list.length && !faceFile) return null;

  const decoded = [];
  for (const f of list) {
    const bmp = await env.loadBitmap(f.url);
    if (bmp) decoded.push({ name: f.name, bmp });
  }
  if (!decoded.length && !faceFile) return null;

  const stats = {};
  let union = null;
  let W = 0;
  let H = 0;
  const work = [];
  if (decoded.length) {
    H = Math.min(WORK_MAX_H, ...decoded.map((d) => d.bmp.height));
    for (const d of decoded) {
      const nat = [d.bmp.width, d.bmp.height];
      const w = Math.max(1, Math.round((nat[0] * H) / nat[1]));
      W = Math.max(W, w);
      const c = env.canvas(w, H);
      const ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(d.bmp, 0, 0, w, H);
      if (typeof d.bmp.close === 'function') d.bmp.close();
      const img = ctx.getImageData(0, 0, w, H);
      const r = chromaKeyRgbaBuffer(img.data, w, H, { minBlobRatio: 0.02, padRatio: 0, alphaThreshold: 0.04 });
      const sparkle = r.skipped ? 0 : removeCornerSparkle(img.data, w, H);
      ctx.putImageData(img, 0, 0);
      stats[d.name] = {
        skipped: r.skipped,
        residual: Math.round(residualKeyRatio(img.data, w, H, r.corner) * 1000) / 1000,
        coverage: Math.round(((r.crop.width * r.crop.height) / (w * H)) * 100) / 100,
        size: nat,
        sparkle: sparkle > 0,
      };
      work.push({ name: d.name, c, w, crop: r.crop });
    }
    // gabungkan kotak potong di koordinat bersama (tiap gambar rata tengah)
    for (const it of work) {
      const off = (W - it.w) / 2;
      const b = { x0: it.crop.x + off, y0: it.crop.y, x1: it.crop.x + it.crop.width + off, y1: it.crop.y + it.crop.height };
      union = union ? { x0: Math.min(union.x0, b.x0), y0: Math.min(union.y0, b.y0), x1: Math.max(union.x1, b.x1), y1: Math.max(union.y1, b.y1) } : b;
    }
  }

  const out = { w: 0, h: 0, items: {}, face: null, stats };
  if (union) {
    const pad = Math.round((union.y1 - union.y0) * 0.012);
    const ux0 = Math.max(0, Math.floor(union.x0 - pad));
    const uy0 = Math.max(0, Math.floor(union.y0 - pad));
    const ux1 = Math.min(W, Math.ceil(union.x1 + pad));
    const uy1 = Math.min(H, Math.ceil(union.y1));
    const uw = ux1 - ux0;
    const uh = uy1 - uy0;
    const s = Math.min(1, maxH / uh);
    const ow = Math.max(1, Math.round(uw * s));
    const oh = Math.max(1, Math.round(uh * s));
    out.w = ow;
    out.h = oh;
    let faceSrc = null;
    for (const it of work) {
      const off = (W - it.w) / 2;
      const oc = env.canvas(ow, oh);
      const octx = oc.getContext('2d', { willReadFrequently: it.name === faceFrom });
      octx.imageSmoothingQuality = 'high';
      octx.drawImage(it.c, ux0 - off, uy0, uw, uh, 0, 0, ow, oh);
      out.items[it.name] = await env.toBlob(oc);
      if (it.name === faceFrom || (!faceSrc && it === work[0])) faceSrc = { c: oc, ctx: octx };
    }
    if (!faceFile && faceSrc) {
      const data = faceSrc.ctx.getImageData(0, 0, ow, oh).data;
      const hb = headBox(data, ow, oh, faceRatio);
      const fc = env.canvas(192, 192);
      const fctx = fc.getContext('2d');
      fctx.imageSmoothingQuality = 'high';
      fctx.drawImage(faceSrc.c, hb.x, hb.y, hb.size, hb.size, 0, 0, 192, 192);
      out.face = await env.toBlob(fc);
    }
  }

  if (faceFile) {
    const bmp = await env.loadBitmap(faceFile.url);
    if (bmp) {
      const fh = Math.min(768, bmp.height);
      const fw = Math.round((bmp.width * fh) / bmp.height);
      const c = env.canvas(fw, fh);
      const ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(bmp, 0, 0, fw, fh);
      if (typeof bmp.close === 'function') bmp.close();
      const img = ctx.getImageData(0, 0, fw, fh);
      const r = chromaKeyRgbaBuffer(img.data, fw, fh, { minBlobRatio: 0.02, padRatio: 0.01, alphaThreshold: 0.04 });
      ctx.putImageData(img, 0, 0);
      stats.face = { skipped: r.skipped, residual: Math.round(residualKeyRatio(img.data, fw, fh, r.corner) * 1000) / 1000 };
      const side = Math.min(r.crop.width, r.crop.height);
      const sx = r.crop.x + (r.crop.width - side) / 2;
      const fc = env.canvas(192, 192);
      const fctx = fc.getContext('2d');
      fctx.imageSmoothingQuality = 'high';
      fctx.drawImage(c, sx, r.crop.y, side, side, 0, 0, 192, 192);
      out.face = await env.toBlob(fc);
    }
  }
  return out;
}
