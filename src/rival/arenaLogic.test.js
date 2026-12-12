import test from 'node:test';
import assert from 'node:assert/strict';
import { ensureRivalState, growRivalDaily } from './state.js';
import {
  applySimChallengeResult,
  canScheduleMajorClash,
  computeJointExamOutcome,
  computePortfolioYearSummary,
  computeTenderStrategyBonus,
  computeYoungConsultantAward,
  createJointExamGuard,
  ensureC2Flags,
  generateTenderOffer,
  isMootEligible,
  isTenderEligible,
  markMajorClashUsed,
  rollContestedIc,
  scheduleDailyArenaEvents,
  scoreTenderAttempt,
} from './arenaLogic.js';

function makeSave(overrides = {}) {
  return {
    v: 3,
    name: 'Raka',
    g: 'm',
    look: { g: 'm' },
    track: 'own',
    brand: 'Raka & Rekan',
    rank: 4,
    day: 132,
    phase: 'pagi',
    money: 5e8,
    rep: 120,
    xp: 0,
    level: 14,
    kpi: 300,
    kpiYear: 180,
    yrIncome: 450e6,
    stats: { ANL: 35, TEL: 32, KOM: 34, KAR: 36, INT: 30, NET: 38, STA: 28 },
    certs: { brevetAB: true, ukpA: true, ukpB: true, ca: true },
    tasks: [],
    news: [],
    rivals: [{ n: 'Garuda Tax', s: 200, g: 1.3 }],
    flags: {},
    ...overrides,
  };
}

test('computeTenderStrategyBonus rewards matching stats and client preference cleanly', () => {
  const highNet = { KOM: 16, KAR: 18, NET: 44 };
  const specialistClient = { pref: 'spesialis' };
  const resBest = computeTenderStrategyBonus('spesialis', highNet, specialistClient);
  const resMismatch = computeTenderStrategyBonus('agresif', highNet, { pref: 'premium' });

  assert.ok(resBest.delta >= 20, `Expected strong bonus for matching stats/client, got ${resBest.delta}`);
  assert.ok(resMismatch.delta < 0, `Expected negative penalty on mismatch with low KAR, got ${resMismatch.delta}`);
});

test('scoreTenderAttempt awards 3x fee on win and imposes zero money penalty on loss', () => {
  const save = makeSave();
  ensureRivalState(save, { isNewGame: false, rng: () => 0.5 });
  save.rival.bab = 4;
  const offer = generateTenderOffer(save, () => 0.25);
  ensureC2Flags(save).activeTender = offer;

  const winRes = scoreTenderAttempt({
    quizCorrect: 3,
    quizTotal: 3,
    strategyKey: offer.clientProfile.pref,
    stats: save.stats,
    clientProfile: offer.clientProfile,
    save,
    rng: () => 0.85,
  });
  assert.equal(winRes.win, true);
  assert.equal(winRes.rewardFee, offer.baseFee * 3);
  assert.equal(winRes.moneyPenalty, 0);
  assert.equal(winRes.rivalFirmScoreBoost, 0);

  const lossRes = scoreTenderAttempt({
    quizCorrect: 0,
    quizTotal: 3,
    strategyKey: 'agresif',
    stats: { KOM: 8, KAR: 8, NET: 8 },
    clientProfile: { pref: 'premium' },
    save,
    rng: () => 0.05,
  });
  assert.equal(lossRes.win, false);
  assert.equal(lossRes.rewardFee, 0);
  assert.equal(lossRes.moneyPenalty, 0);
  assert.ok(lossRes.rivalFirmScoreBoost >= 12);
});

