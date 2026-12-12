import { DialogHistoryBuffer } from './classify.js';
import { ICONS, mdiSvg } from './icons.js';

const history = new DialogHistoryBuffer(200);
let logModalEl = null;
let installed = false;
let dialogObserver = null;
let onDialogEndCallback = null;

function evalEngine(code) {
  try {
    return (0, eval)(code);
  } catch {
    return null;
  }
}

export function isDialogActive() {
  return Boolean(evalEngine('typeof DLG !== "undefined" && DLG !== null'));
}

function syncDialogVisualState() {
  const app = document.getElementById('app');
  const dlg = document.getElementById('dlg');
  const active = isDialogActive() || Boolean(dlg && !dlg.classList.contains('hidden'));
  if (app) {
    app.classList.toggle('is-dialog', active);
  }
  if (typeof window.__llSchedulePanelLayout === 'function') {
    window.__llSchedulePanelLayout();
  }
  if (!active && typeof onDialogEndCallback === 'function') {
    onDialogEndCallback();
  }
}

function resolveSpeakerName(line) {
  if (!line || line.w === 'narr') return '';
  if (line.w === 'me') {
    return evalEngine('typeof S !== "undefined" && S ? S.name : ""') || 'Kamu';
  }
  if (line.name) return String(line.name);
  if (line.w) {
    return evalEngine(`typeof NPC !== "undefined" && NPC[${JSON.stringify(line.w)}] ? NPC[${JSON.stringify(line.w)}].n : ""`) || '';
  }
  return '';
}

function closeLogModal() {
  if (!logModalEl) return;
  logModalEl.classList.add('hidden');
  logModalEl.setAttribute('aria-hidden', 'true');
}

function openLogModal() {
  const app = document.getElementById('app');
  if (!app) return;
  if (!logModalEl || !logModalEl.isConnected) {
    logModalEl = document.createElement('div');
    logModalEl.id = 'll-dlg-log';
    logModalEl.className = 'll-dlg-log hidden';
    logModalEl.setAttribute('role', 'dialog');
    logModalEl.setAttribute('aria-modal', 'true');
    logModalEl.setAttribute('aria-label', 'Riwayat dialog');
    app.appendChild(logModalEl);
  }

  const rows = history.list();
  const bodyHtml = rows.length
    ? rows
        .map((entry) => {
          const spk = entry.speaker
            ? `<span class="ll-log-spk"></span>`
            : `<span class="ll-log-spk narr">Narasi</span>`;
          return `<div class="ll-log-item">${spk}<p class="ll-log-txt"></p></div>`;
        })
        .join('')
    : '<div class="ll-log-empty">Belum ada dialog di sesi ini.</div>';

  logModalEl.innerHTML = `
    <div class="ll-dlg-log-card">
      <div class="ll-dlg-log-hdr">
        <h3>${mdiSvg(ICONS.log, 'll-ico', 20)}<span>Riwayat Dialog</span></h3>
        <button type="button" class="ll-dlg-log-close" aria-label="Tutup log dialog">
          ${mdiSvg(ICONS.close, 'll-ico', 20)}
        </button>
      </div>
      <div class="ll-dlg-log-body">${bodyHtml}</div>
    </div>
  `;

  // Populate text safely via textContent
  const items = logModalEl.querySelectorAll('.ll-log-item');
  rows.forEach((entry, idx) => {
    const item = items[idx];
    if (!item) return;
    if (entry.speaker) {
      item.querySelector('.ll-log-spk').textContent = entry.speaker;
    }
    item.querySelector('.ll-log-txt').textContent = entry.text;
  });

  logModalEl.classList.remove('hidden');
  logModalEl.setAttribute('aria-hidden', 'false');

  const closeBtn = logModalEl.querySelector('.ll-dlg-log-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeLogModal();
    });
  }
  logModalEl.addEventListener('click', (e) => {
    e.stopPropagation();
    if (e.target === logModalEl) closeLogModal();
  });

  const scrollBox = logModalEl.querySelector('.ll-dlg-log-body');
  if (scrollBox) {
    scrollBox.scrollTop = scrollBox.scrollHeight;
  }
}

