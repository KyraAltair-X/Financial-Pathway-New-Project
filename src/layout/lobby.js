import { syncTodayCard } from '../ui/frame/today.js';
import { ICONS, mdiSvg } from './icons.js';
import { extractActiveQuestCard } from './phoneLogic.js';
import {
  getPhonePoseUrl,
  peekPhonePoseUrl,
  prewarmLobbyAssets,
} from '../hero/assets.js';
import {
  canPlayWebmAlpha,
  selectPhoneCameraMode,
  shouldSlidePhoneInForVideoProgress,
} from './phoneCameraLogic.js';
import {
  mountPhoneApps,
  openPhone,
  closePhone,
  isPhoneOpen,
  isPhoneTransitioning,
  shouldReturnToPhone,
  setReturnToPhone,
  setPhoneStateListener,
  setPhoneTransitionDriver,
  refreshPhoneProfile,
} from './phone.js';

let lobbyUiEl = null;
let lobbyHeroEl = null;
let hooksInstalled = false;
let panelObserver = null;
let hudObserver = null;
let triggerResizeObs = null;
let triggerPosBound = false;
let isSyncing = false;
let loadedHeroId = null;
let loadedKeyUrl = null;
let loadedPhoneUrl = null;
let prewarmedHeroId = null;
let returningFromMenu = false;
let webmAlphaCached = null;
let camSession = null;

function evalEngine(code) {
  try {
    return (0, eval)(code);
  } catch {
    return null;
  }
}

function readLobbyMeta() {
  return evalEngine(`
    (function(){
      if (typeof S === 'undefined' || !S) return null;
      const ph = S.phase || 'pagi';
      const phLabel = ({ pagi: 'Pagi', kerja: 'Kerja', malam: 'Malam', libur: 'Akhir pekan' })[ph] || 'Pagi';
      const homeName = (typeof HOMES !== 'undefined' && HOMES[S.home]) ? HOMES[S.home].n : 'Rumah';
      let wp = homeName;
      if (ph === 'pagi') {
        if (S.track === 'emp') {
          wp = typeof empCo === 'function' && empCo() ? empCo() : 'Kantor';
        } else {
          const e = typeof entCur === 'function' ? entCur() : null;
          wp = e && typeof BIZ_T !== 'undefined' && BIZ_T[e.t] ? BIZ_T[e.t].ab + ' ' + e.name : (S.brand || 'Praktik mandiri');
        }
      }
      const hasHotNotif = typeof notifList === 'function' ? notifList().some(x => x.hot) : false;
      const hasOffers = !!(S.rq && Array.isArray(S.rq.offers) && S.rq.offers.length > 0);
      const questInfo = {
        active: S.rq && S.rq.active ? S.rq.active : [],
        offers: S.rq && S.rq.offers ? S.rq.offers : [],
      };
      const objFn = typeof rqObjText === 'function' ? rqObjText : null;
      const progFn = typeof rqProgress === 'function' ? rqProgress : null;
      const hasRivalUnread = !!(S.rival && S.rival.flags && S.rival.flags.unread);
      return {
        phase: ph,
        subtitle: phLabel + ' · ' + wp,
        hasUrgentDot: hasHotNotif || hasOffers || (S.statPts > 0) || !!(S.study && S.study.exam) || !!(S.flags && S.flags.troNew) || hasRivalUnread,
        hasRivalUnread,
        saveRq: { rq: questInfo },
        objFn,
        progFn,
      };
    })()
  `);
}

function syncPhoneTriggerPos() {
  if (!lobbyUiEl || !lobbyUiEl.isConnected) return;
  const app = document.getElementById('app');
  const profile = document.querySelector('#ll-hud .ll-hud-profile');
  if (!app || !profile) return;
  const appRect = app.getBoundingClientRect();
  const profRect = profile.getBoundingClientRect();
  if (profRect.width <= 0 || profRect.height <= 0) return;

  const leftPx = Math.round(profRect.right - appRect.left + 8);
  const topPx = Math.round(profRect.top - appRect.top + (profRect.height - 44) / 2);
  lobbyUiEl.style.setProperty('--ll-phone-left', `${Math.max(12, leftPx)}px`);
  lobbyUiEl.style.setProperty('--ll-phone-top', `${Math.max(8, topPx)}px`);
}

function bindPhoneTriggerPositioning() {
  if (!triggerPosBound) {
    triggerPosBound = true;
    window.addEventListener('resize', () => {
      syncPhoneTriggerPos();
    });
  }

  const hud = document.getElementById('ll-hud');
  if (hud && !hudObserver) {
    hudObserver = new MutationObserver(() => {
      queueMicrotask(() => {
        const profile = hud.querySelector('.ll-hud-profile');
        if (profile && triggerResizeObs) {
          triggerResizeObs.observe(profile);
        }
        syncPhoneTriggerPos();
      });
    });
    hudObserver.observe(hud, { childList: true, subtree: true });
  }

  if (!triggerResizeObs && typeof ResizeObserver === 'function') {
    triggerResizeObs = new ResizeObserver(() => {
      syncPhoneTriggerPos();
    });
    const app = document.getElementById('app');
    if (app) triggerResizeObs.observe(app);
    const profile = document.querySelector('#ll-hud .ll-hud-profile');
    if (profile) triggerResizeObs.observe(profile);
  }
}

