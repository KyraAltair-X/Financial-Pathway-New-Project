import {
  countCerts,
  getRivalProfile,
  rivalDuelScore,
  rivalPower,
} from './state.js';

export const TENDER_STRATEGIES = [
  {
    key: 'agresif',
    label: 'Harga Agresif',
    stat: 'KAR',
    desc: 'Menawarkan struktur fee kompetitif & jaminan SLA respons cepat.',
  },
  {
    key: 'premium',
    label: 'Layanan Premium',
    stat: 'KOM',
    desc: 'Menekankan pendampingan menyeluruh, review berjenjang, dan pelaporan eksekutif.',
  },
  {
    key: 'spesialis',
    label: 'Tim Spesialis',
    stat: 'NET',
    desc: 'Menurunkan konsultan spesialis topik beserta jejaring ahli terkait.',
  },
];

const CLIENT_PROFILES = [
  { key: 'cost', label: 'Sensitif biaya & efisiensi', pref: 'agresif' },
  { key: 'quality', label: 'Mengutamakan tata kelola & kualitas', pref: 'premium' },
  { key: 'specialist', label: 'Kasus teknis & lintas aspek kompleks', pref: 'spesialis' },
];

const TENDER_TOPICS = [
  { topic: 'pph_badan', label: 'Restrukturisasi & PPh Badan', baseFee: 24e6 },
  { topic: 'ppn', label: 'Rekonsiliasi PPN & Faktur Masukan', baseFee: 20e6 },
  { topic: 'pph_badan_intl', label: 'Transfer Pricing & Transaksi Afiliasi', baseFee: 36e6 },
  { topic: 'kup_pp', label: 'Persiapan Pemeriksaan & KUP', baseFee: 22e6 },
  { topic: 'pajak_intl', label: 'Transaksi Lintas Batas & P3B', baseFee: 32e6 },
  { topic: 'akuntansi', label: 'Rekonsiliasi Fiskal & Pajak Tangguhan', baseFee: 21e6 },
];

const TENDER_CLIENTS = [
  'PT Cakra Niaga Nusantara',
  'PT Surya Energi Mandiri',
  'PT Mandala Logistik Indonesia',
  'PT Prima Manufaktur Jaya',
  'PT Bintang Medika Sentosa',
  'PT Samudra Agro Persada',
  'PT Artha Digital Kapital',
  'PT Kencana Konstruksi Utama',
];

export function getWeekIndex(day) {
  return Math.floor(Math.max(0, Number(day) || 0) / 6);
}

export function getGameMonthIndex(day) {
  return Math.floor(Math.max(0, Number(day) || 0) / 12) % 12;
}

export function getGameYear(day) {
  return Math.floor(Math.max(0, Number(day) || 0) / 144) + 1;
}

export function ensureC2Flags(save) {
  if (!save || typeof save !== 'object' || !save.rival) return null;
  const r = save.rival;
  r.flags = r.flags && typeof r.flags === 'object' ? r.flags : {};
  const f = r.flags;

  if (typeof f.lastMajorClashWeek !== 'number') f.lastMajorClashWeek = -1;
  if (typeof f.lastTenderWeek !== 'number') f.lastTenderWeek = -99;
  if (!f.activeTender || typeof f.activeTender !== 'object') f.activeTender = null;
  if (typeof f.lastMootYear !== 'number') f.lastMootYear = -1;
  if (typeof f.mootInviteYear !== 'number') f.mootInviteYear = -1;
  if (!f.mootPending || typeof f.mootPending !== 'object') f.mootPending = null;
  if (!f.contests || typeof f.contests !== 'object') f.contests = {};
  if (!f.yrDuel || typeof f.yrDuel !== 'object') {
    f.yrDuel = { w: 0, l: 0 };
  } else {
    f.yrDuel.w = Number(f.yrDuel.w) || 0;
    f.yrDuel.l = Number(f.yrDuel.l) || 0;
  }
  if (typeof f.mainDuelWins !== 'number') {
    f.mainDuelWins = Number(r.rec?.w) || 0;
  }
  if (typeof f.simWins !== 'number') f.simWins = 0;
  if (typeof f.simLosses !== 'number') f.simLosses = 0;
  if (typeof f.tenderWins !== 'number') f.tenderWins = 0;
  if (typeof f.tenderLosses !== 'number') f.tenderLosses = 0;
  if (typeof f.mootWins !== 'number') f.mootWins = 0;
  if (typeof f.yrAwardWins !== 'number') f.yrAwardWins = 0;
  if (typeof f.bab4Done !== 'boolean') f.bab4Done = r.bab >= 4;
  if (f.portfolioBase == null || typeof f.portfolioBase !== 'object') {
    f.portfolioBase = null;
  }
  return f;
}

