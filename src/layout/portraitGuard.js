import { isPortraitRestricted } from './classify.js';
import { ICONS, mdiSvg } from './icons.js';

let guardEl = null;

function buildGuard() {
  if (guardEl && guardEl.isConnected) return guardEl;
  guardEl = document.getElementById('ll-portrait-guard');
  if (!guardEl) {
    guardEl = document.createElement('div');
    guardEl.id = 'll-portrait-guard';
    guardEl.className = 'll-portrait-guard hidden';
    guardEl.setAttribute('role', 'dialog');
    guardEl.setAttribute('aria-modal', 'true');
    guardEl.setAttribute('aria-label', 'Orientasi layar landscape');
    guardEl.innerHTML = `
      <div class="ll-portrait-card">
        <div class="ll-portrait-icon">${mdiSvg(ICONS.rotate, 'll-ico-xl', 46)}</div>
        <h2>Putar perangkatmu ke landscape</h2>
        <p>Tampilan game dirancang untuk layar mendatar agar adegan, dialog, dan panel terlihat lega.</p>
        <button type="button" class="ll-fullscreen-btn" id="ll-fs-btn">
          ${mdiSvg(ICONS.fullscreen, 'll-ico', 20)}
          <span>Main layar penuh</span>
        </button>
      </div>
    `;
    document.body.appendChild(guardEl);

    const fsBtn = guardEl.querySelector('#ll-fs-btn');
    if (fsBtn) {
      fsBtn.addEventListener('click', async () => {
        try {
          if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
            await document.documentElement.requestFullscreen();
          }
        } catch {
          // Ignore unsupported fullscreen environments
        }
        try {
          if (screen.orientation?.lock) {
            await screen.orientation.lock('landscape');
          }
        } catch {
          // Ignore unsupported orientation lock
        }
        updatePortraitGuard();
      });
    }
  }
  return guardEl;
}

export function updatePortraitGuard() {
  const el = buildGuard();
  const coarsePointer = Boolean(window.matchMedia?.('(pointer: coarse)').matches);
  const maxTouchPoints = Number(navigator.maxTouchPoints || 0);
  const restricted = isPortraitRestricted({
    width: window.innerWidth,
    height: window.innerHeight,
    coarsePointer,
    maxTouchPoints,
  });

  // Do not double-overlay while #ll-intro is actively covering the viewport
  const introEl = document.getElementById('ll-intro');
  const introActive = Boolean(introEl && introEl.style.display !== 'none');

  const show = restricted && !introActive;
  el.classList.toggle('hidden', !show);
  el.setAttribute('aria-hidden', show ? 'false' : 'true');
}