function checkWebmAlphaSupport() {
  if (webmAlphaCached !== null) return webmAlphaCached;
  if (typeof document === 'undefined') {
    webmAlphaCached = false;
    return false;
  }
  const probeVid = document.createElement('video');
  webmAlphaCached = canPlayWebmAlpha(probeVid);
  return webmAlphaCached;
}

function isReducedMotionActive() {
  if (document.body?.classList.contains('rm50')) return true;
  try {
    return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
  } catch {
    return false;
  }
}

function clearCamSession() {
  if (!camSession) return;
  camSession.cancelled = true;
  for (const id of camSession.timers) clearTimeout(id);
  for (const raf of camSession.rafs) cancelAnimationFrame(raf);
  for (const fn of camSession.cleanups) {
    try {
      fn();
    } catch {
      // ignore
    }
  }
  camSession = null;
}

function clearCameraVisualClasses() {
  const app = document.getElementById('app');
  if (app) {
    app.classList.remove(
      'is-phone-bg-active',
      'is-phone-cam-photo',
      'is-phone-cam-zoom',
      'is-phone-reduced'
    );
    app.style.removeProperty('--ll-cam-bg-dur');
  }
  if (lobbyHeroEl) {
    lobbyHeroEl.classList.remove(
      'is-showing-phone-pose',
      'is-video-open-active',
      'is-video-close-active',
      'is-hero-glow-on'
    );
    const openVid = lobbyHeroEl.querySelector('.ll-lobby-hero-vid.is-open');
    const closeVid = lobbyHeroEl.querySelector('.ll-lobby-hero-vid.is-close');
    if (openVid) {
      try {
        openVid.pause();
      } catch {
        // ignore
      }
    }
    if (closeVid) {
      try {
        closeVid.pause();
      } catch {
        // ignore
      }
    }
  }
}

function waitFirstVideoFrame(videoEl, session, onReady) {
  let done = false;
  const fire = () => {
    if (done || session.cancelled) return;
    done = true;
    onReady();
  };

  if (typeof videoEl.requestVideoFrameCallback === 'function') {
    const vfcId = videoEl.requestVideoFrameCallback(() => fire());
    session.cleanups.push(() => {
      if (typeof videoEl.cancelVideoFrameCallback === 'function') {
        try {
          videoEl.cancelVideoFrameCallback(vfcId);
        } catch {
          // ignore
        }
      }
    });
  }

  const onPlaying = () => fire();
  videoEl.addEventListener('playing', onPlaying, { once: true });
  session.cleanups.push(() => videoEl.removeEventListener('playing', onPlaying));

  const fallbackTimer = setTimeout(fire, 420);
  session.timers.push(fallbackTimer);
}