export function canScheduleMajorClash(save, weekIdx = getWeekIndex(save?.day)) {
  const f = ensureC2Flags(save);
  if (!f) return false;
  return f.lastMajorClashWeek !== weekIdx;
}

export function markMajorClashUsed(save, weekIdx = getWeekIndex(save?.day)) {
  const f = ensureC2Flags(save);
  if (!f) return;
  f.lastMajorClashWeek = weekIdx;
}

export function isTenderEligible(save) {
  if (!save || !save.rival) return false;
  if ((Number(save.rival.bab) || 1) < 4) return false;
  return save.track === 'own' || (Number(save.rank) || 0) >= 2;
}

export function generateTenderOffer(save, rng = Math.random) {
  const day = Math.max(0, Number(save?.day) || 0);
  const weekIdx = getWeekIndex(day);
  const idxClient = Math.floor(Math.max(0, Math.min(0.9999, rng())) * TENDER_CLIENTS.length);
  const idxTopic = Math.floor(Math.max(0, Math.min(0.9999, rng())) * TENDER_TOPICS.length);
  const idxPref = Math.floor(Math.max(0, Math.min(0.9999, rng())) * CLIENT_PROFILES.length);

  const tpl = TENDER_TOPICS[idxTopic];
  const prof = CLIENT_PROFILES[idxPref];
  const clientName = TENDER_CLIENTS[idxClient];
  const grade = (Number(save?.rank) || 0) >= 6 || save?.certs?.ukpC ? 'S' : save?.certs?.ukpB ? 'A' : 'B';
  const gradeScale = { C: 0.7, B: 1, A: 1.45, S: 2.1, SS: 2.8 }[grade] || 1;
  const baseFee = Math.round((tpl.baseFee * gradeScale) / 1e5) * 1e5;

  return {
    id: `tnd_${day}_${Math.round(rng() * 9999)}`,
    clientName,
    topic: tpl.topic,
    topicLabel: tpl.label,
    grade,
    baseFee,
    winFee: baseFee * 3,
    clientProfile: prof,
    createdDay: day,
    dueDay: day + 3,
    weekIdx,
    completed: false,
  };
}

export function scheduleDailyArenaEvents(save, rng = Math.random) {
  if (!save || typeof save !== 'object' || !save.rival) return { spawned: null };
  const f = ensureC2Flags(save);
  const day = Math.max(0, Number(save.day) || 0);
  const weekIdx = getWeekIndex(day);
  const year = getGameYear(day);
  const hasOpenTender = Boolean(f.activeTender && !f.activeTender.completed && day <= f.activeTender.dueDay);
  const hasOpenMoot = Boolean(f.mootPending && !f.mootPending.done && day <= f.mootPending.dueDay);

  if (
    isMootEligible(save) &&
    f.mootInviteYear !== year &&
    f.lastMootYear !== year &&
    !hasOpenMoot &&
    !hasOpenTender &&
    canScheduleMajorClash(save, weekIdx)
  ) {
    f.mootInviteYear = year;
    f.mootPending = {
      id: `moot_y${year}`,
      year,
      createdDay: day,
      dueDay: day + 11,
      weekIdx,
      done: false,
    };
    markMajorClashUsed(save, weekIdx);
    return { spawned: 'moot', item: f.mootPending };
  }

  if (
    isTenderEligible(save) &&
    !hasOpenTender &&
    !hasOpenMoot &&
    weekIdx - f.lastTenderWeek >= 3 &&
    canScheduleMajorClash(save, weekIdx)
  ) {
    const offer = generateTenderOffer(save, rng);
    f.activeTender = offer;
    f.lastTenderWeek = weekIdx;
    markMajorClashUsed(save, weekIdx);
    return { spawned: 'tender', item: offer };
  }

  return { spawned: null };
}

