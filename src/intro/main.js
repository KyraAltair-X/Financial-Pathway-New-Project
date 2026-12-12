import './styles.css';
import { parseIntroQuery, buildSequencePlan, computeStageLayout } from './logic.js';
import {
  resetIntroStorage,
  isIntroSeen,
  loadIntroPrefs,
  isReducedMotionActive,
} from './prefs.js';
import { stopIntroAudio } from './audio.js';
import { createIntroController } from './screens.js';

let engineReady = !!(typeof window !== 'undefined' && window.__T);
if (!engineReady && typeof window !== 'undefined') {
  window.addEventListener(
    'll-engine-ready',
    () => {
      engineReady = true;
    },
    { once: true }
  );
}

let customStartHero = null;
let customContinueAnim = null;
let activeController = null;
let resizeCleanup = null;
let portraitBanner = null;

function ensureHostElement() {
  let host = document.getElementById('ll-intro');
  if (!host) {
    host = document.createElement('div');
    host.id = 'll-intro';
    document.body.appendChild(host);
  }
  return host;
}

function attachResponsiveLayout(host) {
  if (resizeCleanup) resizeCleanup();

  if (!portraitBanner) {
    portraitBanner = document.createElement('div');
    portraitBanner.className = 'll-portrait-note';
    portraitBanner.textContent = 'Putar perangkat untuk pengalaman terbaik';
    portraitBanner.hidden = true;
  }
  if (!portraitBanner.isConnected) {
    host.appendChild(portraitBanner);
  }

  const update = () => {
    const layout = computeStageLayout(window.innerWidth, window.innerHeight, 1280, 720);
    host.style.setProperty('--ll-scale', String(layout.scale));
    if (portraitBanner) {
      portraitBanner.hidden = !layout.portrait;
    }
  };

  update();
  window.addEventListener('resize', update);
  window.addEventListener('orientationchange', update);

  resizeCleanup = () => {
    window.removeEventListener('resize', update);
    window.removeEventListener('orientationchange', update);
    if (portraitBanner) {
      portraitBanner.remove();
      portraitBanner = null;
    }
  };
}

function unmountIntro() {
  if (resizeCleanup) {
    resizeCleanup();
    resizeCleanup = null;
  }
  if (activeController) {
    activeController.dispose();
    activeController = null;
  }
  stopIntroAudio();
  const host = document.getElementById('ll-intro');
  if (host) {
    host.remove();
  }
}

function handoffToEngine(mode) {
  unmountIntro();

  const bCont = document.getElementById('bCont');
  const bNew = document.getElementById('bNew');

  if (mode === 'continue') {
    if (bCont && !bCont.disabled) {
      bCont.click();
      return;
    }
    try {
      (0, eval)(
        'if (typeof loadSave === "function" && typeof startDay === "function") { const sv = loadSave(); if (sv) { S = sv; buildRegistry(); showTitle(null); startDay(true); } else if (typeof creation === "function") { creation(); } }'
      );
      return;
    } catch {
      // Fall through to new game
    }
  }

  if (bNew) {
    bNew.click();
    return;
  }
  try {
    (0, eval)('if (typeof creation === "function") creation();');
  } catch {
    // Engine handles title fallback
  }
}

function mountController() {
  const host = ensureHostElement();
  host.innerHTML = '';
  attachResponsiveLayout(host);

  if (activeController) {
    activeController.dispose();
  }

  activeController = createIntroController(host, {
    isEngineReady: () => engineReady || !!window.__T,
    getStartHero: () => customStartHero,
    getContinueAnimation: () => customContinueAnim,
    onFinished: (mode) => handoffToEngine(mode),
  });

  return activeController;
}

function startSequence() {
  const query = parseIntroQuery(window.location.search, window.location.hash);
  if (query.resetIntro) {
    resetIntroStorage();
  }

  if (query.autostart) {
    const runAuto = () => {
      let hasSave = false;
      try {
        hasSave = !!(0, eval)('typeof loadSave === "function" && !!loadSave()');
      } catch {
        hasSave = !!localStorage.getItem('taxpro_story_v2');
      }
      handoffToEngine(hasSave ? 'continue' : 'new');
    };
    const scheduleAuto = () => setTimeout(runAuto, 0);
    if (engineReady || window.__T) {
      scheduleAuto();
    } else {
      window.addEventListener('ll-engine-ready', scheduleAuto, { once: true });
    }
    return;
  }

  const seen = isIntroSeen();
  const prefs = loadIntroPrefs();
  const reducedMotion = isReducedMotionActive(prefs);
  const plan = buildSequencePlan({ seen, prefs, reducedMotion });
  const ctrl = mountController();

  const stepStart = (opts) => ctrl.showStartScreen(opts);
  const stepLogo = () => {
    if (plan.showLogoScreen) {
      ctrl.runLogoScreen(plan, stepStart);
    } else {
      stepStart();
    }
  };
  const stepWarning = () => {
    if (plan.showWarning) {
      ctrl.runWarningScreen(stepLogo);
    } else {
      stepLogo();
    }
  };

  ctrl.runStudioScreen(plan, stepWarning);
}

window.LLIntro = {
  showStart() {
    const ctrl = mountController();
    ctrl.showStartScreen();
  },
  setStartHero(el) {
    customStartHero = el instanceof Node ? el : null;
    if (activeController) {
      activeController.setHeroNode(customStartHero);
    }
  },
  setContinueAnimation(fn) {
    customContinueAnim = typeof fn === 'function' ? fn : null;
  },
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startSequence, { once: true });
} else {
  startSequence();
}