function createPhoneTransitionDriver() {
  const runCssFallbackOpen = (assets, app, heroHost, session, revealDrawer, finish) => {
    const hasPhone = Boolean(assets?.phone && loadedPhoneUrl);
    const mode = hasPhone ? 'photo' : 'zoom';
    app.dataset.llPhoneMode = mode;
    app.style.setProperty('--ll-cam-bg-dur', '0.6s');

    let started = false;
    const startCam = () => {
      if (started || session.cancelled) return;
      started = true;
      void app.offsetWidth;
      app.classList.add('is-phone-bg-active', hasPhone ? 'is-phone-cam-photo' : 'is-phone-cam-zoom');
      if (!hasPhone) {
        heroHost.classList.add('is-hero-glow-on');
      }
    };
    const rafId = requestAnimationFrame(startCam);
    session.rafs.push(rafId);
    const startFallback = setTimeout(startCam, 16);
    session.timers.push(startFallback);

    if (hasPhone) {
      const swapTimer = setTimeout(() => {
        if (session.cancelled) return;
        heroHost.classList.add('is-showing-phone-pose');
        revealDrawer();
      }, 600);
      session.timers.push(swapTimer);

      const doneTimer = setTimeout(() => {
        if (session.cancelled) return;
        app.dataset.llPhoneState = 'open';
        finish();
      }, 900);
      session.timers.push(doneTimer);
    } else {
      const drawerTimer = setTimeout(() => {
        if (session.cancelled) return;
        revealDrawer();
      }, 380);
      session.timers.push(drawerTimer);

      const doneTimer = setTimeout(() => {
        if (session.cancelled) return;
        app.dataset.llPhoneState = 'open';
        finish();
      }, 700);
      session.timers.push(doneTimer);
    }
  };

  const runCssFallbackClose = (assets, app, heroHost, session, finish) => {
    const hasPhone = Boolean(assets?.phone && loadedPhoneUrl);
    app.dataset.llPhoneMode = hasPhone ? 'photo' : 'zoom';
    app.style.setProperty('--ll-cam-bg-dur', '0.6s');
    heroHost.classList.remove('is-showing-phone-pose', 'is-hero-glow-on');
    app.classList.remove('is-phone-bg-active', 'is-phone-cam-photo', 'is-phone-cam-zoom');

    const doneTimer = setTimeout(() => {
      if (session.cancelled) return;
      clearCameraVisualClasses();
      app.dataset.llPhoneState = 'closed';
      finish();
    }, 600);
    session.timers.push(doneTimer);
  };

  return {
    open({ silent = false, revealDrawer, finish }) {
      clearCamSession();
      const app = document.getElementById('app');
      const heroHost = ensureLobbyHeroHost();
      const heroId = window.LLHero?.current?.() || null;
      const assets = heroId ? window.LLHero?.assets?.(heroId) : null;
      const openVid = heroHost?.querySelector('.ll-lobby-hero-vid.is-open');

      if (!app || !heroHost) {
        revealDrawer({ instant: true });
        finish();
        return;
      }

      const reduced = isReducedMotionActive();
      const webmAlpha = checkWebmAlphaSupport();
      const mode = selectPhoneCameraMode({
        hasOpenVideo: Boolean(assets?.phoneOpenVideo),
        hasCloseVideo: Boolean(assets?.phoneCloseVideo),
        hasPhoneImage: Boolean(assets?.phone),
        webmAlphaSupported: webmAlpha,
        reducedMotion: reduced,
        closing: false,
      });

      app.dataset.llPhoneMode = mode;

      if (silent) {
        clearCameraVisualClasses();
        app.dataset.llPhoneState = 'open';
        if (mode === 'reduced') {
          app.classList.add('is-phone-reduced');
          heroHost.classList.add(assets?.phone ? 'is-showing-phone-pose' : 'is-hero-glow-on');
        } else if (mode === 'video') {
          app.classList.add('is-phone-bg-active');
          heroHost.classList.add(assets?.phone ? 'is-showing-phone-pose' : 'is-hero-glow-on');
        } else if (mode === 'photo') {
          app.classList.add('is-phone-bg-active', 'is-phone-cam-photo');
          heroHost.classList.add('is-showing-phone-pose');
        } else {
          app.classList.add('is-phone-bg-active', 'is-phone-cam-zoom');
          heroHost.classList.add('is-hero-glow-on');
        }
        revealDrawer({ instant: true, reduced: mode === 'reduced' });
        finish();
        return;
      }

      const session = { cancelled: false, timers: [], rafs: [], cleanups: [] };
      camSession = session;
      clearCameraVisualClasses();
      app.dataset.llPhoneState = 'opening';

      if (mode === 'reduced') {
        app.classList.add('is-phone-reduced');
        heroHost.classList.add(assets?.phone ? 'is-showing-phone-pose' : 'is-hero-glow-on');
        revealDrawer({ reduced: true });
        const doneTimer = setTimeout(() => {
          if (session.cancelled) return;
          app.dataset.llPhoneState = 'open';
          finish();
        }, 220);
        session.timers.push(doneTimer);
        return;
      }

      if (mode === 'video' && openVid && assets?.phoneOpenVideo) {
        if (openVid.getAttribute('src') !== assets.phoneOpenVideo) {
          openVid.src = assets.phoneOpenVideo;
        }
        openVid.currentTime = 0;

        let drawerShown = false;
        let endedHandled = false;
        const triggerDrawer = () => {
          if (drawerShown || session.cancelled) return;
          drawerShown = true;
          revealDrawer();
        };

        const applyDuration = () => {
          const d = Number(openVid.duration);
          const sec = Number.isFinite(d) && d > 0 ? Math.min(2.6, Math.max(0.4, d)) : 1.0;
          app.style.setProperty('--ll-cam-bg-dur', `${sec.toFixed(2)}s`);
          return sec;
        };

        const estDur = applyDuration();
        const onMeta = () => applyDuration();
        openVid.addEventListener('loadedmetadata', onMeta, { once: true });
        session.cleanups.push(() => openVid.removeEventListener('loadedmetadata', onMeta));

        waitFirstVideoFrame(openVid, session, () => {
          heroHost.classList.add('is-video-open-active');
          app.classList.add('is-phone-bg-active');
        });

        const onTimeUpdate = () => {
          if (session.cancelled || drawerShown) return;
          if (shouldSlidePhoneInForVideoProgress(openVid.currentTime, openVid.duration, 0.85)) {
            triggerDrawer();
          }
        };
        openVid.addEventListener('timeupdate', onTimeUpdate);
        session.cleanups.push(() => openVid.removeEventListener('timeupdate', onTimeUpdate));

        const completeVideoOpen = () => {
          if (endedHandled || session.cancelled) return;
          endedHandled = true;
          const hadDrawer = drawerShown;
          triggerDrawer();
          heroHost.classList.add(assets?.phone ? 'is-showing-phone-pose' : 'is-hero-glow-on');
          heroHost.classList.remove('is-video-open-active');
          try {
            openVid.pause();
          } catch {
            // ignore
          }
          const settleMs = hadDrawer ? 160 : 310;
          const doneTimer = setTimeout(() => {
            if (session.cancelled) return;
            app.dataset.llPhoneState = 'open';
            finish();
          }, settleMs);
          session.timers.push(doneTimer);
        };

        openVid.addEventListener('ended', completeVideoOpen, { once: true });
        session.cleanups.push(() => openVid.removeEventListener('ended', completeVideoOpen));

        const safetyTimer = setTimeout(completeVideoOpen, Math.round((estDur + 0.8) * 1000));
        session.timers.push(safetyTimer);

        try {
          const playRes = openVid.play();
          if (playRes && typeof playRes.catch === 'function') {
            playRes.catch(() => {
              if (session.cancelled) return;
              clearCamSession();
              const fbSession = { cancelled: false, timers: [], rafs: [], cleanups: [] };
              camSession = fbSession;
              clearCameraVisualClasses();
              runCssFallbackOpen(assets, app, heroHost, fbSession, revealDrawer, finish);
            });
          }
        } catch {
          clearCamSession();
          const fbSession = { cancelled: false, timers: [], rafs: [], cleanups: [] };
          camSession = fbSession;
          clearCameraVisualClasses();
          runCssFallbackOpen(assets, app, heroHost, fbSession, revealDrawer, finish);
        }
        return;
      }

      runCssFallbackOpen(assets, app, heroHost, session, revealDrawer, finish);
    },

    close({ finish }) {
      clearCamSession();
      const app = document.getElementById('app');
      const heroHost = ensureLobbyHeroHost();
      const heroId = window.LLHero?.current?.() || null;
      const assets = heroId ? window.LLHero?.assets?.(heroId) : null;
      const closeVid = heroHost?.querySelector('.ll-lobby-hero-vid.is-close');

      if (!app || !heroHost) {
        clearCameraVisualClasses();
        finish();
        return;
      }

      const reduced = isReducedMotionActive();
      const webmAlpha = checkWebmAlphaSupport();
      const closeMode = selectPhoneCameraMode({
        hasOpenVideo: Boolean(assets?.phoneOpenVideo),
        hasCloseVideo: Boolean(assets?.phoneCloseVideo),
        hasPhoneImage: Boolean(assets?.phone),
        webmAlphaSupported: webmAlpha,
        reducedMotion: reduced,
        closing: true,
      });

      const session = { cancelled: false, timers: [], rafs: [], cleanups: [] };
      camSession = session;
      app.dataset.llPhoneMode = closeMode;
      app.dataset.llPhoneState = 'closing';

      if (closeMode === 'reduced') {
        heroHost.classList.remove('is-showing-phone-pose', 'is-hero-glow-on');
        const doneTimer = setTimeout(() => {
          if (session.cancelled) return;
          clearCameraVisualClasses();
          app.dataset.llPhoneState = 'closed';
          finish();
        }, 220);
        session.timers.push(doneTimer);
        return;
      }

      if (closeMode === 'video' && closeVid && assets?.phoneCloseVideo) {
        if (closeVid.getAttribute('src') !== assets.phoneCloseVideo) {
          closeVid.src = assets.phoneCloseVideo;
        }
        closeVid.currentTime = 0;

        const applyDuration = () => {
          const d = Number(closeVid.duration);
          const sec = Number.isFinite(d) && d > 0 ? Math.min(2.6, Math.max(0.4, d)) : 1.0;
          app.style.setProperty('--ll-cam-bg-dur', `${sec.toFixed(2)}s`);
          return sec;
        };

        const estDur = applyDuration();
        const onMeta = () => applyDuration();
        closeVid.addEventListener('loadedmetadata', onMeta, { once: true });
        session.cleanups.push(() => closeVid.removeEventListener('loadedmetadata', onMeta));

        let endedHandled = false;
        waitFirstVideoFrame(closeVid, session, () => {
          heroHost.classList.add('is-video-close-active');
          heroHost.classList.remove('is-showing-phone-pose', 'is-hero-glow-on');
          app.classList.remove('is-phone-bg-active', 'is-phone-cam-photo', 'is-phone-cam-zoom');
        });

        const completeVideoClose = () => {
          if (endedHandled || session.cancelled) return;
          endedHandled = true;
          clearCameraVisualClasses();
          app.dataset.llPhoneState = 'closed';
          finish();
        };

        closeVid.addEventListener('ended', completeVideoClose, { once: true });
        session.cleanups.push(() => closeVid.removeEventListener('ended', completeVideoClose));

        const safetyTimer = setTimeout(completeVideoClose, Math.round((estDur + 0.8) * 1000));
        session.timers.push(safetyTimer);

        try {
          const playRes = closeVid.play();
          if (playRes && typeof playRes.catch === 'function') {
            playRes.catch(() => {
              if (session.cancelled) return;
              clearCamSession();
              const fbSession = { cancelled: false, timers: [], rafs: [], cleanups: [] };
              camSession = fbSession;
              runCssFallbackClose(assets, app, heroHost, fbSession, finish);
            });
          }
        } catch {
          clearCamSession();
          const fbSession = { cancelled: false, timers: [], rafs: [], cleanups: [] };
          camSession = fbSession;
          runCssFallbackClose(assets, app, heroHost, fbSession, finish);
        }
        return;
      }

      runCssFallbackClose(assets, app, heroHost, session, finish);
    },

    cancel() {
      clearCamSession();
      clearCameraVisualClasses();
      const app = document.getElementById('app');
      if (app) app.dataset.llPhoneState = 'closed';
    },
  };
}

