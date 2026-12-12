import { getHeroAssetsSync, getKeyedUrl, peekKeyedUrl } from '../hero/assets.js';
import { HEROES, isHeroReducedMotion, resolveHeroPortraitExpr } from '../hero/heroes.js';
import {
  DUEL_PUNCAK_CASES,
  computeDuelPuncakOutcome,
  expireDuelPuncakInviteIfNeeded,
  isDuelPuncakEligible,
  scheduleDuelPuncakInvite,
  scoreCasePresentationRound,
  setDuelPuncakLossCooldown,
} from './c3Logic.js';
import {
  buildRivalLookObject,
  getCurrentRivalId,
  getEngineSave,
  prewarmRivalAssets,
  renderRivalPortraitHtml,
} from './dialog.js';
import {
  addRivalLog,
  computeNextClashLabel,
  ensureRivalState,
  getRivalProfile,
  isRivalDebugEnabled,
  pushRivalMsg,
  rivalDuelScore,
  rivalSay,
} from './state.js';
import { getGameYear } from './arenaLogic.js';
import { recordMainDuelClash } from './arenas.js';

const PORTRAIT_KEY_OPTS = { maxWidth: 720, maxHeight: 960, padRatio: 0.015 };
const BUST_KEY_OPTS = { maxWidth: 1200, maxHeight: 1600, padRatio: 0.02 };

let duelPuncakHooksInstalled = false;
let activeFinalCourtSession = null;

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

function getHeroPortraitMarkupForOverlay(save, expr = 'smirk') {
  const g = save?.look?.g === 'f' ? 'f' : 'm';
  const heroId = g === 'f' ? 'aruna' : 'satya';
  const assets = getHeroAssetsSync(heroId);
  const name = save?.name || (g === 'f' ? 'Aruna' : 'Satya');

  if (assets?.portraits) {
    const resolvedExpr = resolveHeroPortraitExpr(assets.portraits, expr);
    const rawUrl = resolvedExpr ? assets.portraits[resolvedExpr] : null;
    if (rawUrl) {
      const src = peekKeyedUrl(rawUrl, PORTRAIT_KEY_OPTS) || rawUrl;
      getKeyedUrl(rawUrl, PORTRAIT_KEY_OPTS);
      return `<img class="ll-vs-img" src="${src}" alt="${escapeHtml(name)}">`;
    }
  }
  if (assets?.key) {
    const src = peekKeyedUrl(assets.key, BUST_KEY_OPTS) || assets.key;
    getKeyedUrl(assets.key, BUST_KEY_OPTS);
    return `<img class="ll-vs-img is-bust" src="${src}" alt="${escapeHtml(name)}">`;
  }
  const svg = evalEngine(`typeof portrait === 'function' && typeof lookOf === 'function' ? portrait(lookOf('me'), ${JSON.stringify(expr)}) : ''`);
  return svg || `<div class="ll-vs-mono">${escapeHtml(name[0] || 'K')}</div>`;
}

function getRivalPortraitMarkupForOverlay(rivalId, expr = 'smirk') {
  const html = renderRivalPortraitHtml(rivalId, expr, { size: 'card' });
  if (html) return html;
  const profile = getRivalProfile(rivalId);
  const svg = evalEngine(`typeof portrait === 'function' && typeof lookOf === 'function' ? portrait(lookOf(${JSON.stringify(rivalId)}), ${JSON.stringify(expr)}) : ''`);
  return svg || `<div class="ll-vs-mono">${escapeHtml(profile.name[0] || 'R')}</div>`;
}