test('computeYoungConsultantAward combines reputation, certs, annual income, and yearly duel record', () => {
  const save = makeSave({ rep: 220, yrIncome: 900e6 });
  ensureRivalState(save, { isNewGame: false, rng: () => 0.5 });
  save.rival.bab = 4;
  save.rival.rep = 140;
  save.rival.certs = { brevetAB: true, ukpA: true };

  const f = ensureC2Flags(save);
  f.yrDuel = { w: 5, l: 1 };

  const strongWin = computeYoungConsultantAward({
    save,
    rival: save.rival,
    snapshot: { rep: 220, yrIncome: 900e6, yrDuel: { w: 5, l: 1 } },
    rng: () => 0.5,
  });

  assert.equal(strongWin.winner, 'player');
  assert.ok(strongWin.playerScore > strongWin.rivalScore);
  assert.ok(strongWin.playerParts.duels > strongWin.rivalParts.duels);
  assert.ok(strongWin.playerParts.certs > strongWin.rivalParts.certs);

  // Underperforming player with 0 wins loses to strong rival
  save.certs = {};
  save.rep = 20;
  save.rival.rep = 240;
  save.rival.certs = { brevetAB: true, ukpA: true, ukpB: true, ukpC: true, ca: true };
  const loss = computeYoungConsultantAward({
    save,
    rival: save.rival,
    snapshot: { rep: 20, yrIncome: 40e6, yrDuel: { w: 0, l: 6 } },
    rng: () => 0.5,
  });
  assert.equal(loss.winner, 'rival');
  assert.ok(loss.rivalScore > loss.playerScore);
});

test('joint exam, weekly major clash limiter, moot month check, and contested IC work cleanly', () => {
  const save = makeSave({ day: 96 }); // day 96 -> month = floor(96/12)%12 = 8 (Sep / Bulan ke-9)
  ensureRivalState(save, { isNewGame: false, rng: () => 0.5 });
  save.rival.bab = 4;

  assert.equal(isMootEligible(save), true);
  assert.equal(isTenderEligible(save), true);
  assert.equal(isTenderEligible({ ...save, track: 'emp', rank: 2 }), true);
  assert.equal(isTenderEligible({ ...save, track: 'emp', rank: 1 }), false);
  assert.equal(canScheduleMajorClash(save, 16), true);
  markMajorClashUsed(save, 16);
  assert.equal(canScheduleMajorClash(save, 16), false);

  // Joint exam line formatting
  const examRes = computeJointExamOutcome({
    playerScore: 86,
    save,
    certId: 'ukpC',
    rng: () => 0.65,
  });
  assert.equal(examRes.participated, true);
  assert.match(examRes.line, /^Nilaimu 86 · Aruna \d+ — /);

  // Contested IC applies only at Bab >= 3 & Rare+ (rarity >= 2)
  assert.equal(rollContestedIc(save, 1, () => 0.01), false);
  assert.equal(rollContestedIc(save, 2, () => 0.2), true);
  assert.equal(rollContestedIc(save, 2, () => 0.8), false);
});

test('applySimChallengeResult records light duel without incrementing mainDuelWins or rec.w', () => {
  const save = makeSave();
  ensureRivalState(save, { isNewGame: false, rng: () => 0.5 });
  save.rival.rec = { w: 3, l: 1 };
  const f = ensureC2Flags(save);
  f.mainDuelWins = 3;

  const out = applySimChallengeResult(save, {
    playerScore: 90,
    playerCorrect: 9,
    rivalScore: 70,
    rivalCorrect: 7,
    total: 10,
    win: true,
  });

  assert.equal(out.xpGain, 28);
  assert.equal(out.simWins, 1);
  assert.equal(out.mainDuelWins, 3);
  assert.equal(save.rival.rec.w, 3);
  assert.equal(save.rival.flags.recentClashes[0].isLight, true);
});

test('computePortfolioYearSummary accurately calculates returns and rival comparison', () => {
  const save = makeSave();
  ensureRivalState(save, { isNewGame: false, rng: () => 0.5 });
  const summary = computePortfolioYearSummary({
    portfolioValue: 130e6,
    prevPortfolioValue: 100e6,
    netCashInvested: 0,
    realizedYield: 5e6,
    save,
    rng: () => 0.5,
  });

  assert.equal(summary.hasPortfolio, true);
  assert.equal(summary.playerReturnPct, 35);
  assert.equal(summary.playerGainRp, 35e6);
  assert.equal(summary.winner, 'player');
});