function ensureLobbyUi() {
  const app = document.getElementById('app');
  if (!app) return null;

  if (!lobbyUiEl || !lobbyUiEl.isConnected) {
    lobbyUiEl = document.getElementById('ll-lobby-ui');
    if (!lobbyUiEl) {
      lobbyUiEl = document.createElement('div');
      lobbyUiEl.id = 'll-lobby-ui';
      lobbyUiEl.className = 'll-lobby-ui hidden';
      lobbyUiEl.innerHTML = `
        <button type="button" class="ll-phone-trigger" aria-label="Buka Ponsel Karier (P)" title="Ponsel Karier (P)">
          <span class="ll-phone-trigger-circle">
            ${mdiSvg(ICONS.phone, 'll-ico', 22)}
            <span class="ll-phone-trigger-dot hidden" aria-hidden="true"></span>
          </span>
        </button>

        <button type="button" class="ll-quest-card" aria-label="Buka daftar quest">
          <div class="ll-quest-head">
            <span class="ll-quest-pill">
              ${mdiSvg(ICONS.questTarget, 'll-ico', 14)}
              <span>Quest aktif</span>
            </span>
            <span class="ll-quest-more">${mdiSvg(ICONS.next, 'll-ico', 16)}</span>
          </div>
          <div class="ll-quest-title"></div>
          <div class="ll-quest-detail"></div>
        </button>

        <div class="ll-lobby-actions">
          <div class="ll-lobby-secondary"></div>
          <div class="ll-lobby-primary-row">
            <div class="ll-lobby-primary-slot">
              <div class="ll-lobby-sub"></div>
              <div class="ll-lobby-primary-btn-wrap"></div>
            </div>
          </div>
        </div>
      `;

      const panel = document.getElementById('panel');
      if (panel && panel.parentNode === app) {
        app.insertBefore(lobbyUiEl, panel);
      } else {
        app.appendChild(lobbyUiEl);
      }

      lobbyUiEl.querySelector('.ll-quest-card')?.addEventListener('click', () => {
        returningFromMenu = true;
        setReturnToPhone(false);
        closePhone({ immediate: true });
        evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip(); if (typeof MENUS !== "undefined" && MENUS.quest) MENUS.quest();');
      });

      lobbyUiEl.querySelector('.ll-phone-trigger')?.addEventListener('click', () => {
        if (isPhoneTransitioning()) return;
        if (isPhoneOpen()) {
          closePhone();
        } else {
          openPhone();
        }
      });
    }
  }
  bindPhoneTriggerPositioning();
  syncPhoneTriggerPos();
  return lobbyUiEl;
}

