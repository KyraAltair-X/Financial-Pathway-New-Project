// A3 "potret hidup": napas, kedip (hanya saat neutral), ayunan bicara, crossfade antarpose,
// masuk/keluar slide + fade, kamera ke pembicara, parallax latar. Satu pengatur waktu kedip saja.
import { cameraFor } from './whoLogic.js';

export const ANIM_KEY = 'll_anim';
const LEVELS = ['penuh', 'hemat', 'mati'];

function prefersReduced() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function getAnimLevel() {
  let v = null;
  try {
    v = localStorage.getItem(ANIM_KEY);
  } catch {
    v = null;
  }
  if (LEVELS.includes(v)) return v;
  return prefersReduced() || document.body.classList.contains('rm50') ? 'hemat' : 'penuh';
}

export function setAnimLevel(v) {
  if (!LEVELS.includes(v)) return;
  try {
    localStorage.setItem(ANIM_KEY, v);
  } catch {
    /* abaikan */
  }
  applyAnimLevel();
}

export function applyAnimLevel() {
  const lv = getAnimLevel();
  const b = document.body;
  LEVELS.forEach((l) => b.classList.toggle(`u-anim-${l}`, l === lv));
  if (lv === 'mati') resetCamera();
  return lv;
}

/* ---------------- kedip ---------------- */
let blinkTimer = null;
function scheduleBlink() {
  clearTimeout(blinkTimer);
  blinkTimer = setTimeout(doBlink, 2000 + Math.random() * 4000);
}
function doBlink() {
  if (!document.hidden && getAnimLevel() !== 'mati') {
    document.querySelectorAll('#chars .u-por[data-u-blink="1"][data-u-ex="neutral"], .u-full[data-u-blink="1"][data-u-ex="neutral"]').forEach((el, i) => {
      // tokoh kedua berkedip sedikit terlambat supaya tidak serempak
      setTimeout(() => {
        el.classList.add('u-blinking');
        setTimeout(() => el.classList.remove('u-blinking'), 120);
      }, i * (180 + Math.random() * 500));
    });
  }
  scheduleBlink();
}
export function startBlinking() {
  if (!blinkTimer) scheduleBlink();
}

/* ---------------- bicara ---------------- */
export function speakerEl() {
  return document.querySelector('#chars .char.u-spk .u-por') || document.querySelector('#chars .char:last-child .u-por');
}
export function setTalking(on) {
  document.querySelectorAll('#chars .u-por.u-talking').forEach((el) => el.classList.remove('u-talking'));
  if (on && getAnimLevel() === 'penuh') speakerEl()?.classList.add('u-talking');
}

/* ---------------- kamera ---------------- */
export function setCamera(pos, count) {
  const st = document.getElementById('stage');
  if (!st) return;
  if (getAnimLevel() !== 'penuh' || !pos) {
    resetCamera();
    return;
  }
  const c = cameraFor(pos, count);
  st.style.setProperty('--u-cam-x', `${c.x}%`);
  st.style.setProperty('--u-cam-s', String(c.s));
}
export function resetCamera() {
  const st = document.getElementById('stage');
  if (!st) return;
  st.style.setProperty('--u-cam-x', '0%');
  st.style.setProperty('--u-cam-s', '1');
}

/* ---------------- parallax ---------------- */
let parallaxOn = false;
export function installParallax() {
  if (parallaxOn) return;
  parallaxOn = true;
  const st = document.getElementById('stage');
  if (!st) return;
  let tx = 0;
  let ty = 0;
  let raf = 0;
  const apply = () => {
    raf = 0;
    st.style.setProperty('--u-par-x', `${(tx * 10).toFixed(1)}px`);
    st.style.setProperty('--u-par-y', `${(ty * 6).toFixed(1)}px`);
  };
  const push = (x, y) => {
    if (getAnimLevel() !== 'penuh') {
      x = 0;
      y = 0;
    }
    tx = Math.max(-1, Math.min(1, x));
    ty = Math.max(-1, Math.min(1, y));
    if (!raf) raf = requestAnimationFrame(apply);
  };
  st.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = st.getBoundingClientRect();
      push(-((e.clientX - r.left) / r.width - 0.5) * 2, -((e.clientY - r.top) / r.height - 0.5) * 2);
    },
    { passive: true }
  );
  st.addEventListener('pointerleave', () => push(0, 0), { passive: true });
  window.addEventListener(
    'deviceorientation',
    (e) => {
      if (e.gamma == null) return;
      push(-(e.gamma || 0) / 25, -((e.beta || 45) - 45) / 30);
    },
    { passive: true }
  );
}

/* ---------------- pergantian sosok ---------------- */
function ms(level, full) {
  return level === 'mati' ? 0 : level === 'hemat' ? Math.round(full * 0.6) : full;
}

