import {
  RANK_NAMES,
  addRivalLog,
  computeNextClashLabel,
  ensureRivalState,
  getRivalProfile,
  growRivalDaily,
  isRivalDebugEnabled,
  pushRivalMsg,
  rivalDuelScore,
  rivalPower,
  rivalSay,
  syncRivalCerts,
  syncRivalFirmInRankings,
} from './state.js';
import { getCurrentRivalId, getEngineSave, prewarmRivalAssets, renderRivalPortraitHtml } from './dialog.js';
import { ensureC2Flags } from './arenaLogic.js';

let sceneHooksInstalled = false;
let isPlayingRivalCutscene = false;

const GRADE_TIERS_FALLBACK = {
  C: [0, 1],
  B: [2],
  A: [3, 4],
  S: [5, 6],
  SS: [7],
};
const GRADES_LIST = ['C', 'B', 'A', 'S', 'SS'];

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

function getCertNameMap() {
  return evalEngine('typeof CERT_NAME !== "undefined" ? CERT_NAME : {}') || {};
}

function syncSeenPlayerCerts(save) {
  if (!save || !save.rival) return;
  save.rival.flags = save.rival.flags && typeof save.rival.flags === 'object' ? save.rival.flags : {};
  const earned = Object.keys(save.certs || {}).filter((k) => Boolean(save.certs[k]));
  if (!Array.isArray(save.rival.flags.seenPlayerCerts)) {
    save.rival.flags.seenPlayerCerts = earned;
    return;
  }
  const prevSet = new Set(save.rival.flags.seenPlayerCerts);
  const newlyEarned = earned.filter((id) => !prevSet.has(id));
  if (!newlyEarned.length) return;

  save.rival.flags.seenPlayerCerts = Array.from(new Set([...save.rival.flags.seenPlayerCerts, ...newlyEarned]));
  if (save.rival.bab >= 2) {
    const certNames = getCertNameMap();
    const certLabel = certNames[newlyEarned[0]] || newlyEarned[0];
    syncRivalCerts(save, save.rival);
    pushRivalMsg(save, {
      key: 'exam_pass',
      vars: { cert: certLabel },
      force: false,
    });
    addRivalLog(save, `Menanggapi kelulusan ${certLabel}.`);
  }
}

function buildWeeklyDuelQuestions(save) {
  return evalEngine(`
    (function(){
      if (typeof activeCases !== 'function' || typeof caseQ !== 'function') return [];
      const all = activeCases().filter(c => c && c.type !== 'review');
      if (!all.length) return [];
      const pgi = typeof pGradeI === 'function' ? pGradeI() : 0;
      const g = (typeof GRADES !== 'undefined' && GRADES[pgi]) ? GRADES[pgi] : 'C';
      const gt = (typeof GRADE_TIERS !== 'undefined' && GRADE_TIERS[g]) ? GRADE_TIERS[g] : [0, 1];
      const maxTier = Math.max(...gt);
      let pool = all.filter(c => gt.includes(c.tier));
      if (pool.length < 3) {
        pool = all.filter(c => c.tier <= maxTier);
      }
      if (pool.length < 3) {
        pool = all.slice();
      }
      const picked = typeof shuffle === 'function' ? shuffle(pool.slice()).slice(0, 3) : pool.slice(0, 3);
      return picked.map(c => {
        const q = caseQ(c);
        return typeof caseClue === 'function' ? caseClue(q) : q;
      });
    })()
  `) || [];
}