function ensureLobbyHeroHost() {
  const stage = document.getElementById('stage');
  if (!stage) return null;

  if (!lobbyHeroEl || !lobbyHeroEl.isConnected) {
    lobbyHeroEl = document.getElementById('ll-lobby-hero');
    if (!lobbyHeroEl) {
      lobbyHeroEl = document.createElement('div');
      lobbyHeroEl.id = 'll-lobby-hero';
      lobbyHeroEl.className = 'll-lobby-hero hidden';
      lobbyHeroEl.setAttribute('aria-hidden', 'true');
      lobbyHeroEl.innerHTML = `
        <div class="ll-hero-phone-glow"></div>
        <img class="ll-lobby-hero-img is-base" alt="">
        <img class="ll-lobby-hero-img is-phone" alt="">
        <video class="ll-lobby-hero-vid is-open" muted playsinline preload="auto"></video>
        <video class="ll-lobby-hero-vid is-close" muted playsinline preload="auto"></video>
      `;
      const chars = document.getElementById('chars');
      if (chars && chars.parentNode === stage && chars.nextSibling) {
        stage.insertBefore(lobbyHeroEl, chars.nextSibling);
      } else {
        stage.appendChild(lobbyHeroEl);
      }
    }
  }
  return lobbyHeroEl;
}

export function syncLobbyHeroVisual() {
  const app = document.getElementById('app');
  const heroHost = ensureLobbyHeroHost();
  if (!app || !heroHost) return;

  const isLobby = app.dataset.llScreen === 'lobby';
  const dlgActive = app.classList.contains('is-dialog');
  const walkingIn = Boolean(document.querySelector('#chars .walker40'));

  const heroId = window.LLHero?.current?.() || null;
  const assets = heroId ? window.LLHero?.assets?.(heroId) : null;

  if (!isLobby || dlgActive || walkingIn || !heroId || !assets?.key) {
    heroHost.classList.add('hidden');
    app.classList.remove('ll-has-iconic-hero');
    heroHost.classList.remove('has-phone-pose');
    if (!isPhoneOpen() && !isPhoneTransitioning()) {
      clearCameraVisualClasses();
      app.dataset.llPhoneState = 'closed';
    }
    return;
  }

  app.classList.add('ll-has-iconic-hero');
  heroHost.classList.remove('hidden');
  if (!isPhoneOpen() && !isPhoneTransitioning()) {
    app.dataset.llPhoneState = 'closed';
  }

  if (prewarmedHeroId !== heroId) {
    prewarmedHeroId = heroId;
    prewarmLobbyAssets(heroId, { webmAlphaSupported: checkWebmAlphaSupport() });
  }

  const baseImg = heroHost.querySelector('.ll-lobby-hero-img.is-base');
  const phoneImg = heroHost.querySelector('.ll-lobby-hero-img.is-phone');
  const openVid = heroHost.querySelector('.ll-lobby-hero-vid.is-open');
  const closeVid = heroHost.querySelector('.ll-lobby-hero-vid.is-close');

  if (loadedHeroId !== heroId) {
    loadedHeroId = heroId;
    loadedKeyUrl = null;
    loadedPhoneUrl = null;
    if (baseImg) baseImg.removeAttribute('src');
    if (phoneImg) phoneImg.removeAttribute('src');
    if (openVid) openVid.removeAttribute('src');
    if (closeVid) closeVid.removeAttribute('src');
  }

  // Keep key.png & phone.png uncropped so 16:9 margins align identically with video frames
  const poseOpts = { maxWidth: 1920, maxHeight: 1080 };
  const peekedKey = peekPhonePoseUrl(assets.key, poseOpts);
  if (peekedKey && baseImg) {
    loadedKeyUrl = peekedKey;
    if (baseImg.getAttribute('src') !== peekedKey) baseImg.src = peekedKey;
  } else if (!loadedKeyUrl) {
    if (baseImg && baseImg.getAttribute('src') !== assets.key) {
      baseImg.src = assets.key;
    }
    const reqHero = heroId;
    getPhonePoseUrl(assets.key, poseOpts).then((poseUrl) => {
      if (poseUrl && reqHero === loadedHeroId && baseImg && baseImg.isConnected) {
        loadedKeyUrl = poseUrl;
        if (baseImg.getAttribute('src') !== poseUrl) baseImg.src = poseUrl;
      }
    });
  }

  if (assets.phone) {
    const peekedPhone = peekPhonePoseUrl(assets.phone, poseOpts);
    if (peekedPhone && phoneImg) {
      loadedPhoneUrl = peekedPhone;
      if (phoneImg.getAttribute('src') !== peekedPhone) phoneImg.src = peekedPhone;
      heroHost.classList.add('has-phone-pose');
    } else if (!loadedPhoneUrl) {
      const reqHero = heroId;
      getPhonePoseUrl(assets.phone, poseOpts).then((poseUrl) => {
        if (poseUrl && reqHero === loadedHeroId && phoneImg && phoneImg.isConnected) {
          loadedPhoneUrl = poseUrl;
          phoneImg.src = poseUrl;
          heroHost.classList.add('has-phone-pose');
        }
      });
    } else {
      heroHost.classList.add('has-phone-pose');
    }
  } else {
    heroHost.classList.remove('has-phone-pose');
  }

  // Only preload video elements when assets were positively probed
  if (openVid && !assets.phoneOpenVideo && openVid.hasAttribute('src')) {
    openVid.removeAttribute('src');
  }
  if (closeVid && !assets.phoneCloseVideo && closeVid.hasAttribute('src')) {
    closeVid.removeAttribute('src');
  }
}

