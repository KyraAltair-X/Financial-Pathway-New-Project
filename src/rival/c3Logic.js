import { getGameYear } from './arenaLogic.js';
import { RIVAL_STATS, gradeFromCerts, rivalDuelScore, rivalPower } from './state.js';

export const DUEL_PUNCAK_CASES = [
  {
    id: 'dp_case_1',
    title: 'Restrukturisasi Grup Lintas Batas & Sengketa Dual Listing',
    client: 'PT Nusantara Energi Global Tbk',
    valueLabel: 'Sengketa Rp180 Miliar · PPh Badan, Transfer Pricing & PPN',
    summary:
      'Grup energi melakukan reorganisasi kepemilikan lewat entitas antara di luar negeri menjelang IPO ganda. Fiskus menilai skema tidak punya substansi ekonomi dan menetapkan koreksi Pasal 18 UU PPh serta PPN jasa luar negeri.',
    approaches: [
      {
        key: 'substansi',
        label: 'Analisis Ekonomi & Substance-over-Form',
        desc: 'Tekankan bukti operasi nyata, studi kesebandingan TNMM, dan aliran manfaat ekonomi di balik restrukturisasi.',
        stats: ['ANL', 'TEL'],
        certs: ['ukpC', 'adit', 'ca', 'cpaid', 'cfa3', 'acca', 's3', 'phd'],
        baseBonus: 8,
      },
      {
        key: 'normatif',
        label: 'Pembelaan Yuridis & Tata Cara Formal',
        desc: 'Bedah dasar hukum pengujian PPT P3B, beban pembuktian terbalik fiskus, serta cacat prosedural SP2 hingga PAHP.',
        stats: ['INT', 'TEL'],
        certs: ['kuasa', 'advokat', 'sh', 'llm', 'jd', 'ukpC'],
        baseBonus: 7,
      },
      {
        key: 'diplomasi',
        label: 'Strategi Penyelesaian Terintegrasi & MAP/APA',
        desc: 'Kombinasikan pengurangan risiko ganda via kerangka MAP dan tata kelola pengungkapan bagi dewan direksi.',
        stats: ['KOM', 'KAR', 'NET'],
        certs: ['asosiasi', 'cpma', 'cgma', 'speak', 'nego', 'lead', 'mba'],
        baseBonus: 6,
      },
    ],
  },
];

const GRADE_TO_INDEX = { C: 0, B: 1, A: 2, S: 3, SS: 4 };

export function resolvePlayerGradeIndex(save, explicitGradeIndex) {
  if (typeof explicitGradeIndex === 'number' && !Number.isNaN(explicitGradeIndex)) {
    return explicitGradeIndex;
  }
  const g = gradeFromCerts(save?.certs || {});
  return GRADE_TO_INDEX[g] ?? 0;
}

export function isDuelPuncakEligible(save, { gradeIndex, currentYear } = {}) {
  if (!save || typeof save !== 'object' || !save.rival) {
    return { eligible: false, reason: 'no_rival' };
  }
  const r = save.rival;
  const f = (r.flags && typeof r.flags === 'object') ? r.flags : {};
  const bab = Number(r.bab) || 1;
  if (bab >= 6) {
    return { eligible: false, reason: 'already_bab6' };
  }

  const yr = Number.isFinite(currentYear) ? currentYear : getGameYear(save.day);
  if (yr < 2) {
    return { eligible: false, reason: 'year_lt_2' };
  }

  const gIdx = resolvePlayerGradeIndex(save, gradeIndex);
  if (gIdx < 3) {
    return { eligible: false, reason: 'grade_lt_S' };
  }

  const wins = Math.max(Number(r.rec?.w) || 0, Number(f.mainDuelWins) || 0);
  if (wins < 8) {
    return { eligible: false, reason: 'wins_lt_8' };
  }

  const day = Math.max(0, Number(save.day) || 0);
  const retryDay = Number(f.duelPuncakRetryDay) || 0;
  if (retryDay > day) {
    return { eligible: false, reason: 'retry_cooldown', retryDay };
  }

  const nextYear = Number(f.duelPuncakNextYear) || 0;
  if (nextYear > yr) {
    return { eligible: false, reason: 'yearly_cooldown', nextYear };
  }

  const cooldownDay = Number(f.duelPuncakInviteCooldownDay) || 0;
  if (cooldownDay > day) {
    return { eligible: false, reason: 'invite_cooldown', cooldownDay };
  }

  const active = f.duelPuncakInvite;
  if (active && !active.done && day <= (Number(active.dueDay) || 0)) {
    return { eligible: false, reason: 'already_invited', invite: active };
  }

  return { eligible: true, year: yr, wins, gradeIndex: gIdx };
}