function playBab1Intro(save, afterCb) {
  const rivalId = getCurrentRivalId(save);
  const profile = getRivalProfile(rivalId);
  const r = save.rival;

  isPlayingRivalCutscene = true;
  r.flags.bab1Done = true;
  r.flags.unread = true;
  r.flags.unreadMsgs = true;
  addRivalLog(save, `Seangkatan di Nusantara Tax Advisory bersama ${profile.name}.`);
  pushRivalMsg(save, { key: 'bab1', force: true });

  evalEngine(`
    (function(){
      if (isSat()) return;
      S.phase = 'kerja';
      S.hours = maxHours();
      genTasks();
      hud();
      sceneOffice('smile');
      S.flags.greet = 1;
      log('Rival seangkatan: ' + ${JSON.stringify(profile.name)});
      save();
    })()
  `);

  prewarmRivalAssets(rivalId);

  const playerName = save.name || 'Rekan';
  const partnerClosing =
    rivalId === 'aruna'
      ? 'Deal. Jangan santai dulu—lihat saja siapa yang skornya paling rapi di evaluasi nanti!'
      : `Senang mendengarnya, ${playerName}. Mari buktikan lewat hasil kerja nyata hari ini.`;

  window.__llRivalCutsceneLines = [
    {
      w: 'ratna',
      pos: 'right',
      ex: 'talk',
      t: `Selamat pagi, ${playerName}. Ini meja kerjamu—dan di sebelahmu ada rekan seangkatan baru di Nusantara Tax Advisory.`,
    },
    {
      w: rivalId,
      pos: 'center',
      ex: 'smile',
      t: rivalSay(r, 'bab1', { nama: playerName }),
    },
    {
      w: 'me',
      pos: 'left',
      ex: 'smile',
      t: `Salam kenal, ${profile.name}. Aku juga tidak berniat ketinggalan—ayo bersaing sehat di sini!`,
    },
    {
      w: rivalId,
      pos: 'center',
      ex: 'neutral',
      t: partnerClosing,
    },
  ];
  window.__llRivalCutsceneDone = () => {
    isPlayingRivalCutscene = false;
    delete window.__llRivalCutsceneLines;
    delete window.__llRivalCutsceneDone;
    evalEngine(`toast('Rival baru: ' + ${JSON.stringify(profile.name)})`);
    window.__llSyncLobby?.();
    if (typeof afterCb === 'function') afterCb();
  };

  evalEngine('say(window.__llRivalCutsceneLines, window.__llRivalCutsceneDone);');
}