function decorateEngineActionBtn(btn, iconPath, extraClass) {
  if (!btn) return;
  if (!btn.dataset.llOrigText) {
    const clean = (btn.textContent || '')
      .replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\s]+/u, '')
      .trim();
    btn.dataset.llOrigText = clean || (btn.textContent || '').trim();
  }
  btn.removeAttribute('style');
  btn.classList.add(extraClass);
  btn.innerHTML = `${mdiSvg(iconPath, 'll-ico', 20)}<span></span>`;
  const span = btn.querySelector('span');
  if (span) span.textContent = btn.dataset.llOrigText;
}

export function syncLobbySceneAndControls() {
  const app = document.getElementById('app');
  const panel = document.getElementById('panel');
  if (!app || !panel) return;

  const ui = ensureLobbyUi();
  if (!ui) return;

  const dlgActive = app.classList.contains('is-dialog');
  const isLobby =
    !dlgActive &&
    !panel.classList.contains('lock') &&
    Boolean(panel.querySelector('#bWork, #bEve, #bSleep, .wk5, .grid3'));

  if (!isLobby) {
    if (app.dataset.llScreen === 'lobby') {
      delete app.dataset.llScreen;
    }
    ui.classList.add('hidden');
    syncLobbyHeroVisual();
    return;
  }

  isSyncing = true;
  try {
    app.dataset.llScreen = 'lobby';
    ui.classList.remove('hidden');

    const meta = readLobbyMeta();
    const secondaryWrap = ui.querySelector('.ll-lobby-secondary');
    const primarySlot = ui.querySelector('.ll-lobby-primary-btn-wrap');
    const subEl = ui.querySelector('.ll-lobby-sub');

    const bWork = panel.querySelector('#bWork');
    const wk5 = panel.querySelector('.wk5');
    const bEve = panel.querySelector('#bEve');
    const bSleep = panel.querySelector('#bSleep');

    // Move exact DOM nodes (never clone) so engine onclick handlers remain intact
    if (bWork || wk5 || bEve || bSleep) {
      secondaryWrap.innerHTML = '';
      primarySlot.innerHTML = '';

      if (bWork) {
        decorateEngineActionBtn(bWork, ICONS.work, 'll-btn-primary');
        bWork.addEventListener('click', () => {
          setReturnToPhone(false);
          closePhone();
        });
        primarySlot.appendChild(bWork);
      } else if (wk5) {
        wk5.classList.add('ll-wk5-stack');
        wk5.querySelectorAll('[data-w5]').forEach((btn) => {
          btn.addEventListener('click', () => {
            setReturnToPhone(false);
            closePhone();
          });
        });
        primarySlot.appendChild(wk5);
      } else if (bEve) {
        const eveIcon = meta?.phase === 'libur' ? ICONS.weekend : ICONS.night;
        decorateEngineActionBtn(bEve, eveIcon, 'll-btn-primary');
        bEve.addEventListener('click', () => {
          setReturnToPhone(false);
          closePhone();
        });
        primarySlot.appendChild(bEve);

        if (bSleep) {
          decorateEngineActionBtn(bSleep, ICONS.sleep, 'll-btn-secondary');
          bSleep.classList.add('ll-glass-action');
          bSleep.addEventListener('click', () => {
            setReturnToPhone(false);
            closePhone();
          });
          secondaryWrap.appendChild(bSleep);
        }
      } else if (bSleep) {
        decorateEngineActionBtn(bSleep, ICONS.sleep, 'll-btn-primary');
        bSleep.classList.add('gold');
        bSleep.addEventListener('click', () => {
          setReturnToPhone(false);
          closePhone();
        });
        primarySlot.appendChild(bSleep);
      }
    }

    if (subEl) {
      subEl.textContent = meta?.subtitle || '';
    }

    // Quest card in bottom-left
    const questCard = ui.querySelector('.ll-quest-card');
    if (questCard && meta) {
      const qData = extractActiveQuestCard(meta.saveRq, meta.objFn, meta.progFn);
      questCard.classList.toggle('is-empty', !qData.hasActive);
      questCard.querySelector('.ll-quest-title').textContent = qData.title;
      questCard.querySelector('.ll-quest-detail').textContent = qData.detail;
    }

    // AIS-U1: kartu "Hari ini" (jadwal, tugas, kabar Rival) di atas kartu Quest
    try {
      syncTodayCard(ui);
    } catch {
      // Non-fatal
    }

    // Move .hub buttons (except Status) into Phone app grid while keeping .grid3 live in #panel
    const grid3 = panel.querySelector('.grid3');
    const phoneGrid = document.getElementById('ll-phone-grid');
    if (
      grid3 &&
      !grid3.querySelector('[data-m="rival"]') &&
      (!phoneGrid || !phoneGrid.querySelector('[data-m="rival"]') || grid3.dataset.llPhoneMounted !== '1') &&
      evalEngine('typeof MENUS === "object" && MENUS && typeof MENUS.rival === "function" && typeof S !== "undefined" && S && !!S.rival')
    ) {
      const rivalHub = document.createElement('button');
      rivalHub.type = 'button';
      rivalHub.className = 'hub';
      rivalHub.dataset.m = 'rival';
      rivalHub.innerHTML = `<b>⚔️</b>Rival${meta?.hasRivalUnread ? ' <span class="dot"></span>' : ''}`;
      rivalHub.addEventListener('click', () => {
        evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip(); if (typeof MENUS !== "undefined" && MENUS.rival) MENUS.rival();');
      });
      grid3.appendChild(rivalHub);
    }

    const hubs = Array.from(panel.querySelectorAll('.grid3 .hub'));
    let anyHubDot = false;
    if (hubs.length) {
      const isFreshGrid = Boolean(grid3 && grid3.dataset.llPhoneMounted !== '1');
      if (grid3 && isFreshGrid) {
        grid3.dataset.llPhoneMounted = '1';
      }
      anyHubDot = mountPhoneApps(hubs, { reset: isFreshGrid });
    }

    // Keep Rival unread dot synced if tile is already mounted
    const mountedRivalTile = phoneGrid?.querySelector('[data-m="rival"]');
    if (mountedRivalTile) {
      const curDot = mountedRivalTile.querySelector('.dot');
      if (meta?.hasRivalUnread && !curDot) {
        const dotSpan = document.createElement('span');
        dotSpan.className = 'dot';
        mountedRivalTile.appendChild(dotSpan);
      } else if (!meta?.hasRivalUnread && curDot) {
        curDot.remove();
      }
    }

    const triggerDot = ui.querySelector('.ll-phone-trigger-dot');
    if (triggerDot) {
      const hasRivalNow = Boolean(phoneGrid?.querySelector('[data-m="rival"] .dot') || meta?.hasRivalUnread);
      const showDot = Boolean(anyHubDot || hasRivalNow || meta?.hasUrgentDot);
      triggerDot.classList.toggle('hidden', !showDot);
    }

    refreshPhoneProfile();
    syncLobbyHeroVisual();

    if (shouldReturnToPhone()) {
      openPhone({ silent: true });
    }
  } finally {
    queueMicrotask(() => {
      isSyncing = false;
    });
  }
}