export function playCinematicVsIntro({
  round = 1,
  totalRounds = 3,
  title = 'Ujian Kilat',
  subtitle = 'Duel Puncak Konsultan Pajak Terbaik Nusantara',
} = {}, onDone) {
  const save = getEngineSave();
  const r = ensureRivalState(save, { isNewGame: false });
  const rivalId = getCurrentRivalId(save);
  const profile = getRivalProfile(rivalId);
  const playerName = save?.name || 'Kamu';
  const playerGrade = evalEngine('typeof pGrade === "function" ? pGrade().g : "S"') || 'S';
  const rivalGrade = r?.grade || 'S';

  prewarmRivalAssets(rivalId);

  document.getElementById('ll-vs-cinematic')?.remove();

  const reduced = isHeroReducedMotion() || document.body.classList.contains('rm50');
  const overlay = document.createElement('div');
  overlay.id = 'll-vs-cinematic';
  overlay.className = `ll-vs-cinematic${reduced ? ' is-reduced' : ''}`;
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', `Babak ${round} dari ${totalRounds}: ${title}`);

  overlay.innerHTML = `
    <div class="ll-vs-backdrop"></div>
    <div class="ll-vs-stage">
      <div class="ll-vs-top-badge">
        <span>FINAL NUSANTARA · BABAK ${round}/${totalRounds}</span>
        <strong>${escapeHtml(title)}</strong>
        <small>${escapeHtml(subtitle)}</small>
      </div>
      <div class="ll-vs-fighters">
        <div class="ll-vs-side is-left">
          <div class="ll-vs-art">${getHeroPortraitMarkupForOverlay(save, 'smirk')}</div>
          <div class="ll-vs-nameplate">
            <b>${escapeHtml(playerName)}</b>
            <span>Grade ${escapeHtml(playerGrade)} · Penantang</span>
          </div>
        </div>
        <div class="ll-vs-bolt-wrap" aria-hidden="true">
          <svg class="ll-vs-bolt" viewBox="0 0 120 220" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="llBoltGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#fff8c4" />
                <stop offset="48%" stop-color="#ffd54a" />
                <stop offset="100%" stop-color="#f59e0b" />
              </linearGradient>
              <filter id="llBoltGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path d="M72 6 L24 114 L58 114 L38 214 L102 92 L66 92 Z"
                  fill="url(#llBoltGrad)"
                  stroke="#fffbe0"
                  stroke-width="2.5"
                  filter="url(#llBoltGlow)" />
          </svg>
          <span class="ll-vs-emblem">VS</span>
        </div>
        <div class="ll-vs-side is-right">
          <div class="ll-vs-art">${getRivalPortraitMarkupForOverlay(rivalId, 'smirk')}</div>
          <div class="ll-vs-nameplate">
            <b>${escapeHtml(profile.name)}</b>
            <span>Grade ${escapeHtml(rivalGrade)} · ${escapeHtml(profile.epithet)}</span>
          </div>
        </div>
      </div>
      <div class="ll-vs-actions">
        <button type="button" class="btn gold ll-vs-skip" id="llVsSkipBtn">Lewati ⏭</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  evalEngine('if (typeof SFX !== "undefined" && SFX.combo) SFX.combo();');

  let finished = false;
  let timer = null;
  const finish = () => {
    if (finished) return;
    finished = true;
    if (timer) clearTimeout(timer);
    window.removeEventListener('keydown', onKeyDown);
    overlay.remove();
    onDone?.();
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      finish();
    }
  };

  window.addEventListener('keydown', onKeyDown);
  overlay.querySelector('#llVsSkipBtn')?.addEventListener('click', finish);
  timer = setTimeout(finish, reduced ? 900 : 2400);
  return finish;
}

function renderDuelPuncakProgressStrip(results = [], activeRound = 1) {
  return [1, 2, 3]
    .map((num, idx) => {
      const res = results[idx];
      const cls = res ? (res.won ? 'is-win' : 'is-loss') : num === activeRound ? 'is-active' : '';
      const label = res ? (res.won ? 'Menang' : 'Kalah') : num === activeRound ? 'Berlangsung' : 'Menunggu';
      return `<div class="ll-dp-step ${cls}"><b>Babak ${num}</b><span>${label}</span></div>`;
    })
    .join('');
}

function generateRound1Questions() {
  return evalEngine(`
    (function(){
      const maxG = Math.max(3, typeof pGradeI === 'function' ? pGradeI() : 3);
      const out = [];
      const seen = new Set();
      const norm = (it) => {
        if (!it || !it.q || !Array.isArray(it.o) || !it.o.length) return null;
        if (typeof it.a === 'number') return it;
        return Object.assign({}, it, { a: 0, f: typeof it.f === 'string' ? { f: it.f, src: it.src || '' } : it.f });
      };
      if (typeof tplPool === 'function' && typeof pickTpl === 'function' && typeof genCase === 'function' && typeof genExamQ === 'function') {
        const gp = tplPool({ maxG: maxG, noEtc: true });
        for (let i = 0; i < 25 && out.length < 5; i++) {
          const t = pickTpl(gp.filter(x => !seen.has(x.id)), maxG);
          if (!t) break;
          seen.add(t.id);
          const c = genCase(t);
          const q = c ? norm(genExamQ(c)) : null;
          if (q) out.push(q);
        }
      }
      if (out.length < 5 && typeof activeCases === 'function' && typeof caseQ === 'function') {
        const pool = typeof shuffle === 'function' ? shuffle(activeCases().filter(c => typeof gI === 'function' ? gI(c.grade) >= Math.min(3, maxG - 1) : true)) : [];
        for (const c of pool) {
          if (out.length >= 5) break;
          const q = norm(caseQ(c));
          if (q) out.push(q);
        }
      }
      if (out.length < 5 && typeof FACTS !== 'undefined' && typeof factQ === 'function') {
        const fs = typeof shuffle === 'function' ? shuffle([...FACTS.values()]) : [...FACTS.values()];
        for (const f of fs) {
          if (out.length >= 5) break;
          out.push(norm(factQ(f)));
        }
      }
      return out.slice(0, 5);
    })()
  `) || [];
}

function runDuelPuncakRound1(session) {
  const save = getEngineSave();
  if (!save) return;
  const r = ensureRivalState(save, { isNewGame: false });
  const profile = getRivalProfile(r.id);

  playCinematicVsIntro(
    {
      round: 1,
      title: 'Ujian Kilat',
      subtitle: '5 soal berwaktu grade tertinggi',
    },
    () => {
      const qs = generateRound1Questions();
      if (!qs.length) {
        session.rounds.push({ round: 1, name: 'Ujian Kilat', won: true, playerScore: 5, rivalScore: 3, total: 5 });
        runDuelPuncakRound2(session);
        return;
      }

      const target = rivalDuelScore(save, 5);
      const targetSecPerQ = Math.max(4, Math.round((Number(target.ms) || 55000) / (5 * 1000)));
      window.__llDpR1Qs = qs;
      window.__llDpR1Done = (score, order, ans) => {
        delete window.__llDpR1Qs;
        delete window.__llDpR1Done;
        clearDialogAndLocks();
        let playerCorrect = 0;
        (order || []).forEach((it, idx) => {
          if (ans && ans[idx] === it.q.a) playerCorrect += 1;
        });
        const won = playerCorrect > target.score || (playerCorrect === target.score && score >= 60);
        session.rounds.push({
          round: 1,
          name: 'Ujian Kilat',
          won,
          playerScore: playerCorrect,
          rivalScore: target.score,
          total: 5,
        });

        const html = `
          <div class="box ll-dp-result-box">
            <h3><span>🏆 Final Nusantara · Hasil Babak 1/3</span><span class="mut">Ujian Kilat</span></h3>
            <div class="ll-dp-stepper">${renderDuelPuncakProgressStrip(session.rounds, 1)}</div>
            <div class="verdict ${won ? 'v-best' : 'v-wrong'}">${won ? 'BABAK 1 DIMENANGKAN' : 'RIVAL UNGGUL DI BABAK 1'}</div>
            <div class="ll-rv-award-pair" style="margin:8px 0">
              <div><span class="mut">${escapeHtml(save.name || 'Kamu')}</span><b>${playerCorrect}/5</b><small class="mut">Skor ${score}</small></div>
              <div><span class="mut">${escapeHtml(profile.name)}</span><b>${target.score}/5</b><small class="mut">${targetSecPerQ} dtk/soal</small></div>
            </div>
            <p class="mut">${escapeHtml(won ? 'Langkah awal yang mantap! Bersiaplah untuk Presentasi Kasus besar.' : `${profile.name} mengamankan babak pembuka, tetapi masih ada dua babak penentuan.`)}</p>
            <button type="button" class="btn gold" id="llDpNext2" style="width:100%">Lanjut ke Babak 2/3 · Presentasi Kasus ▶</button>
          </div>
        `;
        window.__llDpHtml = html;
        evalEngine('P(window.__llDpHtml); delete window.__llDpHtml;');
        document.getElementById('llDpNext2')?.addEventListener('click', () => {
          evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip();');
          runDuelPuncakRound2(session);
        });
      };

      evalEngine(`
        (function(){
          if (typeof sceneClass === 'function') sceneClass('Final Nusantara · Ujian Kilat');
          if (typeof setChars === 'function') setChars([{ w: ${JSON.stringify(r.id)}, pos: 'right', ex: 'think' }, { w: 'me', pos: 'left', ex: 'smirk' }]);
          runQuiz({ title: 'Duel Puncak 1/3 · Ujian Kilat', qs: window.__llDpR1Qs, secPerQ: 35, isSimRival: true }, window.__llDpR1Done);
        })()
      `);
    }
  );
}

function runDuelPuncakRound2(session) {
  const save = getEngineSave();
  if (!save) return;
  const r = ensureRivalState(save, { isNewGame: false });
  const profile = getRivalProfile(r.id);
  const caseItem = DUEL_PUNCAK_CASES[0];

  playCinematicVsIntro(
    {
      round: 2,
      title: 'Presentasi Kasus',
      subtitle: 'Tentukan pendekatan paling tajam bagi dewan juri',
    },
    () => {
      evalEngine(`
        (function(){
          if (typeof sceneOffice === 'function') sceneOffice('think');
          if (typeof setChars === 'function') setChars([{ w: ${JSON.stringify(r.id)}, pos: 'right', ex: 'think' }, { w: 'me', pos: 'left', ex: 'smirk' }]);
        })()
      `);

      const effStats = evalEngine(`
        (function(){
          var out = {};
          if (typeof eff === 'function') {
            ['ANL','TEL','KOM','KAR','INT','NET','STA'].forEach(function(k){ out[k] = eff(k); });
          }
          return out;
        })()
      `) || save.stats || {};

      const html = `
        <div class="box ll-dp-case-box">
          <h3><span>🎤 Final Nusantara · Babak 2/3</span><span class="mut">Presentasi Kasus</span></h3>
          <div class="ll-dp-stepper">${renderDuelPuncakProgressStrip(session.rounds, 2)}</div>
          <div class="pt-card" style="margin-top:8px">
            <b>${escapeHtml(caseItem.title)}</b><br>
            <span class="mut">${escapeHtml(caseItem.client)} · ${escapeHtml(caseItem.valueLabel)}</span>
            <p style="margin:6px 0 0;font-size:13px;line-height:1.45">${escapeHtml(caseItem.summary)}</p>
          </div>
          <div class="mut" style="margin:8px 0 6px">Pilih pendekatan presentasi (dinilai dari stat & sertifikasi yang kamu miliki):</div>
          <div class="ll-dp-approaches">
            ${caseItem.approaches
              .map((ap) => {
                const statAvg = Math.round(
                  ap.stats.reduce((acc, k) => acc + (Number(effStats[k]) || 0), 0) / ap.stats.length
                );
                const ownedCerts = ap.certs.filter((c) => Boolean(save.certs?.[c])).length;
                return `
                  <button type="button" class="opt ll-dp-approach-btn" data-dp-approach="${escapeHtml(ap.key)}">
                    <b>${escapeHtml(ap.label)}</b>
                    <div class="mut" style="margin-top:3px">${escapeHtml(ap.desc)}</div>
                    <div class="mut" style="margin-top:4px;font-size:11.5px;color:#ffd65a">
                      Fokus: ${ap.stats.join('/')} (rata ${statAvg}) · ${ownedCerts} sertifikat relevan
                    </div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `;

      window.__llDpHtml = html;
      evalEngine('P(window.__llDpHtml); delete window.__llDpHtml;');

      document.querySelectorAll('[data-dp-approach]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.dpApproach;
          const result = scoreCasePresentationRound({
            caseItem,
            approachKey: key,
            effStats,
            certs: save.certs || {},
            save,
          });
          session.rounds.push({
            round: 2,
            name: 'Presentasi Kasus',
            won: result.won,
            playerScore: result.playerScore,
            rivalScore: result.rivalScore,
            total: 100,
            approachLabel: result.approach.label,
          });

          evalEngine(result.won ? 'if (typeof SFX !== "undefined" && SFX.ok) SFX.ok();' : 'if (typeof SFX !== "undefined" && SFX.bad) SFX.bad();');

          const resHtml = `
            <div class="box ll-dp-result-box">
              <h3><span>🏆 Final Nusantara · Hasil Babak 2/3</span><span class="mut">Presentasi Kasus</span></h3>
              <div class="ll-dp-stepper">${renderDuelPuncakProgressStrip(session.rounds, 2)}</div>
              <div class="verdict ${result.won ? 'v-best' : 'v-wrong'}">${result.won ? 'PRESENTASI MEMUKAU DEWAN JURI' : `${escapeHtml(profile.name.toUpperCase())} LEBIH MEYAKINKAN`}</div>
              <div class="ll-rv-award-pair" style="margin:8px 0">
                <div><span class="mut">Skormu (${escapeHtml(result.approach.label)})</span><b>${result.playerScore}/100</b></div>
                <div><span class="mut">Skor ${escapeHtml(profile.name)}</span><b>${result.rivalScore}/100</b></div>
              </div>
              <p class="mut">Pendekatanmu menggabungkan rata-rata stat ${result.breakdown.statAvg} dan ${result.breakdown.certHits} sertifikat inti pada topik ini.</p>
              <button type="button" class="btn gold" id="llDpNext3" style="width:100%">Lanjut ke Babak 3/3 · Sidang Semu Final ▶</button>
            </div>
          `;
          window.__llDpHtml = resHtml;
          evalEngine('P(window.__llDpHtml); delete window.__llDpHtml;');
          document.getElementById('llDpNext3')?.addEventListener('click', () => {
            evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip();');
            runDuelPuncakRound3(session);
          });
        });
      });
    }
  );
}