function playFridayWeeklyDuel(save) {
  const rivalId = getCurrentRivalId(save);
  const profile = getRivalProfile(rivalId);
  const r = save.rival;
  const weekIdx = Math.floor((Number(save.day) || 0) / 6);
  const qs = buildWeeklyDuelQuestions(save);
  if (!qs.length) return false;

  isPlayingRivalCutscene = true;
  r.flags.lastDuelWeek = weekIdx;
  r.flags.unread = true;

  evalEngine(`
    (function(){
      S.phase = 'kerja';
      S.hours = maxHours();
      genTasks();
      hud();
      sceneOffice('neutral');
      save();
    })()
  `);

  prewarmRivalAssets(rivalId);

  const playerName = save.name || 'Rekan';
  window.__llRivalDuelStart = () => {
    const startedAt = Date.now();
    window.__llRivalDuelQs = qs;
    window.__llRivalDuelFinish = (score, order, ans) => {
      delete window.__llRivalDuelQs;
      delete window.__llRivalDuelFinish;
      const elapsedMs = Math.max(2500, Date.now() - startedAt);
      let playerCorrect = 0;
      (order || []).forEach((it, idx) => {
        if (ans && ans[idx] === it.q.a) playerCorrect += 1;
      });

      const nSoal = Math.max(1, (order || []).length || qs.length);
      const rivalRes = rivalDuelScore(save, nSoal);
      const tie = playerCorrect === rivalRes.score;
      const win = playerCorrect > rivalRes.score || (tie && elapsedMs <= rivalRes.ms);

      const f = ensureC2Flags(save);
      r.rec = r.rec || { w: 0, l: 0 };
      if (win) {
        r.rec.w += 1;
        f.mainDuelWins = (f.mainDuelWins || 0) + 1;
        f.yrDuel.w = (f.yrDuel.w || 0) + 1;
        save.kpi = (save.kpi || 0) + 6;
        save.kpiYear = (save.kpiYear || 0) + 6;
        save.rep = (save.rep || 0) + 2;
      } else {
        r.rec.l += 1;
        f.yrDuel.l = (f.yrDuel.l || 0) + 1;
      }

      const pSec = (elapsedMs / 1000).toFixed(1);
      const rSec = (rivalRes.ms / 1000).toFixed(1);

      r.flags.recentClashes = Array.isArray(r.flags.recentClashes) ? r.flags.recentClashes : [];
      r.flags.recentClashes.unshift({
        day: save.day || 0,
        title: `Duel Jumat Mg ${weekIdx + 1}`,
        playerScore: playerCorrect,
        rivalScore: rivalRes.score,
        total: nSoal,
        win,
      });
      if (r.flags.recentClashes.length > 10) r.flags.recentClashes.length = 10;

      const msgKey = win ? 'duel_win_player' : tie ? 'duel_tie_player' : 'duel_loss_player';
      addRivalLog(
        save,
        `Duel Mingguan (${playerCorrect}/${nSoal} vs ${rivalRes.score}/${nSoal}) — ${win ? 'Menang' : 'Kalah'}.`
      );
      pushRivalMsg(save, { key: msgKey, force: false });
      r.nextClash = computeNextClashLabel(save, r);

      const quote = rivalSay(r, win ? 'duel_win_player' : 'duel_loss_player', {
        nama: playerName,
        w: r.rec.w,
        l: r.rec.l,
      });

      evalEngine(`
        (function(){
          if (typeof addXP === 'function') addXP(${win ? 20 : 10});
          if (typeof save === 'function') save();
          if (typeof hud === 'function') hud();
          if (typeof sceneOffice === 'function') sceneOffice(${JSON.stringify(win ? 'smile' : 'neutral')});
        })()
      `);

      const reviewHtml = (order || [])
        .map((it, k) => {
          const hit = ans && ans[k] === it.q.a;
          const correctText = it.q.o?.[it.q.a] || '-';
          return `
            <div style="margin:6px 0;font-size:12.5px;border-left:3px solid ${hit ? 'var(--green)' : 'var(--red)'};padding-left:6px">
              ${hit ? '✅' : '❌'} ${escapeHtml(it.q.q)}<br>
              Kunci: <b>${escapeHtml(correctText)}</b><br>
              <span class="mut">${escapeHtml(it.q.c?.explanation || '')}</span>
            </div>
          `;
        })
        .join('');

      const verdictHtml = `
        <h3>⚔️ Hasil Duel Mingguan · ${escapeHtml(profile.name)}</h3>
        <div class="verdict ${win ? 'v-best' : 'v-wrong'}">
          ${win ? 'MENANG DUEL!' : 'KALAH TIPIS'}
        </div>
        <div class="grid2" style="margin:8px 0">
          <div class="box" style="margin:0;padding:8px;text-align:center">
            <div class="mut">${escapeHtml(playerName)}</div>
            <b style="font-size:18px;color:var(--gold)">${playerCorrect}/${nSoal} benar</b>
            <div class="mut">${pSec} dtk</div>
          </div>
          <div class="box" style="margin:0;padding:8px;text-align:center">
            <div class="mut">${escapeHtml(profile.name)}</div>
            <b style="font-size:18px;color:#4fd1ff">${rivalRes.score}/${nSoal} benar</b>
            <div class="mut">${rSec} dtk</div>
          </div>
        </div>
        <div class="stmt">“${escapeHtml(quote)}”</div>
        <div class="mut" style="margin:6px 0">
          Rekor bentrok: <b>${r.rec.w} Menang – ${r.rec.l} Kalah</b>
          ${win ? ' · Hadiah: KPI +6, Reputasi +2, XP +20' : ' · XP +10'}
        </div>
        <details style="margin:6px 0"><summary>Pembahasan (${nSoal} soal)</summary>${reviewHtml}</details>
        <button class="btn gold" id="llDuelContinue" style="width:100%;margin-top:8px">Lanjut kerja</button>
      `;

      isPlayingRivalCutscene = false;
      window.__llRivalDuelHtml = verdictHtml;
      evalEngine(`
        (function(){
          const m = modal(window.__llRivalDuelHtml);
          delete window.__llRivalDuelHtml;
          on('#llDuelContinue', () => {
            closeModal();
            if (typeof office === 'function') office();
          }, m);
        })()
      `);
    };

    evalEngine(`
      runQuiz(
        { title: ${JSON.stringify(`Duel Mingguan · ${profile.name}`)}, qs: window.__llRivalDuelQs, secPerQ: 60 },
        window.__llRivalDuelFinish
      );
    `);
  };

  window.__llRivalDuelIntro = [
    {
      w: 'ratna',
      pos: 'right',
      ex: 'talk',
      t: `Jumat pekan ini waktunya evaluasi cepat. Kamu dan ${profile.name} mendapat 3 kasus setara untuk diuji.`,
    },
    {
      w: rivalId,
      pos: 'center',
      ex: 'talk',
      t: rivalSay(r, 'duel_intro', { nama: playerName }),
    },
  ];

  evalEngine(`
    say(window.__llRivalDuelIntro, function(){
      delete window.__llRivalDuelIntro;
      if (typeof window.__llRivalDuelStart === 'function') {
        const fn = window.__llRivalDuelStart;
        delete window.__llRivalDuelStart;
        fn();
      }
    });
  `);
  return true;
}