function refreshPhoneDots() {
  const meta = readLobbyMeta();
  const phoneGrid = document.getElementById('ll-phone-grid');
  const mountedRivalTile = phoneGrid?.querySelector('[data-m="rival"]');
  if (mountedRivalTile) {
    const curDot = mountedRivalTile.querySelector('.dot');
    if (meta?.hasRivalUnread && !curDot) {
      const dotSpan = document.createElement('span');
      dotSpan.className = 'dot';
      mountedRivalTile.appendChild(dotSpan);
    } else if (!meta?.hasRivalUnread && curDot) {
      curDot.remove();
    }
  }
  const triggerDot = document.querySelector('.ll-phone-trigger-dot');
  if (triggerDot) {
    const anyGridDot = Boolean(phoneGrid?.querySelector('.hub .dot'));
    const showDot = Boolean(anyGridDot || meta?.hasRivalUnread || meta?.hasUrgentDot);
    triggerDot.classList.toggle('hidden', !showDot);
  }
}

export function installLobbyHooks() {
  ensureLobbyUi();
  ensureLobbyHeroHost();

  setPhoneTransitionDriver(createPhoneTransitionDriver());
  setPhoneStateListener(() => {
    syncLobbyHeroVisual();
    syncPhoneTriggerPos();
  });

  if (hooksInstalled) return;
  hooksInstalled = true;

  window.__llSyncLobby = syncLobbySceneAndControls;
  window.__llSyncLobbyHero = syncLobbyHeroVisual;
  window.__llRefreshPhoneDots = refreshPhoneDots;
  window.__llMarkMenuReturn = () => {
    returningFromMenu = true;
  };
  window.__llConsumeMenuReturn = () => {
    const active = returningFromMenu || shouldReturnToPhone();
    returningFromMenu = false;
    return active;
  };

  const panel = document.getElementById('panel');
  if (panel && !panelObserver) {
    panelObserver = new MutationObserver(() => {
      if (isSyncing) return;
      if (panel.querySelector('#bWork, #bEve, #bSleep, .wk5, .grid3 .hub:not(.ll-hub-hidden)')) {
        queueMicrotask(syncLobbySceneAndControls);
      }
    });
    panelObserver.observe(panel, { childList: true, subtree: true });
  }

  try {
    (0, eval)(`
      (function(){
        if (typeof MENUS === 'object' && MENUS) {
          Object.keys(MENUS).forEach(k => {
            const origM = MENUS[k];
            if (typeof origM === 'function' && !origM.__llReturnTrackWrapped) {
              MENUS[k] = function(){
                if (typeof window.__llMarkMenuReturn === 'function') window.__llMarkMenuReturn();
                return origM.apply(this, arguments);
              };
              MENUS[k].__llReturnTrackWrapped = true;
            }
          });
        }

        if (typeof lobby === 'function' && !lobby.__llLobbyUiWrapped) {
          const _origLobbyUi = lobby;
          lobby = function(){
            if (typeof window.__llConsumeMenuReturn === 'function' && window.__llConsumeMenuReturn()) {
              if (typeof HOME_IN !== 'undefined') HOME_IN = true;
              if (typeof WALK_PEND !== 'undefined') WALK_PEND = false;
            }
            const r = _origLobbyUi.apply(this, arguments);
            if (typeof window.__llSyncLobby === 'function') window.__llSyncLobby();
            return r;
          };
          lobby.__llLobbyUiWrapped = true;
        }

        // Genuine outside-home / homecoming transitions dismiss Phone & reset menu-return flag
        ['office', 'goWork', 'endWork', 'startDay', 'evening', 'sleep', 'classDay', 'finalExam', 'outdoorMap', 'arcade', 'title', 'creation'].forEach(fnName => {
          const fn = eval('typeof ' + fnName + ' === "function" ? ' + fnName + ' : null');
          if (typeof fn === 'function' && !fn.__llPhoneDismissWrapped) {
            const wrapped = function(){
              if (typeof window.__llConsumeMenuReturn === 'function') window.__llConsumeMenuReturn();
              if (window.LLLayout) window.LLLayout.closePhone({ keepReturnFlag: false, immediate: true });
              return fn.apply(this, arguments);
            };
            wrapped.__llPhoneDismissWrapped = true;
            eval(fnName + ' = wrapped;');
          }
        });

        // Guard against orphaned walkIn() 1350ms setTimeout overwriting later scenes/dialogs
        window.__llWalkEpoch = window.__llWalkEpoch || 0;
        window.__llWalkActiveEpoch = -1;
        window.__llSyncDrawHome = false;

        if (typeof setBg === 'function' && !setBg.__llWalkEpochWrapped) {
          const _origSetBgWalk = setBg;
          setBg = function(){
            if (!setBg._home) {
              window.__llWalkEpoch++;
              window.__llWalkActiveEpoch = -1;
            }
            return _origSetBgWalk.apply(this, arguments);
          };
          setBg.__llWalkEpochWrapped = true;
        }

        if (typeof say === 'function' && !say.__llWalkEpochWrapped) {
          const _origSayWalk = say;
          say = function(){
            window.__llWalkEpoch++;
            window.__llWalkActiveEpoch = -1;
            document.querySelectorAll('.doorfx40').forEach(function(el){ el.remove(); });
            return _origSayWalk.apply(this, arguments);
          };
          say.__llWalkEpochWrapped = true;
        }

        if (typeof sceneLobby === 'function' && !sceneLobby.__llWalkEpochWrapped) {
          const _origSceneLobbyWalk = sceneLobby;
          sceneLobby = function(){
            window.__llSyncDrawHome = true;
            try {
              return _origSceneLobbyWalk.apply(this, arguments);
            } finally {
              window.__llSyncDrawHome = false;
            }
          };
          sceneLobby.__llWalkEpochWrapped = true;
        }

        // Wrap drawHomeIn & walkIn so hero swaps cleanly with walk-in chibi
        if (typeof drawHomeIn === 'function' && !drawHomeIn.__llHeroSyncWrapped) {
          const _origDrawHomeIn = drawHomeIn;
          drawHomeIn = function(){
            const isDialogOpen = typeof DLG !== 'undefined' && DLG !== null;
            const staleWalkTimer = !window.__llSyncDrawHome && window.__llWalkActiveEpoch !== window.__llWalkEpoch;
            if (!window.__llSyncDrawHome && (isDialogOpen || staleWalkTimer)) {
              return;
            }
            window.__llWalkActiveEpoch = -1;
            const r = _origDrawHomeIn.apply(this, arguments);
            if (typeof window.__llSyncLobbyHero === 'function') window.__llSyncLobbyHero();
            return r;
          };
          drawHomeIn.__llHeroSyncWrapped = true;
        }

        if (typeof walkIn === 'function' && !walkIn.__llHeroSyncWrapped) {
          const _origWalkIn = walkIn;
          walkIn = function(){
            window.__llWalkEpoch++;
            window.__llWalkActiveEpoch = window.__llWalkEpoch;
            const r = _origWalkIn.apply(this, arguments);
            if (typeof window.__llSyncLobbyHero === 'function') window.__llSyncLobbyHero();
            return r;
          };
          walkIn.__llHeroSyncWrapped = true;
        }
      })();
    `);
  } catch {
    // Non-fatal
  }

  syncLobbySceneAndControls();
}
