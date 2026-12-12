import test from 'node:test';
import assert from 'node:assert/strict';

import {
  DUEL_PUNCAK_CASES,
  buildC3SyncSignature,
  collectArkyRequiredCerts,
  computeArkyCapStats,
  computeC3TeamBonus,
  computeDuelPuncakOutcome,
  computeRivalIcStats,
  evaluateArkyUnlockProgress,
  expireDuelPuncakInviteIfNeeded,
  isDuelPuncakEligible,
  pickRivalTopSpecs,
  scheduleDuelPuncakInvite,
  scoreCasePresentationRound,
  setDuelPuncakLossCooldown,
} from './c3Logic.js';

function makeBaseSave(overrides = {}) {
  return {
    name: 'Satya',
    day: 160,
    rep: 300,
    track: 'own',
    certs: { ukpC: true },
    stats: { ANL: 70, TEL: 68, KOM: 64, KAR: 62, INT: 72, NET: 60, STA: 65 },
    km: { pph_badan: 80, ppn: 72, kup_pp: 55 },
    tro: {},
    icd: {},
    rival: {
      id: 'aruna',
      bab: 4,
      lv: 4,
      grade: 'S',
      stats: { ANL: 65, TEL: 64, KOM: 60, KAR: 60, INT: 68, NET: 58, STA: 62 },
      rec: { w: 8, l: 2 },
      flags: { mainDuelWins: 8 },
    },
    ...overrides,
  };
}

test('isDuelPuncakEligible requires grade >= S, rec.w >= 8, year >= 2, and respects yearly cooldown', () => {
  const okSave = makeBaseSave();
  assert.equal(isDuelPuncakEligible(okSave, { gradeIndex: 3, currentYear: 2 }).eligible, true);

  // Year 1 blocked
  assert.equal(isDuelPuncakEligible(makeBaseSave({ day: 100 }), { gradeIndex: 3 }).reason, 'year_lt_2');

  // Grade A (< S) blocked
  assert.equal(isDuelPuncakEligible(okSave, { gradeIndex: 2, currentYear: 2 }).reason, 'grade_lt_S');

  // rec.w < 8 blocked
  const lowWins = makeBaseSave();
  lowWins.rival.rec.w = 7;
  lowWins.rival.flags.mainDuelWins = 7;
  assert.equal(isDuelPuncakEligible(lowWins, { gradeIndex: 3, currentYear: 2 }).reason, 'wins_lt_8');

  // Cooldown until next year (legacy save support)
  const cooled = makeBaseSave();
  cooled.rival.flags.duelPuncakNextYear = 3;
  assert.equal(isDuelPuncakEligible(cooled, { gradeIndex: 3, currentYear: 2 }).reason, 'yearly_cooldown');
  assert.equal(isDuelPuncakEligible(cooled, { gradeIndex: 3, currentYear: 3 }).eligible, true);

  // Cooldown 144 game days after loss (day 280 -> retry at day 424; day 300 still blocked even in year 3)
  const retrySave = makeBaseSave({ day: 280 });
  const retryDay = setDuelPuncakLossCooldown(retrySave, 280);
  assert.equal(retryDay, 424);
  retrySave.day = 300;
  assert.equal(isDuelPuncakEligible(retrySave, { gradeIndex: 3 }).reason, 'retry_cooldown');
  retrySave.day = 424;
  assert.equal(isDuelPuncakEligible(retrySave, { gradeIndex: 3 }).eligible, true);

  // Bab 6 never re-triggers
  const bab6 = makeBaseSave();
  bab6.rival.bab = 6;
  assert.equal(isDuelPuncakEligible(bab6, { gradeIndex: 4, currentYear: 3 }).reason, 'already_bab6');
});

test('scheduleDuelPuncakInvite spawns 7-day invite and moves Rival to Bab 5, and expires cleanly', () => {
  const save = makeBaseSave({ day: 150 });
  const inv = scheduleDuelPuncakInvite(save, { gradeIndex: 3, currentYear: 2 });
  assert.ok(inv);
  assert.equal(inv.dueDay, 157);
  assert.equal(save.rival.bab, 5);
  assert.equal(save.rival.flags.unread, true);

  // While active, no duplicate invite
  assert.equal(scheduleDuelPuncakInvite(save, { gradeIndex: 3, currentYear: 2 }), null);

  // After 7 days, expires cleanly without money penalty
  save.day = 158;
  const expired = expireDuelPuncakInviteIfNeeded(save);
  assert.equal(expired.id, inv.id);
  assert.equal(save.rival.flags.duelPuncakInvite, null);
});

test('scoreCasePresentationRound evaluates stats & certs and computeDuelPuncakOutcome decides best 2 of 3', () => {
  const save = makeBaseSave();
  const strong = scoreCasePresentationRound({
    caseItem: DUEL_PUNCAK_CASES[0],
    approachKey: 'substansi',
    effStats: { ANL: 92, TEL: 90, KOM: 70, KAR: 68, INT: 80, NET: 65 },
    certs: { ukpC: true, adit: true, ca: true, cpaid: true, acca: true },
    save,
    rng: () => 0.4,
  });
  assert.ok(strong.playerScore >= strong.rivalScore);
  assert.equal(strong.won, true);

  assert.equal(computeDuelPuncakOutcome([{ won: true }, { won: false }, { won: true }]).won, true);
  assert.equal(computeDuelPuncakOutcome([{ won: false }, { won: true }, { won: false }]).won, false);
});