function playBab3Farewell(save, doneCb) {
  const rivalId = getCurrentRivalId(save);
  const profile = getRivalProfile(rivalId);
  const r = save.rival;
  if (!r || r.bab >= 3) return false;

  isPlayingRivalCutscene = true;
  r.bab = 3;
  r.firm = r.firm || profile.firm;
  r.rank = Math.max(2, r.rank || 2);
  r.flags.bab3Done = true;
  if (typeof r.flags.bab3Day !== 'number') {
    r.flags.bab3Day = Number(save.day) || 0;
  }
  r.flags.unread = true;
  r.flags.unreadMsgs = true;
  syncRivalCerts(save, r);
  syncRivalFirmInRankings(save);
  r.nextClash = computeNextClashLabel(save, r);

  addRivalLog(save, `Memasuki Bab 3: Berpisah Jalan. Mendirikan ${r.firm}.`);
  pushRivalMsg(save, { key: 'bab3', force: true });

  evalEngine(`
    (function(){
      if (typeof log === 'function') log('Rival mendirikan ' + ${JSON.stringify(r.firm)});
      if (typeof save === 'function') save();
      if (typeof hud === 'function') hud();
      if (typeof sceneOffice === 'function') sceneOffice('neutral');
    })()
  `);

  prewarmRivalAssets(rivalId);
  const playerName = save.name || 'Rekan';
  const wasSolo = save.track === 'own';

  window.__llRivalBab3Lines = [
    wasSolo
      ? {
          w: 'narr',
          t: `Kabar baru di dunia konsultan: setelah kamu melangkah mandiri, ${profile.name} pun mengambil keputusan besar.`,
        }
      : {
          w: 'ratna',
          pos: 'right',
          ex: 'neutral',
          t: `Pagi ini ada kabar penting, ${playerName}. ${profile.name} resmi mengajukan pengunduran diri dari Nusantara Tax Advisory untuk mendirikan firma sendiri.`,
        },
    {
      w: rivalId,
      pos: 'center',
      ex: 'talk',
      t: rivalSay(r, 'bab3', { nama: playerName }),
    },
    {
      w: 'me',
      pos: 'left',
      ex: 'smile',
      t: `Selamat atas langkah besar itu, ${profile.name}. Kita bertemu lagi di panggung penghargaan firma akhir tahun!`,
    },
  ];
  window.__llRivalBab3Done = () => {
    isPlayingRivalCutscene = false;
    delete window.__llRivalBab3Lines;
    delete window.__llRivalBab3Done;
    evalEngine(`toast('Bab 3: ' + ${JSON.stringify(`${profile.name} memimpin ${r.firm}`)})`);
    if (typeof doneCb === 'function') doneCb();
    else evalEngine('if (typeof lobby === "function") lobby();');
  };

  evalEngine('say(window.__llRivalBab3Lines, window.__llRivalBab3Done);');
  return true;
}

