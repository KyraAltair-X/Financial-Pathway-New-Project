import {
  RANK_NAMES,
  addRivalLog,
  computeNextClashLabel,
  countCerts,
  ensureRivalState,
  getRivalProfile,
  gradeFromCerts,
  isRivalDebugEnabled,
  pushRivalMsg,
  rivalDuelScore,
  rivalSay,
  syncRivalCerts,
  syncRivalFirmInRankings,
} from './state.js';
import {
  TENDER_STRATEGIES,
  applySimChallengeResult,
  computeJointExamOutcome,
  computePortfolioYearSummary,
  computeTenderStrategyBonus,
  computeYoungConsultantAward,
  createJointExamGuard,
  ensureC2Flags,
  getGameYear,
  rollContestedIc,
  scheduleDailyArenaEvents,
  scoreTenderAttempt,
} from './arenaLogic.js';
import {
  buildRivalLookObject,
  getCurrentRivalId,
  getEngineSave,
  prewarmRivalAssets,
  renderRivalPortraitHtml,
} from './dialog.js';

let arenaHooksInstalled = false;
const jointExamGuard = createJointExamGuard();
let pendingTradeSnap = null;
let activeMootSession = null;
let yearEndActive = false;

function evalEngine(code) {
  try {
    return (0, eval)(code);
  } catch {
    return null;
  }
}

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtRpSafe(val) {
  const res = evalEngine(`typeof fmtRp === 'function' ? fmtRp(${Number(val) || 0}) : null`);
  if (res) return res;
  return `Rp${Math.round(Number(val) || 0).toLocaleString('id-ID')}`;
}

function fmtSignedPct(val) {
  const num = Number(val) || 0;
  return `${num >= 0 ? '+' : ''}${num.toFixed(1)}%`;
}

function getCertLabel(certId, fallback = '') {
  const map = evalEngine('typeof CERT_NAME !== "undefined" ? CERT_NAME : {}') || {};
  return map[certId] || fallback || String(certId || '').toUpperCase();
}

function registerC2Trophies() {
  evalEngine(`
    (function(){
      if (typeof TROPHIES === 'undefined' || !Array.isArray(TROPHIES)) return;
      const defs = [
        {
          id: 'rv-duel1',
          t: 'bronze',
          n: 'Duel Pertama',
          d: 'Menang bentrok pertama melawan rival seangkatan.',
          c: () => Boolean(S && S.rival && ((S.rival.rec && S.rival.rec.w >= 1) || (S.rival.flags && S.rival.flags.mainDuelWins >= 1)))
        },
        {
          id: 'rv-duel10',
          t: 'gold',
          n: '10 Kemenangan Duel',
          d: 'Raih minimal 10 kemenangan duel utama melawan rival.',
          c: () => Boolean(S && S.rival && Math.max((S.rival.rec && S.rival.rec.w) || 0, (S.rival.flags && S.rival.flags.mainDuelWins) || 0) >= 10)
        },
        {
          id: 'rv-moot',
          t: 'gold',
          n: 'Juara Peradilan Semu',
          d: 'Menjuarai Kompetisi Peradilan Semu Nasional melawan rival.',
          c: () => Boolean(S && S.rival && S.rival.flags && (S.rival.flags.mootWins || 0) >= 1)
        },
        {
          id: 'rv-best',
          t: 'platinum',
          n: 'Konsultan Muda Terbaik',
          d: 'Meraih gelar Konsultan Muda Terbaik akhir tahun mengungguli rival.',
          c: () => Boolean(S && S.rival && S.rival.flags && (S.rival.flags.yrAwardWins || 0) >= 1)
        }
      ];
      defs.forEach(item => {
        if (!TROPHIES.some(x => x.id === item.id)) TROPHIES.push(item);
      });
    })();
  `);
}

export function recordMainDuelClash(save, { title, playerScore, rivalScore, total, win }) {
  if (!save?.rival) return;
  const r = save.rival;
  const f = ensureC2Flags(save);
  r.rec = r.rec || { w: 0, l: 0 };
  if (win) {
    r.rec.w += 1;
    f.mainDuelWins += 1;
    f.yrDuel.w += 1;
  } else {
    r.rec.l += 1;
    f.yrDuel.l += 1;
  }
  f.recentClashes = Array.isArray(f.recentClashes) ? f.recentClashes : [];
  f.recentClashes.unshift({
    day: save.day || 0,
    title,
    playerScore,
    rivalScore,
    total,
    win,
    isLight: false,
  });
  if (f.recentClashes.length > 14) f.recentClashes.length = 14;
  r.nextClash = computeNextClashLabel(save, r);
}

function pushNewsHeadline(save, text) {
  if (!save || !text) return;
  save.news = Array.isArray(save.news) ? save.news : [];
  save.news.unshift(text);
  if (save.news.length > 8) save.news.length = 8;
}

/* ==================== 1. UJIAN BERSAMA (BAB >= 2) ==================== */
function handleJointExamFinish(score, meta) {
  const save = getEngineSave();
  if (!save || !meta) return;
  const r = ensureRivalState(save, { isNewGame: false });
  if (!r || (Number(r.bab) || 1) < 2) return;

  const certId = meta.certId || '';
  const certLabel = getCertLabel(certId, meta.certName);
  const outcome = computeJointExamOutcome({
    playerScore: score,
    save,
    certId,
  });
  if (!outcome.participated) return;

  const profile = getRivalProfile(r.id);
  recordMainDuelClash(save, {
    title: `Ujian Bersama: ${certLabel}`,
    playerScore: outcome.playerScore,
    rivalScore: outcome.rivalScore,
    total: 100,
    win: outcome.win,
  });

  if (outcome.rivalPassed && certId) {
    r.certs = r.certs || {};
    r.certs[certId] = true;
    r.grade = gradeFromCerts(r.certs);
    const headline = `Kabar Rival: ${profile.name} lulus ${certLabel} (skor ${outcome.rivalScore}).`;
    pushNewsHeadline(save, headline);
    addRivalLog(save, `Ujian bersama ${certLabel}: Kamu ${outcome.playerScore} vs ${profile.name} ${outcome.rivalScore}. ${profile.name} lulus!`);
    pushRivalMsg(save, {
      key: 'exam_pass',
      vars: { cert: certLabel },
      force: false,
    });
  } else {
    addRivalLog(
      save,
      `Ujian bersama ${certLabel}: Kamu ${outcome.playerScore} vs ${profile.name} ${outcome.rivalScore} (peringkat ${outcome.playerRank}).`
    );
  }

  evalEngine('if (typeof checkAch === "function") checkAch(); if (typeof checkTro === "function") checkTro(); if (typeof save === "function") save();');

  const mbody = document.getElementById('mbody');
  if (mbody && !mbody.querySelector('.ll-rv-exam-banner')) {
    const banner = document.createElement('div');
    banner.className = `ll-rv-exam-banner ${outcome.win ? 'is-win' : 'is-loss'}`;
    banner.innerHTML = `
      <div class="ll-rv-exam-banner-title">⚔️ Ujian Bersama Angkatan</div>
      <div class="ll-rv-exam-banner-line">${escapeHtml(outcome.line)}</div>
      ${
        outcome.rivalPassed
          ? `<div class="mut">${escapeHtml(profile.name)} juga lulus dan meraih sertifikat ${escapeHtml(certLabel)}.</div>`
          : `<div class="mut">${escapeHtml(profile.name)} belum memenuhi ambang kelulusan 60.</div>`
      }
    `;
    const anchor = mbody.querySelector('.verdict') || mbody.querySelector('h3');
    if (anchor) {
      anchor.insertAdjacentElement('afterend', banner);
    } else {
      mbody.prepend(banner);
    }
  }
}

/* ==================== 2. TENDER KLIEN BESAR (BAB 4) ==================== */
function buildTenderOfferCardHtml(offer, curDay) {
  const rem = Math.max(0, (Number(offer.dueDay) || curDay) - curDay);
  const dueText = rem === 0 ? 'Tenggat hari ini' : `Tenggat ${rem} hari lagi`;
  return `
    <div class="box ll-rv-arena-card is-tender" id="ll-tender-card">
      <h3>
        <span>⚔️ Tender: ${escapeHtml(offer.clientName)}</span>
        <span class="mut">${escapeHtml(dueText)}</span>
      </h3>
      <div class="ll-rv-arena-meta">
        <span>Topik: <b>${escapeHtml(offer.topicLabel)}</b></span>
        <span>·</span>
        <span>Grade ${escapeHtml(offer.grade)}</span>
        <span>·</span>
        <span>Fee kontrak 3×: <b style="color:var(--gold)">${escapeHtml(fmtRpSafe(offer.winFee))}</b></span>
      </div>
      <div class="mut">Preferensi klien: ${escapeHtml(offer.clientProfile?.label || 'Keseimbangan kualitas & biaya')} · 3 soal kasus + 1 pilihan strategi proposal melawan firma rival.</div>
      <div class="row wrap" style="margin-top:8px">
        <button type="button" class="btn sm gold" id="llStartTenderBtn">⚔️ Ikuti Tender Klien Besar</button>
      </div>
    </div>
  `;
}

function buildMootInviteCardHtml(moot, curDay, rivalName) {
  const rem = Math.max(0, (Number(moot.dueDay) || curDay) - curDay);
  return `
    <div class="box ll-rv-arena-card is-moot" id="ll-moot-card">
      <h3>
        <span>🏛️ Undangan Kompetisi Peradilan Semu Nasional</span>
        <span class="mut">Tahun ke-${moot.year}</span>
      </h3>
      <div class="ll-rv-arena-meta">
        <span>Kuasa Pihak Lawan: <b>${escapeHtml(rivalName)}</b></span>
        <span>·</span>
        <span>Sisa waktu daftar: ${rem} hari</span>
      </div>
      <div class="mut">Ajang tahunan bulan ke-9 di Pengadilan Pajak. Menangkan putusan Majelis untuk trofi <b>Juara Peradilan Semu</b> dan lonjakan reputasi.</div>
      <div class="row wrap" style="margin-top:8px">
        <button type="button" class="btn sm gold" id="llStartMootBtn">⚖️ Masuk Sidang Peradilan Semu</button>
      </div>
    </div>
  `;
}

