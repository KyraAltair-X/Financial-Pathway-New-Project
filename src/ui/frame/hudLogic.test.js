import test from 'node:test';
import assert from 'node:assert/strict';
import { hudValueDelta, formatDelta } from './hudLogic.js';

test('hudValueDelta: render pertama tidak dianimasikan, perubahan kecil diabaikan', () => {
  assert.equal(hudValueDelta(undefined, 100), 0);
  assert.equal(hudValueDelta(100, 100.2), 0);
  assert.equal(hudValueDelta(100, 130), 30);
  assert.equal(hudValueDelta(6000000, 4800000), -1200000);
  assert.equal(hudValueDelta('x', 5), 0);
});

test('formatDelta memberi tanda dan memakai pemformat', () => {
  assert.equal(formatDelta(3), '+3');
  assert.equal(formatDelta(-2), '−2');
  assert.equal(formatDelta(1200000, (v) => 'Rp' + (v / 1e6).toFixed(1).replace('.', ',') + ' jt'), '+Rp1,2 jt');
});