function playRankAheadAlert(save) {
  const rivalId = getCurrentRivalId(save);
  const profile = getRivalProfile(rivalId);
  const r = save.rival;
  if (!r || r.bab !== 2 || r.rank <= (save.rank || 0)) return false;
  if ((r.flags.announcedRank || 0) >= r.rank) return false;

  isPlayingRivalCutscene = true;
  r.flags.announcedRank = r.rank;
  r.flags.unread = true;
  const rankName = RANK_NAMES[r.rank] || 'Senior';
  addRivalLog(save, `Mencapai pangkat ${rankName} lebih dulu.`);
  pushRivalMsg(save, { key: 'rank_ahead', vars: { rank: rankName }, force: false });

  evalEngine('if (typeof save === "function") save(); if (typeof sceneOffice === "function") sceneOffice("neutral");');
  prewarmRivalAssets(rivalId);

  window.__llRivalRankLines = [
    {
      w: rivalId,
      pos: 'center',
      ex: 'smile',
      t: rivalSay(r, 'rank_ahead', { nama: save.name || 'Rekan', rank: rankName }),
    },
    {
      w: 'me',
      pos: 'left',
      ex: 'think',
      t: `${profile.name} sudah naik ke ${rankName}. Waktunya mengejar KPI dan sertifikasi sebelum evaluasi berikutnya!`,
    },
  ];
  window.__llRivalRankDone = () => {
    isPlayingRivalCutscene = false;
    delete window.__llRivalRankLines;
    delete window.__llRivalRankDone;
    evalEngine('if (typeof lobby === "function") lobby();');
  };
  evalEngine('say(window.__llRivalRankLines, window.__llRivalRankDone);');
  return true;
}

export function maybeTriggerBab3OrRankAlert() {
  if (isPlayingRivalCutscene) return false;
  const stateCheck = evalEngine(`
    (function(){
      if (typeof S === 'undefined' || !S) return { ok: false };
      const introVisible = Boolean(document.getElementById('ll-intro'));
      const selectVisible = Boolean(document.getElementById('ll-hero-select'));
      const modalEl = document.getElementById('modal');
      const modalOpen = Boolean(modalEl && !modalEl.classList.contains('hidden'));
      const dlgActive = typeof DLG !== 'undefined' && DLG !== null;
      return {
        ok: !introVisible && !selectVisible && !modalOpen && !dlgActive && S.phase !== 'kerja',
      };
    })()
  `);
  if (!stateCheck?.ok) return false;

  const save = getEngineSave();
  if (!save) return false;
  ensureRivalState(save, { isNewGame: false });

  const r = save.rival;
  if (r.bab < 3 && ((Number(save.rank) || 0) >= 2 || (Number(save.day) || 0) >= 120 || save.track === 'own')) {
    return playBab3Farewell(save);
  }
  if (r.bab === 2 && r.rank > (Number(save.rank) || 0) && (r.flags.announcedRank || 0) < r.rank) {
    return playRankAheadAlert(save);
  }
  return false;
}