function buildTenderQuestions(topic) {
  window.__llTenderTopicReq = topic;
  const qs = evalEngine(`
    (function(){
      const tp = window.__llTenderTopicReq || 'kup_pp';
      delete window.__llTenderTopicReq;
      const out = [];
      const seen = new Set();
      const norm = (it) => {
        if (!it || !it.q || !Array.isArray(it.o) || !it.o.length) return null;
        if (typeof it.a === 'number') return it;
        return Object.assign({}, it, { a: 0, f: typeof it.f === 'string' ? { f: it.f, src: it.src || '' } : it.f });
      };
      if (typeof tplPool === 'function' && typeof pickTpl === 'function' && typeof genCase === 'function' && typeof genExamQ === 'function') {
        const gp = tplPool({ topics: [tp], maxG: 4, noEtc: true });
        for (let i = 0; i < 12 && out.length < 3; i++) {
          const t = pickTpl(gp.filter(x => !seen.has(x.id)), 3);
          if (!t) break;
          seen.add(t.id);
          const c = genCase(t);
          const q = c ? norm(genExamQ(c)) : null;
          if (q) out.push(q);
        }
      }
      if (out.length < 3 && typeof activeCases === 'function' && typeof caseQ === 'function') {
        const match = activeCases().filter(c => c && c.topic === tp);
        const pool = match.length >= 3 ? match : activeCases();
        const picked = typeof shuffle === 'function' ? shuffle(pool.slice()) : pool.slice();
        for (const c of picked) {
          if (out.length >= 3) break;
          const q = norm(caseQ(c));
          if (q) out.push(q);
        }
      }
      if (out.length < 3 && typeof factPool === 'function' && typeof factQ === 'function') {
        const extra = factPool({ topics: [tp] }).slice(0, 3 - out.length).map(f => norm(factQ(f))).filter(Boolean);
        out.push(...extra);
      }
      return out.slice(0, 3);
    })()
  `);
  return Array.isArray(qs) ? qs : [];
}

function showTenderStrategyScreen(offer, quizCorrect, quizTotal, returnMenu = 'office') {
  const save = getEngineSave();
  if (!save) return;
  const r = ensureRivalState(save, { isNewGame: false });
  const profile = getRivalProfile(r.id);

  const effStats = evalEngine(`
    (function(){
      if (typeof eff === 'function') {
        return { KOM: Math.round(eff('KOM')), NET: Math.round(eff('NET')), KAR: Math.round(eff('KAR')) };
      }
      return null;
    })()
  `) || {
    KOM: Math.round(Number(save.stats?.KOM) || 12),
    NET: Math.round(Number(save.stats?.NET) || 12),
    KAR: Math.round(Number(save.stats?.KAR) || 12),
  };

  evalEngine(`if (typeof sceneMeet === 'function') sceneMeet(); if (typeof setChars === 'function') setChars([{ w: ${JSON.stringify(r.id)}, pos: 'right', ex: 'neutral' }, { w: 'me', pos: 'left', ex: 'think' }]);`);

  const stratHtml = `
    <div class="box ll-rv-strategy-box">
      <h3>
        <span>⚔️ Tender · Pilih Strategi Proposal</span>
        <span class="mut">Skor kuis: ${quizCorrect}/${quizTotal}</span>
      </h3>
      <div class="mut" style="margin-bottom:8px">
        Klien <b>${escapeHtml(offer.clientName)}</b> (${escapeHtml(offer.clientProfile?.label || '')}). Pilih satu strategi final untuk mengungguli proposal <b>${escapeHtml(r.firm || profile.firm)}</b>:
      </div>
      <div class="ll-rv-strategy-grid">
        ${TENDER_STRATEGIES.map((s) => {
          const statVal = effStats[s.stat] ?? 12;
          return `
            <button type="button" class="opt ll-rv-strat-btn" data-rv-strat="${s.key}">
              <div class="row sp">
                <b>${escapeHtml(s.label)}</b>
                <span class="mut">Stat ${s.stat} ${statVal}</span>
              </div>
              <div class="mut">${escapeHtml(s.desc)}</div>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;

  window.__llTenderStratHtml = stratHtml;
  evalEngine('P(window.__llTenderStratHtml); delete window.__llTenderStratHtml;');

  const panel = document.getElementById('panel');
  if (!panel) return;
  panel.querySelectorAll('[data-rv-strat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const strategyKey = btn.dataset.rvStrat || 'premium';
      const result = scoreTenderAttempt({
        quizCorrect,
        quizTotal,
        strategyKey,
        stats: effStats,
        clientProfile: offer.clientProfile,
        save,
      });

      const f = ensureC2Flags(save);
      offer.completed = true;
      offer.won = result.win;
      f.activeTender = offer;

      recordMainDuelClash(save, {
        title: `Tender: ${offer.clientName}`,
        playerScore: result.playerTotal,
        rivalScore: result.rivalTotal,
        total: 100,
        win: result.win,
      });

      if (result.win) {
        f.tenderWins += 1;
        window.__llTenderReward = { fee: result.rewardFee, rep: result.rewardRep };
        evalEngine(`
          (function(){
            const rw = window.__llTenderReward || { fee: 0, rep: 0 };
            delete window.__llTenderReward;
            if (S.track === 'own') {
              S.money += rw.fee;
              S.incomeM = (S.incomeM || 0) + rw.fee;
              S.yrIncome = (S.yrIncome || 0) + rw.fee;
            } else {
              S.money += Math.round(rw.fee * 0.25);
              S.bonusM = (S.bonusM || 0) + Math.round(rw.fee * 0.25);
              S.kpi = (S.kpi || 0) + 12;
              S.kpiYear = (S.kpiYear || 0) + 12;
            }
            S.rep = (S.rep || 0) + rw.rep;
            if (typeof addXP === 'function') addXP(32);
            if (typeof log === 'function') log('Menang Tender ${offer.clientName}: +' + fmtRp(rw.fee));
          })()
        `);
        addRivalLog(save, `Menang Tender ${offer.clientName} (${result.playerTotal} vs ${result.rivalTotal}) · fee 3×.`);
        pushNewsHeadline(save, `${save.brand || save.name} memenangkan tender ${offer.clientName}.`);
        pushRivalMsg(save, {
          key: 'tender_win',
          vars: { client: offer.clientName },
          force: false,
        });
      } else {
        f.tenderLosses += 1;
        // Zero player money deduction; raise rival firm score in rankings
        syncRivalFirmInRankings(save);
        const firmName = r.firm || profile.firm;
        const bumpList = (list) => {
          if (!Array.isArray(list)) return;
          const item = list.find((x) => x && (x.rival || x.n === firmName));
          if (item) item.s = Math.round((Number(item.s) || 150) + result.rivalFirmScoreBoost);
        };
        bumpList(save._p?.rivals);
        bumpList(save.rivals);
        if (save.biz?.ents) {
          Object.values(save.biz.ents).forEach((ent) => bumpList(ent?.rivals));
        }

        evalEngine(`if (typeof addXP === 'function') addXP(14); if (typeof log === 'function') log('Tender ${offer.clientName} diraih ${firmName}');`);
        addRivalLog(save, `Kalah Tender ${offer.clientName} (${result.playerTotal} vs ${result.rivalTotal}); klien masuk ke ${firmName}.`);
        pushNewsHeadline(save, `Kabar Rival: ${firmName} memenangkan tender ${offer.clientName} (+${result.rivalFirmScoreBoost} skor firma).`);
        pushRivalMsg(save, {
          key: 'tender_loss',
          vars: { client: offer.clientName, firm: firmName },
          force: false,
        });
      }

      evalEngine('if (typeof checkAch === "function") checkAch(); if (typeof checkTro === "function") checkTro(); if (typeof save === "function") save(); if (typeof hud === "function") hud();');

      const quote = rivalSay(r, result.win ? 'tender_win' : 'tender_loss', {
        nama: save.name || 'Rekan',
        client: offer.clientName,
        firm: r.firm || profile.firm,
      });

      const verdictHtml = `
        <h3>⚔️ Hasil Tender · ${escapeHtml(offer.clientName)}</h3>
        <div class="verdict ${result.win ? 'v-best' : 'v-wrong'}">
          ${result.win ? 'TENDER DIMENANGKAN!' : 'TENDER DIRAIH RIVAL'}
        </div>
        <div class="grid2" style="margin:8px 0">
          <div class="box" style="margin:0;padding:8px;text-align:center">
            <div class="mut">Proposal Kamu</div>
            <b style="font-size:18px;color:var(--gold)">${result.playerTotal} poin</b>
            <div class="mut">Kuis ${result.playerCorrect}/${result.quizTotal} (${result.playerQuizPts}) · ${escapeHtml(result.strategy.label)} (${result.strategy.delta >= 0 ? '+' : ''}${result.strategy.delta})</div>
          </div>
          <div class="box" style="margin:0;padding:8px;text-align:center">
            <div class="mut">${escapeHtml(r.firm || profile.firm)}</div>
            <b style="font-size:18px;color:#4fd1ff">${result.rivalTotal} poin</b>
            <div class="mut">Kuis ${result.rivalCorrect}/${result.quizTotal} (${result.rivalQuizPts}) · ${escapeHtml(result.rivalStrategy)}</div>
          </div>
        </div>
        <div class="mut" style="margin:4px 0">${escapeHtml(result.strategy.reason)}</div>
        <div class="stmt">“${escapeHtml(quote)}”</div>
        <div class="mut" style="margin:6px 0">
          ${
            result.win
              ? `Hadiah: <b>${escapeHtml(fmtRpSafe(save.track === 'own' ? result.rewardFee : Math.round(result.rewardFee * 0.25)))}</b> (kontrak 3×) · Reputasi +${result.rewardRep} · XP +32`
              : `Tidak ada denda uang. Klien dikelola ${escapeHtml(r.firm || profile.firm)} (skor firma rival +${result.rivalFirmScoreBoost}) · XP +14`
          }
        </div>
        <button type="button" class="btn gold" id="llTenderDoneBtn" style="width:100%;margin-top:8px">Lanjut</button>
      `;

      window.__llTenderVerdictHtml = verdictHtml;
      evalEngine(`
        (function(){
          const m = modal(window.__llTenderVerdictHtml);
          delete window.__llTenderVerdictHtml;
          on('#llTenderDoneBtn', () => {
            closeModal();
            if (${JSON.stringify(returnMenu)} === 'proj' && typeof MENUS === 'object' && MENUS.proj) {
              MENUS.proj();
            } else if (S && S.phase === 'kerja' && typeof office === 'function') {
              office();
            } else if (typeof lobby === 'function') {
              lobby();
            }
          }, m);
        })()
      `);
    });
  });
}