export function computeTenderStrategyBonus(strategyKey, stats = {}, clientProfile = {}) {
  const strat = TENDER_STRATEGIES.find((s) => s.key === strategyKey) || TENDER_STRATEGIES[0];
  const kom = Math.max(0, Number(stats.KOM) || 0);
  const net = Math.max(0, Number(stats.NET) || 0);
  const kar = Math.max(0, Number(stats.KAR) || 0);
  const pref = clientProfile?.pref || '';

  let statDelta = 0;
  let fitDelta = 0;
  let reason = '';

  if (strat.key === 'agresif') {
    statDelta = Math.round((kar - 18) * 0.45 + (kom - 18) * 0.15);
    fitDelta = pref === 'agresif' ? 14 : pref === 'premium' ? -6 : 2;
    reason = `Harga Agresif mengandalkan KAR (${Math.round(kar)})${pref === 'agresif' ? ' & cocok dengan preferensi efisiensi klien' : pref === 'premium' ? ', namun klien menginginkan jaminan kualitas premium' : ''}.`;
  } else if (strat.key === 'premium') {
    statDelta = Math.round((kom - 18) * 0.48 + (kar - 18) * 0.12);
    fitDelta = pref === 'premium' ? 16 : pref === 'agresif' ? -5 : 4;
    reason = `Layanan Premium mengandalkan KOM (${Math.round(kom)})${pref === 'premium' ? ' & sangat sesuai kebutuhan tata kelola klien' : pref === 'agresif' ? ', namun klien menilai proposal terlalu mahal' : ''}.`;
  } else {
    statDelta = Math.round((net - 18) * 0.48 + (kom - 18) * 0.12);
    fitDelta = pref === 'spesialis' ? 15 : 4;
    reason = `Tim Spesialis mengandalkan NET (${Math.round(net)})${pref === 'spesialis' ? ' & langsung menjawab kerumitan teknis klien' : ''}.`;
  }

  const delta = Math.max(-12, Math.min(35, statDelta + fitDelta));
  return {
    strategy: strat.key,
    label: strat.label,
    delta,
    statDelta,
    fitDelta,
    reason,
  };
}

export function scoreTenderAttempt({
  quizCorrect = 0,
  quizTotal = 3,
  strategyKey = 'premium',
  stats = {},
  clientProfile = {},
  save,
  rng = Math.random,
} = {}) {
  const totalQ = Math.max(1, Number(quizTotal) || 3);
  const correct = Math.max(0, Math.min(totalQ, Number(quizCorrect) || 0));
  const playerQuizPts = Math.round((correct / totalQ) * 75);
  const strategyResult = computeTenderStrategyBonus(strategyKey, stats, clientProfile);
  const playerTotal = Math.max(0, playerQuizPts + strategyResult.delta);

  // Rival score uses rivalDuelScore + Rival's own strategy choice
  const rivalDuel = rivalDuelScore(save, totalQ, rng);
  const rivalQuizPts = Math.round((rivalDuel.score / totalQ) * 75);
  const rivalStats = save?.rival?.stats || { KOM: 20, NET: 18, KAR: 20 };
  const rivalStratKey = clientProfile?.pref || TENDER_STRATEGIES[Math.floor(rng() * TENDER_STRATEGIES.length)].key;
  const rivalStratBonus = computeTenderStrategyBonus(rivalStratKey, rivalStats, clientProfile);
  const rivalTotal = Math.max(10, rivalQuizPts + Math.round(rivalStratBonus.delta * 0.85));

  const win = playerTotal >= rivalTotal;
  const baseFee = Number(save?.rival?.flags?.activeTender?.baseFee) || 24e6;
  const winFee = baseFee * 3;
  const firmScoreBoost = win ? 0 : Math.max(12, Math.round(12 + baseFee / 6e6));

  return {
    win,
    playerCorrect: correct,
    rivalCorrect: rivalDuel.score,
    quizTotal: totalQ,
    playerQuizPts,
    rivalQuizPts,
    strategy: strategyResult,
    rivalStrategy: rivalStratBonus.label,
    playerTotal,
    rivalTotal,
    rewardFee: win ? winFee : 0,
    rewardRep: win ? 6 : 0,
    rivalFirmScoreBoost: firmScoreBoost,
    moneyPenalty: 0,
  };
}

