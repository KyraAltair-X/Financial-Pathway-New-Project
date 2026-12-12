import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCareerId,
  formatCertSummary,
  mapHubAppMeta,
  extractActiveQuestCard,
  detectSwipeIntent,
} from './phoneLogic.js';

test('computeCareerId returns stable deterministic FP-xxxx ID for same save', () => {
  const save = { name: 'Satya Pratama', look: { g: 'm', skin: '#f1c27d', eye: '#223355', hair: 'short' } };
  const id1 = computeCareerId(save);
  const id2 = computeCareerId({ ...save, level: 9, money: 50000000 });
  assert.match(id1, /^FP-\d{4}$/);
  assert.equal(id1, id2);
  assert.notEqual(id1, computeCareerId({ ...save, name: 'Aruna' }));
});

test('formatCertSummary formats obtained credentials concisely', () => {
  assert.equal(formatCertSummary({}), 'Belum ada gelar/izin');
  assert.equal(formatCertSummary({ se: true, brevetAB: true }), 'S.E. · Brevet A&B');
  assert.equal(
    formatCertSummary({ se: true, brevetAB: true, ukpA: true, kuasa: true }),
    'S.E. · Brevet A&B · UKP A +1'
  );
});

test('mapHubAppMeta maps known hub keys to icons and falls back safely', () => {
  assert.equal(mapHubAppMeta('quest').icon, 'quest');
  assert.equal(mapHubAppMeta('holding').label, 'Holding');
  assert.equal(mapHubAppMeta('unknown_app', 'Ekstra').label, 'Ekstra');
});

test('extractActiveQuestCard handles empty, offers, and progress counters', () => {
  const empty = extractActiveQuestCard({ rq: { active: [], offers: [] } });
  assert.equal(empty.hasActive, false);
  assert.equal(empty.title, 'Belum ada quest aktif');

  const withOffers = extractActiveQuestCard({ rq: { active: [], offers: [{ uid: 1 }, { uid: 2 }] } });
  assert.match(withOffers.detail, /2 tawaran/);

  const withWork = extractActiveQuestCard(
    { rq: { active: [{ title: 'Bantu lembur', obj: { type: 'work', n: 3, have: 2 } }], offers: [] } },
    () => 'Selesaikan 3 tugas kantor',
    (q) => q.obj.have
  );
  assert.equal(withWork.hasActive, true);
  assert.equal(withWork.detail, 'Selesaikan 3 tugas kantor (2/3)');
});

test('detectSwipeIntent detects right-edge open and rightward close gestures cleanly', () => {
  assert.equal(
    detectSwipeIntent({ dx: -72, dy: 10, startX: 820, viewportWidth: 844, phoneOpen: false }),
    'open'
  );
  assert.equal(
    detectSwipeIntent({ dx: -72, dy: 10, startX: 400, viewportWidth: 844, phoneOpen: false }),
    null
  );
  assert.equal(
    detectSwipeIntent({ dx: 64, dy: -8, startX: 600, viewportWidth: 844, phoneOpen: true }),
    'close'
  );
  assert.equal(
    detectSwipeIntent({ dx: 20, dy: 90, startX: 600, viewportWidth: 844, phoneOpen: true }),
    null
  );
});
