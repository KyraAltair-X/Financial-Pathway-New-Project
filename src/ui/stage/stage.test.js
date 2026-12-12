import { test } from 'node:test';
import assert from 'node:assert/strict';
import { artIdOf, paletteFor, initialsOf, shortName, cameraFor, silhouetteVariant, rarityKey } from './whoLogic.js';
import { classifyRoom, classifyCourt, readSceneStamp, stampSvg, bgChainOf, timeOfDayFrom } from './scenesLogic.js';

test('artIdOf memetakan me, rival, dan sp_', () => {
  assert.equal(artIdOf('me', { heroId: 'aruna' }), 'aruna');
  assert.equal(artIdOf('rival', { rivalId: 'satya' }), 'satya');
  assert.equal(artIdOf('sp_puspa'), 'puspa');
  assert.equal(artIdOf('raka'), 'raka');
  assert.equal(artIdOf(''), null);
});

test('paletteFor memakai karakter_ikonik lalu look', () => {
  const r = paletteFor('raka');
  assert.equal(r.known, true);
  assert.equal(r.pal[0], '#3f6e8c');
  const u = paletteFor('pemeriksa', { suit: '#2f5d8a', tie: '#f2c14e', g: 'f' });
  assert.equal(u.known, false);
  assert.deepEqual(u.pal.slice(0, 1), ['#2f5d8a']);
  assert.equal(u.aura, '#f2c14e');
});

test('initialsOf dan shortName membuang sapaan dan gelar', () => {
  assert.equal(initialsOf('Prof. Dr. Arky Ristiandicta'), 'AR');
  assert.equal(initialsOf('Bu Ratna'), 'R');
  assert.equal(initialsOf('Yusuf Hakim, Ak., CPA'), 'YH');
  assert.equal(shortName('Pak Hartono'), 'Pak Hartono');
  assert.equal(shortName('Raka Pradipta'), 'Raka');
});

test('cameraFor dan silhouetteVariant', () => {
  assert.ok(cameraFor('left', 3).x > 0);
  assert.ok(cameraFor('right', 2).x < 0);
  assert.equal(cameraFor('center', 1).x, 0);
  assert.equal(silhouetteVariant({ hair: 'hijab' }), 'hijab');
  assert.equal(silhouetteVariant({ g: 'f', hair: 'bob' }), 'long');
  assert.equal(silhouetteVariant({ g: 'm', hair: 'short' }), 'short');
  assert.equal(rarityKey(6), 'mythic');
});

test('classifyRoom mengenali adegan utama', () => {
  assert.equal(classifyRoom({ props: ['whiteboard', 'plant'] }), 'kampus');
  assert.equal(classifyRoom({ props: ['screen', 'audience', 'podium', 'spot'] }), 'seminar');
  assert.equal(classifyRoom({ props: ['curtain', 'spot', 'trophy'] }), 'panggung');
  assert.equal(classifyRoom({ desk: 'table', sign: 'RUANG KLARIFIKASI' }), 'klarifikasi');
  assert.equal(classifyRoom({ desk: 'table', sign: 'RUANG KEBERATAN' }), 'sidang');
  assert.equal(classifyRoom({ wall: '#f1e3c8', desk: 'table' }), 'makan');
  assert.equal(classifyRoom({ wall: '#e8eef3', desk: 'table' }), 'rapat');
  assert.equal(classifyRoom({ desk: 'exec', win: 'pano' }), 'kantor');
  assert.equal(classifyRoom({ win: 'pano', night: true, desk: 'glass' }), 'investasi');
  assert.equal(classifyCourt('apa'), 'rapat');
  assert.equal(classifyCourt('judge'), 'sidang');
});

test('stampSvg dan readSceneStamp', () => {
  const svg = '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect/></svg>';
  const st = stampSvg(svg, 'sidang', { label: 'MAHKAMAH AGUNG' });
  const r = readSceneStamp(st);
  assert.equal(r.key, 'sidang');
  assert.equal(r.label, 'MAHKAMAH AGUNG');
  assert.equal(stampSvg(st, 'kantor'), st, 'tidak ditandai dua kali');
  assert.equal(readSceneStamp(svg), null);
  assert.deepEqual(bgChainOf('makan'), ['makan', 'kafe']);
  assert.equal(timeOfDayFrom({ phase: 'malam' }), 'malam');
  assert.equal(timeOfDayFrom({ phase: 'pagi' }, 'sore'), 'sore');
});