function skipCurrentDialog() {
  evalEngine(`
    (function(){
      if (typeof DLG === 'undefined' || !DLG) return;
      const targetDlg = DLG;
      if (typeof voiceStop === 'function') { try { voiceStop(); } catch (e) {} }
      let guard = 0;
      while (typeof DLG !== 'undefined' && DLG === targetDlg && guard++ < 250) {
        DLG.next();
      }
      if (typeof stopTalk === 'function') { try { stopTalk(); } catch (e) {} }
    })()
  `);
  syncDialogVisualState();
}

function ensureDialogControls() {
  const dlg = document.getElementById('dlg');
  if (!dlg) return;

  let tools = dlg.querySelector('.ll-dlg-tools');
  if (!tools) {
    tools = document.createElement('div');
    tools.className = 'll-dlg-tools';
    tools.innerHTML = `
      <button type="button" class="ll-dlg-btn" data-dlg-act="log" aria-label="Buka riwayat dialog">
        ${mdiSvg(ICONS.log, 'll-ico', 17)}<span>Log</span>
      </button>
      <button type="button" class="ll-dlg-btn" data-dlg-act="skip" aria-label="Lewati dialog">
        ${mdiSvg(ICONS.skip, 'll-ico', 17)}<span>Lewati</span>
      </button>
    `;
    dlg.appendChild(tools);

    tools.addEventListener('pointerdown', (e) => e.stopPropagation());
    tools.addEventListener('click', (e) => {
      e.stopPropagation();
      const btn = e.target.closest('[data-dlg-act]');
      if (!btn) return;
      if (btn.dataset.dlgAct === 'log') {
        openLogModal();
      } else if (btn.dataset.dlgAct === 'skip') {
        skipCurrentDialog();
      }
    });
  }
}

export function installDialogHooks({ onDialogEnd } = {}) {
  onDialogEndCallback = onDialogEnd || null;
  ensureDialogControls();

  const dlg = document.getElementById('dlg');
  if (dlg && !dialogObserver) {
    dialogObserver = new MutationObserver(() => {
      const app = document.getElementById('app');
      if (!app) return;
      const hidden = dlg.classList.contains('hidden');
      app.classList.toggle('is-dialog', !hidden);
      if (hidden && typeof onDialogEndCallback === 'function') {
        queueMicrotask(onDialogEndCallback);
      }
    });
    dialogObserver.observe(dlg, { attributes: true, attributeFilter: ['class'] });
  }

  if (installed) return;
  installed = true;

  window.__llPushDialogHistory = (line) => {
    if (!line || !line.t) return;
    history.push(resolveSpeakerName(line), line.t);
  };
  window.__llSyncDialogState = syncDialogVisualState;

  try {
    (0, eval)(`
      (function(){
        if (typeof say !== 'function' || say.__llLayoutWrapped) return;
        const _origSayLayout = say;
        say = function(lines, done){
          const wrappedLines = (lines || []).filter(Boolean).map(L => {
            const origFx = L.fx;
            return Object.assign({}, L, {
              fx: function(){
                if (typeof window.__llPushDialogHistory === 'function') {
                  window.__llPushDialogHistory(L);
                }
                if (typeof origFx === 'function') origFx();
              }
            });
          });
          const wrappedDone = function(){
            if (typeof window.__llSyncDialogState === 'function') {
              queueMicrotask(window.__llSyncDialogState);
            }
            if (typeof done === 'function') return done.apply(this, arguments);
          };
          const res = _origSayLayout.call(this, wrappedLines, wrappedDone);
          if (typeof window.__llSyncDialogState === 'function') {
            window.__llSyncDialogState();
          }
          return res;
        };
        say.__llLayoutWrapped = true;

        if (typeof startTalk === 'function' && !startTalk.__llLayoutTalkWrapped) {
          const _origStartTalkLayout = startTalk;
          const _origStopTalkLayout = stopTalk;
          startTalk = function(){
            const d = document.getElementById('dlg');
            if (d) d.classList.add('ll-typing');
            return _origStartTalkLayout.apply(this, arguments);
          };
          stopTalk = function(){
            const d = document.getElementById('dlg');
            if (d) d.classList.remove('ll-typing');
            return _origStopTalkLayout.apply(this, arguments);
          };
          startTalk.__llLayoutTalkWrapped = true;
        }
      })();
    `);
  } catch {
    // Non-fatal
  }
}

export function getDialogHistory() {
  return history.list();
}
