import test from 'node:test';
import assert from 'node:assert/strict';
import {
  RIVAL_STATS,
  RIVAL_MSG_POOL,
  rivalIdForPlayer,
  isRivalDebugEnabled,
  ensureRivalState,
  growRivalDaily,
  rivalPower,
  rivalDuelScore,
  rivalSay,
  pushRivalMsg,
  syncRivalFirmInRankings,
  syncRivalTargetBand,
} from './state.js';

function makeBaseSave(overrides = {}) {
  return {
    v: 3,
    name: 'Andi',
    g: 'm',
    look: { g: 'm', hair: 'side', suit: '#4b6584' },
    track: 'emp',
    rank: 0,
    day: 0,
    phase: 'pagi',
    money: 6e6,
    rep: 0,
    xp: 0,
    level: 1,
    kpi: 0,
    stats: { ANL: 6, TEL: 6, KOM: 6, KAR: 6, INT: 10, NET: 4, STA: 6 },
    certs: {},
    tasks: [],
    news: [],
    rivals: [
      { n: 'Garuda Tax Partners', s: 150, g: 1.35 },
      { n: 'Nusantara & Co', s: 120, g: 1.45 },
    ],
    flags: {},
    ...overrides,
  };
}

test('rivalIdForPlayer chooses opposite protagonist regardless of custom player name', () => {
  assert.equal(rivalIdForPlayer({ name: 'Budi', g: 'm', look: { g: 'm' } }), 'aruna');
  assert.equal(rivalIdForPlayer({ name: 'Aruna', g: 'm', look: { g: 'm' } }), 'aruna');
  assert.equal(rivalIdForPlayer({ name: 'Citra', g: 'f', look: { g: 'f' } }), 'satya');
  assert.equal(rivalIdForPlayer({ name: 'Satya', g: 'f', look: { g: 'f' } }), 'satya');
});

test('new game initializes S.rival with exact schema and 7 stats', () => {
  const save = makeBaseSave({ name: 'Raka', g: 'm', look: { g: 'm' } });
  const r = ensureRivalState(save, { isNewGame: true, rng: () => 0.5 });

  assert.equal(r.id, 'aruna');
  assert.equal(r.bab, 1);
  assert.equal(r.grade, 'C');
  assert.equal(r.firm, null);
  assert.deepEqual(r.rec, { w: 0, l: 0 });
  assert.equal(r.recruited, false);
  assert.equal(r.flags.bab1Done, false);
  assert.deepEqual(Object.keys(r.stats), RIVAL_STATS);

  const pwr = rivalPower(save);
  assert.ok(pwr.deltaPct >= 3 && pwr.deltaPct <= 11, `Expected Bab 1 band near +3..+10%, got ${pwr.deltaPct}%`);
});

test('legacy save without S.rival migrates cleanly based on day, rank, and track', () => {
  // Legacy day 10 employee -> Bab 2 without triggering Bab 1
  const leg2 = makeBaseSave({ day: 10, g: 'f', look: { g: 'f' }, level: 4, rep: 18 });
  const r2 = ensureRivalState(leg2, { isNewGame: false, rng: () => 0.5 });
  assert.equal(r2.id, 'satya');
  assert.equal(r2.bab, 2);
  assert.equal(r2.flags.bab1Done, true);
  assert.equal(r2.firm, null);

  // Legacy rank 2 or day 120 or own -> Bab 3 with rival firm injected
  const leg3 = makeBaseSave({ day: 45, rank: 2, track: 'own', g: 'm', look: { g: 'm' }, level: 8, rep: 65 });
  leg3._p = { rep: 65, rivals: [...leg3.rivals] };
  leg3.biz = { ents: { kkp: { id: 'kkp', t: 'kkp', name: 'RAKA TAX', rivals: [{ n: 'Garuda', s: 150, g: 1.35 }] } } };

  const r3 = ensureRivalState(leg3, { isNewGame: false, rng: () => 0.5 });
  assert.equal(r3.id, 'aruna');
  assert.equal(r3.bab, 3);
  assert.equal(r3.firm, 'Fajar Aruna & Rekan');
  assert.ok(leg3._p.rivals.some((x) => x.n === 'Fajar Aruna & Rekan' && x.rival));
  assert.ok(leg3.biz.ents.kkp.rivals.some((x) => x.n === 'Fajar Aruna & Rekan' && x.rival));
});

test('growRivalDaily keeps rival power within bands across progression and adds weekly news & certs', () => {
  const save = makeBaseSave({
    level: 12,
    rank: 1,
    stats: { ANL: 24, TEL: 22, KOM: 20, KAR: 18, INT: 26, NET: 16, STA: 20 },
    certs: { brevetAB: true, ukpA: true },
    rep: 45,
  });
  ensureRivalState(save, { isNewGame: true, rng: () => 0.5 });

  for (let d = 1; d <= 18; d += 1) {
    save.day = d;
    const out = growRivalDaily(save, { rng: () => 0.4 });
    const pwr = out.power;
    assert.ok(pwr.deltaPct >= -20 && pwr.deltaPct <= 15, `Day ${d} violated hard bounds: ${pwr.deltaPct}%`);
    assert.ok(pwr.deltaPct >= 2 && pwr.deltaPct <= 11, `Day ${d} out of Bab 1-3 band: ${pwr.deltaPct}%`);
  }

  assert.equal(save.rival.bab, 2);
  assert.ok(save.rival.certs.brevetAB, 'Rival should acquire Brevet AB along progression');
  assert.ok(save.news.some((n) => n.includes('Kabar Rival:')), 'Weekly Kabar Rival must populate S.news');
});

