// Kotak dialog U2: pelat nama berwarna tokoh, teks yang bisa dipercepat, tombol Auto dan
// Sembunyikan (Log & Lewati sudah ada dari src/layout/dialog.js), penanda lanjut beranimasi.
import { icon } from '../icons.js';
import { mdiPlayCircleOutline, mdiPauseCircleOutline, mdiEyeOffOutline } from '@mdi/js';

export const TXT_KEY = 'll_txtspd';
export const AUTO_KEY = 'll_dlg_auto';
const SPEEDS = ['normal', 'cepat', 'instan'];

function evalEngine(code) {
  try {
    return (0, eval)(code);
  } catch {
    return null;
  }
}

function ls(k, d) {
  try {
    return localStorage.getItem(k) ?? d;
  } catch {
    return d;
  }
}
function lsSet(k, v) {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* abaikan */
  }
}

export function getTextSpeed() {
  const v = ls(TXT_KEY, 'normal');
  return SPEEDS.includes(v) ? v : 'normal';
}
export function setTextSpeed(v) {
  if (SPEEDS.includes(v)) lsSet(TXT_KEY, v);
}

let auto = ls(AUTO_KEY, '0') === '1';
let lineSeq = 0;
let engineTyping = false;
let curText = '';
let fastRaf = 0;
let autoTimer = null;
let installed = false;

function dlg() {
  return document.getElementById('dlg');
}
function dialogActive() {
  return Boolean(evalEngine('typeof DLG !== "undefined" && DLG !== null'));
}
function engineNext() {
  evalEngine('if (typeof DLG !== "undefined" && DLG) DLG.next();');
}
function logOpen() {
  const l = document.getElementById('ll-dlg-log');
  return Boolean(l && !l.classList.contains('hidden'));
}
function uiHidden() {
  return document.getElementById('app')?.classList.contains('u-hide-ui');
}

function syncAutoBtn() {
  const b = dlg()?.querySelector('[data-dlg-act="auto"]');
  if (!b) return;
  b.classList.toggle('is-on', auto);
  b.setAttribute('aria-pressed', auto ? 'true' : 'false');
  b.innerHTML = `${icon(auto ? mdiPauseCircleOutline : mdiPlayCircleOutline, { cls: 'll-ico' })}<span>Auto</span>`;
  dlg()?.classList.toggle('u-auto', auto);
}

function setAuto(v) {
  auto = Boolean(v);
  lsSet(AUTO_KEY, auto ? '1' : '0');
  syncAutoBtn();
  if (auto && !engineTyping && dialogActive()) scheduleAuto();
  if (!auto) clearTimeout(autoTimer);
}

function hideUi(on) {
  const app = document.getElementById('app');
  if (!app) return;
  app.classList.toggle('u-hide-ui', Boolean(on));
}

function ensureTools() {
  const d = dlg();
  if (!d) return;
  d.classList.toggle('u-dlg', true); // toggle: tidak menulis ulang atribut bila sudah ada (cegah putaran MutationObserver)
  const tools = d.querySelector('.ll-dlg-tools');
  if (!tools || tools.querySelector('[data-dlg-act="auto"]')) return;
  const mk = (act, label, html) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'll-dlg-btn';
    b.dataset.dlgAct = act;
    b.setAttribute('aria-label', label);
    b.innerHTML = html;
    return b;
  };
  const hide = mk('hide', 'Sembunyikan kotak dialog', `${icon(mdiEyeOffOutline, { cls: 'll-ico' })}<span>Sembunyikan</span>`);
  const autoB = mk('auto', 'Maju otomatis', '');
  tools.prepend(autoB);
  tools.prepend(hide);
  tools.addEventListener(
    'click',
    (e) => {
      const btn = e.target.closest('[data-dlg-act]');
      if (!btn) return;
      if (btn.dataset.dlgAct === 'auto') {
        e.stopPropagation();
        setAuto(!auto);
      } else if (btn.dataset.dlgAct === 'hide') {
        e.stopPropagation();
        hideUi(true);
      }
    },
    true
  );
  syncAutoBtn();
  if (!d.querySelector('.u-tx')) {
    const ux = document.createElement('span');
    ux.className = 'u-tx';
    ux.setAttribute('aria-hidden', 'true');
    d.querySelector('.tx')?.insertAdjacentElement('afterend', ux);
  }
}

