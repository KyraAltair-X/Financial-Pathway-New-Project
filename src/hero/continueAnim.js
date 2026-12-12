import { getHeroDef, isHeroReducedMotion, readCurrentOrSavedState } from './heroes.js';
import { getKeyedUrl } from './assets.js';

function speakHeroContinueLine(heroDef) {
  if (!heroDef?.continueSpeech) return;
  try {
    const sv = readCurrentOrSavedState();
    const ttsOn = !!(sv && sv.settings && sv.settings.voice);
    if (!ttsOn) return;
    const ok = (0, eval)('typeof VOICE !== "undefined" && VOICE.ok');
    if (!ok) return;
    const voices = (0, eval)('typeof idVoices === "function" ? idVoices() : []');
    if (!Array.isArray(voices) || voices.length === 0) return;

    const u = new SpeechSynthesisUtterance(heroDef.continueSpeech);
    u.lang = 'id-ID';
    const picked = (0, eval)(
      `typeof voicePick === "function" ? voicePick(${JSON.stringify(heroDef.g || 'm')}) : null`
    );
    if (picked) u.voice = picked;
    u.rate = (sv.settings.vrate || 1.05);
    u.volume = sv.settings.vvol == null ? 1 : sv.settings.vvol;
    speechSynthesis.speak(u);
  } catch {
    // Optional TTS never blocks continue flow
  }
}

function scheduleFlashFadeAfterUnmount(flashEl) {
  let cleaned = false;
  const finishFade = () => {
    if (cleaned) return;
    cleaned = true;
    observer?.disconnect();
    clearTimeout(failsafeTimer);
    requestAnimationFrame(() => {
      flashEl.classList.add('is-fading');
      flashEl.style.opacity = '';
      flashEl.classList.remove('is-active');
      setTimeout(() => flashEl.remove(), 360);
    });
  };

  const observer =
    typeof MutationObserver === 'function'
      ? new MutationObserver(() => {
          if (!document.getElementById('ll-intro')) {
            finishFade();
          }
        })
      : null;

  if (observer) {
    observer.observe(document.body, { childList: true });
  }
  const failsafeTimer = setTimeout(finishFade, 1100);
}

async function runCodeGraphicFallback({ host, heroRoot, assets, def, mode }) {
  let fallbackLayer = null;
  if (!heroRoot && (assets?.key || assets?.scene)) {
    const src = assets.scene || (await getKeyedUrl(assets.key));
    if (src) {
      fallbackLayer = document.createElement('img');
      fallbackLayer.className = 'll-ca-fallback-hero';
      fallbackLayer.src = src;
      fallbackLayer.alt = '';
      host.appendChild(fallbackLayer);
    }
  }

  const fxOverlay = document.createElement('div');
  fxOverlay.className = 'll-ca-fx-layer';
  fxOverlay.innerHTML = `
    <div class="ll-ca-glint ${def?.g === 'f' ? 'is-aruna' : 'is-satya'}"></div>
    <svg class="ll-ca-streaks" viewBox="0 0 1280 720" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="ll-ca-gold" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stop-color="#e8c272" stop-opacity="0"/>
          <stop offset="0.45" stop-color="#ffe8a3" stop-opacity="0.92"/>
          <stop offset="1" stop-color="#ffffff" stop-opacity="0.95"/>
        </linearGradient>
      </defs>
      <path class="ll-ca-streak s1" d="M 120 620 L 520 470 L 825 410 L 1010 288" fill="none" stroke="url(#ll-ca-gold)" stroke-width="5" stroke-linecap="round"/>
      <path class="ll-ca-streak s2" d="M 260 660 L 615 458 L 910 355 L 1020 278" fill="none" stroke="#fff4c8" stroke-width="2.2" stroke-linecap="round"/>
      <path class="ll-ca-streak s3" d="M 40 580 L 420 490 L 790 420 L 1004 294" fill="none" stroke="#e8c272" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  `;
  host.appendChild(fxOverlay);

  if (heroRoot) {
    heroRoot.classList.add('is-continuing-zoom');
    if (mode === 'key') {
      const glint = heroRoot.querySelector('.ll-sh-key-glint');
      glint?.classList.add('is-burst-glint');
    }
  }
  requestAnimationFrame(() => fxOverlay.classList.add('is-step-1'));

  await new Promise((r) => setTimeout(r, 850));
  fxOverlay.classList.add('is-step-2');
  if (heroRoot) {
    heroRoot.classList.add('is-continuing-forward');
  }
  if (fallbackLayer) {
    fallbackLayer.classList.add('is-forward');
  }

  await new Promise((r) => setTimeout(r, 1150));
  fxOverlay.remove();
  if (fallbackLayer) fallbackLayer.remove();
}