export function computeJointExamOutcome({
  playerScore = 0,
  save,
  certId = '',
  rng = Math.random,
} = {}) {
  const pScore = Math.max(0, Math.min(100, Math.round(Number(playerScore) || 0)));
  const r = save?.rival;
  const profile = getRivalProfile(r?.id || 'aruna');
  const alreadyOwned = Boolean(r?.certs && certId && r.certs[certId]);

  if (!r || (Number(r.bab) || 1) < 2 || alreadyOwned) {
    return {
      participated: false,
      rivalName: profile.name,
      rivalScore: null,
      playerScore: pScore,
      playerRank: 1,
      rivalPassed: false,
      line: '',
    };
  }

  // Simulate 10-question performance using rivalDuelScore and scale cleanly to 0..100
  const duel10 = rivalDuelScore(save, 10, rng);
  const jitter = Math.round((rng() - 0.5) * 6);
  const rawScore = Math.round(duel10.score * 10 + jitter);
  const rivalScore = Math.max(42, Math.min(98, rawScore));

  const rivalPassed = rivalScore >= 60;
  const playerRank = pScore >= rivalScore ? 1 : 2;
  const tie = pScore === rivalScore;
  const rankText = tie
    ? 'imbang di peringkat 1 angkatan'
    : playerRank === 1
      ? 'kamu peringkat 1 angkatan'
      : 'kamu peringkat 2 angkatan';

  return {
    participated: true,
    rivalName: profile.name,
    rivalScore,
    playerScore: pScore,
    playerRank,
    tie,
    win: pScore >= rivalScore,
    rivalPassed,
    line: `Nilaimu ${pScore} · ${profile.name} ${rivalScore} — ${rankText}`,
  };
}

export function createJointExamGuard() {
  let pending = null;
  return {
    setPending(meta) {
      if (!meta || typeof meta !== 'object' || !meta.expectedTitle) {
        pending = null;
        return null;
      }
      pending = {
        certId: meta.certId || '',
        certName: meta.certName || '',
        expectedTitle: String(meta.expectedTitle),
        started: false,
      };
      return pending;
    },
    markStarted() {
      if (pending) pending.started = true;
    },
    clearIfNotStarted() {
      if (pending && !pending.started) {
        pending = null;
        return true;
      }
      return false;
    },
    clear() {
      pending = null;
    },
    peek() {
      return pending ? { ...pending } : null;
    },
    consume(quizTitle) {
      if (!pending) return null;
      const meta = pending;
      pending = null;
      const expected = String(meta.expectedTitle || '');
      const actual = String(quizTitle || '');
      if (!expected || actual !== expected) return null;
      return meta;
    },
  };
}

export function isMootEligible(save) {
  if (!save || !save.rival) return false;
  if ((Number(save.rival.bab) || 1) < 3) return false;
  return getGameMonthIndex(save.day) === 8;
}

export function rollContestedIc(save, icRarity = 0, rng = Math.random, force = false) {
  if (!save || !save.rival) return false;
  if ((Number(save.rival.bab) || 1) < 3) return false;
  if ((Number(icRarity) || 0) < 2) return false;
  if (force) return true;
  return rng() < 0.35;
}

export function computePortfolioYearSummary({
  portfolioValue = 0,
  prevPortfolioValue = 0,
  netCashInvested = 0,
  realizedYield = 0,
  save,
  rng = Math.random,
} = {}) {
  const curVal = Math.max(0, Number(portfolioValue) || 0);
  const prevVal = Math.max(0, Number(prevPortfolioValue) || 0);
  const netNew = Number(netCashInvested) || 0;
  const interest = Math.max(0, Number(realizedYield) || 0);

  const denominator = Math.max(0, prevVal + Math.max(0, netNew));
  const hasPortfolio = denominator > 0 || curVal > 0 || interest > 0;
  const playerGainRp = curVal - prevVal - netNew + interest;
  const playerReturnPct = denominator > 0
    ? Math.round((playerGainRp / denominator) * 1000) / 10
    : curVal > 0
      ? Math.round(((curVal + interest) / curVal - 1) * 1000) / 10
      : 0;

  const pwr = rivalPower(save);
  const marketBase = 7.5 + rng() * 5.5;
  const powerShift = (pwr.deltaPct / 100) * 18;
  const rivalReturnPct = Math.round(Math.max(1.5, Math.min(24, marketBase + powerShift)) * 10) / 10;

  return {
    hasPortfolio,
    playerReturnPct,
    rivalReturnPct,
    playerGainRp: Math.round(playerGainRp),
    winner: playerReturnPct >= rivalReturnPct ? 'player' : 'rival',
  };
}