test('scheduleDailyArenaEvents enforces 1 major clash per week and C1 save migrates to Bab 4', () => {
  // Legacy C1 save without C2 flags
  const legacyC1 = makeSave({
    day: 120,
    rival: {
      id: 'aruna',
      bab: 3,
      lv: 12,
      grade: 'A',
      rank: 3,
      stats: { ANL: 30, TEL: 30, KOM: 30, KAR: 30, INT: 30, NET: 30, STA: 30 },
      certs: { brevetAB: true, ukpA: true },
      rep: 100,
      firm: 'Fajar Aruna & Rekan',
      rec: { w: 4, l: 2 },
      log: [],
      msgs: [],
      flags: { bab1Done: true, bab3Done: true, bab3Day: 118, lastGrowDay: 119 },
    },
  });

  ensureRivalState(legacyC1, { isNewGame: false, rng: () => 0.5 });
  assert.equal(legacyC1.rival.flags.mainDuelWins, 4);
  assert.deepEqual(legacyC1.rival.flags.yrDuel, { w: 0, l: 0 });

  // Daily growth promotes Bab 3 -> Bab 4 cleanly
  const grow = growRivalDaily(legacyC1, { rng: () => 0.5 });
  assert.equal(grow.bab4Unlocked, true);
  assert.equal(legacyC1.rival.bab, 4);

  // Month 9 (day 240 -> floor(240/12)%12 = 8): Moot spawns once, blocking Tender in same week
  legacyC1.day = 240;
  const mootEv = scheduleDailyArenaEvents(legacyC1, () => 0.5);
  assert.equal(mootEv.spawned, 'moot');
  assert.equal(legacyC1.rival.flags.mootPending.year, 2);

  // Even after closing moot early, weekly major clash limiter prevents Tender in the same week
  legacyC1.rival.flags.mootPending.done = true;
  const blockedTender = scheduleDailyArenaEvents(legacyC1, () => 0.5);
  assert.equal(blockedTender.spawned, null);

  // Subsequent week spawns Tender
  legacyC1.day = 246;
  const tenderEv = scheduleDailyArenaEvents(legacyC1, () => 0.5);
  assert.equal(tenderEv.spawned, 'tender');
  assert.ok(tenderEv.item.winFee === tenderEv.item.baseFee * 3);
});

test('rejected exam (insufficient fee) or mismatched quiz title never triggers Joint Exam', () => {
  const guard = createJointExamGuard();

  // Case 1: Exam fails early (e.g., S.money < fee), clears synchronously before another quiz runs
  guard.setPending({ certId: 'ukpA', certName: 'UKP A', expectedTitle: 'UKP A' });
  assert.equal(guard.clearIfNotStarted(), true);
  assert.equal(guard.consume('Duel Mingguan · Aruna'), null);
  assert.equal(guard.consume('UKP A'), null);

  // Case 2: Exam started dialog, then an unrelated quiz runs first -> mismatch returns null AND clears pending
  guard.setPending({ certId: 'ca', certName: 'CA Indonesia', expectedTitle: 'Ujian sertifikasi CA Indonesia' });
  guard.markStarted();
  assert.equal(guard.clearIfNotStarted(), false);
  assert.equal(guard.consume('Duel Mingguan · Aruna'), null);
  assert.equal(guard.peek(), null);

  // Case 3: Exact title match consumes cleanly
  guard.setPending({ certId: 'ukpB', certName: 'UKP B', expectedTitle: 'UKP B' });
  guard.markStarted();
  const matched = guard.consume('UKP B');
  assert.equal(matched?.certId, 'ukpB');
  assert.equal(guard.peek(), null);
});