function restoreFinalCourtNpcIfNeeded() {
  if (!activeFinalCourtSession) return;
  const saved = activeFinalCourtSession.savedTerbanding;
  if (saved) {
    window.__llRestoreFinalNpc = saved;
    evalEngine('if (typeof NPC !== "undefined" && window.__llRestoreFinalNpc) { NPC.terbanding = window.__llRestoreFinalNpc; delete window.__llRestoreFinalNpc; }');
  }
  activeFinalCourtSession = null;
}

function runDuelPuncakRound3(session) {
  const save = getEngineSave();
  if (!save) return;
  const r = ensureRivalState(save, { isNewGame: false });
  const profile = getRivalProfile(r.id);

  playCinematicVsIntro(
    {
      round: 3,
      title: 'Sidang Semu Final',
      subtitle: 'Penentuan Juara Konsultan Pajak Terbaik Nusantara',
    },
    () => {
      const rivalLook = buildRivalLookObject(r.id);
      window.__llDpNpcSwap = {
        n: `${profile.name} (Kuasa Final)`,
        role: `${profile.epithet} · ${r.firm || profile.firm}`,
        look: rivalLook,
      };

      const setup = evalEngine(`
        (function(){
          const origTerbanding = typeof NPC !== 'undefined' && NPC.terbanding ? Object.assign({}, NPC.terbanding) : null;
          if (typeof NPC !== 'undefined' && window.__llDpNpcSwap) {
            NPC.terbanding = window.__llDpNpcSwap;
            delete window.__llDpNpcSwap;
          }
          const maxG = Math.max(2, typeof pGradeI === 'function' ? pGradeI() : 3);
          let pool = typeof dArchPool === 'function' ? dArchPool('banding', 'badan', maxG) : [];
          if (!pool || pool.length < 2) pool = typeof dArchPool === 'function' ? dArchPool('sp2dk', 'badan', maxG) : [];
          if ((!pool || pool.length < 2) && typeof DISPUTES !== 'undefined') pool = [...DISPUTES.values()];
          const picked = typeof shuffle === 'function' ? shuffle(pool.slice()).slice(0, 2) : pool.slice(0, 2);
          const ctx = { V: 'PT Nusantara Energi Global Tbk', F: 'Nusantara', P: 'Adiwijaya', CITY: 'Jakarta', Y: '2026', kk: 'badan' };
          const F = picked.map(function(a){
            const fd = makeFinding(a, ctx, GRADES[Math.min(4, maxG)]);
            fd.valid = false;
            fd.acc = 44;
            return fd;
          });
          const D = {
            id: 'dp_court_' + (S.nid++),
            kind: 'banding',
            client: { name: 'PT Nusantara Energi Global Tbk', kind: 'Badan dalam negeri', kk: 'badan', sector: 'Energi' },
            grade: GRADES[Math.min(4, maxG)],
            F: F,
            stage: 'sidang',
            look: typeof genLook === 'function' ? genLook() : { g: 'm' },
            evx: {},
            given: {},
            docsDone: false,
            log: [],
            saved: 0,
            paid: 0,
            start: S.day
          };
          D.evs = typeof dEvidenceList === 'function' ? dEvidenceList(D) : F.map(function(x){ return x.ev; }).filter(Boolean);
          const t = {
            id: S.nid++,
            type: 'litigasi',
            grade: D.grade,
            stars: 5,
            title: 'Final Konsultan Pajak Terbaik Nusantara',
            client: D.client,
            hours: 0,
            due: S.day,
            data: { dsp: D.id, stage: 'sidang', isDuelPuncakFinal: true }
          };
          return { origTerbanding: origTerbanding, t: t, D: D };
        })()
      `);

      if (!setup) {
        restoreFinalCourtNpcIfNeeded();
        session.rounds.push({ round: 3, name: 'Sidang Semu Final', won: true, playerScore: 80, rivalScore: 65, total: 100 });
        finishDuelPuncak(session);
        return;
      }

      activeFinalCourtSession = {
        session,
        savedTerbanding: setup.origTerbanding,
      };

      window.__llDpCourtArgs = { t: setup.t, D: setup.D };
      evalEngine(`
        (function(){
          const args = window.__llDpCourtArgs;
          delete window.__llDpCourtArgs;
          if (args && typeof stageCourt === 'function') {
            stageCourt(args.t, args.D);
          }
        })()
      `);
    }
  );
}

