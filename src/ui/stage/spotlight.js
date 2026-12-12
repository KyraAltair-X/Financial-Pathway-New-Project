// Layar sorotan untuk momen besar (naik pangkat, trofi emas/platinum, menang sidang, Duel Puncak):
// latar gelap, sapuan cahaya, tokoh, judul besar. Ketuk / Enter / Esc untuk melewati.
import { esc } from './placeholder.js';
import { getAnimLevel, startBreathing } from './life.js';

const queue = [];
let showing = false;

function confettiHtml(n = 26) {
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = Math.round(Math.random() * 100);
    const d = (1.8 + Math.random() * 1.6).toFixed(2);
    const dl = (Math.random() * 0.9).toFixed(2);
    const r = Math.round(Math.random() * 360);
    const w = Math.round(5 + Math.random() * 6);
    const c = ['#ffe3a3', '#e8c272', '#fff6dc', '#c99a43', 'var(--u-spot-accent)'][i % 5];
    out += `<i style="--x:${x}%;--d:${d}s;--dl:${dl}s;--r:${r}deg;--w:${w}px;--c:${c}"></i>`;
  }
  return out;
}

/**
 * opts: { kicker, title, sub, figureHtml, accent, duration }
 * Mengembalikan Promise yang selesai saat layar ditutup.
 */
export function showSpotlight(opts) {
  return new Promise((resolve) => {
    queue.push({ opts, resolve });
    if (!showing) next();
  });
}

function next() {
  const item = queue.shift();
  if (!item) {
    showing = false;
    return;
  }
  showing = true;
  const { opts, resolve } = item;
  const app = document.getElementById('app') || document.body;
  const lv = getAnimLevel();
  const el = document.createElement('div');
  el.className = `u-spot${lv !== 'penuh' ? ' u-spot--calm' : ''}`;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', opts.title || 'Momen penting');
  el.tabIndex = -1;
  if (opts.accent) el.style.setProperty('--u-spot-accent', opts.accent);
  el.innerHTML =
    `<div class="u-spot-bg"></div><div class="u-spot-sweep"></div>` +
    (lv === 'penuh' ? `<div class="u-spot-confetti">${confettiHtml()}</div>` : '') +
    `<div class="u-spot-inner">` +
    (opts.figureHtml ? `<div class="u-spot-fig">${opts.figureHtml}</div>` : '') +
    `<div class="u-spot-text">` +
    (opts.kicker ? `<div class="u-spot-kicker">${esc(opts.kicker)}</div>` : '') +
    `<div class="u-spot-title">${esc(opts.title || '')}</div>` +
    (opts.sub ? `<div class="u-spot-sub">${esc(opts.sub)}</div>` : '') +
    `<div class="u-spot-hint">Ketuk untuk lanjut</div>` +
    `</div></div>`;
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    clearTimeout(t);
    document.removeEventListener('keydown', onKey, true);
    el.classList.add('u-spot--out');
    setTimeout(() => {
      el.remove();
      resolve();
      next();
    }, lv === 'mati' ? 0 : 260);
  };
  const onKey = (e) => {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      close();
    }
  };
  const stop = (e) => {
    e.stopPropagation();
  };
  el.addEventListener('pointerdown', stop);
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    close();
  });
  document.addEventListener('keydown', onKey, true);
  app.appendChild(el);
  el.querySelectorAll('.u-por').forEach(startBreathing);
  try {
    el.focus({ preventScroll: true });
  } catch {
    /* abaikan */
  }
  const t = setTimeout(close, opts.duration || 4600);
}

export function spotlightActive() {
  return showing;
}
