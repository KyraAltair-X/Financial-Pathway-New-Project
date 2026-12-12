import test from 'node:test';
import assert from 'node:assert/strict';
import {
  chromaKeyRgbaBuffer,
  removeSmallAlphaComponents,
  computeAlphaCropBounds,
} from './chroma.js';

function makeSolidBuffer(w, h, r, g, b, a = 255) {
  const buf = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    buf[i * 4] = r;
    buf[i * 4 + 1] = g;
    buf[i * 4 + 2] = b;
    buf[i * 4 + 3] = a;
  }
  return buf;
}

function paintRect(buf, w, x0, y0, rw, rh, r, g, b, a = 255) {
  for (let y = y0; y < y0 + rh; y++) {
    for (let x = x0; x < x0 + rw; x++) {
      const idx = (y * w + x) * 4;
      buf[idx] = r;
      buf[idx + 1] = g;
      buf[idx + 2] = b;
      buf[idx + 3] = a;
    }
  }
}

test('difference chroma keyer removes uneven dull green while keeping gold tie opaque', () => {
  const w = 40;
  const h = 40;
  // Uneven dull green background varying around (42, 168, 40) .. (65, 195, 55)
  const buf = makeSolidBuffer(w, h, 46, 174, 42, 255);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      buf[idx] = 40 + ((x + y) % 24);
      buf[idx + 1] = 166 + ((x * 3 + y) % 28);
      buf[idx + 2] = 36 + ((y * 2) % 18);
    }
  }

  // Navy suit & muted gold tie in center
  paintRect(buf, w, 12, 10, 16, 20, 27, 42, 74, 255);
  paintRect(buf, w, 18, 12, 4, 14, 201, 160, 74, 255); // muted gold tie #c9a04a

  // Detached tiny corner sparkle in bottom-right (3x3 = 9 px vs suit ~320 px -> <2%? ~2.8% wait 2x2=4px -> 1.25%)
  paintRect(buf, w, 35, 35, 2, 2, 255, 255, 230, 255);

  const res = chromaKeyRgbaBuffer(buf, w, h, { padRatio: 0.02 });
  assert.equal(res.skipped, false);
  assert.equal(res.keyHue, 'green');
  assert.equal(buf[3], 0); // corner green became transparent

  // Gold tie pixel stays 100% opaque with rich gold color intact
  const tieIdx = (16 * w + 19) * 4;
  assert.equal(buf[tieIdx + 3], 255);
  assert.equal(buf[tieIdx], 201);
  assert.equal(buf[tieIdx + 1], 160);
  assert.equal(buf[tieIdx + 2], 74);

  // Detached tiny corner sparkle removed and crop remains tight around the suit
  const sparkleIdx = (35 * w + 35) * 4;
  assert.equal(buf[sparkleIdx + 3], 0);
  assert.ok(res.crop.x >= 10 && res.crop.x + res.crop.width <= 31);
  assert.ok(res.crop.y >= 8 && res.crop.y + res.crop.height <= 33);
});

test('difference chroma keyer removes magenta background & suppresses magenta spill', () => {
  const w = 24;
  const h = 24;
  const buf = makeSolidBuffer(w, h, 248, 8, 246, 255);
  paintRect(buf, w, 6, 6, 12, 12, 232, 194, 114, 255);
  // Magenta spill pixel along border
  paintRect(buf, w, 5, 10, 1, 2, 210, 140, 200, 255);

  const res = chromaKeyRgbaBuffer(buf, w, h);
  assert.equal(res.skipped, false);
  assert.equal(res.keyHue, 'magenta');
  assert.equal(buf[3], 0);
  assert.equal(buf[(10 * w + 10) * 4 + 3], 255);
  const spillIdx = (10 * w + 5) * 4;
  assert.ok(Math.min(buf[spillIdx], buf[spillIdx + 2]) <= buf[spillIdx + 1]);
});

test('transparent corners skip color keyer but still remove tiny detached sparkle & crop tightly', () => {
  const w = 50;
  const h = 50;
  const buf = makeSolidBuffer(w, h, 0, 0, 0, 0);
  paintRect(buf, w, 15, 12, 20, 22, 220, 190, 120, 255); // 440 px hero
  // Detached 2x2 sparkle + faint anti-aliased halo in far bottom-right
  paintRect(buf, w, 46, 46, 2, 2, 255, 255, 255, 220);
  paintRect(buf, w, 45, 45, 1, 1, 255, 255, 255, 40);

  const res = chromaKeyRgbaBuffer(buf, w, h, { padRatio: 0 });
  assert.equal(res.skipped, true);
  assert.equal(res.blobs.removedCount, 1);
  assert.deepEqual(res.crop, { x: 15, y: 12, width: 20, height: 22 });
});

test('removeSmallAlphaComponents and computeAlphaCropBounds keep large figure intact', () => {
  const w = 30;
  const h = 30;
  const buf = makeSolidBuffer(w, h, 0, 0, 0, 0);
  paintRect(buf, w, 5, 5, 10, 15, 200, 200, 200, 255);
  removeSmallAlphaComponents(buf, w, h, 0.02, 0.5, 0.04);
  const bounds = computeAlphaCropBounds(buf, w, h, 0, 0.04);
  assert.deepEqual(bounds, { x: 5, y: 5, width: 10, height: 15 });
});