function injectCareerRivalComparisonCard() {
  const save = getEngineSave();
  const panel = document.getElementById('panel');
  if (!save || !panel) return;
  const r = ensureRivalState(save, { isNewGame: false });
  if (!r || panel.querySelector('#ll-car-rival-box')) return;

  const firstBox = panel.querySelector('.box');
  if (!firstBox) return;

  const profile = getRivalProfile(r.id);
  const rankLabel = r.bab >= 3 ? `Pemimpin ${r.firm || profile.firm}` : `${RANK_NAMES[r.rank] || 'Magang'} · Nusantara Tax Advisory`;
  const pwr = rivalPower(save);
  const thumbHtml = renderRivalPortraitHtml(r.id, 'neutral', { size: 'card' });
  const badgeHtml = evalEngine(`typeof gBadge === 'function' ? gBadge(${JSON.stringify(r.grade || 'C')}) : ''`) || '';

  const box = document.createElement('div');
  box.id = 'll-car-rival-box';
  box.className = `box ll-car-rival-box is-${r.id}`;
  box.innerHTML = `
    <h3>
      <span>⚔️ Pembanding Rival · ${escapeHtml(profile.name)}</span>
      <span class="mut">Bab ${r.bab}/6</span>
    </h3>
    <div class="ll-car-rival-row">
      <div class="ll-car-rival-thumb">
        ${thumbHtml || `<div class="ll-car-rival-monogram">${escapeHtml(profile.name[0])}</div>`}
      </div>
      <div class="ll-car-rival-meta">
        <div class="ll-car-rival-title">
          <b>${escapeHtml(profile.name)}</b> ${badgeHtml} <span class="mut">Lv.${r.lv}</span>
        </div>
        <div class="mut">${escapeHtml(rankLabel)}</div>
        <div class="mut">Rekor duel: <b>${r.rec?.w || 0}M–${r.rec?.l || 0}K</b> · Kekuatan ${pwr.rival} vs kamu ${pwr.player}</div>
      </div>
      <button type="button" class="btn sm ghost ll-car-rival-open" id="llOpenRivalFromCar">Detail</button>
    </div>
  `;

  firstBox.insertAdjacentElement('afterend', box);
  box.querySelector('#llOpenRivalFromCar')?.addEventListener('click', () => {
    evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip(); if (typeof MENUS !== "undefined" && MENUS.rival) MENUS.rival();');
  });
}

