import { DISTRICT_LANDMARKS } from './landmarks.js';
import { stage3dEngine } from '../stage3d/stage3dEngine.js';
import './world3d.css';

function readSaveGameContext() {
  try {
    return (0, eval)(`
      (function(){
        if (typeof S === 'undefined' || !S) return null;
        const pm = S._p ? S._p.money : S.money;
        const moneyTxt = typeof fmtRp === 'function' ? fmtRp(pm || 0) : ('Rp ' + Math.round(pm || 0).toLocaleString('id-ID'));
        const certs = S.certs ? Object.keys(S.certs).filter(k => S.certs[k]).length : 0;
        const quests = S.rq && Array.isArray(S.rq.active) ? S.rq.active.length : 0;
        return {
          name: S.name || 'Praktisi',
          level: S.level || 1,
          phase: S.phase || 'pagi',
          moneyTxt,
          rep: Math.round((S._p ? S._p.rep : S.rep) || 0),
          certs,
          quests,
        };
      })()
    `);
  } catch {
    return null;
  }
}

function launchLandmarkAction(target) {
  try {
    (0, eval)(`
      (function(){
        const t = ${JSON.stringify(target)};
        if (typeof S === 'undefined' || !S) {
          if (typeof toast === 'function') toast('Mulai atau lanjutkan permainan terlebih dahulu untuk masuk ke lokasi ini.');
          return;
        }
        if (window.LLLayout && typeof window.LLLayout.closePhone === 'function') {
          window.LLLayout.closePhone({ immediate: true });
        }
        if (t === 'work') {
          const btn = document.getElementById('bWork') || document.querySelector('[data-ll-act="work"]');
          if (btn) { btn.click(); return; }
          if (typeof MENUS !== 'undefined' && typeof MENUS.proj === 'function') { MENUS.proj(); return; }
        }
        if (t === 'asset') {
          if (typeof MENUS !== 'undefined' && typeof MENUS.asset === 'function') { MENUS.asset(); return; }
        }
        if (typeof MENUS !== 'undefined' && typeof MENUS[t] === 'function') {
          MENUS[t]();
        }
      })()
    `);
  } catch {
    // Ignore bridge error
  }
}

let overlayEl = null;
let controller = null;

function buildOverlayDom() {
  if (overlayEl && overlayEl.isConnected) return overlayEl;

  overlayEl = document.createElement('section');
  overlayEl.id = 'll-world3d';
  overlayEl.className = 'hidden';
  overlayEl.setAttribute('role', 'dialog');
  overlayEl.setAttribute('aria-modal', 'true');
  overlayEl.setAttribute('aria-label', 'Distrik Finansial 3D');

  overlayEl.innerHTML = `
    <div class="ll-w3d-canvas-wrap"></div>

    <div class="ll-w3d-top">
      <div class="ll-w3d-brand">
        <div class="ll-w3d-brand-mark">3D</div>
        <div class="ll-w3d-brand-txt">
          <strong>Distrik Finansial Nusantara</strong>
          <span>Klik gedung untuk masuk menu karier · Seret untuk putar kamera</span>
        </div>
      </div>

      <div class="ll-w3d-top-actions">
        <button type="button" class="ll-w3d-btn" data-w3d-time="pagi">Fajar</button>
        <button type="button" class="ll-w3d-btn" data-w3d-time="kerja">Siang</button>
        <button type="button" class="ll-w3d-btn" data-w3d-time="malam">Malam</button>
        <button type="button" class="ll-w3d-btn" data-w3d-reset>Reset Kamera</button>
        <button type="button" class="ll-w3d-btn" data-w3d-cinema title="Sembunyikan HUD (H)">Mode Sinema</button>
        <button type="button" class="ll-w3d-btn is-close" data-w3d-close>Tutup (Esc)</button>
      </div>
    </div>

    <div class="ll-w3d-hover-pill hidden"></div>

    <aside class="ll-w3d-inspector hidden" aria-live="polite">
      <div class="ll-w3d-insp-head">
        <div>
          <div class="ll-w3d-insp-kicker"></div>
          <h3 class="ll-w3d-insp-title"></h3>
        </div>
        <button type="button" class="ll-w3d-insp-close" aria-label="Tutup detail gedung">&times;</button>
      </div>
      <p class="ll-w3d-insp-desc"></p>
      <div class="ll-w3d-insp-stat"></div>
      <div class="ll-w3d-insp-actions">
        <button type="button" class="ll-w3d-cta is-primary" data-w3d-enter>Masuk Lokasi</button>
        <button type="button" class="ll-w3d-cta is-secondary" data-w3d-mentor>Mentor AI</button>
      </div>
    </aside>

    <div class="ll-w3d-dock-wrap">
      <div class="ll-w3d-dock">
        ${DISTRICT_LANDMARKS.map(
          (lm) => `<button type="button" class="ll-w3d-dock-btn" data-w3d-focus="${lm.id}">${lm.title}</button>`
        ).join('')}
      </div>
      <div class="ll-w3d-hint">WASD / Panah: Geser · Scroll: Zoom · H: Toggle UI · Esc: Tutup</div>
    </div>
  `;

  document.body.appendChild(overlayEl);
  return overlayEl;
}

