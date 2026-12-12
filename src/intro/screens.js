import { INTRO_CONFIG } from './config.js';
import { ICONS, iconSvg } from './icons.js';
import { formatSaveSummary, adaptParticleCount, buildLogoRevealPlan } from './logic.js';
import {
  unlockAudio,
  isAudioUnlocked,
  playStudioChime,
  playLogoBoom,
  playLogoImpact,
  playSwish,
  stopIntroAudio,
  startTitleMusic,
} from './audio.js';
import {
  loadIntroPrefs,
  isReducedMotionActive,
  markIntroSeen,
  isLogoSessionSeen,
  markLogoSessionSeen,
} from './prefs.js';
import { createModalManager } from './modals.js';
import { mountStartBackdrop } from './skyline.js';
import { loadResolvedLogoAsset, mountTitleLogo } from './logo.js';

function versionText() {
  return `FP-ID · v${INTRO_CONFIG.version} · build ${INTRO_CONFIG.build}`;
}

function readRawSaveFromStorage() {
  try {
    const fn = (0, eval)('typeof loadSave === "function" ? loadSave : null');
    if (typeof fn === 'function') return fn();
  } catch {
    // Fallback below
  }
  try {
    const raw = localStorage.getItem('taxpro_story_v2');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && (parsed.v === 2 || parsed.v === 3)) return parsed;
  } catch {
    // Ignore parse error
  }
  return null;
}

function createEngineBridge() {
  return {
    getHudSummary(save) {
      const T = window.__T;
      if (!T || !save) return null;
      const prevS = T.S;
      try {
        T.S = save;
        const role = (0, eval)(`
          (() => {
            if (!S) return '';
            const e = typeof entCur === 'function' ? entCur() : null;
            if (S.track === 'emp') {
              const t = typeof empTitle === 'function' ? empTitle() : (typeof RANKS !== 'undefined' && RANKS[S.rank] ? RANKS[S.rank].n : '');
              const co = typeof empCo === 'function' ? empCo() : '';
              return co ? (t + ' · ' + co) : t;
            }
            return e && typeof BIZ_T !== 'undefined' && BIZ_T[e.t]
              ? (BIZ_T[e.t].ab + ' ' + e.name)
              : ('Praktisi mandiri' + (S.biz && S.biz.name ? ' · ' + S.biz.name : ''));
          })()
        `);
        const date = (0, eval)('typeof dateLabel === "function" ? dateLabel() : ""');
        if (role && date) {
          return { role, date };
        }
      } catch {
        // Fallback handled in formatSaveSummary
      } finally {
        T.S = prevS;
      }
      return null;
    },
  };
}

function createDustCanvas(container, reducedMotion, { autoStart = true } = {}) {
  if (reducedMotion) return { start() {}, dispose() {} };
  const canvas = document.createElement('canvas');
  canvas.className = 'll-dust-canvas';
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return { start() {}, dispose() { canvas.remove(); } };

  let count = 22;
  const motes = Array.from({ length: 24 }, (_, i) => ({
    x: ((i * 73) % 1000) / 1000,
    y: ((i * 137) % 1000) / 1000,
    r: 1.0 + ((i * 19) % 10) * 0.2,
    vy: 0.032 + ((i * 29) % 10) * 0.005,
    alpha: 0.24 + ((i * 41) % 65) / 100,
  }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.floor((container.clientWidth || 1280) * dpr));
    canvas.height = Math.max(1, Math.floor((container.clientHeight || 720) * dpr));
  }
  resize();
  window.addEventListener('resize', resize);

  let raf = null;
  let last = performance.now();
  let fpsFrames = 0;
  let fpsStart = last;
  let stopped = false;
  let started = !!autoStart;

  function tick(now) {
    if (stopped || !started || document.hidden) {
      raf = null;
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    fpsFrames++;
    if (now - fpsStart >= 1000) {
      const avg = (fpsFrames * 1000) / (now - fpsStart);
      count = adaptParticleCount(count, avg, 12);
      fpsFrames = 0;
      fpsStart = now;
    }

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < count; i++) {
      const m = motes[i];
      m.y -= m.vy * dt;
      if (m.y < -0.02) m.y = 1.02;
      ctx.globalAlpha = m.alpha;
      ctx.fillStyle = '#ffdca0';
      ctx.beginPath();
      ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(tick);
  }

  function start() {
    if (stopped || started) return;
    started = true;
    if (!document.hidden && !raf) {
      last = performance.now();
      fpsStart = last;
      raf = requestAnimationFrame(tick);
    }
  }

  function onVisibilityChange() {
    if (stopped || !started) return;
    if (document.hidden) {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = null;
      }
    } else if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  }
  document.addEventListener('visibilitychange', onVisibilityChange);
  if (started && !document.hidden) {
    raf = requestAnimationFrame(tick);
  }

  return {
    start,
    dispose() {
      stopped = true;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.remove();
    },
  };
}

