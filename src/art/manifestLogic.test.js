import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classifyArtPath, buildArtManifest, resolvePortraitExpr, blinkFrameFor, isManifestEmpty } from './manifestLogic.js';

const known = new Set(['raka', 'nadia', 'aruna']);

test('classifyArtPath potret, latar, kartu', () => {
  const p = classifyArtPath('portraits/raka/smile.png', { knownIds: known });
  assert.equal(p.kind, 'portrait');
  assert.equal(p.id, 'raka');
  assert.equal(p.expr, 'smile');
  assert.equal(p.issues.length, 0);
  assert.equal(classifyArtPath('bg/kafe.jpg').key, 'kafe');
  assert.equal(classifyArtPath('cards/raka.webp').kind, 'card');
  assert.equal(classifyArtPath('portraits/README.txt'), null);
  assert.equal(classifyArtPath('brand/logo.png'), null);
});

test('nama keliru dilaporkan', () => {
  const up = classifyArtPath('portraits/Raka/Smile.PNG', { knownIds: known });
  assert.equal(up.valid, true);
  assert.equal(up.expr, 'smile');
  assert.ok(up.issues.some((i) => i.code === 'case'));
  const bad = classifyArtPath('portraits/raka/happy.png', { knownIds: known });
  assert.equal(bad.valid, false);
  const loose = classifyArtPath('portraits/neutral.png');
  assert.equal(loose.kind, 'unknown');
  const typo = classifyArtPath('portraits/rakka/neutral.png', { knownIds: known });
  assert.ok(typo.issues.some((i) => i.code === 'id'));
});

test('buildArtManifest memilih satu berkas per slot', () => {
  const m = buildArtManifest(
    [
      { path: 'portraits/raka/neutral.png', hash: 'a1' },
      { path: 'portraits/raka/neutral.webp', hash: 'b2' },
      { path: 'portraits/raka/smile.png', hash: 'c3' },
      { path: 'portraits/nadia/smile.png', hash: 'd4' },
      { path: 'bg/kantor.jpg', hash: 'e5' },
    ],
    { knownIds: known }
  );
  assert.equal(m.portraits.raka.neutral, 'art/portraits/raka/neutral.webp?v=b2');
  assert.equal(m.bg.kantor, 'art/bg/kantor.jpg?v=e5');
  assert.ok(m.issues.some((i) => i.code === 'dup'));
  assert.ok(m.issues.some((i) => i.code === 'noneutral' && i.path.includes('nadia')));
  assert.equal(isManifestEmpty(m), false);
  assert.equal(isManifestEmpty({ portraits: {}, bg: {}, cards: {} }), true);
});

test('cadangan ekspresi dan kedip', () => {
  const set = { neutral: 1, smile: 1, blink: 1 };
  assert.equal(resolvePortraitExpr(set, 'think'), 'neutral');
  assert.equal(resolvePortraitExpr(set, 'smirk'), 'smile');
  assert.equal(resolvePortraitExpr(set, 'angry'), 'neutral');
  assert.equal(resolvePortraitExpr({ smile: 1 }, 'angry'), 'smile');
  assert.equal(blinkFrameFor(set, 'neutral'), 'blink');
  assert.equal(blinkFrameFor(set, 'smile'), null);
  assert.equal(blinkFrameFor({ smile: 1, 'smile-blink': 1 }, 'smile'), 'smile-blink');
});