function finishDuelPuncak(session) {
  const save = getEngineSave();
  if (!save) return;
  const r = ensureRivalState(save, { isNewGame: false });
  const profile = getRivalProfile(r.id);
  const outcome = computeDuelPuncakOutcome(session.rounds);
  const curYear = getGameYear(save.day);

  r.flags = r.flags && typeof r.flags === 'object' ? r.flags : {};
  if (r.flags.duelPuncakInvite) {
    r.flags.duelPuncakInvite.done = true;
  }
  r.flags.duelPuncakLastResult = {
    day: save.day,
    year: curYear,
    won: outcome.won,
    playerWins: outcome.playerWins,
    rivalWins: outcome.rivalWins,
    rounds: outcome.rounds,
  };

  recordMainDuelClash(save, {
    title: 'Duel Puncak · Final Konsultan Pajak Terbaik Nusantara',
    playerScore: outcome.playerWins,
    rivalScore: outcome.rivalWins,
    total: 3,
    win: outcome.won,
  });

  if (outcome.won) {
    r.bab = 6;
    r.flags.duelPuncakWon = true;
    r.flags.duelPuncakWinDay = save.day;
    r.nextClash = 'Rival Terakui · Rekan / Latihan Bersama';
    save.rep = (Number(save.rep) || 0) + 30;
    addRivalLog(save, `Memenangkan Duel Puncak Nusantara melawan ${profile.name} (${outcome.playerWins}–${outcome.rivalWins})! Bab 6: Pengakuan terbuka.`);
    if (Array.isArray(save.news)) {
      save.news.unshift(`FINAL NUSANTARA: ${save.name} mengalahkan ${profile.name} (${outcome.playerWins}–${outcome.rivalWins}) dan dinobatkan sebagai Konsultan Pajak Terbaik!`);
      if (save.news.length > 8) save.news.length = 8;
    }

    // Sync Rival Mythic IC right away on entering Bab 6
    window.__llSyncC3Registrations?.();
    evalEngine('if (typeof checkTro === "function") checkTro(); if (typeof save === "function") save(); if (typeof hud === "function") hud();');

    const roundRows = outcome.rounds
      .map(
        (rd) =>
          `<div class="pt-card"><b>Babak ${rd.round}: ${escapeHtml(rd.name)}</b> · <span style="color:${rd.won ? 'var(--green)' : 'var(--red)'}">${rd.won ? 'MENANG' : 'KALAH'}</span> (${rd.playerScore} vs ${rd.rivalScore})</div>`
      )
      .join('');

    window.__llDpFinalHtml = `
      <div class="box ll-dp-result-box">
        <h3><span>👑 Final Nusantara · Pemenang Mutlak!</span><span class="mut">${outcome.playerWins}–${outcome.rivalWins}</span></h3>
        <div class="verdict v-best">JUARA KONSULTAN PAJAK TERBAIK NUSANTARA</div>
        ${roundRows}
        <p class="mut" style="margin-top:8px">Reputasi +30. ${escapeHtml(profile.name)} menantimu di luar ruang sidang.</p>
        <button type="button" class="btn gold" id="llDpToBab6" style="width:100%">Temui ${escapeHtml(profile.name)} (Bab 6: Pengakuan) ▶</button>
      </div>
    `;
    clearDialogAndLocks();
    evalEngine('P(window.__llDpFinalHtml); delete window.__llDpFinalHtml;');
    document.getElementById('llDpToBab6')?.addEventListener('click', () => {
      playBab6Pengakuan();
    });
    return;
  }

  // Loss: zero money penalty, respectful quote, retry after 144 game days (1 year)
  const retryDay = setDuelPuncakLossCooldown(save, save.day);
  delete r.flags.duelPuncakNextYear;
  r.nextClash = `Final Terbaik Nusantara (ulang hari ${retryDay})`;
  addRivalLog(save, `Duel Puncak Nusantara dimenangkan ${profile.name} (${outcome.rivalWins}–${outcome.playerWins}). Siap ditantang ulang dalam 1 tahun (hari ke-${retryDay}).`);
  evalEngine('if (typeof save === "function") save(); if (typeof hud === "function") hud();');

  const lossLine = rivalSay(r, 'duel_puncak_loss', { nama: save.name || 'Rekan' });
  window.__llDpLossLines = [
    { w: r.id, pos: 'right', ex: 'smile', t: lossLine },
    { w: 'me', pos: 'left', ex: 'think', t: 'Pertarungan yang luar biasa. Tahun depan aku akan datang lebih siap lagi.' },
  ];
  evalEngine(`
    (function(){
      if (typeof sceneAward === 'function') sceneAward();
      say(window.__llDpLossLines, function(){
        delete window.__llDpLossLines;
        if (typeof lobby === 'function') lobby();
      });
    })()
  `);
}

