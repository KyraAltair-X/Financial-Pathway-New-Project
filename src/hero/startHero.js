import { adaptParticleCount } from '../intro/logic.js';
import {
  getHeroDef,
  heroOf,
  chooseHeroDisplayMode,
  getHeroViewPref,
  isHeroReducedMotion,
  readCurrentOrSavedState,
} from './heroes.js';
import {
  resolveHeroAssets,
  hasAnyHijabAsset,
  hasAnyHeroVisual,
  getKeyedUrl,
} from './assets.js';

function createHeroDustLayer(container, maxCount = 24, reducedMotion = false) {
  if (reducedMotion) return { dispose() {} };
  const canvas = document.createElement('canvas');
  canvas.className = 'll-sh-dust';
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return { dispose() {} };
  }

  let count = Math.min(28, maxCount);
  const motes = Array.from({ length: count }, (_, i) => ({
    x: ((i * 89) % 1000) / 1000,
    y: ((i * 149) % 1000) / 1000,
    r: 1.0 + ((i * 17) % 10) * 0.22,
    vy: 0.02 + ((i * 31) % 12) * 0.004,
    vx: (((i * 23) % 10) - 4.5) * 0.002,
    alpha: 0.24 + ((i * 37) % 60) / 100,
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
  let fpsStart = last;
  let frames = 0;
  let stopped = false;

  function tick(now) {
    if (stopped || document.hidden) {
      raf = null;
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    frames++;
    if (now - fpsStart >= 1200) {
      const fps = (frames * 1000) / (now - fpsStart);
      count = adaptParticleCount(count, fps, 10);
      frames = 0;
      fpsStart = now;
    }

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < count; i++) {
      const m = motes[i];
      m.y -= m.vy * dt;
      m.x += m.vx * dt;
      if (m.y < -0.02) m.y = 1.02;
      if (m.x < -0.02) m.x = 1.02;
      if (m.x > 1.02) m.x = -0.02;
      ctx.globalAlpha = m.alpha;
      ctx.fillStyle = '#ffe2a6';
      ctx.beginPath();
      ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(tick);
  }

  function onVis() {
    if (stopped) return;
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
  document.addEventListener('visibilitychange', onVis);
  if (!document.hidden) raf = requestAnimationFrame(tick);

  return {
    dispose() {
      stopped = true;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
      canvas.remove();
    },
  };
}

function attachParallax(targetEl, maxX = 12, maxY = 6, reducedMotion = false) {
  if (reducedMotion || !targetEl) return () => {};
  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;
  let raf = null;
  let stopped = false;

  const onMove = (e) => {
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 720;
    tx = (e.clientX / vw - 0.5) * 2;
    ty = (e.clientY / vh - 0.5) * 2;
  };
  const onOrient = (e) => {
    if (typeof e.gamma === 'number' && typeof e.beta === 'number') {
      tx = Math.max(-1, Math.min(1, e.gamma / 30));
      ty = Math.max(-1, Math.min(1, (e.beta - 35) / 30));
    }
  };
  const step = () => {
    if (stopped) return;
    if (!document.hidden) {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      targetEl.style.transform = `translate3d(${(-cx * maxX).toFixed(2)}px, ${(-cy * maxY).toFixed(2)}px, 0)`;
    }
    raf = requestAnimationFrame(step);
  };

  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('deviceorientation', onOrient, { passive: true });
  raf = requestAnimationFrame(step);

  return () => {
    stopped = true;
    if (raf) cancelAnimationFrame(raf);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('deviceorientation', onOrient);
  };
}

export async function buildStartHeroNode() {
  const save = readCurrentOrSavedState();
  if (!save) return { node: null, heroId: null, assets: null, mode: null };

  if (getHeroViewPref() === 'legacy') {
    return { node: null, heroId: null, assets: null, mode: null };
  }

  const hijabAssets = await resolveHeroAssets('aruna-hijab');
  const heroId = heroOf(save, { hasHijabAssets: hasAnyHijabAsset(hijabAssets) });
  if (!heroId) return { node: null, heroId: null, assets: null, mode: null };

  const assets = heroId === 'aruna-hijab' ? hijabAssets : await resolveHeroAssets(heroId);
  if (!hasAnyHeroVisual(assets)) {
    return { node: null, heroId, assets, mode: null };
  }

  const mode = chooseHeroDisplayMode(assets);
  if (!mode) return { node: null, heroId, assets, mode: null };

  const rm = isHeroReducedMotion();
  const def = getHeroDef(heroId);
  const cleanups = [];

  const root = document.createElement('div');
  root.className = `ll-sh-root is-mode-${mode}${rm ? ' is-rm' : ''}`;
  root.dataset.heroId = heroId;
  root.dataset.heroMode = mode;

  const entrance = document.createElement('div');
  entrance.className = 'll-sh-entrance';
  root.appendChild(entrance);

  let keyedFallbackUrl = null;
  if (assets.key && (mode === 'key' || (mode !== 'video' && !assets.scene))) {
    keyedFallbackUrl = await getKeyedUrl(assets.key, { maxWidth: 1200, maxHeight: 1600 });
  }

  // 1. Preload action video (<id>-lanjut.mp4) when hero uses video or scene mode
  let preloadedLanjut = null;
  if ((mode === 'video' || mode === 'scene') && assets.lanjut && !rm) {
    const lv = document.createElement('video');
    lv.className = 'll-sh-lanjut-video';
    lv.src = assets.lanjut;
    lv.muted = true;
    lv.playsInline = true;
    lv.preload = 'auto';
    lv.setAttribute('muted', '');
    lv.setAttribute('playsinline', '');
    lv.style.opacity = '0';
    lv.style.pointerEvents = 'none';
    preloadedLanjut = lv;
    cleanups.push(() => {
      try {
        lv.pause();
        lv.removeAttribute('src');
        lv.load();
      } catch {
        // Ignore cleanup errors
      }
      lv.remove();
    });
  }

  if (mode === 'video') {
    // AIS-A0d: jangan pakai scene.png/key.png sebagai poster (komposisinya beda → gambar melompat).
    // Poster = <id>-idle-poster.jpg; bila tidak ada, bingkai pertama video itu sendiri.
    // Selama menunggu: latar gelap polos, lalu pudar masuk 250 ms. Poster & video sama-sama
    // object-fit: cover dengan posisi tengah, jadi pergantiannya tidak terlihat.
    if (assets.idlePoster) {
      const poster = document.createElement('img');
      poster.className = 'll-sh-poster';
      poster.alt = def?.name || '';
      poster.style.opacity = '0';
      const showPoster = () => {
        poster.style.opacity = '1';
      };
      poster.addEventListener('load', showPoster, { once: true });
      poster.addEventListener('error', () => poster.remove(), { once: true });
      poster.src = assets.idlePoster;
      if (poster.complete && poster.naturalWidth) showPoster();
      entrance.appendChild(poster);
    } else if (rm) {
      // Animasi hemat: tanpa pemutaran, tampilkan bingkai pertama video sebagai gambar diam.
      const still = document.createElement('video');
      still.className = 'll-sh-video';
      still.muted = true;
      still.playsInline = true;
      still.preload = 'auto';
      still.setAttribute('muted', '');
      still.setAttribute('playsinline', '');
      still.style.opacity = '0';
      still.addEventListener(
        'loadeddata',
        () => {
          try {
            still.currentTime = 0;
          } catch {
            // Ignore seek errors
          }
          still.style.opacity = '1';
        },
        { once: true }
      );
      still.src = assets.idle;
      entrance.appendChild(still);
      cleanups.push(() => {
        try {
          still.removeAttribute('src');
          still.load();
        } catch {
          // Ignore cleanup errors
        }
      });
    }

    if (!rm) {
      const makeVid = () => {
        const v = document.createElement('video');
        v.className = 'll-sh-video';
        v.src = assets.idle;
        v.muted = true;
        v.playsInline = true;
        v.preload = 'auto';
        v.setAttribute('playsinline', '');
        v.setAttribute('muted', '');
        return v;
      };

      const v0 = makeVid();
      const v1 = makeVid();
      v0.style.opacity = '0';
      v0.style.zIndex = '1';
      v1.style.opacity = '0';
      v1.style.zIndex = '1';
      entrance.appendChild(v0);
      entrance.appendChild(v1);

      let activeIdx = 0;
      const vids = [v0, v1];
      let swapping = false;
      let stopped = false;
      let idlePausedForContinue = false;
      let rafLoop = null;
      let swapTimer = null;

      const waitCanPlay = (vid) =>
        new Promise((resolve) => {
          if (vid.readyState >= 3) {
            resolve();
            return;
          }
          const done = () => {
            vid.removeEventListener('canplaythrough', done);
            vid.removeEventListener('canplay', done);
            vid.removeEventListener('error', done);
            resolve();
          };
          vid.addEventListener('canplaythrough', done, { once: true });
          vid.addEventListener('canplay', done, { once: true });
          vid.addEventListener('error', done, { once: true });
          try {
            vid.load();
          } catch {
            resolve();
          }
        });

      if (!assets.idlePoster) {
        // AIS-A0d: tanpa poster, tampilkan bingkai pertama begitu data siap, baru putar.
        v0.addEventListener(
          'loadeddata',
          () => {
            if (stopped || idlePausedForContinue) return;
            try {
              if (v0.paused) v0.currentTime = 0;
            } catch {
              // Ignore seek errors
            }
            v0.style.opacity = '1';
          },
          { once: true }
        );
      }

      waitCanPlay(v0).then(() => {
        if (stopped || idlePausedForContinue) return;
        v0.play()
          .then(() => {
            if (!stopped && !idlePausedForContinue) {
              v0.style.opacity = '1';
            }
          })
          .catch(() => {});
      });
      waitCanPlay(v1);

      const triggerCrossfade = () => {
        if (swapping || stopped || idlePausedForContinue) return;
        swapping = true;
        const nextIdx = activeIdx === 0 ? 1 : 0;
        const curVid = vids[activeIdx];
        const nextVid = vids[nextIdx];
        try {
          nextVid.currentTime = 0;
        } catch {
          // Ignore seek errors
        }
        curVid.style.zIndex = '1';
        nextVid.style.zIndex = '2';
        nextVid.style.opacity = '0';
        nextVid.play().catch(() => {});
        requestAnimationFrame(() => {
          if (stopped || idlePausedForContinue) return;
          nextVid.style.opacity = '1';
        });
        clearTimeout(swapTimer);
        swapTimer = setTimeout(() => {
          if (stopped) return;
          try {
            curVid.pause();
            curVid.currentTime = 0;
          } catch {
            // Ignore pause error
          }
          curVid.style.opacity = '0';
          curVid.style.zIndex = '1';
          nextVid.style.zIndex = '1';
          activeIdx = nextIdx;
          swapping = false;
        }, 240);
      };

      vids.forEach((v, idx) => {
        v.addEventListener('ended', () => {
          if (!stopped && !idlePausedForContinue && activeIdx === idx && !swapping) {
            triggerCrossfade();
          }
        });
      });

      const watchLoop = () => {
        if (stopped) return;
        if (!document.hidden && !swapping && !idlePausedForContinue) {
          const curVid = vids[activeIdx];
          const dur = curVid.duration;
          if (Number.isFinite(dur) && dur > 0.6 && dur - curVid.currentTime <= 0.2) {
            triggerCrossfade();
          }
        }
        rafLoop = requestAnimationFrame(watchLoop);
      };
      rafLoop = requestAnimationFrame(watchLoop);

      const onVisChange = () => {
        if (stopped || idlePausedForContinue) return;
        const curVid = vids[activeIdx];
        if (document.hidden) {
          curVid.pause();
        } else {
          curVid.play().catch(() => {});
        }
      };
      document.addEventListener('visibilitychange', onVisChange);

      root.__llPauseIdle = () => {
        idlePausedForContinue = true;
        vids.forEach((v) => {
          try {
            v.pause();
          } catch {
            // Ignore pause error
          }
        });
      };

      cleanups.push(() => {
        stopped = true;
        clearTimeout(swapTimer);
        if (rafLoop) cancelAnimationFrame(rafLoop);
        document.removeEventListener('visibilitychange', onVisChange);
        vids.forEach((v) => {
          try {
            v.pause();
            v.removeAttribute('src');
            v.load();
          } catch {
            // Ignore cleanup errors
          }
        });
      });
    }

    const vignette = document.createElement('div');
    vignette.className = 'll-sh-vignette';
    root.appendChild(vignette);

    const dust = createHeroDustLayer(root, 24, rm);
    cleanups.push(() => dust.dispose());
  } else if (mode === 'scene') {
    const parallaxWrap = document.createElement('div');
    parallaxWrap.className = 'll-sh-scene-parallax';
    const img = document.createElement('img');
    img.className = 'll-sh-scene-img';
    img.src = assets.scene;
    img.alt = def?.name || '';
    parallaxWrap.appendChild(img);
    entrance.appendChild(parallaxWrap);

    const dawnGleam = document.createElement('div');
    dawnGleam.className = 'll-sh-dawn-gleam';
    root.appendChild(dawnGleam);

    const vignette = document.createElement('div');
    vignette.className = 'll-sh-vignette';
    root.appendChild(vignette);

    cleanups.push(attachParallax(parallaxWrap, 14, 7, rm));
    const dust = createHeroDustLayer(root, 24, rm);
    cleanups.push(() => dust.dispose());
  } else if (mode === 'key') {
    const stageHolder = document.createElement('div');
    stageHolder.className = 'll-sh-key-stage';

    const parallaxWrap = document.createElement('div');
    parallaxWrap.className = 'll-sh-key-parallax';

    const swayWrap = document.createElement('div');
    swayWrap.className = 'll-sh-key-sway';

    const breatheWrap = document.createElement('div');
    breatheWrap.className = 'll-sh-key-breathe';

    const img = document.createElement('img');
    img.className = 'll-sh-key-img';
    img.src = keyedFallbackUrl || assets.key;
    img.alt = def?.name || '';

    const itemGlint = document.createElement('div');
    itemGlint.className = `ll-sh-key-glint ${def?.g === 'f' ? 'is-aruna' : 'is-satya'}`;
    itemGlint.innerHTML = '<span></span>';

    breatheWrap.appendChild(img);
    breatheWrap.appendChild(itemGlint);
    swayWrap.appendChild(breatheWrap);
    parallaxWrap.appendChild(swayWrap);
    stageHolder.appendChild(parallaxWrap);
    entrance.appendChild(stageHolder);

    cleanups.push(attachParallax(parallaxWrap, 18, 9, rm));
  }

  if (preloadedLanjut) {
    entrance.appendChild(preloadedLanjut);
    try {
      preloadedLanjut.load();
    } catch {
      // Ignore preload errors
    }
    root.__llLanjutVideo = preloadedLanjut;
  }

  if (!rm) {
    const sweep = document.createElement('div');
    sweep.className = 'll-sh-reveal-sweep';
    root.appendChild(sweep);
    const sweepTimer = setTimeout(() => sweep.remove(), 1700);
    cleanups.push(() => clearTimeout(sweepTimer));
  }

  root.__llDispose = () => {
    cleanups.forEach((fn) => {
      try {
        fn();
      } catch {
        // Ignore cleanup errors
      }
    });
  };

  return { node: root, heroId, assets, mode };
}