export function computeYoungConsultantAward({
  save,
  rival,
  snapshot = {},
  rng = Math.random,
} = {}) {
  const pRep = Math.max(0, Number(snapshot.rep ?? save?._p?.rep ?? save?.rep) || 0);
  const rRep = Math.max(0, Number(rival?.rep) || 0);

  const pCerts = countCerts(save?.certs);
  const rCerts = countCerts(rival?.certs);

  const pIncomeRaw =
    save?.track === 'own'
      ? Math.max(0, Number(snapshot.yrIncome ?? save?.yrIncome) || 0)
      : Math.max(0, Number(snapshot.annualSalary) || 0) +
        Math.max(0, Number(snapshot.kpiYear ?? save?.kpiYear) || 0) * 3e5;

  const rIncomeRaw =
    (rival?.bab >= 3 ? 280e6 : 120e6) +
    (Number(rival?.lv) || 1) * 18e6 +
    (Number(rival?.rank) || 0) * 45e6 +
    rCerts * 22e6 * (0.92 + rng() * 0.16);

  const yrDuel = snapshot.yrDuel || rival?.flags?.yrDuel || { w: 0, l: 0 };
  const pDuelW = Math.max(0, Number(yrDuel.w) || 0);
  const pDuelL = Math.max(0, Number(yrDuel.l) || 0);

  const playerParts = {
    rep: Math.round(pRep * 0.75),
    certs: pCerts * 12,
    income: Math.round(pIncomeRaw / 1.5e7),
    duels: Math.max(0, pDuelW * 14 - pDuelL * 3),
  };

  const rivalParts = {
    rep: Math.round(rRep * 0.75),
    certs: rCerts * 12,
    income: Math.round(rIncomeRaw / 1.5e7),
    duels: Math.max(0, pDuelL * 14 - pDuelW * 3),
  };

  const playerScore = playerParts.rep + playerParts.certs + playerParts.income + playerParts.duels;
  const rivalScore = rivalParts.rep + rivalParts.certs + rivalParts.income + rivalParts.duels;

  return {
    playerScore,
    rivalScore,
    playerParts,
    rivalParts,
    playerIncome: Math.round(pIncomeRaw),
    rivalIncome: Math.round(rIncomeRaw),
    yrDuel: { w: pDuelW, l: pDuelL },
    winner: playerScore >= rivalScore ? 'player' : 'rival',
    tie: playerScore === rivalScore,
  };
}

export function applySimChallengeResult(
  save,
  { playerScore = 0, playerCorrect = 0, rivalScore = 0, rivalCorrect = 0, total = 10, win = false } = {}
) {
  if (!save || !save.rival) return null;
  const f = ensureC2Flags(save);
  const r = save.rival;
  const xpGain = win ? 28 : 12;

  // Light duel: stored separately so mainDuelWins / rec.w for Bab 5 gate is untouched
  if (win) f.simWins += 1;
  else f.simLosses += 1;

  f.recentClashes = Array.isArray(f.recentClashes) ? f.recentClashes : [];
  f.recentClashes.unshift({
    day: Number(save.day) || 0,
    title: 'Simulasi: Tantangan Rival (Ringan)',
    playerScore: playerCorrect,
    rivalScore: rivalCorrect,
    playerPct: playerScore,
    rivalPct: rivalScore,
    total,
    win,
    isLight: true,
  });
  if (f.recentClashes.length > 14) f.recentClashes.length = 14;

  return {
    xpGain,
    simWins: f.simWins,
    simLosses: f.simLosses,
    mainDuelWins: f.mainDuelWins,
    recW: Number(r.rec?.w) || 0,
  };
}