export function playBab6Pengakuan() {
  const save = getEngineSave();
  if (!save) return false;
  const r = ensureRivalState(save, { isNewGame: false });
  const rivalId = r.id === 'satya' ? 'satya' : 'aruna';
  const profile = getRivalProfile(rivalId);
  const nama = save.name || 'Rekan';

  r.bab = 6;
  window.__llSyncC3Registrations?.();

  const lines =
    rivalId === 'aruna'
      ? [
          { w: 'narr', t: 'Di lobi utama gedung persidangan, hiruk pikuk final perlahan mereda. Aruna berdiri dekat jendela senja sambil merapikan berkasnya.' },
          { w: 'aruna', pos: 'right', ex: 'think', t: '…Oke. Kali ini aku nggak punya alasan. Kamu memang lebih baik.' },
          { w: 'me', pos: 'left', ex: 'neutral', t: 'Kamu memaksaku mengeluarkan semua hal yang pernah kupelajari sejak hari pertama Brevet, Aruna.' },
          { w: 'aruna', pos: 'right', ex: 'smile', t: 'Aneh, ya. Ternyata kalah darimu nggak semenyakitkan yang kubayangkan.' },
          { w: 'aruna', pos: 'right', ex: 'talk', t: 'Selama ini aku selalu mengukur keberhasilan dari seberapa jauh aku berlari di depanmu. Padahal justru kejar-kejaran kitalah yang membuat kita sampai di puncak.' },
          { w: 'me', pos: 'left', ex: 'smile', t: 'Kalau begitu, bagaimana langkah kita setelah malam ini?' },
          { w: 'aruna', pos: 'right', ex: 'smirk', t: 'Terserah sang juara, dong. Kamu mau kita berjalan berdampingan… atau tetap jadi lawan tanding paling berbahaya di negeri ini?' },
        ]
      : [
          { w: 'narr', t: 'Di teras gedung Pengadilan Pajak, lampu kota mulai menyala. Satya menutup buku catatannya dengan tenang lalu menatap lurus kepadamu.' },
          { w: 'satya', pos: 'right', ex: 'neutral', t: `Angka tidak pernah berbohong, ${nama}. Dan angkanya bilang kamu menang.` },
          { w: 'me', pos: 'left', ex: 'neutral', t: 'Keunggulan kita cuma terpaut tipis di momen penentuan, Satya. Ketelitianmu hampir menutup semua celahku.' },
          { w: 'satya', pos: 'right', ex: 'smile', t: 'Aku mengakuinya. Bukan karena terpaksa, tapi karena kamu memang pantas.' },
          { w: 'satya', pos: 'right', ex: 'talk', t: 'Dari meja sebelah saat kita masih magang sampai ruang sidang final hari ini, standar profesiku terus terangkat karena harus mengimbangimu.' },
          { w: 'me', pos: 'left', ex: 'smile', t: 'Sekarang kita sama-sama sudah berdiri di tingkat tertinggi, Satya.' },
          { w: 'satya', pos: 'right', ex: 'smirk', t: 'Pertanyaan berikutnya sederhana: apakah kita akan menggabungkan kekuatan, atau terus menguji satu sama lain sebagai rival?' },
        ];

  window.__llBab6Lines = lines;
  clearDialogAndLocks();
  evalEngine(`
    (function(){
      if (typeof P === 'function') P('');
      if (typeof sceneAward === 'function') sceneAward();
      const bgfade = document.getElementById('bgfade');
      if (bgfade) bgfade.remove();
      document.querySelectorAll('.doorfx40').forEach(function(el){ el.remove(); });
      if (typeof setChars === 'function') setChars([{ w: ${JSON.stringify(rivalId)}, pos: 'right', ex: 'think' }]);
      say(window.__llBab6Lines, function(){
        delete window.__llBab6Lines;
        if (typeof window.__llShowBab6Choice === 'function') window.__llShowBab6Choice();
      });
    })()
  `);
  return true;
}