function scheduleAuto() {
  clearTimeout(autoTimer);
  if (!auto) return;
  const seq = lineSeq;
  const wait = Math.min(4800, 1100 + curText.length * 32);
  autoTimer = setTimeout(function tick() {
    if (seq !== lineSeq || !auto || !dialogActive()) return;
    if (logOpen() || uiHidden() || document.hidden || document.querySelector('.u-spot')) {
      autoTimer = setTimeout(tick, 600);
      return;
    }
    engineNext();
  }, wait);
}

function stopFast() {
  if (fastRaf) cancelAnimationFrame(fastRaf);
  fastRaf = 0;
  dlg()?.classList.toggle('u-txfast', false);
}

/** Dipanggil di awal setiap baris (dari fx baris say()). */
export function onLineStart(L, { color = null, color2 = null } = {}) {
  ensureTools();
  lineSeq++;
  clearTimeout(autoTimer);
  stopFast();
  curText = String((L && L.t) || '');
  const d = dlg();
  if (!d) return;
  const narr = !L || !L.w || L.w === 'narr';
  d.classList.toggle('u-narr', narr);
  if (color) d.style.setProperty('--u-spk', color);
  else d.style.removeProperty('--u-spk');
  if (color2) d.style.setProperty('--u-spk2', color2);
  else d.style.removeProperty('--u-spk2');
  const nm = d.querySelector('.nm');
  if (nm) {
    nm.classList.remove('u-nm-in');
    void nm.offsetWidth;
    nm.classList.add('u-nm-in');
  }
  const speed = getTextSpeed();
  const seq = lineSeq;
  if (speed === 'instan') {
    queueMicrotask(() => {
      if (seq === lineSeq && engineTyping) engineNext();
    });
  } else if (speed === 'cepat' && curText.length > 12) {
    const ux = d.querySelector('.u-tx');
    if (!ux) return;
    ux.textContent = '';
    d.classList.toggle('u-txfast', true);
    let k = 0;
    let last = 0;
    const step = (t) => {
      if (seq !== lineSeq) return;
      if (!last) last = t;
      k += Math.max(1, Math.round(((t - last) / 22) * 5));
      last = t;
      ux.textContent = curText.slice(0, k);
      if (k >= curText.length) {
        fastRaf = 0;
        if (engineTyping) engineNext();
        return;
      }
      fastRaf = requestAnimationFrame(step);
    };
    fastRaf = requestAnimationFrame(step);
  }
}

export function onTalkStart() {
  engineTyping = true;
}

/** stopTalk mesin: baris selesai diketik (alami atau diketuk). */
export function onTalkStop() {
  if (!engineTyping) return;
  engineTyping = false;
  const ux = dlg()?.querySelector('.u-tx');
  if (ux && dlg()?.classList.contains('u-txfast')) {
    if (fastRaf) cancelAnimationFrame(fastRaf);
    fastRaf = 0;
    ux.textContent = curText;
  }
  scheduleAuto();
}

export function onDialogHidden() {
  clearTimeout(autoTimer);
  stopFast();
  hideUi(false);
  engineTyping = false;
}

export function installDialogUi() {
  if (installed) return;
  installed = true;
  ensureTools();
  // Ketuk di mana saja saat UI disembunyikan → tampilkan lagi tanpa memajukan dialog
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (!uiHidden()) return;
      if (e.target.closest('#ll-dlg-log, #modal, .u-spot')) return;
      e.stopPropagation();
      e.preventDefault();
      hideUi(false);
      const swallow = (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
      };
      document.addEventListener('click', swallow, { capture: true, once: true });
    },
    true
  );
  document.addEventListener('keydown', (e) => {
    if (uiHidden() && (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter')) {
      hideUi(false);
      e.preventDefault();
    }
  });
  const d = dlg();
  if (d) {
    new MutationObserver(() => {
      if (d.classList.contains('hidden')) onDialogHidden();
    }).observe(d, { attributes: true, attributeFilter: ['class'] });
  }
}

export function speedLabel(v) {
  return v === 'cepat' ? 'Cepat' : v === 'instan' ? 'Langsung' : 'Normal';
}
