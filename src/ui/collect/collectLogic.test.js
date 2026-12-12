import { test } from 'node:test';
import assert from 'node:assert/strict';
import { highestRarity, auraTier, trophyTier, availableCostumes, costumeKey } from './collectLogic.js';

const RAR = ['#9aa3b5', '#4ade80', '#60a5fa', '#c084fc', '#f472b6', '#fbbf24', '#ff6b6b'];

test('highestRarity mengabaikan slot kosong', () => {
  assert.equal(highestRarity(['#2f4699', '#60A5FA', '#4ade80'], RAR), 2);
  assert.equal(highestRarity(['#2f4699'], RAR), -1);
  assert.equal(highestRarity([], RAR), -1);
});

test('auraTier mulai Rare', () => {
  assert.equal(auraTier(1), null);
  assert.equal(auraTier(2), 'rare');
  assert.equal(auraTier(6), 'mythic');
});

test('trophyTier', () => {
  assert.equal(trophyTier('Perak'), 'silver');
  assert.equal(trophyTier('Emas'), 'gold');
  assert.equal(trophyTier('Platinum'), 'platinum');
  assert.equal(trophyTier(''), 'plain');
});

test('kostum hanya yang gambarnya ada', () => {
  assert.deepEqual(availableCostumes({ key: 'x' }).map((c) => c[0]), ['ikonik']);
  assert.deepEqual(availableCostumes({ key: 'x', 'key-gala': 'y' }).map((c) => c[0]), ['ikonik', 'gala']);
  assert.equal(costumeKey({ key: 'x', 'key-gala': 'y' }, 'gala'), 'key-gala');
  assert.equal(costumeKey({ key: 'x' }, 'gala'), 'key');
  assert.equal(costumeKey({}, 'gala'), null);
});