export function recruitRivalNow({ silentDialog = false, after = null } = {}) {
  const save = getEngineSave();
  if (!save) return false;
  const r = ensureRivalState(save, { isNewGame: false });
  const rivalId = r.id === 'satya' ? 'satya' : 'aruna';
  const profile = getRivalProfile(rivalId);

  r.bab = 6;
  r.recruited = true;
  r.nextClash = 'Latihan Bersama · Rekan Sejati';
  window.__llSyncC3Registrations?.();

  evalEngine(`
    (function(){
      if (typeof ICS !== 'undefined' && ICS.has('rival') && typeof icd === 'function') {
        const x = icd('rival');
        if (x) {
          x.met = true;
          x.aff = Math.max(60, Number(x.aff) || 0);
          x.grade = 'SS';
        }
      }
      if (S.track === 'own') {
        const entListArr = typeof entList === 'function' ? entList() : [];
        const targetEnt = entListArr.find(e => e.t === 'kkp') || entListArr[0];
        if (targetEnt) {
          targetEnt.firm = targetEnt.firm || { since: S.day, name: targetEnt.name };
          if (!targetEnt.partners.includes('rival')) targetEnt.partners.push('rival');
          if (targetEnt.t === 'kkp' && S._p && Array.isArray(S._p.partners) && !S._p.partners.includes('rival')) {
            S._p.partners.push('rival');
          }
        } else {
          S.partners = Array.isArray(S.partners) ? S.partners : [];
          if (!S.partners.includes('rival')) S.partners.push('rival');
        }
      }
      if (typeof checkTro === 'function') checkTro();
      if (typeof save === 'function') save();
      if (typeof hud === 'function') hud();
    })()
  `);

  addRivalLog(save, `${profile.name} resmi direkrut sebagai Partner Mythic (ciri khusus: Rival Sejati +8% akurasi tim pada topik keahliannya).`);
  pushRivalMsg(save, {
    text: rivalSay(rivalId, 'rekrut_join', { nama: save.name || 'Rekan' }),
    force: true,
  });

  if (silentDialog) {
    after?.();
    return true;
  }

  const joinLine = rivalSay(rivalId, 'rekrut_join', { nama: save.name || 'Rekan' });
  window.__llRekrutLines = [
    { w: rivalId, pos: 'right', ex: 'smile', t: joinLine, fx: () => evalEngine('if (typeof cutin === "function") cutin("RIVAL DIREKRUT!", "#ffd65a");') },
    { w: 'narr', t: `${profile.name} kini bergabung sebagai Karakter Penting Mythic (Rival Sejati: +8% akurasi tim pada topik keahlian ${profile.name}, dan duel Jumat menjadi Latihan Bersama berhadiah XP).` },
  ];
  evalEngine(`
    (function(){
      say(window.__llRekrutLines, function(){
        delete window.__llRekrutLines;
        if (typeof window.__llAfterRivalRecruit === 'function') {
          const fn = window.__llAfterRivalRecruit;
          delete window.__llAfterRivalRecruit;
          fn();
        } else if (typeof lobby === 'function') {
          lobby();
        }
      });
    })()
  `);
  if (typeof after === 'function') {
    window.__llAfterRivalRecruit = after;
  }
  return true;
}

function showBab6ChoiceModal() {
  const save = getEngineSave();
  if (!save) return;
  const r = ensureRivalState(save, { isNewGame: false });
  const profile = getRivalProfile(r.id);

  window.__llBab6ChoiceHtml = `
    <h3>🤝 Pengakuan Sang Rival · ${escapeHtml(profile.name)}</h3>
    <p class="mut">Bab 6 telah terbuka dan ${escapeHtml(profile.name)} siap bergabung sebagai Partner Mythic dengan ciri khusus <b>Rival Sejati</b> (+8% akurasi tim di bidang keahliannya + Latihan Bersama tiap Jumat).</p>
    <button type="button" class="btn gold" id="llBab6JoinNow" style="width:100%;margin-top:8px">Bergabunglah denganku</button>
    <button type="button" class="btn ghost" id="llBab6KeepRival" style="width:100%;margin-top:6px">Kita tetap saling menantang</button>
  `;
  evalEngine(`
    (function(){
      const m = modal(window.__llBab6ChoiceHtml);
      delete window.__llBab6ChoiceHtml;
      window.__llBab6Modal = m;
    })()
  `);

  document.getElementById('llBab6JoinNow')?.addEventListener('click', () => {
    evalEngine('try { closeModal(); } catch(e) {}');
    recruitRivalNow();
  });

  document.getElementById('llBab6KeepRival')?.addEventListener('click', () => {
    evalEngine('try { closeModal(); } catch(e) {}');
    r.recruited = false;
    r.nextClash = 'Terbuka untuk Direkrut (App Rival)';
    addRivalLog(save, `Memilih tetap saling menantang dengan ${profile.name}. Opsi Rekrut tetap tersedia di aplikasi Rival.`);
    evalEngine('if (typeof checkTro === "function") checkTro(); if (typeof save === "function") save(); if (typeof lobby === "function") lobby();');
  });
}

function clearDialogAndLocks() {
  evalEngine(`
    (function(){
      if (typeof Q !== 'undefined' && Array.isArray(Q)) Q.length = 0;
      if (typeof DLG !== 'undefined') DLG = null;
      if (typeof QT !== 'undefined' && QT) { clearInterval(QT); QT = null; }
      if (typeof voiceStop === 'function') try { voiceStop(); } catch(e) {}
      const d = document.getElementById('dlg');
      if (d) d.classList.add('hidden');
      const stg = document.getElementById('stage');
      if (stg) stg.onclick = null;
      const p = document.getElementById('panel');
      if (p) p.classList.remove('lock');
      const appEl = document.getElementById('app');
      if (appEl) appEl.classList.remove('is-dialog');
      if (typeof closeModal === 'function') try { closeModal(); } catch(e) {}
    })()
  `);
}