test('computeArkyCapStats calculates exact SS Mythic cap 147 for all 7 stats', () => {
  const res = computeArkyCapStats(99, (r) => 1 + 0.08 * r);
  assert.equal(res.cap, 147);
  assert.deepEqual(res.stats, {
    ANL: 147,
    TEL: 147,
    KOM: 147,
    KAR: 147,
    INT: 147,
    NET: 147,
    STA: 147,
  });
});

test('collectArkyRequiredCerts skips prep/hidden programs and includes exams + licenses', () => {
  const progs = [
    { id: 'brevetAB', cat: 'pajak' },
    { id: 'kukpA', cat: 'prep', prep: 'ukpA' },
    { id: 'secretX', hidden: true },
    { id: 'adit', cat: 'pajak' },
  ];
  const exams = [{ id: 'ukpA' }, { id: 'ukpC' }, { id: 'kuasa' }];
  const certs = collectArkyRequiredCerts(progs, exams);
  assert.ok(certs.includes('brevetAB'));
  assert.ok(certs.includes('adit'));
  assert.ok(certs.includes('ukpC'));
  assert.ok(certs.includes('advokat'));
  assert.ok(certs.includes('izinpp'));
  assert.ok(!certs.includes('kukpA'));
  assert.ok(!certs.includes('secretX'));
});

test('evaluateArkyUnlockProgress counts requirements accurately without exposing unmet strings', () => {
  const reqs = {
    certs: ['brevetAB', 'ukpC'],
    trophies: ['b-court', 'r-rekrut'],
    met: ['kirana', 'ratu'],
    minRep: 800,
  };
  const partialSave = makeBaseSave({
    rep: 500,
    certs: { brevetAB: true },
    tro: { 'b-court': 12 },
    icd: { kirana: { met: true } },
  });
  const p = evaluateArkyUnlockProgress(reqs, partialSave);
  assert.equal(p.unlocked, false);
  assert.equal(p.totalCount, 6);
  assert.equal(p.metCount, 2); // b-court + kirana (certs incomplete, rep < 800)

  const fullSave = makeBaseSave({
    rep: 800,
    certs: { brevetAB: true, ukpC: true },
    tro: { 'b-court': 12, 'r-rekrut': 40 },
    icd: { kirana: { met: true }, ratu: { met: true } },
  });
  const f = evaluateArkyUnlockProgress(reqs, fullSave);
  assert.equal(f.unlocked, true);
  assert.equal(f.metCount, 6);
});

test('computeC3TeamBonus awards +8% Rival Sejati on top specs and +12% Arky universally', () => {
  const hitRival = computeC3TeamBonus({
    partnerIds: ['rival'],
    rivalRecruited: true,
    rivalSpecs: ['pph_badan', 'ppn'],
    taskTopic: 'ppn',
  });
  assert.ok(Math.abs(hitRival.bonus - 0.08) < 1e-9);
  assert.equal(hitRival.rivalActive, true);

  const missRival = computeC3TeamBonus({
    partnerIds: ['rival'],
    rivalRecruited: true,
    rivalSpecs: ['pph_badan', 'ppn'],
    taskTopic: 'pbb_p5l',
  });
  assert.equal(missRival.bonus, 0);

  const both = computeC3TeamBonus({
    partnerIds: ['rival', 'arky'],
    rivalRecruited: true,
    rivalSpecs: ['pph_badan', 'ppn'],
    taskTopic: 'pph_badan',
  });
  assert.ok(Math.abs(both.bonus - 0.2) < 1e-9);
  assert.equal(both.rivalActive, true);
  assert.equal(both.arkyActive, true);
});

test('computeRivalIcStats mirrors player eff stats and pickRivalTopSpecs picks 2 highest topics', () => {
  const save = makeBaseSave();
  const stats = computeRivalIcStats(save, (k) => (k === 'ANL' ? 88 : 70));
  assert.equal(stats.ANL, 88);
  assert.equal(stats.TEL, 70);
  const specs = pickRivalTopSpecs(save);
  assert.deepEqual(specs, ['pph_badan', 'ppn']);
});

test('buildC3SyncSignature remains stable on identical state and invalidates on key changes', () => {
  const save = makeBaseSave({ eq: { pena: 'pena_1' }, inv: [{ u: 'pena_1', id: 'pena_baja' }] });
  const s1 = buildC3SyncSignature(save, ['rival']);
  const s2 = buildC3SyncSignature(save, ['rival']);
  assert.equal(s1, s2);

  save.eq.pena = 'pena_arsitek';
  assert.notEqual(buildC3SyncSignature(save, ['rival']), s1);

  const s3 = buildC3SyncSignature(save, ['rival', 'arky']);
  assert.notEqual(s3, buildC3SyncSignature(save, ['rival']));

  save.certs.adit = true;
  assert.notEqual(buildC3SyncSignature(save, ['rival', 'arky']), s3);

  const s4 = buildC3SyncSignature(save, ['rival', 'arky']);
  save.tro['r-rekrut'] = 200;
  assert.notEqual(buildC3SyncSignature(save, ['rival', 'arky']), s4);

  const s5 = buildC3SyncSignature(save, ['rival', 'arky']);
  save.day += 1;
  assert.notEqual(buildC3SyncSignature(save, ['rival', 'arky']), s5);
});