export function startTenderDuel(offerOverride = null, returnMenu = 'office') {
  const save = getEngineSave();
  if (!save) return false;
  const r = ensureRivalState(save, { isNewGame: false });
  const f = ensureC2Flags(save);
  const offer = offerOverride || f.activeTender;
  if (!offer || offer.completed) return false;

  const qs = buildTenderQuestions(offer.topic);
  if (!qs.length) return false;

  window.LLLayout?.closePhone?.({ keepReturnFlag: false });
  evalEngine('try{closeModal();}catch(e){}');
  prewarmRivalAssets(r.id);

  const profile = getRivalProfile(r.id);
  const playerName = save.name || 'Rekan';
  evalEngine(`if (typeof sceneMeet === 'function') sceneMeet(); if (typeof setChars === 'function') setChars([{ w: ${JSON.stringify(r.id)}, pos: 'center', ex: 'talk' }]);`);

  window.__llTenderIntro = [
    {
      w: r.id,
      pos: 'center',
      ex: 'talk',
      t: rivalSay(r, 'tender_intro', { nama: playerName, client: offer.clientName }),
    },
    {
      w: 'me',
      pos: 'left',
      ex: 'smirk',
      t: `Baik, ${profile.name}. Kita adu ketajaman solusi dan strategi untuk ${offer.clientName}!`,
    },
  ];
  window.__llTenderQuizRun = () => {
    window.__llTenderQs = qs;
    window.__llTenderQuizDone = (score, order, ans) => {
      delete window.__llTenderQs;
      delete window.__llTenderQuizDone;
      let correct = 0;
      (order || []).forEach((it, idx) => {
        if (ans && ans[idx] === it.q.a) correct += 1;
      });
      showTenderStrategyScreen(offer, correct, Math.max(1, (order || []).length), returnMenu);
    };
    evalEngine(`
      if (typeof sceneMeet === 'function') sceneMeet();
      if (typeof setChars === 'function') setChars([{ w: ${JSON.stringify(r.id)}, pos: 'center', ex: 'talk' }]);
      runQuiz(
        { title: ${JSON.stringify(`Tender: ${offer.clientName}`)}, qs: window.__llTenderQs, secPerQ: 60 },
        window.__llTenderQuizDone
      );
    `);
  };

  evalEngine(`
    say(window.__llTenderIntro, function(){
      delete window.__llTenderIntro;
      if (typeof window.__llTenderQuizRun === 'function') {
        const fn = window.__llTenderQuizRun;
        delete window.__llTenderQuizRun;
        fn();
      }
    });
  `);
  return true;
}

/* ==================== 3. PERADILAN SEMU NASIONAL (BULAN 9, BAB >= 3) ==================== */
function restoreMootState() {
  if (!activeMootSession) return;
  if (activeMootSession.savedTerbanding) {
    window.__llRestoreNpcTerbanding = activeMootSession.savedTerbanding;
    evalEngine(`
      (function(){
        if (typeof NPC === 'object' && NPC && window.__llRestoreNpcTerbanding) {
          NPC.terbanding = window.__llRestoreNpcTerbanding;
        }
        delete window.__llRestoreNpcTerbanding;
      })();
    `);
  }
  activeMootSession = null;
}

function handleMootStageDone(t, D, sc) {
  const save = getEngineSave();
  const sess = activeMootSession;
  restoreMootState();
  if (!save) return 'ok';

  const r = ensureRivalState(save, { isNewGame: false });
  const f = ensureC2Flags(save);
  const profile = getRivalProfile(r.id);
  const op = Array.isArray(D?.F) ? D.F : [];
  const wonCount = op.filter((item) => item.st === 'won').length;
  const win = sc >= 0.6 || (op.length > 0 && wonCount >= Math.ceil(op.length / 2));

  if (f.mootPending) {
    f.mootPending.done = true;
    f.lastMootYear = f.mootPending.year;
  } else {
    f.lastMootYear = getGameYear(save.day);
  }

  recordMainDuelClash(save, {
    title: `Peradilan Semu Nasional Thn ${f.lastMootYear}`,
    playerScore: Math.round(sc * 100),
    rivalScore: win ? Math.max(40, Math.round(sc * 100) - 12) : Math.min(96, Math.max(68, Math.round(sc * 100) + 14)),
    total: 100,
    win,
  });

  if (win) {
    f.mootWins += 1;
    evalEngine('if (S) { S.rep = (S.rep || 0) + 18; if (typeof addXP === "function") addXP(45); if (typeof log === "function") log("Juara Peradilan Semu Nasional!"); }');
    addRivalLog(save, `Juara Kompetisi Peradilan Semu Nasional mengalahkan tim ${profile.name}.`);
    pushNewsHeadline(save, `${save.brand || save.name} (${save.name}) menjuarai Kompetisi Peradilan Semu Nasional!`);
    pushRivalMsg(save, { key: 'moot_win', force: false });
  } else {
    evalEngine('if (typeof addXP === "function") addXP(20);');
    addRivalLog(save, `${profile.name} memenangkan Kompetisi Peradilan Semu Nasional tahun ini.`);
    pushNewsHeadline(save, `Kabar Rival: ${profile.name} (${r.firm || profile.firm}) menjuarai Kompetisi Peradilan Semu Nasional.`);
    pushRivalMsg(save, {
      key: 'moot_loss',
      vars: { firm: r.firm || profile.firm },
      force: false,
    });
  }

  evalEngine('if (typeof checkAch === "function") checkAch(); if (typeof checkTro === "function") checkTro(); if (typeof save === "function") save(); if (typeof hud === "function") hud();');

  const quote = rivalSay(r, win ? 'moot_win' : 'moot_loss', {
    nama: save.name || 'Rekan',
    firm: r.firm || profile.firm,
  });

  const rowsHtml = op
    .map((pos) => {
      const icon = pos.st === 'won' ? '✅ Dikabulkan' : pos.st === 'conceded' ? '🤝 Dicabut' : '❌ Ditolak';
      return `<div class="pt-card">${icon} · ${escapeHtml(pos.tax)} ${escapeHtml(fmtRpSafe(pos.amt))} (keyakinan ${Math.round(pos.acc || 0)}%)</div>`;
    })
    .join('');

  const html = `
    <div class="box">
      <h3><span>🏛️ Putusan Kompetisi Peradilan Semu Nasional</span><span class="mut">Kuasa Lawan: ${escapeHtml(profile.name)}</span></h3>
      <div class="verdict ${win ? 'v-best' : 'v-wrong'}">
        ${win ? '🏆 JUARA PERADILAN SEMU NASIONAL!' : 'BELUM UNGGUL DI PUTUSAN AKHIR'}
      </div>
      ${rowsHtml}
      <div class="stmt">“${escapeHtml(quote)}”</div>
      <div class="mut" style="margin:6px 0">
        ${
          win
            ? 'Hadiah: Trofi <b>Juara Peradilan Semu</b> terbuka · Reputasi +18 · XP +45'
            : `Gelar diraih ${escapeHtml(profile.name)}. Tidak ada pengurangan uang · XP +20`
        }
      </div>
      <button type="button" class="btn gold" id="llMootBackBtn" style="width:100%;margin-top:8px">
        ${sess?.returnTo === 'lobby' ? 'Kembali ke beranda' : 'Kembali ke kantor'}
      </button>
    </div>
  `;

  window.__llSetPanelCtx?.('page');
  window.__llMootVerdictHtml = html;
  evalEngine(`
    (function(){
      P(window.__llMootVerdictHtml);
      delete window.__llMootVerdictHtml;
      on('#llMootBackBtn', function(){
        if (S && S.phase === 'kerja' && typeof office === 'function') office();
        else if (typeof lobby === 'function') lobby();
      });
    })()
  `);
  return win ? 'best' : 'wrong';
}