/** Crossfade dari potret lama (src) ke yang baru dalam elemen .u-por yang sama ukurannya. */
export function crossfadeInto(newPor, oldPor) {
  const lv = getAnimLevel();
  const dur = ms(lv, 200);
  if (!dur || !newPor || !oldPor) return;
  const oldImg = oldPor.querySelector('.u-por-img');
  const newReact = newPor.querySelector('.u-por-react');
  if (!oldImg || !newReact) return;
  const ghost = document.createElement('img');
  ghost.className = 'u-por-img u-por-ghost';
  ghost.src = oldImg.currentSrc || oldImg.src;
  ghost.alt = '';
  ghost.style.animationDuration = `${dur}ms`;
  newReact.appendChild(ghost);
  newPor.classList.add('u-land');
  setTimeout(() => {
    ghost.remove();
    newPor.classList.remove('u-land');
  }, dur + 40);
}

/** Tokoh baru masuk: slide + fade dari sisi posisinya. */
export function enterChar(charEl, pos, delay = 0) {
  const lv = getAnimLevel();
  if (lv === 'mati' || !charEl) return;
  const side = /left/.test(pos) ? 'l' : /right/.test(pos) ? 'r' : 'c';
  const por = charEl.querySelector('.u-por');
  if (!por) return;
  por.style.setProperty('--u-enter-dl', `${delay}ms`);
  por.classList.add(`u-enter-${side}`);
  setTimeout(() => por.classList.remove(`u-enter-${side}`), ms(lv, 380) + delay + 60);
}

/** Tokoh lama keluar: salinan elemennya memudar sambil bergeser, lalu dibuang. */
export function exitChar(oldCharEl, host) {
  const lv = getAnimLevel();
  if (lv === 'mati' || !oldCharEl || !host) return;
  const ghost = oldCharEl.cloneNode(true);
  ghost.classList.add('u-exit');
  ghost.classList.remove('u-spk');
  ghost.removeAttribute('data-w');
  ghost.setAttribute('aria-hidden', 'true');
  ghost.querySelectorAll('.u-talking').forEach((e) => e.classList.remove('u-talking'));
  const side = /left/.test(ghost.className) ? 'l' : /right/.test(ghost.className) ? 'r' : 'c';
  ghost.classList.add(`u-exit-${side}`);
  host.insertBefore(ghost, host.firstChild);
  setTimeout(() => ghost.remove(), ms(lv, 260) + 40);
}

/** Reaksi singkat sesuai ekspresi (kaget, marah). */
export function react(por, ex) {
  if (!por || getAnimLevel() === 'mati') return;
  const cls = ex === 'shock' ? 'u-r-jolt' : ex === 'angry' ? 'u-r-shake' : null;
  if (!cls) return;
  const el = por.querySelector('.u-por-react');
  if (!el) return;
  el.classList.remove('u-r-jolt', 'u-r-shake');
  void el.offsetWidth;
  el.classList.add(cls);
  setTimeout(() => el.classList.remove(cls), 520);
}

/* ---------------- napas (Web Animations; fase tetap per tokoh) ---------------- */
let breathing = new WeakMap();
const live = new Set();
let pruneTick = 0;

function phaseMs(por) {
  const v = parseFloat(getComputedStyle(por).getPropertyValue('--u-ph')) || 0;
  return Math.abs(v) * 1000;
}

export function startBreathing(por) {
  if (!por) return;
  const lv = getAnimLevel();
  if (lv === 'mati') return;
  const prev = breathing.get(por);
  if (prev && prev.playState !== 'idle') return;
  const life = por.querySelector('.u-por-life');
  if (!life || typeof life.animate !== 'function') return;
  const amp = lv === 'hemat' ? 0.006 : 0.013;
  const ph = phaseMs(por);
  const dur = 3400 + Math.round(ph % 700);
  try {
    const a = life.animate(
      [{ transform: 'scale(1, 1)' }, { transform: `scale(${(1 + amp * 0.35).toFixed(4)}, ${(1 + amp).toFixed(4)})` }, { transform: 'scale(1, 1)' }],
      { duration: dur, iterations: Infinity, easing: 'ease-in-out' }
    );
    a.id = 'u-breath';
    a.startTime = -ph; // fase sama setiap kali tokoh yang sama digambar ulang → tanpa lompatan
    breathing.set(por, a);
    live.add({ por, a });
  } catch {
    /* abaikan */
  }
  if (++pruneTick % 24 === 0) {
    live.forEach((x) => {
      if (!x.por.isConnected) {
        x.a.cancel();
        live.delete(x);
      }
    });
  }
}

export function restartBreathing() {
  live.forEach((x) => x.a.cancel());
  live.clear();
  breathing = new WeakMap();
  document.querySelectorAll('#chars .u-por, .u-por.u-full').forEach(startBreathing);
}

export function breathingCount() {
  return live.size;
}