export function createIntroController(hostEl, {
  isEngineReady,
  getStartHero,
  getContinueAnimation,
  onFinished,
}) {
  let disposed = false;
  let activeCleanup = null;
  let startScreenController = null;
  const timers = new Set();

  function setTimer(fn, ms) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!disposed) fn();
    }, ms);
    timers.add(id);
    return id;
  }

  function clearAllTimers() {
    for (const id of timers) clearTimeout(id);
    timers.clear();
  }

  function syncReducedMotionClass() {
    const prefs = loadIntroPrefs();
    const rm = isReducedMotionActive(prefs);
    hostEl.classList.toggle('ll-rm', rm);
    return rm;
  }

  function clearCurrentScreen() {
    clearAllTimers();
    if (typeof activeCleanup === 'function') {
      activeCleanup();
      activeCleanup = null;
    }
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    clearCurrentScreen();
    stopIntroAudio();
    if (startScreenController) {
      startScreenController.dispose();
      startScreenController = null;
    }
  }

  async function runStudioScreen(plan, nextStep) {
    clearCurrentScreen();
    const rm = syncReducedMotionClass();
    const dur = plan.studioDurationMs;
    const speed = dur / 3200;

    const screen = document.createElement('section');
    screen.id = 'll-f1';
    screen.className = 'll-screen is-active';
    screen.innerHTML = `
      <div class="ll-bg-full ll-bg-f1"></div>
      <div class="ll-stage">
        <div class="ll-studio-logo"><img src="art/brand/byonds.webp" alt="${INTRO_CONFIG.studio}"></div>
        <div class="ll-studio-sweep"></div>
        <div class="ll-studio-by">designed by <b>${INTRO_CONFIG.designer}</b></div>
      </div>
    `;
    const sweepEl = screen.querySelector('.ll-studio-sweep');
    sweepEl.style.webkitMaskImage = 'url("art/brand/byonds.webp")';
    sweepEl.style.maskImage = 'url("art/brand/byonds.webp")';

    if (speed < 0.99) {
      screen.style.setProperty('--ll-f1-scale', String(speed));
      screen.querySelector('.ll-studio-logo').style.animationDuration = `${(0.6 * speed).toFixed(2)}s, ${(0.8 * speed).toFixed(2)}s`;
      screen.querySelector('.ll-studio-logo').style.animationDelay = `0s, ${(0.6 * speed).toFixed(2)}s`;
      sweepEl.style.animationDuration = `${(0.8 * speed).toFixed(2)}s`;
      sweepEl.style.animationDelay = `${(0.6 * speed).toFixed(2)}s`;
      const byEl = screen.querySelector('.ll-studio-by');
      byEl.style.animationDuration = `${(0.6 * speed).toFixed(2)}s`;
      byEl.style.animationDelay = `${(0.9 * speed).toFixed(2)}s`;
    }

    hostEl.appendChild(screen);
    requestAnimationFrame(() => screen.classList.add('is-playing'));

    let finished = false;
    const advance = () => {
      if (finished || disposed) return;
      finished = true;
      nextStep();
    };

    const onTap = () => {
      unlockAudio();
      advance();
    };
    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        onTap();
      }
    };
    screen.addEventListener('pointerdown', onTap);
    window.addEventListener('keydown', onKey);

    if (!rm) {
      setTimer(() => {
        if (isAudioUnlocked()) playStudioChime();
      }, Math.round(920 * speed));
    }
    setTimer(() => screen.classList.add('is-fadeout'), Math.max(150, dur - Math.round(750 * speed)));
    setTimer(advance, dur);

    activeCleanup = () => {
      screen.removeEventListener('pointerdown', onTap);
      window.removeEventListener('keydown', onKey);
      screen.remove();
    };
  }

  function runWarningScreen(nextStep) {
    clearCurrentScreen();
    const rm = syncReducedMotionClass();

    const screen = document.createElement('section');
    screen.id = 'll-f2';
    screen.className = 'll-screen is-active';
    screen.innerHTML = `
      <div class="ll-bg-full ll-bg-f2"></div>
      <div class="ll-stage">
        <div class="ll-warn-box">
          <h2>Peringatan: Baca sebelum bermain</h2>
          <div class="ll-divi"><s></s><i></i><s></s></div>
          <p class="ll-warn-p">${INTRO_CONFIG.title} adalah permainan edukasi dan simulasi. Seluruh tokoh, perusahaan, dan kasus di dalamnya fiktif; kesamaan nama atau peristiwa hanyalah kebetulan.</p>
          <p class="ll-warn-p">Materi perpajakan, akuntansi, dan kepabeanan disusun berdasarkan peraturan yang berlaku saat versi ini dibuat dan dapat berubah. Isi permainan bukan nasihat hukum, pajak, maupun investasi — untuk keputusan nyata, rujuk peraturan resmi dan profesional berizin.</p>
          <p class="ll-warn-p">Hasil investasi dan bisnis di dalam permainan hanyalah simulasi dan tidak mencerminkan hasil sebenarnya.</p>
          <p class="ll-warn-p">Permainan ini memuat animasi dan kilatan cahaya. Bila kamu memiliki riwayat epilepsi fotosensitif, konsultasikan dengan dokter sebelum bermain. Beristirahatlah setiap 60 menit.</p>
        </div>
        <div class="ll-warn-tap">KETUK UNTUK MELANJUTKAN</div>
        <div class="ll-ver">${versionText()}</div>
      </div>
    `;
    hostEl.appendChild(screen);

    const paragraphs = Array.from(screen.querySelectorAll('.ll-warn-p'));
    const tapPrompt = screen.querySelector('.ll-warn-tap');
    paragraphs.forEach((p, idx) => {
      if (rm) {
        p.classList.add('is-shown');
      } else {
        setTimer(() => p.classList.add('is-shown'), 60 + idx * 80);
      }
    });

    let skippable = false;
    let finished = false;
    const advance = () => {
      if (finished || disposed) return;
      finished = true;
      nextStep();
    };

    setTimer(() => {
      skippable = true;
      tapPrompt.classList.add('is-ready');
    }, 1500);

    setTimer(advance, 9000);

    const onTap = () => {
      unlockAudio();
      if (!skippable) return;
      advance();
    };
    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        onTap();
      }
    };

    screen.addEventListener('pointerdown', onTap);
    window.addEventListener('keydown', onKey);

    activeCleanup = () => {
      screen.removeEventListener('pointerdown', onTap);
      window.removeEventListener('keydown', onKey);
      screen.remove();
    };
  }

  function buildDawnSkylineSvg() {
    return `
      <svg class="ll-f3-dawn-svg" viewBox="-240 0 1760 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M-240 520 H-150 V430 H-95 V475 H-20 V408 H42 V485 H118 V440 H176 V490 H260 V420 H322 V478 H392 V412 H455 V468 H530 V395 H595 V460 H670 V425 H725 V472 H795 V405 H868 V468 H945 V422 H985 V296 L1011 248 L1037 296 V456 H1120 V416 H1198 V474 H1278 V410 H1355 V470 H1520 V720 H-240 Z" fill="#171633" opacity="0.82"/>
        <path d="M-240 580 H-90 V518 H10 V560 H135 V506 H248 V565 H360 V515 H485 V572 H615 V520 H740 V562 H875 V512 H1005 V558 H1145 V516 H1285 V564 H1415 V524 H1520 V720 H-240 Z" fill="#0d0c20"/>
      </svg>
    `;
  }

  function lerpColor(stops, t) {
    const clamped = Math.max(0, Math.min(1, t));
    const scaled = clamped * (stops.length - 1);
    const idx = Math.min(stops.length - 2, Math.floor(scaled));
    const frac = scaled - idx;
    const a = stops[idx];
    const b = stops[idx + 1];
    const r = Math.round(a[0] + (b[0] - a[0]) * frac);
    const g = Math.round(a[1] + (b[1] - a[1]) * frac);
    const bl = Math.round(a[2] + (b[2] - a[2]) * frac);
    return `rgb(${r},${g},${bl})`;
  }

  function createLogoFxCanvas(stageEl) {
    const canvas = document.createElement('canvas');
    canvas.className = 'll-fx-canvas';
    canvas.width = 1280;
    canvas.height = 720;
    const ctx = canvas.getContext('2d');
    stageEl.appendChild(canvas);

    const EMBER_COLORS = [
      [255, 232, 117], // golden-yellow
      [255, 140, 43],  // orange
      [232, 63, 155],  // magenta
      [92, 53, 184],   // purple-indigo
    ];

    const embers = [];
    let lineProgress = 0;
    let lineOpacity = 0;
    let tipAlpha = 0;
    let stopped = false;
    let rafId = null;
    let lastTs = performance.now();

    function spawnLineSpark(x, y) {
      if (embers.length > 180) return;
      const angle = (Math.random() - 0.5) * Math.PI * 1.4;
      const speed = 28 + Math.random() * 68;
      embers.push({
        x,
        y: y + (Math.random() - 0.5) * 3,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 14,
        r: 1.2 + Math.random() * 1.8,
        age: 0,
        maxAge: 0.35 + Math.random() * 0.4,
        colorStops: EMBER_COLORS.slice(0, 2),
      });
    }

    function spawnInkEmberBurst(count = 1) {
      for (let i = 0; i < count; i++) {
        if (embers.length >= 160) break;
        const spreadX = (Math.random() - 0.5) * 860;
        const x = 640 + spreadX;
        const y = 360 + (Math.random() - 0.5) * 18;
        const dirY = Math.random() > 0.5 ? 1 : -1;
        const speedY = dirY * (45 + Math.random() * 175);
        const speedX = (spreadX / 430) * (35 + Math.random() * 90) + (Math.random() - 0.5) * 55;
        embers.push({
          x,
          y,
          vx: speedX,
          vy: speedY,
          r: 1.5 + Math.random() * 2.8,
          age: 0,
          maxAge: 0.65 + Math.random() * 0.75,
          colorStops: EMBER_COLORS,
        });
      }
    }

    function ensureRaf() {
      if (stopped || rafId) return;
      lastTs = performance.now();
      rafId = requestAnimationFrame(tick);
    }

    function tick(now) {
      rafId = null;
      if (stopped || !ctx) return;
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const hasLine = lineOpacity > 0.01 && lineProgress > 0;
      if (!hasLine && embers.length === 0) {
        ctx.clearRect(0, 0, 1280, 720);
        return;
      }

      ctx.clearRect(0, 0, 1280, 720);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      if (hasLine) {
        const halfSpan = lineProgress * 540;
        const x0 = 640 - halfSpan;
        const x1 = 640 + halfSpan;
        const y = 360;

        const grad = ctx.createLinearGradient(x0, y, x1, y);
        grad.addColorStop(0, `rgba(255, 200, 90, 0)`);
        grad.addColorStop(0.14, `rgba(255, 214, 125, ${(0.85 * lineOpacity).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(255, 250, 224, ${lineOpacity.toFixed(3)})`);
        grad.addColorStop(0.86, `rgba(255, 214, 125, ${(0.85 * lineOpacity).toFixed(3)})`);
        grad.addColorStop(1, `rgba(255, 200, 90, 0)`);

        // Soft outer golden halo (fast layered strokes instead of shadowBlur)
        ctx.strokeStyle = grad;
        ctx.lineWidth = 12;
        ctx.globalAlpha = 0.24;
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.lineTo(x1, y);
        ctx.stroke();

        ctx.lineWidth = 5;
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.lineTo(x1, y);
        ctx.stroke();

        // Crisp inner core
        ctx.globalAlpha = 1;
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = `rgba(255, 250, 232, ${(0.95 * lineOpacity).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.lineTo(x1, y);
        ctx.stroke();

        // Leading bright tips left & right
        if (tipAlpha > 0.02) {
          [x0, x1].forEach((tx) => {
            const tg = ctx.createRadialGradient(tx, y, 0, tx, y, 18);
            tg.addColorStop(0, `rgba(255, 252, 235, ${tipAlpha.toFixed(3)})`);
            tg.addColorStop(0.4, `rgba(255, 210, 115, ${(tipAlpha * 0.65).toFixed(3)})`);
            tg.addColorStop(1, 'rgba(255, 160, 60, 0)');
            ctx.fillStyle = tg;
            ctx.beginPath();
            ctx.arc(tx, y, 18, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      }

      for (let i = embers.length - 1; i >= 0; i--) {
        const p = embers[i];
        p.age += dt;
        if (p.age >= p.maxAge) {
          embers.splice(i, 1);
          continue;
        }
        const t = p.age / p.maxAge;
        p.vx *= Math.pow(0.45, dt);
        p.vy *= Math.pow(0.55, dt);
        p.vy -= 18 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const alpha = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85;
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.fillStyle = lerpColor(p.colorStops, t);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (1 - t * 0.35), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      if (lineOpacity > 0.01 || embers.length > 0) {
        rafId = requestAnimationFrame(tick);
      }
    }

    return {
      setLine(progress, opacity, sparkAlpha = 0) {
        lineProgress = Math.max(0, Math.min(1, progress));
        lineOpacity = Math.max(0, Math.min(1, opacity));
        tipAlpha = Math.max(0, Math.min(1, sparkAlpha));
        if (lineOpacity > 0.01 && lineProgress > 0) ensureRaf();
      },
      spawnLineSpark(x, y) {
        spawnLineSpark(x, y);
        ensureRaf();
      },
      spawnInkEmberBurst(count = 1) {
        spawnInkEmberBurst(count);
        ensureRaf();
      },
      clear() {
        lineProgress = 0;
        lineOpacity = 0;
        tipAlpha = 0;
        embers.length = 0;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        if (ctx) ctx.clearRect(0, 0, 1280, 720);
      },
      dispose() {
        stopped = true;
        if (rafId) cancelAnimationFrame(rafId);
        canvas.remove();
      },
    };
  }

  async function runLogoScreen(plan, nextStep) {
    clearCurrentScreen();
    const rm = syncReducedMotionClass();
    const sessionSeen = isLogoSessionSeen();
    markIntroSeen();
    markLogoSessionSeen();

    const logoAsset = await loadResolvedLogoAsset();
    if (disposed) return;

    let revealPlan = buildLogoRevealPlan({ sessionSeen, reducedMotion: rm });

    const taglineText = String(INTRO_CONFIG.tagline || '').trim();
    const taglineHtml = taglineText
      ? `<div class="ll-tagline${rm ? ' is-shown' : ''}">
           <span class="ll-tagline-diamond"></span>
           <span>${taglineText.toUpperCase()}</span>
           <span class="ll-tagline-diamond"></span>
         </div>`
      : '';

    const screen = document.createElement('section');
    screen.id = 'll-f3';
    screen.className = 'll-screen is-active';
    screen.innerHTML = `
      <div class="ll-bg-full ll-bg-f3">
        <div class="ll-f3-dawn${rm ? ' is-risen' : ''}" aria-hidden="true">
          <div class="ll-sky"></div>
          <div class="ll-sun"></div>
          ${buildDawnSkylineSvg()}
        </div>
      </div>
      <div class="ll-stage">
        <div class="ll-shockwave"></div>
        <div class="ll-logo3-wrap">
          <div class="ll-logo3-svg-slot"></div>
          ${taglineHtml}
        </div>
        <div class="ll-impact-flash"></div>
        <div class="ll-ver${rm ? ' is-shown' : ''}">${versionText()}</div>
      </div>
    `;
    const bgFull = screen.querySelector('.ll-bg-f3');
    const stageEl = screen.querySelector('.ll-stage');
    const dawnEl = screen.querySelector('.ll-f3-dawn');
    const slot = screen.querySelector('.ll-logo3-svg-slot');
    const wrap = screen.querySelector('.ll-logo3-wrap');
    const taglineEl = screen.querySelector('.ll-tagline');
    const shockwaveEl = screen.querySelector('.ll-shockwave');
    const flashEl = screen.querySelector('.ll-impact-flash');
    const verEl = screen.querySelector('.ll-ver');

    hostEl.appendChild(screen);

    const dust = createDustCanvas(bgFull, rm, { autoStart: false });
    const dustCanvas = bgFull.querySelector('.ll-dust-canvas');
    if (dustCanvas && !rm) {
      dustCanvas.style.opacity = '0';
      dustCanvas.style.transition = 'opacity 0.6s ease';
    }
    const fxCanvas = rm ? null : createLogoFxCanvas(stageEl);

    const mountedLogo = mountTitleLogo(slot, logoAsset, {
      mode: 'hero',
      reducedMotion: rm,
    });

    const animRafs = new Set();
    let settled = false;
    let finished = false;
    let flipStarted = false;
    let impactTriggered = false;

    const addRaf = (fn) => {
      const id = requestAnimationFrame((now) => {
        animRafs.delete(id);
        if (!disposed && !settled && !finished) fn(now);
      });
      animRafs.add(id);
      return id;
    };

    const cleanupF3 = () => {
      for (const id of animRafs) cancelAnimationFrame(id);
      animRafs.clear();
      const target = hostEl.querySelector('#ll-logo-target');
      if (target) target.style.opacity = '1';
      screen.removeEventListener('pointerdown', onTap);
      window.removeEventListener('keydown', onKey);
      mountedLogo.dispose();
      fxCanvas?.dispose();
      dust.dispose();
      screen.remove();
    };

    const startFlipTransition = () => {
      if (finished || flipStarted || disposed) return;
      flipStarted = true;
      nextStep({
        underlay: true,
        onStartReady: (targetEl) => {
          if (disposed || finished) return;
          if (!rm && targetEl) {
            const targetRect = targetEl.getBoundingClientRect();
            const srcRect = wrap.getBoundingClientRect();
            if (srcRect.width > 0 && targetRect.width > 0) {
              const scaleRatio = targetRect.width / srcRect.width;
              const dx = targetRect.left - srcRect.left;
              const dy = targetRect.top - srcRect.top;
              const stageScale = parseFloat(hostEl.style.getPropertyValue('--ll-scale')) || 1;
              const localDx = dx / stageScale;
              const localDy = dy / stageScale;
              wrap.style.transition = 'transform 0.58s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease';
              wrap.style.transformOrigin = 'center center';
              const targetCenterX = localDx + (targetRect.width / stageScale) / 2 - (srcRect.width / stageScale) / 2;
              const targetCenterY = localDy + (targetRect.height / stageScale) / 2 - (srcRect.height / stageScale) / 2;
              wrap.style.transform = `translate(calc(-50% + ${targetCenterX.toFixed(1)}px), calc(-50% + ${targetCenterY.toFixed(1)}px)) scale(${scaleRatio.toFixed(4)})`;
              bgFull.style.transition = 'opacity 0.55s ease';
              bgFull.style.opacity = '0';
              verEl.style.opacity = '0';
              setTimer(() => {
                finished = true;
                cleanupF3();
              }, 580);
              return;
            }
          }
          finished = true;
          cleanupF3();
        },
      });
    };

    const fireImpactBeat = () => {
      if (impactTriggered || settled || finished || disposed) return;
      impactTriggered = true;
      fxCanvas?.setLine(1, 0, 0);
      mountedLogo.triggerImpact();
      flashEl.classList.remove('is-flash');
      shockwaveEl.classList.remove('is-boom');
      void flashEl.offsetWidth;
      flashEl.classList.add('is-flash');
      shockwaveEl.classList.add('is-boom');
      if (isAudioUnlocked()) {
        playLogoImpact();
      }
      if (taglineEl) taglineEl.classList.add('is-shown');
      if (revealPlan.variant === 'full') {
        schedulePostImpact(0);
      }
    };

    const schedulePostImpact = (offsetFromImpactBase = 0) => {
      const sheenDelay = Math.max(0, offsetFromImpactBase + 200);
      const dawnDelay = Math.max(0, offsetFromImpactBase + 1000);
      const idleDelay = Math.max(0, offsetFromImpactBase + 1800);
      const flipDelay = Math.max(0, offsetFromImpactBase + 2600);

      setTimer(() => {
        if (settled) return;
        mountedLogo.triggerSheen();
        if (dustCanvas) dustCanvas.style.opacity = '1';
        dust.start();
      }, sheenDelay);

      setTimer(() => {
        if (settled) return;
        dawnEl.classList.add('is-risen');
        verEl.classList.add('is-shown');
      }, dawnDelay);

      setTimer(() => {
        if (settled) return;
        settled = true;
        mountedLogo.startIdle();
      }, idleDelay);

      setTimer(startFlipTransition, flipDelay);
    };

    const runInkBloomPhase = (durMs) => {
      const startTs = performance.now();
      let spawnedTotal = 0;
      const targetEmbers = 110;
      const tickBloom = (now) => {
        const raw = Math.min(1, (now - startTs) / durMs);
        mountedLogo.setInkProgress(raw);
        fxCanvas?.setLine(1, Math.max(0.28, 1 - raw * 0.7), 0);

        const desired = Math.floor(raw * targetEmbers);
        const delta = desired - spawnedTotal;
        if (delta > 0) {
          fxCanvas?.spawnInkEmberBurst(Math.min(8, delta));
          spawnedTotal += Math.min(8, delta);
        }

        if (raw < 1) {
          addRaf(tickBloom);
        } else {
          fireImpactBeat();
        }
      };
      addRaf(tickBloom);
    };

    const runLinePhase = (durMs, onDone) => {
      const startTs = performance.now();
      let lastSparkTs = startTs;
      const tickLine = (now) => {
        const raw = Math.min(1, (now - startTs) / durMs);
        const eased = 1 - Math.pow(1 - raw, 2.2);
        const tipAlpha = raw < 0.92 ? 1 : (1 - raw) / 0.08;
        fxCanvas?.setLine(eased, 1, tipAlpha);
        if (now - lastSparkTs >= 28 && raw < 0.96) {
          lastSparkTs = now;
          const span = eased * 540;
          fxCanvas?.spawnLineSpark(640 - span, 360);
          fxCanvas?.spawnLineSpark(640 + span, 360);
        }
        if (raw < 1) {
          addRaf(tickLine);
        } else {
          onDone?.();
        }
      };
      addRaf(tickLine);
    };

    const settleImmediate = () => {
      if (settled || finished || disposed) return;
      settled = true;
      clearAllTimers();
      for (const id of animRafs) cancelAnimationFrame(id);
      animRafs.clear();
      fxCanvas?.clear();
      flashEl.classList.remove('is-flash');
      shockwaveEl.classList.remove('is-boom');
      mountedLogo.showFinalInstant();
      if (dustCanvas) dustCanvas.style.opacity = '1';
      dust.start();
      if (taglineEl) taglineEl.classList.add('is-shown');
      dawnEl.classList.add('is-risen');
      verEl.classList.add('is-shown');
      setTimer(startFlipTransition, 900);
    };

    if (rm) {
      wrap.classList.add('is-simple-fade');
      mountedLogo.showFinalInstant();
      setTimer(() => {
        settled = true;
      }, revealPlan.fadeMs);
      setTimer(startFlipTransition, revealPlan.totalMs);
    } else if (revealPlan.variant === 'short') {
      // Short 1.2s session-repeat version: light line -> logo -> flash
      runLinePhase(revealPlan.lineDurMs);
      setTimer(() => {
        if (settled) return;
        const startTs = performance.now();
        const tickShort = (now) => {
          const raw = Math.min(1, (now - startTs) / revealPlan.logoDurMs);
          mountedLogo.setInkProgress(raw);
          fxCanvas?.setLine(1, 1 - raw, 0);
          if (raw < 1) addRaf(tickShort);
        };
        addRaf(tickShort);
      }, revealPlan.logoStartMs);

      setTimer(() => {
        if (settled) return;
        fireImpactBeat();
        mountedLogo.triggerSheen();
        if (dustCanvas) dustCanvas.style.opacity = '1';
        dust.start();
        dawnEl.classList.add('is-risen');
        verEl.classList.add('is-shown');
      }, revealPlan.impactAtMs);

      setTimer(() => {
        if (settled) return;
        settled = true;
        mountedLogo.startIdle();
      }, revealPlan.idleAtMs);

      setTimer(startFlipTransition, revealPlan.totalMs);
    } else {
      // Full ±5s sequence on first open in session
      // 0.0-0.4s: Black screen + low boom if audio unlocked
      setTimer(() => {
        if (isAudioUnlocked()) playLogoBoom();
      }, 20);

      // 0.4-1.0s: Center spark splits left & right into golden pathway line + embers
      setTimer(() => {
        if (settled) return;
        runLinePhase(revealPlan.lineDurMs, () => {
          if (settled) return;
          // 1.0-2.4s (or video duration): Logo forms
          if (mountedLogo.hasVideo) {
            let postScheduled = false;
            mountedLogo.startVideo({
              onDuration(durMs) {
                revealPlan = buildLogoRevealPlan({ sessionSeen: false, reducedMotion: false, videoDurationMs: durMs });
              },
              onCrossfade() {
                fxCanvas?.setLine(1, 0, 0);
              },
              onComplete() {
                if (settled || postScheduled) return;
                postScheduled = true;
                fireImpactBeat();
              },
              onError() {
                if (settled || postScheduled) return;
                postScheduled = true;
                runInkBloomPhase(1400);
              },
            });
          } else {
            runInkBloomPhase(revealPlan.logoDurMs);
          }
        });
      }, revealPlan.lineStartMs);
    }

    const onTap = () => {
      unlockAudio();
      if (!settled) {
        settleImmediate();
      } else {
        startFlipTransition();
      }
    };
    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        onTap();
      }
    };
    screen.addEventListener('pointerdown', onTap);
    window.addEventListener('keydown', onKey);

    activeCleanup = cleanupF3;
  }

  async function showStartScreen({ underlay = false, onStartReady = null } = {}) {
    if (!underlay) {
      clearCurrentScreen();
    } else {
      clearAllTimers();
    }
    const rm = syncReducedMotionClass();
    markIntroSeen();

    if (startScreenController) {
      startScreenController.dispose();
      startScreenController = null;
    }

    const logoAsset = await loadResolvedLogoAsset();
    if (disposed) return;

    const screen = document.createElement('section');
    screen.id = 'll-f4';
    screen.className = 'll-screen is-active';

    const stage = document.createElement('div');
    stage.className = 'll-stage ll-stage-interactive';

    const heroLayer = document.createElement('div');
    heroLayer.id = 'll-start-hero';

    const uiStage = document.createElement('div');
    uiStage.className = 'll-stage ll-stage-interactive ll-ui-layer';

    const canFullscreen =
      typeof document.documentElement.requestFullscreen === 'function' &&
      document.fullscreenEnabled !== false;

    const taglineText = String(INTRO_CONFIG.tagline || '').trim();
    const cornerTaglineHtml = taglineText
      ? `<div class="ll-tagline is-compact">
           <span class="ll-tagline-diamond"></span>
           <span>${taglineText.toUpperCase()}</span>
           <span class="ll-tagline-diamond"></span>
         </div>`
      : '';

    uiStage.innerHTML = `
      <div class="ll-logo-corner" id="ll-logo-target">
        <div class="ll-logo4-svg-slot"></div>
        ${cornerTaglineHtml}
      </div>
      <nav class="ll-rail" aria-label="Menu Layar Mulai">
        <button type="button" class="ll-rail-btn" data-menu="news">
          ${iconSvg(ICONS.bullhorn, 34)}
          <span>Pengumuman</span>
        </button>
        <button type="button" class="ll-rail-btn" data-menu="settings">
          ${iconSvg(ICONS.cog, 34)}
          <span>Pengaturan</span>
        </button>
        <button type="button" class="ll-rail-btn" data-menu="credits">
          ${iconSvg(ICONS.info, 34)}
          <span>Kredit</span>
        </button>
        <button type="button" class="ll-rail-btn" data-menu="help">
          ${iconSvg(ICONS.help, 34)}
          <span>Bantuan</span>
        </button>
        ${
          canFullscreen
            ? `<button type="button" class="ll-rail-btn" data-menu="fullscreen">
                 ${iconSvg(document.fullscreenElement ? ICONS.fullscreenExit : ICONS.fullscreen, 34, 'll-fs-icon')}
                 <span class="ll-fs-label">${document.fullscreenElement ? 'Keluar penuh' : 'Layar penuh'}</span>
               </button>`
            : ''
        }
      </nav>
      <button type="button" class="ll-pill" id="ll-save-pill" aria-label="Pilih data permainan">
        <span class="ll-pill-icon">${iconSvg(ICONS.checkCircle, 22)}</span>
        <span class="ll-pill-text">Memeriksa data…</span>
        <span class="ll-pill-caret">${iconSvg(ICONS.chevronDown, 20)}</span>
      </button>
      <button type="button" class="ll-band" id="ll-start-band">
        <span>Ketuk untuk Memulai</span>
      </button>
      <div class="ll-ver ll-ver-corner">${versionText()}</div>
    `;

    const logoTarget = uiStage.querySelector('#ll-logo-target');
    if (underlay) {
      logoTarget.style.opacity = '0';
    }
    const cornerLogo = mountTitleLogo(uiStage.querySelector('.ll-logo4-svg-slot'), logoAsset, {
      mode: 'corner',
      reducedMotion: rm,
    });

    function applyHeroModeClasses(node) {
      const mode = node instanceof Element ? node.dataset.heroMode || '' : '';
      screen.classList.toggle('ll-has-hero', node instanceof Node);
      screen.classList.toggle('ll-has-key-hero', mode === 'key');
      screen.classList.toggle('ll-has-scene-hero', mode === 'scene');
      screen.classList.toggle('ll-has-video-hero', mode === 'video');
    }

    // Mount custom start hero synchronously with screen so LLIntro.setStartHero is never raced
    const customHero = getStartHero();
    if (customHero instanceof Node) {
      heroLayer.appendChild(customHero);
    }
    applyHeroModeClasses(customHero);

    screen.appendChild(stage);
    screen.appendChild(heroLayer);
    screen.appendChild(uiStage);

    // Mount into hostEl (placed underneath #ll-f3 if underlay=true)
    if (underlay) {
      hostEl.insertBefore(screen, hostEl.firstChild);
    } else {
      hostEl.appendChild(screen);
    }

    const backdrop = await mountStartBackdrop(screen, stage, { reducedMotion: rm });
    if (disposed) {
      backdrop.dispose();
      screen.remove();
      return;
    }

    const modals = createModalManager(hostEl);
    const pillBtn = uiStage.querySelector('#ll-save-pill');
    const pillText = uiStage.querySelector('.ll-pill-text');
    const bandBtn = uiStage.querySelector('#ll-start-band');
    const bandText = bandBtn.querySelector('span');
    const bridge = createEngineBridge();

    let currentSave = readRawSaveFromStorage();
    let currentSummary = formatSaveSummary(currentSave, isEngineReady() ? bridge : null);

    function refreshEngineAndSaveState() {
      const ready = isEngineReady();
      currentSave = readRawSaveFromStorage();
      currentSummary = formatSaveSummary(currentSave, ready ? bridge : null);
      pillText.textContent = currentSummary;

      if (ready) {
        bandBtn.classList.remove('is-loading');
        bandBtn.disabled = false;
        bandText.textContent = 'Ketuk untuk Memulai';
      } else {
        bandBtn.classList.add('is-loading');
        bandBtn.disabled = true;
        bandText.textContent = 'Memuat arsip…';
      }
    }

    refreshEngineAndSaveState();

    // Start title music if audio is already unlocked
    if (isAudioUnlocked() && isEngineReady()) {
      startTitleMusic();
    }

    const onEngineReady = () => {
      refreshEngineAndSaveState();
      if (isAudioUnlocked()) startTitleMusic();
    };
    window.addEventListener('ll-engine-ready', onEngineReady);

    const onFullscreenChange = () => {
      const btn = uiStage.querySelector('[data-menu="fullscreen"]');
      if (!btn) return;
      const isFs = !!document.fullscreenElement;
      const svgHolder = btn.querySelector('.ll-fs-icon');
      const labelEl = btn.querySelector('.ll-fs-label');
      if (svgHolder) {
        svgHolder.outerHTML = iconSvg(isFs ? ICONS.fullscreenExit : ICONS.fullscreen, 34, 'll-fs-icon');
      }
      if (labelEl) {
        labelEl.textContent = isFs ? 'Keluar penuh' : 'Layar penuh';
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);

    let starting = false;

    async function triggerStart(mode = 'auto') {
      if (starting || disposed) return;
      if (!isEngineReady()) return;
      starting = true;
      unlockAudio();
      playSwish();

      const resolvedMode = mode === 'auto' ? (currentSave ? 'continue' : 'new') : mode;

      try {
        const customAnim = getContinueAnimation();
        if (typeof customAnim === 'function') {
          await customAnim();
        } else {
          await backdrop.shootCometToHolding();
        }
      } catch {
        // Proceed even if custom animation rejects
      }

      if (disposed) return;
      const flash = document.createElement('div');
      flash.className = 'll-flash-overlay';
      hostEl.appendChild(flash);
      requestAnimationFrame(() => flash.classList.add('is-active'));

      const currentRm = syncReducedMotionClass();
      await new Promise((r) => setTimeout(r, currentRm ? 100 : 350));
      flash.remove();
      onFinished(resolvedMode);
    }

    // Rail buttons
    uiStage.querySelectorAll('[data-menu]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        unlockAudio();
        if (isEngineReady()) startTitleMusic();
        const type = btn.dataset.menu;
        if (type === 'news') modals.openNews();
        else if (type === 'settings') {
          modals.openSettings(() => {
            const nextRm = syncReducedMotionClass();
            backdrop.setReducedMotion(nextRm);
          });
        } else if (type === 'credits') modals.openCredits();
        else if (type === 'help') modals.openHelp();
        else if (type === 'fullscreen') {
          if (document.fullscreenElement) {
            document.exitFullscreen?.().catch(() => {});
          } else {
            document.documentElement.requestFullscreen?.().catch(() => {});
          }
        }
      });
    });

    // Save pill
    pillBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      unlockAudio();
      if (isEngineReady()) startTitleMusic();
      refreshEngineAndSaveState();
      modals.openSavePicker({
        hasSave: !!currentSave,
        summary: currentSummary,
        engineReady: isEngineReady(),
        onChoose: (choice) => triggerStart(choice),
      });
    });

    // Bottom start band & empty screen taps
    bandBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerStart('auto');
    });

    screen.addEventListener('click', (e) => {
      if (modals.isOpen()) return;
      if (e.target.closest('.ll-rail, .ll-pill, .ll-band, .ll-modal-backdrop')) return;
      triggerStart('auto');
    });

    const onKeyDown = (e) => {
      if (modals.isOpen()) return;
      if (e.key === 'Enter' || e.key === ' ') {
        if (document.activeElement && document.activeElement.closest('.ll-rail, .ll-pill')) return;
        e.preventDefault();
        triggerStart('auto');
      }
    };
    window.addEventListener('keydown', onKeyDown);

    startScreenController = {
      setHeroNode(node) {
        const prev = heroLayer.firstElementChild;
        if (prev && typeof prev.__llDispose === 'function' && prev !== node) {
          try {
            prev.__llDispose();
          } catch {
            // Ignore cleanup failure
          }
        }
        heroLayer.innerHTML = '';
        if (node instanceof Node) {
          heroLayer.appendChild(node);
        }
        applyHeroModeClasses(node);
      },
      dispose() {
        const curHero = heroLayer.firstElementChild;
        if (curHero && typeof curHero.__llDispose === 'function') {
          try {
            curHero.__llDispose();
          } catch {
            // Ignore cleanup failure
          }
        }
        window.removeEventListener('ll-engine-ready', onEngineReady);
        document.removeEventListener('fullscreenchange', onFullscreenChange);
        window.removeEventListener('keydown', onKeyDown);
        cornerLogo.dispose();
        modals.close();
        backdrop.dispose();
        screen.remove();
      },
    };

    window.dispatchEvent(new CustomEvent('ll-start-mounted'));

    if (typeof onStartReady === 'function') {
      requestAnimationFrame(() => onStartReady(logoTarget));
    }
  }

  return {
    runStudioScreen,
    runWarningScreen,
    runLogoScreen,
    showStartScreen,
    setHeroNode(node) {
      startScreenController?.setHeroNode(node);
    },
    dispose,
  };
}