export function startMootCourtCompetition({ returnTo = 'office' } = {}) {
  const save = getEngineSave();
  if (!save) return false;
  const r = ensureRivalState(save, { isNewGame: false });
  const profile = getRivalProfile(r.id);

  window.LLLayout?.closePhone?.({ keepReturnFlag: false });
  evalEngine('try{closeModal();}catch(e){}');
  prewarmRivalAssets(r.id);

  const savedNpc = evalEngine('typeof NPC === "object" && NPC ? NPC.terbanding : null');
  const rivalLook = buildRivalLookObject(r.id);

  window.__llMootNpcSwap = {
    n: `${profile.name} (Kuasa Lawan)`,
    role: `Kompetisi Peradilan Semu · ${r.firm || profile.firm}`,
    look: rivalLook,
  };

  const mootSetup = evalEngine(`
    (function(){
      if (typeof stageCourt !== 'function' || typeof dArchPool !== 'function' || typeof makeFinding !== 'function') {
        return null;
      }
      const origTerbanding = NPC.terbanding ? Object.assign({}, NPC.terbanding) : null;
      if (window.__llMootNpcSwap) {
        NPC.terbanding = window.__llMootNpcSwap;
        delete window.__llMootNpcSwap;
      }
      const maxG = Math.max(1, typeof pGradeI === 'function' ? pGradeI() : 1);
      let pool = dArchPool('banding', 'badan', maxG);
      if (!pool || pool.length < 2) pool = dArchPool('sp2dk', 'badan', maxG);
      if (!pool || pool.length < 2) pool = [...DISPUTES.values()];
      const picked = typeof shuffle === 'function' ? shuffle(pool.slice()).slice(0, 2) : pool.slice(0, 2);
      const ctx = { V: 'PT Simulasi Peradilan Semu', F: 'Nusantara', P: 'Hendrik', CITY: 'Jakarta', Y: '2025', kk: 'badan' };
      const F = picked.map(a => {
        const fd = makeFinding(a, ctx, GRADES[Math.min(3, maxG)]);
        fd.valid = false;
        fd.acc = 42;
        return fd;
      });
      const D = {
        id: 'moot_' + (S.nid++),
        kind: 'banding',
        client: { name: 'PT Simulasi Peradilan Semu', kind: 'Badan dalam negeri', kk: 'badan', sector: 'Manufaktur' },
        grade: GRADES[Math.min(3, maxG)],
        F,
        stage: 'sidang',
        look: typeof genLook === 'function' ? genLook() : { g: 'm' },
        evx: {},
        given: {},
        docsDone: false,
        log: [],
        saved: 0,
        paid: 0,
        start: S.day,
      };
      D.evs = typeof dEvidenceList === 'function' ? dEvidenceList(D) : F.map(x => x.ev).filter(Boolean);
      const t = {
        id: S.nid++,
        type: 'litigasi',
        grade: D.grade,
        stars: 4,
        title: 'Kompetisi Peradilan Semu Nasional',
        client: D.client,
        hours: 0,
        due: S.day,
        data: { dsp: D.id, stage: 'sidang', isMoot: true },
      };
      return { origTerbanding, t, D };
    })()
  `);

  if (!mootSetup) return false;

  activeMootSession = {
    rivalId: r.id,
    rivalName: profile.name,
    savedTerbanding: mootSetup.origTerbanding || savedNpc,
    returnTo,
  };

  const playerName = save.name || 'Rekan';
  window.__llMootIntroLines = [
    {
      w: r.id,
      pos: 'right',
      ex: 'talk',
      t: rivalSay(r, 'moot_intro', { nama: playerName }),
    },
    {
      w: 'me',
      pos: 'left',
      ex: 'smirk',
      t: `Majelis sudah menanti, ${profile.name}. Kita buktikan kekuatan argumentasi pajak kita di ruang sidang!`,
    },
  ];
  window.__llMootLaunchArgs = { t: mootSetup.t, D: mootSetup.D };
  evalEngine(`
    say(window.__llMootIntroLines, function(){
      delete window.__llMootIntroLines;
      const args = window.__llMootLaunchArgs;
      delete window.__llMootLaunchArgs;
      if (args && typeof stageCourt === 'function') {
        stageCourt(args.t, args.D);
      }
    });
  `);
  return true;
}

/* ==================== 4. BEREBUT KARAKTER PENTING (BAB >= 3, RARE+) ==================== */
function startContestedIcDuel(icId) {
  const save = getEngineSave();
  if (!save) return false;
  const r = ensureRivalState(save, { isNewGame: false });
  const f = ensureC2Flags(save);
  const contest = f.contests[icId];
  if (!contest || contest.status !== 'locked') return false;

  if (contest.lastAttemptDay === save.day) {
    evalEngine('if (typeof toast === "function") toast("Gagal — coba lagi besok");');
    return false;
  }

  window.__llContestIcId = icId;
  const info = evalEngine(`
    (function(){
      const id = window.__llContestIcId;
      delete window.__llContestIcId;
      const ic = ICS.get(id);
      if (!ic) return null;
      const pool = shuffle(factPool({ topics: ic.spec && ic.spec.length ? ic.spec : ['kup_pp'] }));
      const items = pool.slice(0, 2);
      return { name: ic.n, spec: ic.spec || ['kup_pp'], items };
    })()
  `);
  if (!info || !info.items?.length) return false;

  contest.lastAttemptDay = save.day;
  evalEngine('try{closeModal();}catch(e){}');

  const profile = getRivalProfile(r.id);
  window.__llProveItems = info.items;
  window.__llProveDone = (ok, n) => {
    delete window.__llProveItems;
    delete window.__llProveDone;
    const pass = ok >= n;
    if (pass) {
      contest.status = 'won';
      recordMainDuelClash(save, {
        title: `Berebut Relasi: ${info.name}`,
        playerScore: ok,
        rivalScore: Math.max(0, n - 1),
        total: n,
        win: true,
      });
      evalEngine(`
        (function(){
          if (typeof addAff === 'function') addAff(${JSON.stringify(icId)}, 6, false);
          if (typeof addXP === 'function') addXP(18);
          if (typeof checkAch === 'function') checkAch();
          if (typeof checkTro === 'function') checkTro();
          if (typeof save === 'function') save();
        })()
      `);
      addRivalLog(save, `Berhasil membuktikan kelayakan di hadapan ${info.name}; mengungguli ${profile.name}.`);
      pushNewsHeadline(save, `${save.name} mengamankan kepercayaan ${info.name} mengungguli ${profile.name}.`);
    } else {
      evalEngine('if (typeof save === "function") save();');
      addRivalLog(save, `Pembuktian di hadapan ${info.name} belum tuntas (${ok}/${n}).`);
    }

    const resHtml = `
      <h3>${pass ? '✅ Pembuktian Berhasil!' : '⏳ Belum Memenuhi Standar'}</h3>
      <div class="verdict ${pass ? 'v-best' : 'v-wrong'}">${ok}/${n} benar</div>
      <p class="mut">
        ${
          pass
            ? `${escapeHtml(info.name)} mengakui kompetensimu dibanding ${escapeHtml(profile.name)}. Batas afinitas 20 resmi terbuka (+6 afinitas bonus)!`
            : `Belum cukup meyakinkan ${escapeHtml(info.name)}. Gagal — coba lagi besok (afinitas sementara tetap tertahan maksimal di 20).`
        }
      </p>
      <button type="button" class="btn gold" id="llProveOkBtn" style="width:100%">Lanjut</button>
    `;
    window.__llProveResHtml = resHtml;
    evalEngine(`
      (function(){
        const m = modal(window.__llProveResHtml);
        delete window.__llProveResHtml;
        on('#llProveOkBtn', () => {
          closeModal();
          if (typeof MENUS === 'object' && MENUS.rel) MENUS.rel('ic');
        }, m);
      })()
    `);
  };

  evalEngine(`
    (function(){
      if (typeof sceneMeet === 'function') sceneMeet();
      if (typeof setChars === 'function') setChars([{ w: ${JSON.stringify(icId)}, pos: 'right', ex: 'think' }, { w: 'me', pos: 'left', ex: 'smirk' }]);
      v3Quiz({ title: ${JSON.stringify(`Pembuktian · ${info.name}`)}, sub: ${JSON.stringify(`Menjawab tantangan ${profile.name}`)}, items: window.__llProveItems, penalty: false }, window.__llProveDone);
    })()
  `);
  return true;
}