export function startDuelPuncak(returnTo = 'lobby') {
  const save = getEngineSave();
  if (!save) return false;
  const r = ensureRivalState(save, { isNewGame: false });
  const profile = getRivalProfile(r.id);
  r.bab = Math.max(5, r.bab || 5);
  clearDialogAndLocks();
  const session = {
    returnTo,
    rounds: [],
    rivalId: r.id,
    rivalName: profile.name,
  };
  runDuelPuncakRound1(session);
  return true;
}

export function runFridayTrainingTogether(save) {
  if (!save?.rival?.recruited) return false;
  const r = ensureRivalState(save, { isNewGame: false });
  const weekIdx = Math.floor(Math.max(0, Number(save.day) || 0) / 6);
  if (r.flags?.lastFridayTrainWeek === weekIdx) return false;
  r.flags.lastFridayTrainWeek = weekIdx;
  const profile = getRivalProfile(r.id);

  window.__llTrainStart = () => {
    const qs = evalEngine(`
      (function(){
        const pool = typeof shuffle === 'function' ? shuffle(factPool({ cap: Math.max(2, typeof pGradeRaw === 'function' ? pGradeRaw() + 1 : 3) })) : [];
        return pool.slice(0, 3);
      })()
    `) || [];
    if (!qs.length) {
      evalEngine('if (typeof goWork === "function") goWork();');
      return;
    }
    window.__llTrainItems = qs;
    window.__llTrainDone = (ok, n) => {
      delete window.__llTrainItems;
      delete window.__llTrainDone;
      const bonusXp = 20 + ok * 8;
      evalEngine(`
        (function(){
          if (typeof addXP === 'function') addXP(${bonusXp});
          if (typeof icGain === 'function' && typeof ICS !== 'undefined' && ICS.has('rival')) icGain('rival', 25);
          if (typeof save === 'function') save();
        })()
      `);
      addRivalLog(save, `Latihan Bersama Jumat bersama ${profile.name}: ${ok}/${n} tepat (+${bonusXp} XP, tanpa penalti rekor).`);
      evalEngine(`
        (function(){
          const m = modal('<h3>🤝 Latihan Bersama · ${escapeHtml(profile.name)}</h3><div class="verdict v-best">${ok}/${n} tepat · +${bonusXp} XP</div><p class="mut">Persiapan mingguan selesai tanpa memengaruhi rekor menang–kalah. Saatnya memulai tugas hari ini!</p><button class="btn gold" id="llTrainGo" style="width:100%">Masuk Kerja</button>');
          on('#llTrainGo', function(){ closeModal(); if (typeof goWork === 'function') goWork(); }, m);
        })()
      `);
    };
    evalEngine(`
      (function(){
        v3Quiz({ title: 'Latihan Bersama · ' + ${JSON.stringify(profile.name)}, sub: '3 soal pemanasan Jumat (+XP, tanpa rekor kalah)', items: window.__llTrainItems, penalty: false }, window.__llTrainDone);
      })()
    `);
  };

  window.__llTrainLines = [
    { w: r.id, pos: 'right', ex: 'smile', t: r.id === 'aruna' ? 'Hari Jumat! Ayo pemanasan 3 soal cepat dulu sebelum kita berhadapan dengan berkas klien.' : 'Selamat pagi. Seperti janji kita, mari lakukan sesi latihan singkat bersama sebelum jam kerja dimulai.' },
  ];
  evalEngine(`
    (function(){
      if (typeof sceneOffice === 'function') sceneOffice('smile');
      say(window.__llTrainLines, function(){
        delete window.__llTrainLines;
        if (typeof window.__llTrainStart === 'function') {
          const fn = window.__llTrainStart;
          delete window.__llTrainStart;
          fn();
        }
      });
    })()
  `);
  return true;
}

export function injectDuelPuncakInboxCard() {
  const save = getEngineSave();
  if (!save?.rival) return;
  const inv = save.rival.flags?.duelPuncakInvite;
  if (!inv || inv.done || (save.day || 0) > (inv.dueDay || 0)) return;
  const panel = document.getElementById('panel');
  const firstBox = panel?.querySelector('.box');
  if (!panel || !firstBox || panel.querySelector('#llDpInboxCard')) return;

  const r = save.rival;
  const profile = getRivalProfile(r.id);
  const daysLeft = Math.max(0, (inv.dueDay || 0) - (save.day || 0));

  const card = document.createElement('div');
  card.id = 'llDpInboxCard';
  card.className = 'box ll-rv-arena-card is-moot';
  card.innerHTML = `
    <div class="ll-rv-arena-card-head">
      <div>
        <span class="ll-rv-arena-tag">👑 BAB 5 · DUEL PUNCAK</span>
        <h3 style="margin:4px 0 2px">${escapeHtml(inv.title || 'Final Konsultan Pajak Terbaik Nusantara')}</h3>
        <div class="mut">Penantang final: <b>${escapeHtml(profile.name)}</b> · Berlaku ${daysLeft} hari lagi · 3 babak beruntun (Ujian Kilat, Presentasi Kasus, Sidang Semu)</div>
      </div>
      <button type="button" class="btn gold" id="llDpStartInboxBtn">Mulai Final 🏆</button>
    </div>
  `;
  firstBox.insertAdjacentElement('afterend', card);
  card.querySelector('#llDpStartInboxBtn')?.addEventListener('click', () => {
    evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip();');
    startDuelPuncak('office');
  });
}