export function setDuelPuncakLossCooldown(save, lossDay = Number(save?.day) || 0) {
  if (!save || typeof save !== 'object' || !save.rival) return 0;
  save.rival.flags = save.rival.flags && typeof save.rival.flags === 'object' ? save.rival.flags : {};
  const retryDay = Math.max(0, Math.floor(Number(lossDay) || 0)) + 144;
  save.rival.flags.duelPuncakRetryDay = retryDay;
  return retryDay;
}

export function expireDuelPuncakInviteIfNeeded(save) {
  if (!save?.rival?.flags?.duelPuncakInvite) return null;
  const inv = save.rival.flags.duelPuncakInvite;
  const day = Math.max(0, Number(save.day) || 0);
  if (!inv.done && day > (Number(inv.dueDay) || 0)) {
    save.rival.flags.duelPuncakInvite = null;
    save.rival.flags.duelPuncakInviteCooldownDay = day + 18;
    return inv;
  }
  return null;
}

export function scheduleDuelPuncakInvite(save, opts = {}) {
  expireDuelPuncakInviteIfNeeded(save);
  const check = isDuelPuncakEligible(save, opts);
  if (!check.eligible) return null;

  const day = Math.max(0, Number(save.day) || 0);
  const r = save.rival;
  r.flags = r.flags && typeof r.flags === 'object' ? r.flags : {};
  const invite = {
    id: `dp_y${check.year}_${day}`,
    title: 'Final Konsultan Pajak Terbaik Nusantara',
    year: check.year,
    createdDay: day,
    dueDay: day + 7,
    done: false,
  };
  r.flags.duelPuncakInvite = invite;
  if (r.bab < 5) {
    r.bab = 5;
  }
  r.flags.unread = true;
  r.nextClash = 'Final Terbaik Nusantara (tenggat 7 hari)';
  return invite;
}

export function scoreCasePresentationRound({
  caseItem = DUEL_PUNCAK_CASES[0],
  approachKey = 'substansi',
  effStats = {},
  certs = {},
  save = null,
  rng = Math.random,
} = {}) {
  const approach =
    caseItem.approaches.find((a) => a.key === approachKey) || caseItem.approaches[0];

  const statSum = approach.stats.reduce((acc, k) => acc + Math.max(0, Number(effStats[k]) || 0), 0);
  const statAvg = approach.stats.length ? statSum / approach.stats.length : 50;
  const statScore = Math.min(48, Math.round(statAvg * 0.48));

  const certHits = approach.certs.filter((c) => Boolean(certs[c])).length;
  const totalCerts = Object.keys(certs || {}).filter((k) => certs[k]).length;
  const certScore = Math.min(34, certHits * 6 + Math.min(10, Math.floor(totalCerts / 3) * 2));

  const rep = Math.max(0, Number(save?._p?.rep ?? save?.rep) || 0);
  const repScore = Math.min(10, Math.floor(rep / 60));

  const playerScore = Math.max(35, Math.min(99, Math.round(approach.baseBonus + statScore + certScore + repScore)));

  const duelRoll = save ? rivalDuelScore(save, 10, rng) : { score: 7 };
  const pwr = save ? rivalPower(save) : { ratio: 1 };
  const ratioAdj = Math.round(((pwr.ratio || 1) - 1) * 20);
  const rivalRaw = 64 + (duelRoll.score || 7) * 2.2 + ratioAdj + (rng() * 6 - 3);
  const rivalScore = Math.max(58, Math.min(95, Math.round(rivalRaw)));

  const won = playerScore >= rivalScore;
  return {
    approach,
    playerScore,
    rivalScore,
    won,
    breakdown: {
      statAvg: Math.round(statAvg),
      certHits,
      totalCerts,
    },
  };
}

export function computeDuelPuncakOutcome(roundResults = []) {
  const rounds = Array.isArray(roundResults) ? roundResults.slice(0, 3) : [];
  const playerWins = rounds.filter((r) => Boolean(r && r.won)).length;
  const rivalWins = rounds.length - playerWins;
  return {
    won: playerWins >= 2,
    playerWins,
    rivalWins,
    rounds,
  };
}

export function computeArkyCapStats(scapSS = 99, rarStatFn = (r) => 1 + 0.08 * r) {
  const cap = Math.round(Number(scapSS || 99) * rarStatFn(6));
  const stats = {};
  RIVAL_STATS.forEach((k) => {
    stats[k] = cap;
  });
  return { cap, stats };
}

export function computeRivalIcStats(save, effFn) {
  const out = {};
  RIVAL_STATS.forEach((k) => {
    const pVal = typeof effFn === 'function' ? Number(effFn(k)) : Number(save?.stats?.[k]);
    const rVal = Number(save?.rival?.stats?.[k]);
    const chosen = Number.isFinite(pVal) && pVal > 0 ? Math.round(pVal) : Number.isFinite(rVal) ? Math.round(rVal) : 50;
    out[k] = Math.max(20, chosen);
  });
  return out;
}

const DEFAULT_RIVAL_SPECS = {
  aruna: ['pph_badan', 'ppn'],
  satya: ['kup_pp', 'pajak_intl'],
};