/* ==================== 5. SIMULASI: TANTANGAN RIVAL ==================== */
export function startSimRivalChallenge() {
  const save = getEngineSave();
  if (!save) return false;
  const r = ensureRivalState(save, { isNewGame: false });
  const profile = getRivalProfile(r.id);

  evalEngine('if (typeof simStart === "function") simStart("rival_duel");');

  const simSave = getEngineSave();
  const target = rivalDuelScore(simSave || save, 10);
  const targetPct = Math.round((target.score / 10) * 100);

  const qs = evalEngine(`
    (function(){
      const out = [];
      const seen = new Set();
      const norm = (it) => {
        if (!it || !it.q || !Array.isArray(it.o) || !it.o.length) return null;
        if (typeof it.a === 'number') return it;
        return Object.assign({}, it, { a: 0, f: typeof it.f === 'string' ? { f: it.f, src: it.src || '' } : it.f });
      };
      if (typeof tplPool === 'function' && typeof pickTpl === 'function' && typeof genCase === 'function' && typeof genExamQ === 'function') {
        const gp = tplPool({ topics: ['kup_pp', 'pph_op', 'pph_potput', 'ppn', 'pph_badan', 'pbb_p5l', 'etika'], maxG: 3, noEtc: true });
        for (let i = 0; i < 30 && out.length < 10; i++) {
          const t = pickTpl(gp.filter(x => !seen.has(x.id)), 3);
          if (!t) break;
          seen.add(t.id);
          const c = genCase(t);
          const q = c ? norm(genExamQ(c)) : null;
          if (q) out.push(q);
        }
      }
      if (out.length < 10 && typeof activeCases === 'function' && typeof caseQ === 'function') {
        const pool = typeof shuffle === 'function' ? shuffle(activeCases().slice()) : activeCases().slice();
        for (const c of pool) {
          if (out.length >= 10) break;
          const q = norm(caseQ(c));
          if (q) out.push(q);
        }
      }
      return out.slice(0, 10);
    })()
  `);

  if (!Array.isArray(qs) || !qs.length) {
    evalEngine('if (typeof simEnd === "function") simEnd();');
    return false;
  }

  window.__llSimRivalQs = qs;
  window.__llSimRivalFinish = (score, order, ans) => {
    delete window.__llSimRivalQs;
    delete window.__llSimRivalFinish;
    let playerCorrect = 0;
    (order || []).forEach((it, idx) => {
      if (ans && ans[idx] === it.q.a) playerCorrect += 1;
    });
    const totalQ = Math.max(1, (order || []).length || 10);
    const win = playerCorrect >= target.score;

    // Revert sandbox state cleanly BEFORE writing persistent light duel + XP
    evalEngine('if (typeof simEnd === "function") simEnd();');

    const restored = getEngineSave();
    if (!restored) return;
    ensureRivalState(restored, { isNewGame: false });
    const simRes = applySimChallengeResult(restored, {
      playerScore: score,
      playerCorrect,
      rivalScore: targetPct,
      rivalCorrect: target.score,
      total: totalQ,
      win,
    });
    addRivalLog(
      restored,
      `Simulasi Tantangan Rival (${playerCorrect}/${totalQ} vs target ${profile.name} ${target.score}/${totalQ}) — ${win ? 'Menang ringan' : 'Belum unggul'}.`
    );

    evalEngine(`
      (function(){
        if (typeof addXP === 'function') addXP(${simRes?.xpGain || 12});
        if (typeof save === 'function') save();
        if (typeof hud === 'function') hud();
      })()
    `);

    const modalHtml = `
      <h3>⚔️ Simulasi: Tantangan Rival</h3>
      <div class="verdict ${win ? 'v-best' : 'v-wrong'}">
        ${win ? 'MENANG TANTANGAN!' : 'TARGET RIVAL BELUM TERLAMPAUI'}
      </div>
      <div class="grid2" style="margin:8px 0">
        <div class="box" style="margin:0;padding:8px;text-align:center">
          <div class="mut">Skor Kamu</div>
          <b style="font-size:18px;color:var(--gold)">${playerCorrect}/${totalQ} (${score}%)</b>
        </div>
        <div class="box" style="margin:0;padding:8px;text-align:center">
          <div class="mut">Target ${escapeHtml(profile.name)}</div>
          <b style="font-size:18px;color:#4fd1ff">${target.score}/${totalQ} (${targetPct}%)</b>
        </div>
      </div>
      <div class="mut" style="margin:6px 0">
        Hadiah: <b>+${simRes?.xpGain || 12} XP</b> · Tercatat sebagai <b>duel ringan simulasi</b> (${simRes?.simWins || 0}M–${simRes?.simLosses || 0}K), tidak masuk syarat Duel Utama Bab 5.
      </div>
      <button type="button" class="btn gold" id="llSimRivalOk" style="width:100%;margin-top:8px">Kembali ke Simulasi</button>
    `;
    window.__llSimResHtml = modalHtml;
    evalEngine(`
      (function(){
        const m = modal(window.__llSimResHtml);
        delete window.__llSimResHtml;
        on('#llSimRivalOk', () => closeModal(), m);
      })()
    `);
  };

  evalEngine(`
    (function(){
      if (typeof sceneClass === 'function') sceneClass(${JSON.stringify(`SIMULASI · TANTANGAN ${profile.name.toUpperCase()}`)});
      if (typeof setChars === 'function') setChars([{ w: ${JSON.stringify(r.id)}, pos: 'right', ex: 'smirk' }]);
      runQuiz({ title: ${JSON.stringify(`Tantangan Rival (Target ${profile.name}: ${target.score}/10 · ${targetPct}%)`)}, qs: window.__llSimRivalQs, secPerQ: 45 }, window.__llSimRivalFinish);
    })()
  `);
  return true;
}

/* ==================== 6. AKHIR TAHUN: PORTOFOLIO + KONSULTAN MUDA TERBAIK ==================== */
function captureYearEndSnapshot() {
  const save = getEngineSave();
  if (!save) return null;
  const r = ensureRivalState(save, { isNewGame: false });
  const f = ensureC2Flags(save);

  const curPortfolio = evalEngine('typeof portfolio === "function" ? portfolio() : 0') || 0;
  const prevPortfolio = f.portfolioBase?.startValue ?? curPortfolio;
  const netInvested = f.portfolioBase?.netCashInvested ?? 0;
  const realizedYield = f.yrPortfolioYield || 0;

  const snap = evalEngine(`
    (function(){
      const base = (S && S._p) ? S._p : S;
      const rankSal = (typeof RANKS !== 'undefined' && RANKS[S.rank]) ? RANKS[S.rank].sal : 0;
      const empMul = (S.emp && S.emp.salm) ? S.emp.salm : 1;
      return {
        rep: base ? (base.rep || 0) : (S.rep || 0),
        yrIncome: base ? (base.yrIncome || S.yrIncome || 0) : (S.yrIncome || 0),
        kpiYear: S.kpiYear || 0,
        annualSalary: rankSal * empMul * 12,
        yearNum: Math.max(1, Math.floor((S.day || 0) / (typeof DPY === 'number' ? DPY : 144)))
      };
    })()
  `) || { rep: 0, yrIncome: 0, kpiYear: 0, annualSalary: 0, yearNum: 1 };

  return {
    ...snap,
    yrDuel: { ...(f.yrDuel || { w: 0, l: 0 }) },
    portfolioValue: curPortfolio,
    prevPortfolioValue: prevPortfolio,
    netCashInvested: netInvested,
    realizedYield,
    rivalSnapshot: {
      id: r.id,
      bab: r.bab,
      lv: r.lv,
      rank: r.rank,
      rep: r.rep,
      certs: { ...(r.certs || {}) },
    },
  };
}

function showYearEndRivalAward(snapshot, doneCb) {
  const save = getEngineSave();
  if (!save) {
    doneCb?.();
    return;
  }
  const r = ensureRivalState(save, { isNewGame: false });
  const f = ensureC2Flags(save);
  const profile = getRivalProfile(r.id);

  const portSummary = computePortfolioYearSummary({
    portfolioValue: snapshot.portfolioValue,
    prevPortfolioValue: snapshot.prevPortfolioValue,
    netCashInvested: snapshot.netCashInvested,
    realizedYield: snapshot.realizedYield,
    save,
  });

  const award = computeYoungConsultantAward({
    save,
    rival: snapshot.rivalSnapshot || r,
    snapshot,
  });

  const win = award.winner === 'player';
  if (win) {
    f.yrAwardWins += 1;
    evalEngine('if (S) { S.rep = (S.rep || 0) + 12; }');
    addRivalLog(save, `Meraih gelar Konsultan Muda Terbaik Tahun ke-${snapshot.yearNum} (${award.playerScore} vs ${award.rivalScore}).`);
    pushNewsHeadline(save, `${save.name} terpilih sebagai Konsultan Muda Terbaik Tahun ke-${snapshot.yearNum}!`);
    pushRivalMsg(save, { key: 'award_win', force: false });
  } else {
    addRivalLog(save, `${profile.name} meraih Konsultan Muda Terbaik Tahun ke-${snapshot.yearNum} (${award.rivalScore} vs ${award.playerScore}).`);
    pushNewsHeadline(save, `Kabar Rival: ${profile.name} meraih gelar Konsultan Muda Terbaik Tahun ke-${snapshot.yearNum}.`);
    pushRivalMsg(save, { key: 'award_loss', force: false });
  }

  // Reset yearly tracking safely for the new year
  f.yrDuel = { w: 0, l: 0 };
  f.yrPortfolioYield = 0;
  f.portfolioBase = {
    year: getGameYear(save.day),
    startValue: snapshot.portfolioValue,
    netCashInvested: 0,
  };
  r.nextClash = computeNextClashLabel(save, r);

  evalEngine('if (typeof checkAch === "function") checkAch(); if (typeof checkTro === "function") checkTro(); if (typeof save === "function") save(); if (typeof hud === "function") hud();');

  const portraitHtml = renderRivalPortraitHtml(r.id, win ? 'neutral' : 'smile', { size: 'card' });
  const quote = rivalSay(r, win ? 'award_win' : 'award_loss', {
    nama: save.name || 'Rekan',
  });

  const html = `
    <div class="ll-rv-award-modal is-${r.id}">
      <h3>🏆 Konsultan Muda Terbaik · Tahun ke-${snapshot.yearNum}</h3>
      <div class="verdict ${win ? 'v-best' : 'v-ok'}">
        ${win ? `🏆 PEMENANG: ${escapeHtml(save.name || 'KAMU')}` : `🥈 PEMENANG: ${escapeHtml(profile.name.toUpperCase())}`}
      </div>
      <div class="ll-rv-award-head">
        <div class="ll-rv-award-portrait">
          ${portraitHtml || `<div class="ll-car-rival-monogram">${escapeHtml(profile.name[0])}</div>`}
        </div>
        <div class="ll-rv-award-scores">
          <div class="ll-rv-award-pair">
            <div>
              <span class="mut">Skor Kamu</span>
              <b style="color:var(--gold)">${award.playerScore}</b>
            </div>
            <div>
              <span class="mut">Skor ${escapeHtml(profile.name)}</span>
              <b style="color:#4fd1ff">${award.rivalScore}</b>
            </div>
          </div>
          <div class="mut">Kombinasi reputasi, sertifikasi, pendapatan tahunan, dan rekor duel sepanjang tahun.</div>
        </div>
      </div>

      <div class="msec">
        <b>📊 Rincian Skor Penghargaan</b>
        <div class="statline"><span>Reputasi</span><span><b>${award.playerParts.rep}</b> vs ${award.rivalParts.rep}</span></div>
        <div class="statline"><span>Sertifikasi</span><span><b>${award.playerParts.certs}</b> vs ${award.rivalParts.certs}</span></div>
        <div class="statline"><span>Pendapatan Tahunan</span><span><b>${award.playerParts.income}</b> vs ${award.rivalParts.income}</span></div>
        <div class="statline"><span>Rekor Duel Tahun Ini (${award.yrDuel.w}M–${award.yrDuel.l}K)</span><span><b>${award.playerParts.duels}</b> vs ${award.rivalParts.duels}</span></div>
      </div>

      <div class="msec">
        <b>📈 Return Portofolio Investasi Tahunan</b>
        <div class="statline">
          <span>Return Kamu vs ${escapeHtml(profile.name)}</span>
          <span>
            <b style="color:${portSummary.playerReturnPct >= 0 ? 'var(--green)' : 'var(--red)'}">${fmtSignedPct(portSummary.playerReturnPct)}</b>
            vs
            <b style="color:#4fd1ff">${fmtSignedPct(portSummary.rivalReturnPct)}</b>
          </span>
        </div>
        <div class="mut">${portSummary.hasPortfolio ? `Nilai portofolio akhir tahun: ${escapeHtml(fmtRpSafe(snapshot.portfolioValue))}` : 'Belum ada portofolio aktif tahun ini; mulai berinvestasi di menu Investasi.'}</div>
      </div>

      <div class="stmt">“${escapeHtml(quote)}”</div>
      <div class="mut">${win ? 'Trofi <b>Konsultan Muda Terbaik</b> terbuka · Reputasi +12' : 'Rekor akhir tahun tersimpan tanpa denda uang.'}</div>
      <button type="button" class="btn gold" id="llAwardDoneBtn" style="width:100%;margin-top:8px">Lanjut ke hari baru</button>
    </div>
  `;

  evalEngine(`if (typeof sceneAward === "function") sceneAward(); if (typeof setChars === "function") setChars([{ w: ${JSON.stringify(r.id)}, pos: 'right', ex: ${JSON.stringify(win ? 'neutral' : 'smile')} }, { w: 'me', pos: 'left', ex: ${JSON.stringify(win ? 'smile' : 'neutral')} }]);`);
  window.__llAwardModalHtml = html;
  window.__llAwardDoneCb = doneCb;
  evalEngine(`
    (function(){
      const m = modal(window.__llAwardModalHtml);
      delete window.__llAwardModalHtml;
      on('#llAwardDoneBtn', () => {
        closeModal();
        const cb = window.__llAwardDoneCb;
        delete window.__llAwardDoneCb;
        if (typeof cb === 'function') cb();
      }, m);
    })()
  `);
}