export function checkAndScheduleDuelPuncakDaily(save) {
  if (!save?.rival) return { invited: false, expired: false };
  const expired = expireDuelPuncakInviteIfNeeded(save);
  if (expired) {
    addRivalLog(save, 'Undangan Final Konsultan Pajak Terbaik Nusantara melewati tenggat 7 hari.');
  }
  const gradeIndex = evalEngine('typeof pGradeI === "function" ? pGradeI() : 0');
  const inv = scheduleDuelPuncakInvite(save, {
    gradeIndex: typeof gradeIndex === 'number' ? gradeIndex : undefined,
    currentYear: getGameYear(save.day),
  });
  if (inv) {
    const profile = getRivalProfile(save.rival.id);
    addRivalLog(save, `Undangan Final Konsultan Pajak Terbaik Nusantara vs ${profile.name} diterima (berlaku 7 hari)!`);
    pushRivalMsg(save, {
      text:
        save.rival.id === 'aruna'
          ? `Undangan Final Konsultan Pajak Terbaik Nusantara sudah turun, ${save.name || 'Rekan'}! Cuma berlaku 7 hari — temui aku di panggung puncak!`
          : `Undangan Final Konsultan Pajak Terbaik Nusantara sudah masuk ke kotak masuk kita, ${save.name || 'Rekan'}. Mari selesaikan rivalitas kita dalam 3 babak.`,
      force: true,
    });
    return { invited: true, expired: Boolean(expired), invite: inv };
  }
  return { invited: false, expired: Boolean(expired) };
}

export function installDuelPuncakHooks() {
  if (duelPuncakHooksInstalled) return;
  duelPuncakHooksInstalled = true;

  window.__llShowBab6Choice = showBab6ChoiceModal;
  window.__llCheckDuelPuncakDaily = checkAndScheduleDuelPuncakDaily;
  window.__llInjectDuelPuncakInbox = injectDuelPuncakInboxCard;
  window.__llRecruitRivalNow = recruitRivalNow;
  window.__llStartDuelPuncak = startDuelPuncak;
  window.__llRunFridayTraining = runFridayTrainingTogether;

  window.__llDuelPuncakCallbacks = {
    isFinalCourtTask: (t) => Boolean(t?.data?.isDuelPuncakFinal),
    onFinalCourtStageDone: (t, D, sc) => {
      const session = activeFinalCourtSession?.session;
      restoreFinalCourtNpcIfNeeded();
      const won = sc >= 0.6;
      const playerPct = Math.round(clampPct(sc * 100));
      const rivalPct = won ? Math.max(42, playerPct - 14) : Math.min(92, playerPct + 12);
      if (session) {
        session.rounds.push({
          round: 3,
          name: 'Sidang Semu Final',
          won,
          playerScore: playerPct,
          rivalScore: rivalPct,
          total: 100,
        });
        finishDuelPuncak(session);
      } else {
        evalEngine('if (typeof lobby === "function") lobby();');
      }
      return won ? 'best' : 'risky';
    },
    restoreFinalNpc: restoreFinalCourtNpcIfNeeded,
  };

  try {
    (0, eval)(`
      (function(){
        const dpcb = window.__llDuelPuncakCallbacks;
        if (!dpcb) return;

        if (typeof stageDone === 'function' && !stageDone.__llC3Wrapped) {
          const _origStageDoneC3 = stageDone;
          stageDone = function(t, D, sc, topic, html, after){
            if (dpcb.isFinalCourtTask(t)) {
              return dpcb.onFinalCourtStageDone(t, D, sc);
            }
            return _origStageDoneC3.apply(this, arguments);
          };
          stageDone.__llC3Wrapped = true;
        }

        if (typeof office === 'function' && !office.__llC3Wrapped) {
          const _origOfficeC3 = office;
          office = function(){
            const res = _origOfficeC3.apply(this, arguments);
            if (typeof window.__llInjectDuelPuncakInbox === 'function') window.__llInjectDuelPuncakInbox();
            return res;
          };
          office.__llC3Wrapped = true;
        }

        if (typeof lobby === 'function' && !lobby.__llC3FinalGuard) {
          const _origLobbyC3 = lobby;
          lobby = function(){
            dpcb.restoreFinalNpc();
            return _origLobbyC3.apply(this, arguments);
          };
          lobby.__llC3FinalGuard = true;
        }

        if (typeof simEnd === 'function' && !simEnd.__llC3FinalGuard) {
          const _origSimEndC3 = simEnd;
          simEnd = function(){
            dpcb.restoreFinalNpc();
            return _origSimEndC3.apply(this, arguments);
          };
          simEnd.__llC3FinalGuard = true;
        }
      })();
    `);
  } catch (err) {
    console.warn('AIS-C3 Duel Puncak hooks failed:', err);
  }

  if (isRivalDebugEnabled()) {
    window.LLRival = Object.assign(window.LLRival || {}, {
      triggerDuelPuncak: ({ launch = false } = {}) => {
        const save = getEngineSave();
        if (!save) return null;
        const r = ensureRivalState(save, { isNewGame: false });
        r.bab = 5;
        r.rec.w = Math.max(8, Number(r.rec?.w) || 0);
        r.flags.mainDuelWins = Math.max(8, Number(r.flags?.mainDuelWins) || 0);
        r.flags.duelPuncakNextYear = 0;
        r.flags.duelPuncakRetryDay = 0;
        r.flags.duelPuncakInviteCooldownDay = 0;
        const day = Math.max(144, Number(save.day) || 0);
        if ((Number(save.day) || 0) < 144) save.day = 144;
        const inv = {
          id: `dp_y${getGameYear(save.day)}_${day}`,
          title: 'Final Konsultan Pajak Terbaik Nusantara',
          year: getGameYear(save.day),
          createdDay: save.day,
          dueDay: save.day + 7,
          done: false,
        };
        r.flags.duelPuncakInvite = inv;
        r.flags.unread = true;
        r.nextClash = 'Final Terbaik Nusantara (tenggat 7 hari)';
        evalEngine('if (typeof save === "function") save(); if (typeof hud === "function") hud();');
        if (launch) {
          startDuelPuncak(save.phase === 'kerja' ? 'office' : 'lobby');
        }
        return inv;
      },
      startDuelPuncak: () => startDuelPuncak(getEngineSave()?.phase === 'kerja' ? 'office' : 'lobby'),
      playPengakuan: () => playBab6Pengakuan(),
      recruitRival: (opts) => recruitRivalNow(opts),
      playCinematicVsIntro: (opts, cb) => playCinematicVsIntro(opts, cb),
    });
  }
}

function clampPct(n) {
  return Math.max(0, Math.min(100, Number(n) || 0));
}