export function createHeroContinueAnimation({ heroId, assets, mode }) {
  const def = getHeroDef(heroId);

  return async function runHeroContinueAnimation() {
    const host = document.getElementById('ll-intro');
    if (!host) return;
    const rm = isHeroReducedMotion();
    const f4 = host.querySelector('#ll-f4');
    const uiLayer = f4?.querySelector('.ll-ui-layer');
    const heroRoot = f4?.querySelector('.ll-sh-root');

    speakHeroContinueLine(def);

    if (uiLayer) {
      uiLayer.style.pointerEvents = 'none';
      uiLayer.style.transition = `opacity ${rm ? 0.2 : 0.3}s ease`;
      void uiLayer.offsetWidth;
      uiLayer.style.opacity = '0';
    }

    // Reduced motion / "Kurangi animasi": no action video, quick 0.2s fade
    if (rm) {
      await new Promise((r) => setTimeout(r, 200));
      return;
    }

    // 1. Action video transition (<id>-lanjut.mp4) using preloaded <video>
    if (assets?.lanjut) {
      const preloadedVideo =
        heroRoot?.__llLanjutVideo || heroRoot?.querySelector('.ll-sh-lanjut-video') || null;
      const createdFallbackOverlay = !preloadedVideo;
      const video =
        preloadedVideo ||
        (() => {
          const v = document.createElement('video');
          v.className = 'll-ca-video';
          v.src = assets.lanjut;
          v.muted = true;
          v.playsInline = true;
          v.preload = 'auto';
          v.setAttribute('playsinline', '');
          v.setAttribute('muted', '');
          v.style.opacity = '0';
          return v;
        })();

      const result = await new Promise((resolve) => {
        let finished = false;
        let frameShown = false;
        let finishing = false;
        let rafWatch = null;
        let vfcHandle = null;
        let pauseIdleTimer = null;

        const hudOverlay = document.createElement('div');
        hudOverlay.className = 'll-ca-overlay';
        if (createdFallbackOverlay) {
          hudOverlay.appendChild(video);
        }

        const skipBtn = document.createElement('button');
        skipBtn.type = 'button';
        skipBtn.className = 'll-ca-skip';
        skipBtn.textContent = 'Lewati ›';
        skipBtn.setAttribute('aria-label', 'Lewati animasi pembuka');
        hudOverlay.appendChild(skipBtn);
        host.appendChild(hudOverlay);
        requestAnimationFrame(() => hudOverlay.classList.add('is-shown'));

        let sweepEl = null;

        const clearWatchers = () => {
          clearTimeout(sweepTimer);
          clearTimeout(maxWaitTimer);
          clearTimeout(safetyTimer);
          clearTimeout(pauseIdleTimer);
          if (rafWatch) {
            cancelAnimationFrame(rafWatch);
            rafWatch = null;
          }
          if (vfcHandle !== null && typeof video.cancelVideoFrameCallback === 'function') {
            try {
              video.cancelVideoFrameCallback(vfcHandle);
            } catch {
              // Ignore cancel error
            }
            vfcHandle = null;
          }
          window.removeEventListener('keydown', onKey);
          video.removeEventListener('playing', onPlayingFallback);
          video.removeEventListener('ended', onVideoEnded);
          video.removeEventListener('error', onVideoFail);
        };

        const detachVideoLayer = () => {
          try {
            video.pause();
            video.removeAttribute('src');
            video.load();
          } catch {
            // Ignore cleanup error
          }
          if (heroRoot && heroRoot.__llLanjutVideo === video) {
            heroRoot.__llLanjutVideo = null;
          }
          video.remove();
          hudOverlay.remove();
        };

        const beginFlashAndFinish = ({ pauseFrame = false } = {}) => {
          if (finishing || finished) return;
          finishing = true;
          clearWatchers();

          if (pauseFrame) {
            try {
              video.pause();
            } catch {
              // Ignore pause error
            }
          }
          if (sweepEl) {
            sweepEl.remove();
            sweepEl = null;
          }

          // White-gold flash ON TOP OF the video before detaching video layer
          const flashEl = document.createElement('div');
          flashEl.className = 'll-ca-flash';
          document.body.appendChild(flashEl);
          // Flush initial opacity: 0 before starting 0.35s fade-in
          void flashEl.offsetWidth;
          flashEl.classList.add('is-active');

          let completed = false;
          let waitRaf = null;
          const finishFlash = () => {
            if (completed || finished) return;
            completed = true;
            finished = true;
            if (waitRaf) cancelAnimationFrame(waitRaf);
            clearTimeout(fallbackTimer);
            flashEl.removeEventListener('transitionend', onTransEnd);
            // Lock opacity at 1 so Start Screen never peeks through during handoff
            flashEl.style.opacity = '1';
            // Now screen is 100% covered at opacity: 1 — safe to detach video layer
            detachVideoLayer();
            scheduleFlashFadeAfterUnmount(flashEl);
            resolve('done');
          };

          const onTransEnd = (e) => {
            if (e.target === flashEl && e.propertyName === 'opacity') {
              finishFlash();
            }
          };
          flashEl.addEventListener('transitionend', onTransEnd);

          const startedAt = performance.now();
          const checkOpaque = () => {
            if (completed || finished) return;
            const op = Number(getComputedStyle(flashEl).opacity);
            if (op >= 0.99 && performance.now() - startedAt >= 260) {
              finishFlash();
              return;
            }
            waitRaf = requestAnimationFrame(checkOpaque);
          };
          waitRaf = requestAnimationFrame(checkOpaque);

          const fallbackTimer = setTimeout(finishFlash, 480);
        };

        const fallbackToCodeAnim = () => {
          if (finishing || finished) return;
          finishing = true;
          finished = true;
          clearWatchers();
          if (sweepEl) {
            sweepEl.remove();
            sweepEl = null;
          }
          try {
            video.pause();
            video.style.opacity = '0';
          } catch {
            // Ignore pause error
          }
          hudOverlay.remove();
          resolve('fallback');
        };

        const onVideoEnded = () => {
          // Browser naturally holds the last frame when ended; flash over it
          beginFlashAndFinish({ pauseFrame: false });
        };

        const onVideoFail = () => {
          if (!frameShown) {
            fallbackToCodeAnim();
          } else {
            beginFlashAndFinish({ pauseFrame: true });
          }
        };

        const revealVideoFirstFrame = () => {
          if (frameShown || finishing || finished) return;
          frameShown = true;
          clearTimeout(sweepTimer);
          clearTimeout(maxWaitTimer);
          if (sweepEl) {
            sweepEl.remove();
            sweepEl = null;
          }

          video.style.transition = 'opacity 0.25s ease';
          requestAnimationFrame(() => {
            if (finishing || finished) return;
            video.style.opacity = '1';
          });

          pauseIdleTimer = setTimeout(() => {
            if (!finishing && !finished) {
              heroRoot?.__llPauseIdle?.();
            }
          }, 260);

          const watchEnd = () => {
            if (finishing || finished) return;
            const dur = video.duration;
            if (Number.isFinite(dur) && dur > 0.45 && dur - video.currentTime <= 0.35) {
              beginFlashAndFinish({ pauseFrame: false });
              return;
            }
            rafWatch = requestAnimationFrame(watchEnd);
          };
          rafWatch = requestAnimationFrame(watchEnd);
        };

        const onPlayingFallback = () => {
          if (typeof video.requestVideoFrameCallback !== 'function') {
            revealVideoFirstFrame();
          }
        };

        const onKey = (e) => {
          if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            beginFlashAndFinish({ pauseFrame: true });
          }
        };

        skipBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          beginFlashAndFinish({ pauseFrame: true });
        });
        hudOverlay.addEventListener('click', () => {
          beginFlashAndFinish({ pauseFrame: true });
        });
        window.addEventListener('keydown', onKey);

        video.addEventListener('ended', onVideoEnded, { once: true });
        video.addEventListener('error', onVideoFail, { once: true });
        video.addEventListener('playing', onPlayingFallback, { once: true });

        // Wait timers for slow networks: 600ms gold sweep, 2500ms fallback
        const sweepTimer = setTimeout(() => {
          if (frameShown || finishing || finished) return;
          sweepEl = document.createElement('div');
          sweepEl.className = 'll-ca-wait-sweep';
          hudOverlay.appendChild(sweepEl);
        }, 600);

        const maxWaitTimer = setTimeout(() => {
          if (!frameShown && !finishing && !finished) {
            fallbackToCodeAnim();
          }
        }, 2500);

        const safetyTimer = setTimeout(() => {
          beginFlashAndFinish({ pauseFrame: true });
        }, 11000);

        // Keep preloaded video at frame 0 unless already scrolled past 0
        try {
          if (video.currentTime > 0.05) {
            video.currentTime = 0;
          }
        } catch {
          // Ignore seek errors
        }

        // Tiny non-zero alpha while hidden guarantees Blink delivers requestVideoFrameCallback
        video.style.opacity = '0.001';

        if (typeof video.requestVideoFrameCallback === 'function') {
          vfcHandle = video.requestVideoFrameCallback(() => {
            vfcHandle = null;
            revealVideoFirstFrame();
          });
        }

        video.play().catch(() => {
          onVideoFail();
        });
      });

      if (result === 'done') {
        return;
      }
      // If slow-network timeout or error occurred, fall through to code-driven graphic fallback
    }

    // 2. Fallback code-driven ~2.2s graphic transition from key.png or scene.png
    await runCodeGraphicFallback({ host, heroRoot, assets, def, mode });
  };
}