test('rivalDuelScore returns bounded integer score and realistic solve time', () => {
  const save = makeBaseSave({ level: 5 });
  ensureRivalState(save, { isNewGame: true, rng: () => 0.5 });
  const res = rivalDuelScore(save, 3, () => 0.4);
  assert.ok(res.score >= 0 && res.score <= 3);
  assert.equal(res.total, 3);
  assert.ok(res.ms > 0);
});

test('rivalSay returns localized quotes and RIVAL_MSG_POOL has 12 distinct entries per rival', () => {
  assert.equal(RIVAL_MSG_POOL.aruna.length, 12);
  assert.equal(RIVAL_MSG_POOL.satya.length, 12);

  const a1 = rivalSay('aruna', 'bab1', { nama: 'Bima' });
  assert.match(a1, /tidak mau jadi nomor dua/i);

  const s1 = rivalSay('satya', 'bab1', { nama: 'Sari' });
  assert.match(s1, /Angka selalu adil/i);
  assert.match(s1, /Sari/);

  const a3 = rivalSay('aruna', 'bab3', { nama: 'Bima' });
  assert.match(a3, /Fajar Aruna & Rekan/);

  const s3 = rivalSay('satya', 'bab3', { nama: 'Sari' });
  assert.match(s3, /Satya Neraca & Rekan/);
});

test('pushRivalMsg caps non-forced messages at 2 per week and sets unread flags', () => {
  const save = makeBaseSave({ day: 6 });
  ensureRivalState(save, { isNewGame: true, rng: () => 0.5 });
  save.rival.flags.unread = false;

  assert.ok(pushRivalMsg(save, { key: 'class_note' }));
  assert.ok(pushRivalMsg(save, { key: 'weekend' }));
  assert.equal(pushRivalMsg(save, { key: 'challenge' }), null);
  assert.equal(save.rival.flags.unread, true);
  assert.equal(save.rival.msgs.length, 2);

  // syncRivalFirmInRankings is idempotent
  save.rival.bab = 3;
  save.rival.firm = 'Fajar Aruna & Rekan';
  syncRivalFirmInRankings(save);
  syncRivalFirmInRankings(save);
  assert.equal(save.rivals.filter((x) => x.n === 'Fajar Aruna & Rekan').length, 1);
});

test('new game keeps rival rank at 0 during first 6 days without player rank-up', () => {
  const save = makeBaseSave({ day: 0, rank: 0, level: 1, rep: 0 });
  ensureRivalState(save, { isNewGame: true, rng: () => 0.01 });
  assert.equal(save.rival.rank, 0);

  for (let d = 1; d <= 6; d += 1) {
    save.day = d;
    growRivalDaily(save, { rng: () => 0.01 });
    assert.equal(save.rival.rank, 0, `Expected rival rank 0 at day ${d}, got ${save.rival.rank}`);
  }
});

test('over 120 days rival rank never exceeds playerRank + 1, never drops, and rises at most once per month', () => {
  const save = makeBaseSave({ day: 0, rank: 0, level: 2, rep: 5 });
  ensureRivalState(save, { isNewGame: true, rng: () => 0.5 });

  let prevRank = save.rival.rank;
  const monthRankUps = new Map();

  for (let d = 1; d <= 120; d += 1) {
    save.day = d;
    // Simulate gradual player growth & rank ups every ~36 days (kept <= 2 so Bab 2 rules stay active)
    if (d === 36) save.rank = 1;
    if (d === 78) save.rank = 2;
    save.level = 2 + Math.floor(d / 12);
    save.rep = Math.floor(d / 3);

    const rngVal = (d % 4 === 0) ? 0.1 : 0.6;
    syncRivalTargetBand(save, () => rngVal);

    const rRank = save.rival.rank;
    assert.ok(rRank >= prevRank, `Rival rank dropped at day ${d}: ${prevRank} -> ${rRank}`);
    assert.ok(rRank <= save.rank + 1, `Rival rank exceeded player+1 at day ${d}: ${rRank} > ${save.rank + 1}`);

    if (rRank > prevRank) {
      const m = Math.floor(d / 12);
      monthRankUps.set(m, (monthRankUps.get(m) || 0) + 1);
      assert.ok(monthRankUps.get(m) <= 1, `Multiple rival rank-ups in month ${m}`);
    }
    prevRank = rRank;
  }
  assert.ok(save.rival.rank >= 2, 'Rival should catch up / advance across 120 days');
});

test('isRivalDebugEnabled only activates when URL query includes ?debug', () => {
  assert.equal(isRivalDebugEnabled(''), false);
  assert.equal(isRivalDebugEnabled('?autostart=1'), false);
  assert.equal(isRivalDebugEnabled('?debug=0'), false);
  assert.equal(isRivalDebugEnabled('?debug=false'), false);
  assert.equal(isRivalDebugEnabled('?debug'), true);
  assert.equal(isRivalDebugEnabled('?autostart=1&debug=1'), true);
});