function initSceneController(host) {
  const wrap = host.querySelector('.ll-w3d-canvas-wrap');
  const hoverPill = host.querySelector('.ll-w3d-hover-pill');
  const insp = host.querySelector('.ll-w3d-inspector');
  const inspKicker = host.querySelector('.ll-w3d-insp-kicker');
  const inspTitle = host.querySelector('.ll-w3d-insp-title');
  const inspDesc = host.querySelector('.ll-w3d-insp-desc');
  const inspStat = host.querySelector('.ll-w3d-insp-stat');
  const enterBtn = host.querySelector('[data-w3d-enter]');
  const mentorBtn = host.querySelector('[data-w3d-mentor]');

  let isActive = false;
  let selectedId = null;
  let hoveredId = null;
  let downPos = { x: 0, y: 0 };

  function syncTimeButtons(key) {
    host.querySelectorAll('[data-w3d-time]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.w3dTime === key);
    });
  }

  function applyTimePreset(key) {
    const validKey = key === 'pagi' || key === 'kerja' || key === 'malam' ? key : 'malam';
    stage3dEngine.applyLighting(validKey);
    syncTimeButtons(validKey);
  }

  function updateInspector(id) {
    selectedId = id;
    host.querySelectorAll('.ll-w3d-dock-btn').forEach((b) => {
      b.classList.toggle('is-selected', b.dataset.w3dFocus === id);
    });

    if (!id) {
      insp.classList.add('hidden');
      return;
    }
    const lm = DISTRICT_LANDMARKS.find((item) => item.id === id);
    if (!lm) return;

    const snap = readSaveGameContext();
    inspKicker.textContent = lm.subtitle;
    inspTitle.textContent = lm.title;
    inspDesc.textContent = lm.description;
    inspStat.innerHTML = snap
      ? `<strong>${snap.name}</strong> (Lv.${snap.level}) · Saldo: <strong>${snap.moneyTxt}</strong> · Reputasi: <strong>${snap.rep}</strong> · Gelar: <strong>${snap.certs}</strong> · Quest aktif: <strong>${snap.quests}</strong>`
      : 'Masuk atau lanjutkan karier untuk langsung berinteraksi dengan fasilitas distrik ini.';
    enterBtn.textContent = lm.menuLabel;
    insp.classList.remove('hidden');
  }

  function focusLandmark(id) {
    if (!id) return;
    stage3dEngine.focusDistrictLandmark(id);
    updateInspector(id);
  }

  function resetCamera() {
    stage3dEngine.resetDistrictCamera();
    updateInspector(null);
  }

  // Pointer picking delegated through shared stage3dEngine raycaster
  wrap.addEventListener('pointermove', (e) => {
    if (!isActive) return;
    const hitId = stage3dEngine.pickDistrictLandmark(e.clientX, e.clientY);
    if (hitId !== hoveredId) {
      hoveredId = hitId;
      wrap.classList.toggle('is-hovering', Boolean(hitId));
      if (hitId) {
        const lm = DISTRICT_LANDMARKS.find((x) => x.id === hitId);
        hoverPill.textContent = lm ? `${lm.title} — ${lm.subtitle}` : '';
        hoverPill.classList.remove('hidden');
      } else {
        hoverPill.classList.add('hidden');
      }
    }
  });

  wrap.addEventListener('pointerdown', (e) => {
    downPos = { x: e.clientX, y: e.clientY };
  });

  wrap.addEventListener('pointerup', (e) => {
    if (!isActive) return;
    const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
    if (dist > 6) return;
    const hitId = stage3dEngine.pickDistrictLandmark(e.clientX, e.clientY);
    if (hitId) {
      focusLandmark(hitId);
    }
  });

  // UI Button bindings
  host.querySelector('[data-w3d-close]')?.addEventListener('click', () => closeDistrict3D());
  host.querySelector('[data-w3d-reset]')?.addEventListener('click', () => resetCamera());
  host.querySelector('.ll-w3d-insp-close')?.addEventListener('click', () => updateInspector(null));
  host.querySelector('[data-w3d-cinema]')?.addEventListener('click', () => {
    host.classList.toggle('is-cinema');
  });

  host.querySelectorAll('[data-w3d-time]').forEach((btn) => {
    btn.addEventListener('click', () => applyTimePreset(btn.dataset.w3dTime));
  });

  host.querySelectorAll('[data-w3d-focus]').forEach((btn) => {
    btn.addEventListener('click', () => focusLandmark(btn.dataset.w3dFocus));
  });

  enterBtn?.addEventListener('click', () => {
    const lm = DISTRICT_LANDMARKS.find((x) => x.id === selectedId);
    closeDistrict3D();
    if (lm) launchLandmarkAction(lm.menuTarget);
  });

  mentorBtn?.addEventListener('click', () => {
    const lm = DISTRICT_LANDMARKS.find((x) => x.id === selectedId);
    closeDistrict3D();
    window.LLAI?.openVoiceMentor?.({
      initialNote: lm ? `Pemain baru saja meninjau ${lm.title} (${lm.subtitle}).` : '',
    });
  });

  // Keyboard navigation while District 3D is open
  const onKeyDown = (e) => {
    if (!isActive) return;
    const k = e.key.toLowerCase();
    if (e.key === 'Escape') {
      e.preventDefault();
      if (host.classList.contains('is-cinema')) {
        host.classList.remove('is-cinema');
      } else {
        closeDistrict3D();
      }
      return;
    }
    if (k === 'h') {
      e.preventDefault();
      host.classList.toggle('is-cinema');
      return;
    }
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
      stage3dEngine.pressedKeys.add(k);
    }
  };

  const onKeyUp = (e) => {
    stage3dEngine.pressedKeys.delete(e.key.toLowerCase());
  };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  const resize = () => {
    if (isActive) stage3dEngine.resize(wrap);
  };
  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  ro?.observe(wrap);
  window.addEventListener('resize', resize);

  return {
    start({ focusId = null } = {}) {
      isActive = true;
      hoveredId = null;
      host.classList.remove('is-cinema');
      hoverPill.classList.add('hidden');
      wrap.classList.remove('is-hovering');

      const snap = readSaveGameContext();
      const phaseKey = snap?.phase === 'pagi' || snap?.phase === 'kerja' || snap?.phase === 'malam' ? snap.phase : 'malam';
      syncTimeButtons(phaseKey);

      stage3dEngine.enterDistrictMode(wrap, { focusId, phase: phaseKey });
      updateInspector(focusId || null);
    },
    stop() {
      isActive = false;
      hoveredId = null;
      hoverPill.classList.add('hidden');
      wrap.classList.remove('is-hovering');
      stage3dEngine.exitDistrictMode();
    },
    focusLandmark,
    dispose() {
      isActive = false;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('resize', resize);
      ro?.disconnect();
    },
  };
}

export function openDistrict3D({ focusId = null } = {}) {
  const host = buildOverlayDom();
  host.classList.remove('hidden');
  if (!controller) {
    controller = initSceneController(host);
  }
  controller.start({ focusId });
}

export function closeDistrict3D() {
  if (controller) {
    controller.stop();
  }
  if (overlayEl) {
    overlayEl.classList.add('hidden');
  }
}

export function isDistrict3DOpen() {
  return Boolean(overlayEl && !overlayEl.classList.contains('hidden'));
}
