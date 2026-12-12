import './layout.css';
import { installHudHooks, syncHud } from './hud.js';
import { installDialogHooks } from './dialog.js';
import { installPanelHooks, refreshPanelLayout } from './panel.js';
import { ensurePhoneHost, openPhone, closePhone, refreshPhoneProfile, shouldReturnToPhone } from './phone.js';
import { installLobbyHooks, syncLobbySceneAndControls, syncLobbyHeroVisual } from './lobby.js';
import { updatePortraitGuard } from './portraitGuard.js';

let initialized = false;
let resizeTimer = null;

function installLayout() {
  if (initialized) return;
  initialized = true;

  ensurePhoneHost();
  installHudHooks();
  installDialogHooks({
    onDialogEnd: () => {
      refreshPanelLayout();
      syncLobbySceneAndControls();
    },
  });
  installPanelHooks();
  installLobbyHooks();
  updatePortraitGuard();

  const onViewportChange = () => {
    updatePortraitGuard();
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      syncHud();
      refreshPanelLayout();
      syncLobbyHeroVisual();
    }, 60);
  };

  window.addEventListener('resize', onViewportChange);
  window.addEventListener('orientationchange', onViewportChange);
  window.addEventListener('ll-hero-view-changed', () => {
    syncHud();
    refreshPhoneProfile();
    syncLobbyHeroVisual();
  });

  // Hide portrait guard while intro is covering screen, update as soon as intro closes
  const introEl = document.getElementById('ll-intro');
  if (introEl) {
    const obs = new MutationObserver(() => updatePortraitGuard());
    obs.observe(document.body, { childList: true });
    obs.observe(introEl, { attributes: true, attributeFilter: ['style'] });
  }
}

function bootLayout() {
  updatePortraitGuard();
  if (window.__T) {
    installLayout();
  } else {
    window.addEventListener(
      'll-engine-ready',
      () => {
        installLayout();
      },
      { once: true }
    );
  }
}

window.LLLayout = {
  openPhone,
  closePhone,
  refreshPhoneProfile,
  shouldReturnToPhone,
  refreshLayout() {
    syncHud();
    refreshPanelLayout();
    syncLobbySceneAndControls();
    updatePortraitGuard();
  },
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootLayout, { once: true });
} else {
  bootLayout();
}