export function installRivalSceneHooks() {
  if (sceneHooksInstalled) return;
  sceneHooksInstalled = true;

  // Expose helper API on window for integration; gate LLRival cheat helpers behind ?debug
  window.rivalPower = () => rivalPower(getEngineSave());
  window.rivalDuelScore = (n = 3) => rivalDuelScore(getEngineSave(), n);
  window.rivalSay = (key, vars) => {
    const s = getEngineSave();
    return rivalSay(s?.rival || getCurrentRivalId(s), key, vars);
  };
  if (isRivalDebugEnabled()) {
    window.LLRival = Object.assign(window.LLRival || {}, {
      ensure: () => ensureRivalState(getEngineSave(), { isNewGame: false }),
      power: () => rivalPower(getEngineSave()),
      duelScore: (n) => rivalDuelScore(getEngineSave(), n),
      say: (k, v) => window.rivalSay(k, v),
      checkMilestones: () => maybeTriggerBab3OrRankAlert(),
      prewarm: () => prewarmRivalAssets(),
    });
  }

  window.__llRivalOnNewGame = (saveObj) => {
    isPlayingRivalCutscene = false;
    if (!saveObj) return saveObj;
    ensureRivalState(saveObj, { isNewGame: true });
    syncSeenPlayerCerts(saveObj);
    prewarmRivalAssets(saveObj.rival?.id);
    queueMicrotask(() => window.__llSyncC3Registrations?.());
    return saveObj;
  };

  window.__llRivalOnMigrate = (saveObj) => {
    isPlayingRivalCutscene = false;
    if (!saveObj) return saveObj;
    ensureRivalState(saveObj, { isNewGame: false });
    syncSeenPlayerCerts(saveObj);
    prewarmRivalAssets(saveObj.rival?.id);
    queueMicrotask(() => window.__llSyncC3Registrations?.());
    return saveObj;
  };

  window.__llRivalOnSave = () => {
    const s = getEngineSave();
    if (!s || !s.rival) return;
    syncSeenPlayerCerts(s);
    if (s.rival.bab >= 3) syncRivalFirmInRankings(s);
  };

  window.__llRivalOnNewEnt = (ent) => {
    const s = getEngineSave();
    if (!s || !ent || !Array.isArray(ent.rivals)) return ent;
    const r = ensureRivalState(s, { isNewGame: false });
    if (r && (r.bab >= 3 || s.track === 'own' || (Number(s.rank) || 0) >= 2 || (Number(s.day) || 0) >= 120)) {
      const profile = getRivalProfile(r.id);
      const firmName = r.firm || profile.firm;
      if (!ent.rivals.some((x) => x && (x.rival || x.n === firmName))) {
        const pwr = rivalPower(s);
        ent.rivals.push({ n: firmName, s: Math.max(145, Math.round(pwr.rival * 1.12)), g: 1.38, rival: true });
      }
    }
    return ent;
  };

  window.__llRivalAfterStartDay = (resume) => {
    const s = getEngineSave();
    if (!s) return;
    ensureRivalState(s, { isNewGame: false });
    if (!resume) {
      const res = growRivalDaily(s, { certNameMap: getCertNameMap() });
      const arenaEv = window.__llScheduleRivalArenasDaily?.(s);
      const dpEv = window.__llCheckDuelPuncakDaily?.(s);
      window.__llSyncC3Registrations?.();
      evalEngine('if (typeof save === "function") save();');
      const profile = getRivalProfile(s.rival.id);
      if (dpEv?.invited) {
        evalEngine(`toast(${JSON.stringify(`👑 Undangan Final Konsultan Pajak Terbaik Nusantara vs ${profile.name} diterima!`)})`);
      } else if (res?.babChanged) {
        evalEngine(`toast(${JSON.stringify(`Bab 2: Satu Atap · Duel Mingguan bersama ${profile.name} terbuka!`)})`);
      } else if (res?.bab4Unlocked) {
        evalEngine(`toast(${JSON.stringify(`Bab 4: Arena Kompetisi bersama ${profile.name} terbuka!`)})`);
      } else if (arenaEv?.spawned === 'moot') {
        evalEngine(`toast(${JSON.stringify(`Undangan Peradilan Semu Nasional vs ${profile.name} di inbox kantor!`)})`);
      } else if (arenaEv?.spawned === 'tender') {
        evalEngine(`toast(${JSON.stringify(`Tender Klien Besar baru tersedia di inbox & menu Proyek!`)})`);
      }
    } else {
      window.__llSyncC3Registrations?.();
    }
    window.__llSyncLobby?.();
    queueMicrotask(() => {
      maybeTriggerBab3OrRankAlert();
    });
  };

  window.__llRivalBeforeGoWork = (origGoWork) => {
    const s = getEngineSave();
    if (!s || isPlayingRivalCutscene) return false;
    const isWeekend = evalEngine('typeof isSat === "function" ? isSat() : false');
    if (isWeekend) return false;

    const r = ensureRivalState(s, { isNewGame: false });
    if (!r) return false;

    const dow = Math.max(0, Math.floor(Number(s.day) || 0)) % 6;
    if (r.recruited && dow === 4) {
      if (window.__llRunFridayTraining?.(s)) return true;
    }

    if (s.track !== 'emp') return false;

    window.LLLayout?.closePhone?.({ keepReturnFlag: false });

    // Bab 1 introduction on first employee workday
    if (!r.flags.bab1Done) {
      playBab1Intro(s, () => {
        evalEngine('if (typeof maybeEvent === "function") maybeEvent("work", office); else if (typeof office === "function") office();');
      });
      return true;
    }

    // Bab 2 Friday Weekly Duel (1x per week on dow === 4)
    const weekIdx = Math.floor(Math.max(0, Number(s.day) || 0) / 6);
    if (r.bab === 2 && dow === 4 && r.flags.lastDuelWeek !== weekIdx) {
      if (playFridayWeeklyDuel(s)) return true;
    }

    if (typeof origGoWork === 'function') {
      origGoWork();
      return true;
    }
    return false;
  };

  window.__llRivalAfterCarMenu = () => {
    injectCareerRivalComparisonCard();
  };

  window.__llRivalOnLobbyCheck = () => {
    queueMicrotask(() => {
      maybeTriggerBab3OrRankAlert();
    });
  };

  try {
    (0, eval)(`
      (function(){
        if (typeof newGame === 'function' && !newGame.__llRivalWrapped) {
          const _origNewGameR = newGame;
          newGame = function(){
            const res = _origNewGameR.apply(this, arguments);
            if (typeof window.__llRivalOnNewGame === 'function') window.__llRivalOnNewGame(res);
            return res;
          };
          newGame.__llRivalWrapped = true;
        }

        if (typeof v34Fields === 'function' && !v34Fields.__llRivalWrapped) {
          const _origV34R = v34Fields;
          v34Fields = function(){
            const res = _origV34R.apply(this, arguments);
            if (typeof window.__llRivalOnMigrate === 'function') window.__llRivalOnMigrate(res);
            return res;
          };
          v34Fields.__llRivalWrapped = true;
        }

        if (typeof loadSave === 'function' && !loadSave.__llRivalWrapped) {
          const _origLoadSaveR = loadSave;
          loadSave = function(){
            const res = _origLoadSaveR.apply(this, arguments);
            if (res && typeof window.__llRivalOnMigrate === 'function') window.__llRivalOnMigrate(res);
            return res;
          };
          loadSave.__llRivalWrapped = true;
        }

        if (typeof save === 'function' && !save.__llRivalWrapped) {
          const _origSaveR = save;
          save = function(){
            if (typeof window.__llRivalOnSave === 'function') window.__llRivalOnSave();
            return _origSaveR.apply(this, arguments);
          };
          save.__llRivalWrapped = true;
        }

        if (typeof newEnt === 'function' && !newEnt.__llRivalWrapped) {
          const _origNewEntR = newEnt;
          newEnt = function(){
            const res = _origNewEntR.apply(this, arguments);
            if (typeof window.__llRivalOnNewEnt === 'function') window.__llRivalOnNewEnt(res);
            return res;
          };
          newEnt.__llRivalWrapped = true;
        }

        if (typeof startDay === 'function' && !startDay.__llRivalWrapped) {
          const _origStartDayR = startDay;
          startDay = function(resume){
            const res = _origStartDayR.apply(this, arguments);
            if (typeof window.__llRivalAfterStartDay === 'function') window.__llRivalAfterStartDay(resume);
            return res;
          };
          startDay.__llRivalWrapped = true;
        }

        if (typeof goWork === 'function' && !goWork.__llRivalWrapped) {
          const _origGoWorkR = goWork;
          goWork = function(){
            if (typeof window.__llRivalBeforeGoWork === 'function') {
              const handled = window.__llRivalBeforeGoWork(_origGoWorkR);
              if (handled) return;
            }
            return _origGoWorkR.apply(this, arguments);
          };
          goWork.__llRivalWrapped = true;
        }

        if (typeof MENUS === 'object' && MENUS && typeof MENUS.car === 'function' && !MENUS.car.__llRivalWrapped) {
          const _origCarR = MENUS.car;
          MENUS.car = function(){
            const res = _origCarR.apply(this, arguments);
            if (typeof window.__llRivalAfterCarMenu === 'function') window.__llRivalAfterCarMenu();
            return res;
          };
          MENUS.car.__llRivalWrapped = true;
        }

        if (typeof lobby === 'function' && !lobby.__llRivalWrapped) {
          const _origLobbyR = lobby;
          lobby = function(){
            const res = _origLobbyR.apply(this, arguments);
            if (typeof window.__llRivalOnLobbyCheck === 'function') window.__llRivalOnLobbyCheck();
            return res;
          };
          lobby.__llRivalWrapped = true;
        }
      })();
    `);
  } catch {
    // Non-fatal
  }

  // If a save is already active in S when module finishes loading, ensure it's migrated cleanly
  const activeSave = getEngineSave();
  if (activeSave) {
    ensureRivalState(activeSave, { isNewGame: false });
    syncSeenPlayerCerts(activeSave);
  }
}
