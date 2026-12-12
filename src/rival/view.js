import {
  RANK_NAMES,
  RIVAL_CHAPTERS,
  RIVAL_STATS,
  countCerts,
  ensureRivalState,
  getRivalProfile,
  gradeFromCerts,
  rivalPower,
} from './state.js';
import { getEngineSave, prewarmRivalAssets, renderRivalPortraitHtml } from './dialog.js';
import { ensureC2Flags } from './arenaLogic.js';

let activeTab = 'msgs';
let rivalMenuInstalled = false;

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

function renderRivalAppPage() {
  const save = getEngineSave();
  if (!save) {
    evalEngine('if (typeof lobby === "function") lobby();');
    return;
  }

  const r = ensureRivalState(save, { isNewGame: false });
  const profile = getRivalProfile(r.id);
  const hadUnread = Boolean(r.flags?.unread || r.flags?.unreadMsgs);

  r.flags = r.flags && typeof r.flags === 'object' ? r.flags : {};
  r.flags.unread = false;
  r.flags.unreadMsgs = false;
  if (hadUnread) {
    evalEngine('if (typeof save === "function") save();');
    window.__llRefreshPhoneDots?.();
  }

  prewarmRivalAssets(r.id);

  const playerBadge = evalEngine('typeof pGrade === "function" && typeof gBadge === "function" ? gBadge(pGrade().g, pGrade().st) : ""') || '';
  const rivalBadge = evalEngine(`typeof gBadge === "function" ? gBadge(${JSON.stringify(r.grade || 'C')}) : ""`) || '';
  const certNameMap = evalEngine('typeof CERT_NAME !== "undefined" ? CERT_NAME : {}') || {};
  const playerRole =
    save.track === 'emp'
      ? `${RANK_NAMES[save.rank] || 'Magang'} · Nusantara Tax Advisory`
      : `Owner · ${save.brand || 'Firma Sendiri'}`;
  const rivalRole =
    r.bab >= 3
      ? `Pemimpin · ${r.firm || profile.firm}`
      : `${RANK_NAMES[r.rank] || 'Magang'} · Nusantara Tax Advisory`;

  const pwr = rivalPower(save);
  const deltaSign = pwr.deltaPct > 0 ? `+${pwr.deltaPct}%` : `${pwr.deltaPct}%`;
  const deltaLabel =
    pwr.deltaPct > 2
      ? `Rival sedikit unggul (${deltaSign})`
      : pwr.deltaPct < -2
        ? `Kamu unggul (${Math.abs(pwr.deltaPct).toFixed(1)}%)`
        : 'Kekuatan seimbang';

  const curChapter = RIVAL_CHAPTERS.find((c) => c.bab === r.bab) || RIVAL_CHAPTERS[0];
  const portraitHtml = renderRivalPortraitHtml(r.id, 'neutral', { size: 'card' });
  const playerRep = Math.round((save._p ? save._p.rep : save.rep) || 0);
  const playerCertCount = countCerts(save.certs);
  const rivalCertList = Object.keys(r.certs || {}).filter((k) => r.certs[k]);
  const rivalCertNames = rivalCertList.map((k) => certNameMap[k] || k.toUpperCase());

  const stepperHtml = RIVAL_CHAPTERS.map((ch) => {
    const cls = ch.bab < r.bab ? 'is-done' : ch.bab === r.bab ? 'is-cur' : 'is-locked';
    return `
      <div class="ll-rv-step ${cls}" title="${escapeHtml(ch.when)} — ${escapeHtml(ch.desc)}">
        <b>Bab ${ch.bab}</b>
        <span>${escapeHtml(ch.name)}</span>
      </div>
    `;
  }).join('');

  const f = ensureC2Flags(save);
  const tenderW = f.tenderWins || 0;
  const tenderL = f.tenderLosses || 0;
  const mootW = f.mootWins || 0;
  const awardW = f.yrAwardWins || 0;
  const simW = f.simWins || 0;
  const simL = f.simLosses || 0;
  const hasActiveTender = Boolean(f.activeTender && !f.activeTender.completed && (save.day || 0) <= f.activeTender.dueDay);
  const hasPendingMoot = Boolean(f.mootPending && !f.mootPending.done && (save.day || 0) <= f.mootPending.dueDay);
  const dpInv = f.duelPuncakInvite;
  const hasActiveDp = Boolean(dpInv && !dpInv.done && (save.day || 0) <= (dpInv.dueDay || 0) && r.bab < 6);
  const canRecruitLater = Boolean(r.bab >= 6 && !r.recruited);

  const arenaReminderHtml = (hasActiveTender || hasPendingMoot || hasActiveDp)
    ? `
      <div class="ll-rv-arena-pills">
        ${hasActiveDp ? `<span class="ll-rv-arena-pill is-moot">👑 Undangan Final Terbaik Nusantara aktif (${Math.max(0, (dpInv.dueDay || 0) - (save.day || 0))} hari lagi)</span>` : ''}
        ${hasActiveTender ? `<span class="ll-rv-arena-pill is-tender">📋 Tender Aktif: ${escapeHtml(f.activeTender.clientName)} (cek Inbox/Proyek)</span>` : ''}
        ${hasPendingMoot ? `<span class="ll-rv-arena-pill is-moot">🏛️ Undangan Peradilan Semu Nasional aktif (cek Inbox Kantor)</span>` : ''}
      </div>
    `
    : '';

  const c3ActionCardHtml = hasActiveDp
    ? `
      <div class="box ll-rv-arena-card is-moot">
        <div class="ll-rv-arena-card-head">
          <div>
            <span class="ll-rv-arena-tag">👑 BAB 5 · DUEL PUNCAK</span>
            <h3 style="margin:4px 0 2px">${escapeHtml(dpInv.title || 'Final Konsultan Pajak Terbaik Nusantara')}</h3>
            <div class="mut">3 babak beruntun melawan ${escapeHtml(profile.name)}: Ujian Kilat · Presentasi Kasus · Sidang Semu Final.</div>
          </div>
          <button type="button" class="btn gold" id="llRvStartDpBtn">Mulai Duel Puncak 🏆</button>
        </div>
      </div>
    `
    : canRecruitLater
      ? `
        <div class="box ll-rv-arena-card is-moot">
          <div class="ll-rv-arena-card-head">
            <div>
              <span class="ll-rv-arena-tag">🤝 BAB 6 · PENGAKUAN</span>
              <h3 style="margin:4px 0 2px">Rekrut ${escapeHtml(profile.name)} sebagai Partner Mythic</h3>
              <div class="mut">Ciri khusus <b>Rival Sejati</b>: +8% akurasi tim di topik keahliannya & Latihan Bersama tiap Jumat tanpa penalti kalah.</div>
            </div>
            <button type="button" class="btn gold" id="llRvRecruitBtn">Rekrut Rival 🤝</button>
          </div>
        </div>
      `
      : r.recruited
        ? `
          <div class="box ll-rv-arena-card">
            <div class="ll-rv-arena-card-head">
              <div>
                <span class="ll-rv-arena-tag">✨ RIVAL SEJATI · MYTHIC</span>
                <h3 style="margin:4px 0 2px">${escapeHtml(profile.name)} Bergabung dalam Timmu</h3>
                <div class="mut">+8% akurasi tim di topik keahlian ${escapeHtml(profile.name)} & Latihan Bersama setiap hari Jumat.</div>
              </div>
              <button type="button" class="btn sm ghost" id="llRvDossierBtn">Profil Lengkap</button>
            </div>
          </div>
        `
        : '';

  const clashes = Array.isArray(r.flags?.recentClashes) ? r.flags.recentClashes : [];
  const clashesHtml = clashes.length
    ? clashes
        .slice(0, 8)
        .map(
          (cl) => `
          <div class="ll-rv-msg">
            <div class="ll-rv-msg-meta">
              <b>${escapeHtml(cl.title || 'Bentrok')}${cl.isLight ? ' <span class="ll-rv-light-badge">Ringan</span>' : ''}</b>
              <span style="color:${cl.win ? 'var(--green)' : 'var(--red)'}">${cl.win ? 'Menang' : 'Kalah'} (${cl.playerScore}/${cl.total} vs ${cl.rivalScore}/${cl.total})</span>
            </div>
          </div>
        `
        )
        .join('')
    : '<p class="mut">Belum ada bentrok mingguan yang tercatat. Duel Mingguan dimulai pada Jumat Minggu ke-2.</p>';

  const msgs = Array.isArray(r.msgs) ? r.msgs : [];
  const msgsHtml = msgs.length
    ? msgs
        .map(
          (m) => `
          <div class="ll-rv-msg">
            <div class="ll-rv-msg-meta">
              <b>${escapeHtml(profile.name)}</b>
              <span>${escapeHtml(m.date || '')}</span>
            </div>
            <p class="ll-rv-msg-text">${escapeHtml(m.text)}</p>
          </div>
        `
        )
        .join('')
    : '<p class="mut">Belum ada pesan dari rival.</p>';

  const logs = Array.isArray(r.log) ? r.log : [];
  const logsHtml = logs.length
    ? logs
        .map(
          (line) => `
          <div class="ll-rv-msg">
            <p class="ll-rv-msg-text">${escapeHtml(line)}</p>
          </div>
        `
        )
        .join('')
    : '<p class="mut">Belum ada jejak aktivitas rival.</p>';

  const tabBodyHtml = activeTab === 'msgs' ? msgsHtml : activeTab === 'log' ? logsHtml : clashesHtml;

  const html = `
    <div class="ll-rv-page">
      <div class="box ll-rv-hero is-${r.id}">
        <h3><span>⚔️ Rival · ${escapeHtml(profile.name)}</span><span class="mut">Bab ${r.bab}/6 · ${escapeHtml(curChapter.name)}</span></h3>
        <div class="ll-rv-hero-grid">
          <div class="ll-rv-portrait-card">
            ${portraitHtml || `<div class="ll-car-rival-monogram">${escapeHtml(profile.name[0])}</div>`}
          </div>
          <div class="ll-rv-hero-info">
            <div class="ll-rv-kicker">
              <span class="ll-rv-bab-pill">Bab ${r.bab}/6 · ${escapeHtml(curChapter.name)}</span>
              <span class="mut">Lv.${r.lv}</span>
            </div>
            <div class="ll-rv-hero-name-row">
              <h2 class="ll-rv-hero-name">${escapeHtml(profile.name)}</h2>
              ${rivalBadge}
              <span class="ll-rv-epithet">· ${escapeHtml(profile.epithet)}</span>
            </div>
            <div class="ll-rv-role">${escapeHtml(rivalRole)}</div>
            <p class="ll-rv-bio">${escapeHtml(profile.bio)}</p>
            <div class="ll-rv-kpi-strip">
              <div class="ll-rv-kpi-tile">
                <span>Rekor Bentrok</span>
                <b>${r.rec?.w || 0}M – ${r.rec?.l || 0}K</b>
              </div>
              <div class="ll-rv-kpi-tile">
                <span>Bentrok Berikutnya</span>
                <b>${escapeHtml(r.nextClash || 'Menunggu jadwal')}</b>
              </div>
              <div class="ll-rv-kpi-tile">
                <span>Target Bab ${r.bab}</span>
                <b>${escapeHtml(curChapter.when)}</b>
              </div>
            </div>
            <div class="ll-rv-arena-stats">
              <span>Tender: <b>${tenderW}M–${tenderL}K</b></span>
              <span>Peradilan Semu: <b>${mootW}× Juara</b></span>
              <span>Penghargaan Thn: <b>${awardW}×</b></span>
              <span>Simulasi: <b>${simW}M–${simL}K</b></span>
            </div>
            ${arenaReminderHtml}
          </div>
        </div>
      </div>

      ${c3ActionCardHtml}

      <div class="box">
        <h3><span>🧭 Peta Rivalitas (Bab ${r.bab}/6)</span><span class="mut">${escapeHtml(curChapter.desc)}</span></h3>
        <div class="ll-rv-stepper">${stepperHtml}</div>
      </div>

      <div class="box">
        <h3><span>⚖️ Perbandingan Kamu vs ${escapeHtml(profile.name)}</span><span class="mut">${escapeHtml(deltaLabel)}</span></h3>
        <div class="ll-rv-power-bar">
          <span>Indeks kekuatan: <b>Kamu ${pwr.player}</b> vs <b>${escapeHtml(profile.name)} ${pwr.rival}</b></span>
          <span class="mut">${deltaSign}</span>
        </div>
        <div class="ll-rv-vs-grid">
          <div class="ll-rv-vs-col is-player">
            <div class="ll-rv-vs-head">
              <b>${escapeHtml(save.name || 'Kamu')}</b>
              ${playerBadge}
            </div>
            <div class="ll-rv-stat-row"><span class="mut">Posisi</span><b>${escapeHtml(playerRole)}</b></div>
            <div class="ll-rv-stat-row"><span class="mut">Level</span><b>Lv.${save.level || 1}</b></div>
            <div class="ll-rv-stat-row"><span class="mut">Sertifikasi</span><b>${playerCertCount} lisensi</b></div>
            <div class="ll-rv-stat-row"><span class="mut">Reputasi</span><b>★ ${playerRep}</b></div>
          </div>
          <div class="ll-rv-vs-col is-rival">
            <div class="ll-rv-vs-head">
              <b>${escapeHtml(profile.name)}</b>
              ${rivalBadge}
            </div>
            <div class="ll-rv-stat-row"><span class="mut">Posisi</span><b>${escapeHtml(rivalRole)}</b></div>
            <div class="ll-rv-stat-row"><span class="mut">Level</span><b>Lv.${r.lv}</b></div>
            <div class="ll-rv-stat-row"><span class="mut">Sertifikasi</span><b>${rivalCertList.length} (${rivalCertNames.slice(0, 2).join(', ') || 'Persiapan'})</b></div>
            <div class="ll-rv-stat-row"><span class="mut">Reputasi</span><b>★ ${Math.round(r.rep || 0)}</b></div>
            <div class="ll-rv-stat-chips">
              ${RIVAL_STATS.map((k) => `<span class="ll-rv-stat-chip">${k} ${r.stats?.[k] ?? 0}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="box">
        <h3><span>💬 Kabar & Pesan Rival</span><span class="mut">${msgs.length} pesan</span></h3>
        <div class="ll-rv-tabs" role="tablist">
          <button type="button" class="ll-rv-tab ${activeTab === 'msgs' ? 'is-active' : ''}" data-rv-tab="msgs">Pesan (${msgs.length})</button>
          <button type="button" class="ll-rv-tab ${activeTab === 'log' ? 'is-active' : ''}" data-rv-tab="log">Kabar & Jejak (${logs.length})</button>
          <button type="button" class="ll-rv-tab ${activeTab === 'clash' ? 'is-active' : ''}" data-rv-tab="clash">Duel (${clashes.length})</button>
        </div>
        <div class="ll-rv-msg-list">${tabBodyHtml}</div>
      </div>

      <button type="button" class="btn ghost" id="bk" style="width:100%">Kembali</button>
    </div>
  `;

  window.__llSetMenuCtx?.('rival');
  window.__llMarkMenuReturn?.();
  evalEngine('if (typeof sceneLobby === "function") sceneLobby("neutral");');
  window.__llRivalRenderHtml = html;
  evalEngine('P(window.__llRivalRenderHtml); delete window.__llRivalRenderHtml;');

  const panel = document.getElementById('panel');
  if (panel) {
    panel.querySelectorAll('[data-rv-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip();');
        activeTab = btn.dataset.rvTab || 'msgs';
        renderRivalAppPage();
      });
    });
    panel.querySelector('#llRvStartDpBtn')?.addEventListener('click', () => {
      evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip();');
      window.__llStartDuelPuncak?.('rival');
    });
    panel.querySelector('#llRvRecruitBtn')?.addEventListener('click', () => {
      evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip();');
      window.__llRecruitRivalNow?.({ after: () => renderRivalAppPage() });
    });
    panel.querySelector('#llRvDossierBtn')?.addEventListener('click', () => {
      evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip();');
      window.__llOpenRivalDossier?.();
    });
    panel.querySelector('#bk')?.addEventListener('click', () => {
      evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip(); if (typeof lobby === "function") lobby();');
    });
  }
}

export function installRivalAppMenu() {
  if (rivalMenuInstalled) return;
  rivalMenuInstalled = true;

  window.__llOpenRivalApp = () => {
    renderRivalAppPage();
  };

  try {
    (0, eval)(`
      (function(){
        if (typeof MENUS === 'object' && MENUS) {
          MENUS.rival = function(){
            if (typeof window.__llOpenRivalApp === 'function') {
              return window.__llOpenRivalApp();
            }
          };
          MENUS.rival.__llMenuWrapped = true;
          MENUS.rival.__llReturnTrackWrapped = true;
        }
      })();
    `);
  } catch {
    // Non-fatal
  }

  window.__llSyncLobby?.();
}