export function pickRivalTopSpecs(save, validTopics = ['kup_pp', 'pph_op', 'pph_potput', 'ppn', 'pph_badan', 'pph_badan_intl', 'pbb_p5l', 'pajak_intl', 'adv_global', 'akuntansi', 'bisnis', 'etika']) {
  const id = save?.rival?.id === 'satya' ? 'satya' : 'aruna';
  const km = save?.km || {};
  const ranked = Object.entries(km)
    .filter(([k]) => validTopics.includes(k))
    .sort((a, b) => (Number(b[1]) || 0) - (Number(a[1]) || 0))
    .map(([k]) => k);

  if (ranked.length >= 2 && (Number(km[ranked[0]]) || 0) > 0) {
    return ranked.slice(0, 2);
  }
  return DEFAULT_RIVAL_SPECS[id].slice();
}

export function collectArkyRequiredCerts(programs = [], exams = []) {
  const set = new Set();
  (programs || []).forEach((p) => {
    if (!p || !p.id) return;
    if (p.hidden || p.cat === 'prep' || p.prep) return;
    set.add(p.id);
  });
  (exams || []).forEach((e) => {
    if (e && e.id) set.add(e.id);
  });
  set.add('advokat');
  set.add('izinpp');
  return [...set];
}

export function evaluateArkyUnlockProgress(reqs = {}, save = null, { metIcs = {} } = {}) {
  const certs = reqs.certs || [];
  const trophies = reqs.trophies || [];
  const metIds = reqs.met || [];
  const minRep = Number(reqs.minRep ?? 800);

  const items = [];
  if (certs.length) {
    const owned = certs.filter((id) => Boolean(save?.certs?.[id])).length;
    items.push({ key: 'all_certs', ok: owned >= certs.length, detail: `${owned}/${certs.length}` });
  }
  trophies.forEach((troId) => {
    items.push({ key: `tro:${troId}`, ok: Boolean(save?.tro?.[troId]) });
  });
  metIds.forEach((icId) => {
    const isMet = Boolean((save?.icd?.[icId]?.met) || metIcs[icId]);
    items.push({ key: `met:${icId}`, ok: isMet });
  });
  const rep = Math.round(Number(save?._p?.rep ?? save?.rep) || 0);
  items.push({ key: `rep:${minRep}`, ok: rep >= minRep });

  const metCount = items.filter((i) => i.ok).length;
  const totalCount = items.length;
  return {
    unlocked: totalCount > 0 && metCount === totalCount,
    metCount,
    totalCount,
    items,
  };
}

export function computeC3TeamBonus({ partnerIds = [], rivalRecruited = false, rivalSpecs = [], taskTopic = null } = {}) {
  const ids = Array.isArray(partnerIds) ? partnerIds : [];
  let bonus = 0;
  let rivalActive = false;
  let arkyActive = false;

  if ((rivalRecruited || ids.includes('rival')) && ids.includes('rival')) {
    if (taskTopic && Array.isArray(rivalSpecs) && rivalSpecs.includes(taskTopic)) {
      bonus += 0.08;
      rivalActive = true;
    }
  }
  if (ids.includes('arky')) {
    bonus += 0.12;
    arkyActive = true;
  }
  return { bonus, rivalActive, arkyActive };
}

export function buildC3SyncSignature(save, partnerIds = []) {
  if (!save || typeof save !== 'object') return 'none';
  const day = Number(save.day) || 0;
  const eqPena = save.eq?.pena || '';
  const invLen = Array.isArray(save.inv) ? save.inv.length : 0;
  const certs = Object.keys(save.certs || {}).filter((k) => Boolean(save.certs[k])).sort().join(',');
  const tro = Object.keys(save.tro || {}).filter((k) => Boolean(save.tro[k])).sort().join(',');
  const rep = Math.round(Number(save._p?.rep ?? save.rep) || 0);
  const kMet = save.icd?.kirana?.met ? 1 : 0;
  const rMet = save.icd?.ratu?.met ? 1 : 0;
  const aMet = save.icd?.arky?.met ? 1 : 0;
  const rBab = Number(save.rival?.bab) || 0;
  const rId = save.rival?.id || '';
  const rRec = save.rival?.recruited ? 1 : 0;
  const rFirm = save.rival?.firm || '';
  const pSig = Array.isArray(partnerIds) ? partnerIds.join(',') : '';
  const kmSum = Object.values(save.km || {}).reduce((acc, v) => acc + Math.round(Number(v) || 0), 0);
  const statSum = RIVAL_STATS.reduce((acc, k) => acc + Math.round(Number(save.stats?.[k]) || 0), 0);
  return `${day}|${eqPena}|${invLen}|${certs}|${tro}|${rep}|${kMet}${rMet}${aMet}|${rId}:${rBab}:${rRec}:${rFirm}|${pSig}|${kmSum}|${statSum}`;
}
