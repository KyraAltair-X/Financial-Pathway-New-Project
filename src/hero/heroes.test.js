import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HEROES,
  HERO_VIEW_KEY,
  heroOf,
  chooseHeroDisplayMode,
  resolveHeroPortraitExpr,
  getHeroViewPref,
} from './heroes.js';

test('heroOf maps male, female, and legacy custom avatars accurately without changing save schema', () => {
  assert.equal(heroOf(null), null);
  assert.equal(heroOf({ name: 'Budi', g: 'm', look: { g: 'm', hair: 'spiky' } }), 'satya');
  assert.equal(heroOf({ name: 'Sari', g: 'f', look: { g: 'f', hair: 'long' } }), 'aruna');
  assert.equal(
    heroOf({ name: 'Siti', g: 'f', look: { g: 'f', hair: 'hijab' } }, { hasHijabAssets: true }),
    'aruna-hijab'
  );
  assert.equal(
    heroOf({ name: 'Siti', g: 'f', look: { g: 'f', hair: 'hijab' } }, { hasHijabAssets: false }),
    'aruna'
  );
});

test('chooseHeroDisplayMode selects best available tier in priority order video > scene > key', () => {
  assert.equal(chooseHeroDisplayMode(null), null);
  assert.equal(chooseHeroDisplayMode({}), null);
  assert.equal(chooseHeroDisplayMode({ key: 'k.png', scene: 's.png', idle: 'i.mp4' }), 'video');
  assert.equal(chooseHeroDisplayMode({ key: 'k.png', scene: 's.png', idle: null }), 'scene');
  assert.equal(chooseHeroDisplayMode({ key: 'k.png', scene: null, idle: null }), 'key');
});

test('resolveHeroPortraitExpr resolves requested expression or falls back to neutral cleanly', () => {
  const portraits = { neutral: 'n.png', smile: 's.png', talk: 't.png' };
  assert.equal(resolveHeroPortraitExpr(portraits, 'smile'), 'smile');
  assert.equal(resolveHeroPortraitExpr(portraits, 'smirk'), 'smile');
  assert.equal(resolveHeroPortraitExpr(portraits, 'think'), 'neutral');
  assert.equal(resolveHeroPortraitExpr(portraits, 'shock'), 'neutral');
  assert.equal(resolveHeroPortraitExpr({}, 'neutral'), null);
});

test('getHeroViewPref always resolves iconic and clears stale legacy preference', () => {
  const store = new Map([[HERO_VIEW_KEY, 'legacy']]);
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    removeItem: (k) => store.delete(k),
    setItem: (k, v) => store.set(k, String(v)),
  };
  try {
    assert.equal(getHeroViewPref(), 'iconic');
    assert.equal(store.has(HERO_VIEW_KEY), false);
    assert.equal(HEROES.satya.look.hair, 'side');
    assert.equal(HEROES.aruna.look.hair, 'pony');
    assert.equal(HEROES['aruna-hijab'].look.hair, 'hijab');
  } finally {
    delete globalThis.localStorage;
  }
});