/* ==================== 7. HOOK INSTALLATION ==================== */
export function installRivalArenaHooks() {
  if (arenaHooksInstalled) return;
  arenaHooksInstalled = true;

  registerC2Trophies();

  window.__llStartSimRivalChallenge = startSimRivalChallenge;
  window.__llRestoreMootIfActive = restoreMootState;

  window.__llScheduleRivalArenasDaily = (save) => {
    if (!save || !save.rival) return null;
    ensureC2Flags(save);
    const f = save.rival.flags;
    if (!f.portfolioBase) {
      const curPort = evalEngine('typeof portfolio === "function" ? portfolio() : 0') || 0;
      f.portfolioBase = {
        year: getGameYear(save.day),
        startValue: curPort,
        netCashInvested: 0,
      };
    }
    const ev = scheduleDailyArenaEvents(save);
    const profile = getRivalProfile(save.rival.id);
    if (ev?.spawned === 'moot') {
      f.unread = true;
      addRivalLog(save, `Undangan Kompetisi Peradilan Semu Nasional Tahun ke-${ev.item.year} dibuka.`);
      pushNewsHeadline(save, `Kompetisi Peradilan Semu Nasional dibuka! Hadapi ${profile.name} dari inbox kantor.`);
    } else if (ev?.spawned === 'tender') {
      f.unread = true;
      addRivalLog(save, `Tender Klien Besar dibuka: ${ev.item.clientName} (tenggat 3 hari).`);
      pushNewsHeadline(save, `Tender Klien Besar: ${ev.item.clientName} membandingkan proposalmu dengan ${save.rival.firm || profile.firm}.`);
    }
    save.rival.nextClash = computeNextClashLabel(save, save.rival);
    return ev;
  };

  // Decorate office() inbox with active Tender & Moot cards
  window.__llRivalAfterOffice = () => {
    const save = getEngineSave();
    const panel = document.getElementById('panel');
    if (!save || !panel) return;
    const r = ensureRivalState(save, { isNewGame: false });
    const f = ensureC2Flags(save);
    const profile = getRivalProfile(r.id);
    const sim = evalEngine('typeof SIM !== "undefined" ? Boolean(SIM) : false');
    if (sim) return;

    const firstBox = panel.querySelector('.box');

    if (f.activeTender && !f.activeTender.completed && save.day <= f.activeTender.dueDay && !panel.querySelector('#ll-tender-card')) {
      const wrapper = document.createElement('div');
      wrapper.innerHTML = buildTenderOfferCardHtml(f.activeTender, save.day);
      const card = wrapper.firstElementChild;
      if (firstBox) firstBox.insertAdjacentElement('beforebegin', card);
      else panel.prepend(card);
      card.querySelector('#llStartTenderBtn')?.addEventListener('click', () => startTenderDuel(f.activeTender, 'office'));
    }

    if (f.mootPending && !f.mootPending.done && save.day <= f.mootPending.dueDay && !panel.querySelector('#ll-moot-card')) {
      const wrapper = document.createElement('div');
      wrapper.innerHTML = buildMootInviteCardHtml(f.mootPending, save.day, profile.name);
      const card = wrapper.firstElementChild;
      if (firstBox) firstBox.insertAdjacentElement('beforebegin', card);
      else panel.prepend(card);
      card.querySelector('#llStartMootBtn')?.addEventListener('click', () => startMootCourtCompetition({ returnTo: 'office' }));
    }
  };

  // Decorate MENUS.proj() with active Tender card
  window.__llRivalAfterProjMenu = () => {
    const save = getEngineSave();
    const panel = document.getElementById('panel');
    if (!save || !panel) return;
    ensureRivalState(save, { isNewGame: false });
    const f = ensureC2Flags(save);
    if (f.activeTender && !f.activeTender.completed && save.day <= f.activeTender.dueDay && !panel.querySelector('#ll-tender-card')) {
      const firstBox = panel.querySelector('.box');
      const wrapper = document.createElement('div');
      wrapper.innerHTML = buildTenderOfferCardHtml(f.activeTender, save.day);
      const card = wrapper.firstElementChild;
      if (firstBox) firstBox.insertAdjacentElement('beforebegin', card);
      else panel.prepend(card);
      card.querySelector('#llStartTenderBtn')?.addEventListener('click', () => startTenderDuel(f.activeTender, 'proj'));
    }
  };

  // Decorate MENUS.rel('ic') with contested IC status & Pembuktian button
  window.__llRivalAfterRelMenu = (tab) => {
    const save = getEngineSave();
    const panel = document.getElementById('panel');
    if (!save || !panel) return;
    const t = tab || save.flags?.rtab || 'ic';
    if (t !== 'ic') return;
    const r = ensureRivalState(save, { isNewGame: false });
    const f = ensureC2Flags(save);
    const profile = getRivalProfile(r.id);

    const icByName = evalEngine(`
      (function(){
        const out = {};
        if (typeof ICS !== 'undefined' && ICS) {
          for (const d of ICS.values()) out[d.n] = d.id;
        }
        return out;
      })()
    `) || {};

    panel.querySelectorAll('.item').forEach((item) => {
      const b = item.querySelector('b');
      if (!b) return;
      const icId = icByName[b.textContent.trim()];
      if (!icId) return;
      const contest = f.contests?.[icId];
      if (!contest || item.querySelector('.ll-rv-contest-row')) return;

      if (contest.status === 'locked') {
        const triedToday = contest.lastAttemptDay === save.day;
        const row = document.createElement('div');
        row.className = 'll-rv-contest-row';
        row.innerHTML = `
          <span class="ll-rv-contest-badge">⚔️ Diperebutkan ${escapeHtml(profile.name)} · Afinitas terkunci maks 20</span>
          <button type="button" class="btn sm gold ll-rv-prove-btn" data-rv-prove="${escapeHtml(icId)}" ${triedToday ? 'disabled' : ''}>
            ${triedToday ? '⏳ Gagal — coba lagi besok' : '⚔️ Pembuktian (2 soal)'}
          </button>
        `;
        item.appendChild(row);
        row.querySelector('[data-rv-prove]')?.addEventListener('click', () => startContestedIcDuel(icId));
      } else if (contest.status === 'won') {
        const row = document.createElement('div');
        row.className = 'll-rv-contest-row';
        row.innerHTML = `<span class="ll-rv-contest-badge is-won">✅ Kamu mengungguli ${escapeHtml(profile.name)}</span>`;
        item.appendChild(row);
      }
    });
  };

  // Expose Moot hook inside dialog.js line preparation
  window.__llRivalMapDialogLine = (line) => {
    if (!activeMootSession || !line || typeof line !== 'object') return line;
    if (line.w === 'terbanding' || line.w === activeMootSession.rivalId) {
      return {
        ...line,
        w: activeMootSession.rivalId,
        name: line.name || `${activeMootSession.rivalName} (Kuasa Lawan)`,
        look: line.look || buildRivalLookObject(activeMootSession.rivalId),
      };
    }
    return line;
  };

  window.__llRivalMapStageChars = (arr) => {
    if (!activeMootSession || !Array.isArray(arr)) return arr;
    return arr.map((ch) => {
      if (ch && ch.w === 'terbanding') {
        return {
          ...ch,
          w: activeMootSession.rivalId,
          look: ch.look || buildRivalLookObject(activeMootSession.rivalId),
        };
      }
      return ch;
    });
  };

  // Register JS wrappers on engine globals
  window.__llRivalArenaCallbacks = {
    setPendingJointExam: (meta) => jointExamGuard.setPending(meta),
    markJointExamStarted: () => jointExamGuard.markStarted(),
    clearPendingJointExamIfNotStarted: () => jointExamGuard.clearIfNotStarted(),
    clearPendingJointExam: () => jointExamGuard.clear(),
    consumePendingJointExam: (quizTitle) => jointExamGuard.consume(quizTitle),
    onJointExamDone: (score, meta) => {
      handleJointExamFinish(score, meta);
    },
    isMootTask: (t) => Boolean(activeMootSession && t?.data?.isMoot),
    onMootStageDone: (t, D, sc) => handleMootStageDone(t, D, sc),
    onMonthEndStart: () => {
      const save = getEngineSave();
      if (!save) return;
      const f = ensureC2Flags(save);
      const intM = save._p?.flags?.intM ?? save.flags?.intM ?? 0;
      if (f && intM) f.yrPortfolioYield = (f.yrPortfolioYield || 0) + intM;
    },
    captureYearEnd: () => {
      if (yearEndActive) return null;
      yearEndActive = true;
      return captureYearEndSnapshot();
    },
    finishYearEnd: (snap, origCb) => {
      const finish = () => {
        yearEndActive = false;
        if (typeof origCb === 'function') origCb();
      };
      if (!snap) {
        finish();
        return;
      }
      showYearEndRivalAward(snap, finish);
    },
    beforeTrade: (side) => {
      const save = getEngineSave();
      if (!save) return;
      pendingTradeSnap = {
        side,
        money: save._p?.money ?? save.money ?? 0,
      };
    },
    afterTradeInvOrSave: () => {
      if (!pendingTradeSnap) return;
      const modalOpen = Boolean(document.getElementById('modal') && !document.getElementById('modal').classList.contains('hidden'));
      if (modalOpen) return;
      const save = getEngineSave();
      if (!save) {
        pendingTradeSnap = null;
        return;
      }
      const curMoney = save._p?.money ?? save.money ?? 0;
      const diff = curMoney - pendingTradeSnap.money;
      const snap = pendingTradeSnap;
      pendingTradeSnap = null;
      if (Math.abs(diff) < 1) return;
      const f = ensureC2Flags(save);
      if (!f) return;
      if (!f.portfolioBase) {
        f.portfolioBase = {
          year: getGameYear(save.day),
          startValue: 0,
          netCashInvested: 0,
        };
      }
      if (snap.side === 'buy' && diff < 0) {
        f.portfolioBase.netCashInvested += -diff;
      } else if (snap.side === 'sell' && diff > 0) {
        f.portfolioBase.netCashInvested -= diff;
      }
    },
    beforeHangout: (id) => {
      const save = getEngineSave();
      if (!save) return { contestedNow: false };
      const r = ensureRivalState(save, { isNewGame: false });
      const f = ensureC2Flags(save);
      const icMeta = evalEngine(`
        (function(){
          const id = ${JSON.stringify(id)};
          const d = typeof ICS !== 'undefined' ? ICS.get(id) : null;
          const x = typeof icd === 'function' ? icd(id) : null;
          const rar = typeof charRar === 'function' ? charRar(id) : (d && d.rar) || 0;
          return d ? { id, name: d.n, met: Boolean(x && x.met), rar } : null;
        })()
      `);
      if (!icMeta) return { contestedNow: false };
      if (!icMeta.met && !f.contests[id]) {
        const contested = rollContestedIc(save, icMeta.rar);
        if (contested) {
          f.contests[id] = {
            status: 'locked',
            triggeredDay: save.day || 0,
            lastAttemptDay: -1,
          };
          const profile = getRivalProfile(r.id);
          addRivalLog(save, `${profile.name} juga mengincar relasi dengan ${icMeta.name} (afinitas terkunci maks 20 sampai Pembuktian).`);
          return { contestedNow: true, rivalName: profile.name, icId: id };
        }
      }
      return { contestedNow: false, contest: f.contests[id], icId: id };
    },
    clampContestedAff: (id) => {
      const save = getEngineSave();
      if (!save?.rival?.flags?.contests) return;
      const contest = save.rival.flags.contests[id];
      if (contest?.status === 'locked') {
        evalEngine(`
          (function(){
            const x = typeof icd === 'function' ? icd(${JSON.stringify(id)}) : (S && S.icd && S.icd[${JSON.stringify(id)}]);
            if (x && x.aff > 20) x.aff = 20;
          })()
        `);
      }
    },
    decorateHangoutModal: (id) => {
      const save = getEngineSave();
      if (!save) return;
      const f = ensureC2Flags(save);
      const contest = f.contests?.[id];
      if (!contest || contest.status !== 'locked') return;
      const mbody = document.getElementById('mbody');
      if (!mbody || !mbody.querySelector('[data-ho]') || mbody.querySelector('[data-rv-prove-modal]')) return;
      const r = save.rival;
      const profile = getRivalProfile(r.id);
      const triedToday = contest.lastAttemptDay === save.day;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'opt hopt';
      btn.dataset.rvProveModal = id;
      if (triedToday) btn.disabled = true;
      btn.innerHTML = `<b>⚔️</b> Pembuktian vs ${escapeHtml(profile.name)} (2 soal)<br><span class="mut">${triedToday ? 'Gagal hari ini — coba lagi besok' : 'Menangkan 2 soal topik keahliannya untuk membuka batas afinitas 20'}</span>`;
      const firstOpt = mbody.querySelector('[data-ho]');
      firstOpt.parentNode.insertBefore(btn, firstOpt);
      btn.addEventListener('click', () => startContestedIcDuel(id));
    },
    injectContestLineIntoSay: (lines, meta) => {
      if (!meta?.contestedNow || !Array.isArray(lines)) return lines;
      const injected = {
        w: meta.icId,
        ex: 'think',
        t: `${meta.rivalName} juga datang kemarin. Buktikan kamu lebih layak — sementara ini kepercayaanku kutahan di angka 20.`,
      };
      if (lines.length >= 2) {
        return [lines[0], injected, ...lines.slice(1)];
      }
      return [...lines, injected];
    },
  };

  try {
    (0, eval)(`
      (function(){
        const cb = window.__llRivalArenaCallbacks;
        if (!cb) return;

        // 1. SIMS addition ("Tantangan Rival")
        if (typeof SIMS !== 'undefined' && Array.isArray(SIMS)) {
          const learnGroup = SIMS.find(g => g && g.g && g.g.indexOf('Belajar') >= 0) || SIMS[0];
          if (learnGroup && Array.isArray(learnGroup.items) && !learnGroup.items.some(x => x.k === 'rival_duel')) {
            learnGroup.items.push({
              k: 'rival_duel',
              ic: '⚔️',
              n: 'Tantangan Rival',
              d: '10 soal berwaktu melawan skor target Rival. Menang memberi XP dan tercatat sebagai duel ringan.',
              run: () => window.__llStartSimRivalChallenge && window.__llStartSimRivalChallenge()
            });
          }
        }

        // 2. Joint exam hooks (takeExam, certExam, takeExamV2, runQuiz)
        const runExamWithJointGuard = (meta, origFn, ctx, args) => {
          cb.setPendingJointExam(meta);
          const prevSay = typeof say === 'function' ? say : null;
          if (prevSay) {
            say = function(){
              cb.markJointExamStarted();
              return prevSay.apply(this, arguments);
            };
          }
          try {
            return origFn.apply(ctx, args);
          } finally {
            if (prevSay) say = prevSay;
            cb.clearPendingJointExamIfNotStarted();
          }
        };

        if (typeof takeExam === 'function' && !takeExam.__llC2Wrapped) {
          const _origTakeExam = takeExam;
          takeExam = function(ex){
            const meta = ex && ex.n ? { certId: ex.id, certName: ex.n, expectedTitle: ex.n } : null;
            return runExamWithJointGuard(meta, _origTakeExam, this, arguments);
          };
          takeExam.__llC2Wrapped = true;
        }
        if (typeof certExam === 'function' && !certExam.__llC2Wrapped) {
          const _origCertExam = certExam;
          certExam = function(pr){
            const meta = pr && pr.n ? { certId: pr.id, certName: pr.n, expectedTitle: 'Ujian sertifikasi ' + pr.n } : null;
            return runExamWithJointGuard(meta, _origCertExam, this, arguments);
          };
          certExam.__llC2Wrapped = true;
        }
        if (typeof takeExamV2 === 'function' && !takeExamV2.__llC2Wrapped) {
          const _origTakeExamV2 = takeExamV2;
          takeExamV2 = function(ex){
            const meta = ex && ex.n ? { certId: ex.id, certName: ex.n, expectedTitle: ex.n } : null;
            return runExamWithJointGuard(meta, _origTakeExamV2, this, arguments);
          };
          takeExamV2.__llC2Wrapped = true;
        }
        if (typeof runQuiz === 'function' && !runQuiz.__llC2Wrapped) {
          const _origRunQuiz = runQuiz;
          runQuiz = function(cfg, done){
            cb.markJointExamStarted();
            const meta = (!cfg || !cfg.isSimRival)
              ? cb.consumePendingJointExam(cfg && cfg.title)
              : (cb.clearPendingJointExam(), null);
            if (!meta || typeof done !== 'function') {
              return _origRunQuiz.apply(this, arguments);
            }
            const wrappedDone = function(score, order, ans){
              const r = done.apply(this, arguments);
              try { cb.onJointExamDone(score, meta); } catch (e) { console.warn('jointExam:', e); }
              return r;
            };
            return _origRunQuiz.call(this, cfg, wrappedDone);
          };
          runQuiz.__llC2Wrapped = true;
        }

        // 3. office() & MENUS.proj() tender / moot cards
        if (typeof office === 'function' && !office.__llC2Wrapped) {
          const _origOffice = office;
          office = function(){
            const res = _origOffice.apply(this, arguments);
            if (typeof window.__llRivalAfterOffice === 'function') window.__llRivalAfterOffice();
            return res;
          };
          office.__llC2Wrapped = true;
        }
        if (typeof MENUS === 'object' && MENUS && typeof MENUS.proj === 'function' && !MENUS.proj.__llC2Wrapped) {
          const _origProj = MENUS.proj;
          MENUS.proj = function(){
            const res = _origProj.apply(this, arguments);
            if (typeof window.__llRivalAfterProjMenu === 'function') window.__llRivalAfterProjMenu();
            return res;
          };
          MENUS.proj.__llC2Wrapped = true;
        }

        // 4. Moot Court stageDone & setChars hooks
        if (typeof stageDone === 'function' && !stageDone.__llC2Wrapped) {
          const _origStageDone = stageDone;
          stageDone = function(t, D, sc, topic, html, after){
            if (cb.isMootTask(t)) {
              return cb.onMootStageDone(t, D, sc);
            }
            return _origStageDone.apply(this, arguments);
          };
          stageDone.__llC2Wrapped = true;
        }
        if (typeof setChars === 'function' && !setChars.__llC2Wrapped) {
          const _origSetChars = setChars;
          setChars = function(arr){
            const mapped = typeof window.__llRivalMapStageChars === 'function' ? window.__llRivalMapStageChars(arr) : arr;
            return _origSetChars.call(this, mapped);
          };
          setChars.__llC2Wrapped = true;
        }

        // 5. Contested IC: hangout, addAff, MENUS.rel
        if (typeof addAff === 'function' && !addAff.__llC2Wrapped) {
          const _origAddAff = addAff;
          addAff = function(id, n, silent){
            const res = _origAddAff.apply(this, arguments);
            cb.clampContestedAff(id);
            return res;
          };
          addAff.__llC2Wrapped = true;
        }
        if (typeof hangout === 'function' && !hangout.__llC2Wrapped) {
          const _origHangout = hangout;
          hangout = function(id, lid){
            const meta = cb.beforeHangout(id);
            if (meta && meta.contestedNow && typeof say === 'function') {
              const prevSay = say;
              let injectedOnce = false;
              say = function(lines, done){
                if (!injectedOnce) {
                  injectedOnce = true;
                  lines = cb.injectContestLineIntoSay(lines, meta);
                  say = prevSay;
                }
                return prevSay.call(this, lines, done);
              };
              try {
                return _origHangout.apply(this, arguments);
              } finally {
                if (!injectedOnce) say = prevSay;
              }
            }
            const res = _origHangout.apply(this, arguments);
            cb.decorateHangoutModal(id);
            return res;
          };
          hangout.__llC2Wrapped = true;
        }
        if (typeof MENUS === 'object' && MENUS && typeof MENUS.rel === 'function' && !MENUS.rel.__llC2Wrapped) {
          const _origRel = MENUS.rel;
          MENUS.rel = function(tab){
            const res = _origRel.apply(this, arguments);
            if (typeof window.__llRivalAfterRelMenu === 'function') window.__llRivalAfterRelMenu(tab);
            return res;
          };
          MENUS.rel.__llC2Wrapped = true;
        }

        // 6. Portfolio trade / monthEnd / yearEnd hooks
        if (typeof trade === 'function' && !trade.__llC2Wrapped) {
          const _origTrade = trade;
          trade = function(sym, side){
            cb.beforeTrade(side);
            return _origTrade.apply(this, arguments);
          };
          trade.__llC2Wrapped = true;
        }
        if (typeof MENUS === 'object' && MENUS && typeof MENUS.inv === 'function' && !MENUS.inv.__llC2Wrapped) {
          const _origInv = MENUS.inv;
          MENUS.inv = function(){
            cb.afterTradeInvOrSave();
            return _origInv.apply(this, arguments);
          };
          MENUS.inv.__llC2Wrapped = true;
        }
        if (typeof monthEnd === 'function' && !monthEnd.__llC2Wrapped) {
          const _origMonthEnd = monthEnd;
          monthEnd = function(done){
            cb.onMonthEndStart();
            return _origMonthEnd.apply(this, arguments);
          };
          monthEnd.__llC2Wrapped = true;
        }
        if (typeof yearEnd === 'function' && !yearEnd.__llC2Wrapped) {
          const _origYearEnd = yearEnd;
          yearEnd = function(done){
            const snap = cb.captureYearEnd();
            return _origYearEnd.call(this, function(){
              cb.finishYearEnd(snap, done);
            });
          };
          yearEnd.__llC2Wrapped = true;
        }

        // 7. Safety restore if Moot Court is left via lobby() or simEnd()
        if (typeof lobby === 'function' && !lobby.__llC2MootGuard) {
          const _origLobbyC2 = lobby;
          lobby = function(){
            if (typeof window.__llRestoreMootIfActive === 'function') window.__llRestoreMootIfActive();
            return _origLobbyC2.apply(this, arguments);
          };
          lobby.__llC2MootGuard = true;
        }
        if (typeof simEnd === 'function' && !simEnd.__llC2MootGuard) {
          const _origSimEndC2 = simEnd;
          simEnd = function(){
            if (typeof window.__llRestoreMootIfActive === 'function') window.__llRestoreMootIfActive();
            return _origSimEndC2.apply(this, arguments);
          };
          simEnd.__llC2MootGuard = true;
        }
      })();
    `);
  } catch (err) {
    console.warn('AIS-C2 hooks failed:', err);
  }

  // Programmatic debug triggers exposed on window.LLRival only when URL contains ?debug
  if (isRivalDebugEnabled()) {
    window.LLRival = Object.assign(window.LLRival || {}, {
      advanceToBab4: () => {
        const save = getEngineSave();
        if (!save) return null;
        const r = ensureRivalState(save, { isNewGame: false });
        const profile = getRivalProfile(r.id);
        r.bab = 4;
        r.rank = Math.max(3, r.rank || 3);
        r.firm = r.firm || profile.firm;
        r.flags.bab1Done = true;
        r.flags.bab3Done = true;
        r.flags.bab4Done = true;
        syncRivalCerts(save, r);
        syncRivalFirmInRankings(save);
        r.nextClash = computeNextClashLabel(save, r);
        evalEngine('if (typeof save === "function") save(); if (typeof hud === "function") hud();');
        return r;
      },
      triggerTender: ({ startImmediately = false } = {}) => {
        const save = getEngineSave();
        if (!save) return null;
        const r = ensureRivalState(save, { isNewGame: false });
        const profile = getRivalProfile(r.id);
        if (r.bab < 4) {
          r.bab = 4;
          r.firm = r.firm || profile.firm;
          r.flags.bab1Done = true;
          r.flags.bab3Done = true;
          r.flags.bab4Done = true;
        }
        const f = ensureC2Flags(save);
        const offer = scheduleDailyArenaEvents(
          {
            ...save,
            track: 'own',
            rival: { ...r, flags: { ...f, lastTenderWeek: -99, activeTender: null, mootPending: null, lastMajorClashWeek: -99 } },
          },
          Math.random
        );
        if (offer?.item) {
          f.activeTender = offer.item;
          f.lastTenderWeek = Math.floor((Number(save.day) || 0) / 6);
          f.lastMajorClashWeek = f.lastTenderWeek;
          r.flags.unread = true;
          r.nextClash = computeNextClashLabel(save, r);
          evalEngine('if (typeof save === "function") save();');
          if (startImmediately) {
            startTenderDuel(offer.item, save.phase === 'kerja' ? 'office' : 'proj');
          }
          return offer.item;
        }
        return null;
      },
      startActiveTender: () => startTenderDuel(null, getEngineSave()?.phase === 'kerja' ? 'office' : 'proj'),
      triggerMoot: ({ launch = true } = {}) => {
        const save = getEngineSave();
        if (!save) return false;
        const r = ensureRivalState(save, { isNewGame: false });
        if (r.bab < 3) r.bab = 3;
        const f = ensureC2Flags(save);
        const yr = getGameYear(save.day);
        f.mootInviteYear = yr;
        f.mootPending = { id: `moot_y${yr}`, year: yr, createdDay: save.day, dueDay: save.day + 11, done: false };
        r.nextClash = computeNextClashLabel(save, r);
        evalEngine('if (typeof save === "function") save();');
        if (launch) {
          return startMootCourtCompetition({ returnTo: save.phase === 'kerja' ? 'office' : 'lobby' });
        }
        return f.mootPending;
      },
      triggerContest: (icId = 'nadia') => {
        const save = getEngineSave();
        if (!save) return false;
        const r = ensureRivalState(save, { isNewGame: false });
        if (r.bab < 3) r.bab = 3;
        const f = ensureC2Flags(save);
        f.contests[icId] = { status: 'locked', triggeredDay: save.day || 0, lastAttemptDay: -1 };
        evalEngine(`
          (function(){
            const id = ${JSON.stringify(icId)};
            const x = typeof icd === 'function' ? icd(id) : null;
            if (x) { x.met = true; x.aff = Math.min(20, Math.max(12, x.aff)); }
            if (typeof save === 'function') save();
          })()
        `);
        return f.contests[icId];
      },
      startContestQuiz: (icId = 'nadia') => startContestedIcDuel(icId),
      triggerSimChallenge: () => startSimRivalChallenge(),
      triggerYearEnd: () => {
        evalEngine('if (typeof yearEnd === "function") yearEnd(function(){ if (typeof startDay === "function") startDay(); else if (typeof lobby === "function") lobby(); });');
      },
      getArenaState: () => {
        const save = getEngineSave();
        if (!save) return null;
        return {
          bab: save.rival?.bab,
          rec: save.rival?.rec,
          nextClash: save.rival?.nextClash,
          flags: save.rival?.flags,
          tro: save.tro,
        };
      },
    });
  }
}
