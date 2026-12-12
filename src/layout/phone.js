import { ICONS, mdiSvg } from './icons.js';
import { computeCareerId, formatCertSummary, mapHubAppMeta, detectSwipeIntent } from './phoneLogic.js';
import { canAcceptPhoneToggle } from './phoneCameraLogic.js';

let backdropEl = null;
let phoneEl = null;
let isOpen = false;
let isTransitioning = false;
let transitionToken = 0;
let transitionDriver = null;
let closeDrawerTimer = null;
let returnToPhone = false;
let keysBound = false;
let swipeBound = false;
let phoneResizeObs = null;
let onStateChangeCb = null;

function evalEngine(code) {
  try {
    return (0, eval)(code);
  } catch {
    return null;
  }
}

export function setPhoneStateListener(fn) {
  onStateChangeCb = typeof fn === 'function' ? fn : null;
}

export function setPhoneTransitionDriver(driver) {
  transitionDriver = driver || null;
}

export function isPhoneTransitioning() {
  return isTransitioning;
}

export function shouldReturnToPhone() {
  return returnToPhone;
}

export function setReturnToPhone(flag) {
  returnToPhone = Boolean(flag);
}

export function isPhoneOpen() {
  return isOpen;
}

function readPhoneSnapshot() {
  return evalEngine(`
    (function(){
      if (typeof S === 'undefined' || !S) return null;
      const pg = typeof pGrade === 'function' ? pGrade() : { g: 'C', st: '' };
      const e = typeof entCur === 'function' ? entCur() : null;
      const role = S.track === 'emp'
        ? ((typeof empTitle === 'function' ? empTitle() : (typeof RANKS !== 'undefined' && RANKS[S.rank] ? RANKS[S.rank].n : '')) +
           (typeof empCo === 'function' && empCo() ? ' · ' + empCo() : ''))
        : (e && typeof BIZ_T !== 'undefined' && BIZ_T[e.t]
            ? BIZ_T[e.t].ab + ' ' + e.name
            : 'Praktisi mandiri' + (S.biz && S.biz.name ? ' · ' + S.biz.name : ''));
      const ph = S.phase || 'pagi';
      const phLabel = ({ pagi: 'Pagi', kerja: 'Kerja', malam: 'Malam', libur: 'Libur' })[ph] || 'Pagi';
      const dt = typeof dateLabel === 'function' ? dateLabel() : 'Hari 1';
      const need = typeof xpNeed === 'function' ? xpNeed(S.level) : 100;
      const xpPct = Math.max(0, Math.min(100, ((S.xp || 0) / Math.max(1, need)) * 100));
      const rep = Math.round((S._p ? S._p.rep : S.rep) || 0);
      const badgeHtml = typeof gBadge === 'function' ? gBadge(pg.g, pg.st) : '';
      let svgFace = '';
      try {
        if (typeof portrait === 'function' && typeof lookOf === 'function') {
          svgFace = portrait(lookOf('me'), 'smile');
        }
      } catch (err) {}
      return {
        name: S.name || '',
        look: S.look || null,
        g: S.g || 'm',
        role,
        level: S.level || 1,
        xpPct,
        rep,
        badgeHtml,
        certs: S.certs || {},
        certNames: typeof CERT_NAME !== 'undefined' ? CERT_NAME : {},
        dateTimeText: dt + ' · ' + phLabel,
        svgFace,
      };
    })()
  `);
}

function buildPhoneShell(host) {
  if (host.dataset.llBuilt === '1') return;
  host.dataset.llBuilt = '1';
  host.setAttribute('role', 'dialog');
  host.setAttribute('aria-modal', 'false');
  host.setAttribute('aria-label', 'Ponsel Karier');

  host.innerHTML = `
    <div class="ll-phone-frame">
      <div class="ll-phone-notch" aria-hidden="true"><span></span></div>
      <div class="ll-phone-statusbar">
        <span class="ll-phone-dt"></span>
        <div class="ll-phone-status-right">
          <span class="ll-phone-sig" aria-hidden="true">
            ${mdiSvg(ICONS.wifi, 'll-ico', 14)}
            ${mdiSvg(ICONS.battery, 'll-ico', 14)}
          </span>
          <button type="button" class="ll-phone-close" aria-label="Tutup ponsel">
            ${mdiSvg(ICONS.close, 'll-ico', 18)}
          </button>
        </div>
      </div>

      <div class="ll-phone-screen">
        <div class="ll-phone-profile" role="button" tabindex="0" aria-label="Buka kartu status karier">
          <div class="ll-phone-avatar"></div>
          <div class="ll-phone-profile-info">
            <div class="ll-phone-name-row">
              <button type="button" class="ll-phone-name-btn" aria-label="Ganti nama pemain">
                <b class="ll-phone-name"></b>
                <span class="ll-phone-edit-ico" aria-hidden="true">${mdiSvg(ICONS.edit, 'll-ico', 14)}</span>
              </button>
              <span class="ll-phone-badge-wrap"></span>
            </div>
            <div class="ll-phone-role"></div>
            <div class="ll-phone-certs"></div>
            <div class="ll-phone-id-row">
              <span class="ll-phone-id"></span>
              <span class="ll-phone-rep"></span>
            </div>
            <span class="ll-phone-xp"><i style="width:0%"></i></span>
          </div>
          <span class="ll-phone-profile-go" aria-hidden="true">${mdiSvg(ICONS.next, 'll-ico', 18)}</span>
        </div>

        <div class="ll-phone-grid-wrap">
          <div id="ll-phone-grid" class="ll-phone-grid" role="group" aria-label="Aplikasi Ponsel Karier"></div>
        </div>

        <div class="ll-phone-dock">
          <button type="button" class="ll-dock-btn" data-ll-dock="save">
            ${mdiSvg(ICONS.save, 'll-ico', 19)}
            <span>Simpan</span>
          </button>
          <button type="button" class="ll-dock-btn" data-ll-dock="settings">
            ${mdiSvg(ICONS.gear, 'll-ico', 19)}
            <span>Pengaturan</span>
          </button>
          <button type="button" class="ll-dock-btn ll-dock-exit" data-ll-dock="title">
            ${mdiSvg(ICONS.power, 'll-ico', 19)}
            <span>Layar mulai</span>
          </button>
        </div>
      </div>
    </div>
  `;

  host.querySelector('.ll-phone-close')?.addEventListener('click', () => {
    evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip();');
    closePhone();
  });

  const openStatCard = () => {
    setReturnToPhone(true);
    evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip(); if (typeof MENUS !== "undefined" && MENUS.stat) MENUS.stat();');
  };

  host.querySelector('.ll-phone-name-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip();');
    window.LLHero?.openRename?.();
  });

  host.querySelector('.ll-phone-profile')?.addEventListener('click', (e) => {
    if (e.target.closest('.ll-phone-name-btn')) return;
    openStatCard();
  });

  host.querySelector('.ll-phone-profile')?.addEventListener('keydown', (e) => {
    if (e.target.closest('.ll-phone-name-btn')) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openStatCard();
    }
  });

  host.querySelector('[data-ll-dock="save"]')?.addEventListener('click', () => {
    evalEngine('if (typeof save === "function") save(); if (typeof SFX !== "undefined" && SFX.blip) SFX.blip(); if (typeof toast === "function") toast("💾 Progres tersimpan");');
  });

  host.querySelector('[data-ll-dock="settings"]')?.addEventListener('click', () => {
    evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip(); if (typeof settings50 === "function") settings50();');
  });

  host.querySelector('[data-ll-dock="title"]')?.addEventListener('click', () => {
    evalEngine(`
      (function(){
        if (typeof SFX !== 'undefined' && SFX.blip) SFX.blip();
        if (typeof modal !== 'function') return;
        const m = modal(
          '<h3>Kembali ke layar mulai?</h3>' +
          '<p class="mut" style="margin:6px 0 12px">Progres permainanmu saat ini akan disimpan terlebih dahulu sebelum kembali ke layar mulai.</p>' +
          '<div class="row" style="gap:8px;justify-content:flex-end">' +
            '<button class="btn ghost" id="llConfirmCancel" style="flex:1">Batal</button>' +
            '<button class="btn gold" id="llConfirmTitle" style="flex:1">Ya, ke layar mulai</button>' +
          '</div>'
        );
        const cancelBtn = m.querySelector('#llConfirmCancel');
        const goBtn = m.querySelector('#llConfirmTitle');
        if (cancelBtn) cancelBtn.onclick = () => { if (typeof closeModal === 'function') closeModal(); };
        if (goBtn) goBtn.onclick = () => {
          if (typeof save === 'function') save();
          if (typeof closeModal === 'function') closeModal();
          if (window.LLLayout && typeof window.LLLayout.closePhone === 'function') window.LLLayout.closePhone({ immediate: true });
          if (window.LLIntro && typeof window.LLIntro.showStart === 'function') {
            window.LLIntro.showStart();
          } else if (typeof title === 'function') {
            title();
          }
        };
      })()
    `);
  });
}

function bindGlobalGestures() {
  if (!keysBound) {
    keysBound = true;
    document.addEventListener('keydown', (e) => {
      const app = document.getElementById('app');
      if (!app) return;
      if (document.getElementById('ll-intro') || document.getElementById('ll-hero-select')) return;

      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const modalOpen = Boolean(
        document.getElementById('modal') && !document.getElementById('modal').classList.contains('hidden')
      );
      if (modalOpen) return;

      const hdr = document.getElementById('ll-page-hdr');
      const hdrOpen = Boolean(hdr && !hdr.classList.contains('hidden'));
      const dlgActive = app.classList.contains('is-dialog');

      if (isTransitioning) {
        if (e.key === 'Escape' || e.key === 'p' || e.key === 'P' || e.key === 'Tab') {
          e.preventDefault();
        }
        return;
      }

      if (e.key === 'Escape') {
        if (hdrOpen) {
          const backBtn = hdr.querySelector('.ll-back-btn:not(.hidden)');
          if (backBtn) {
            e.preventDefault();
            backBtn.click();
            return;
          }
        }
        if (app.dataset.llScreen === 'lobby' && !dlgActive && isOpen) {
          e.preventDefault();
          closePhone();
        }
        return;
      }

      if (e.key === 'p' || e.key === 'P' || e.key === 'Tab') {
        const hasSubPage =
          hdrOpen ||
          Boolean(
            app.classList.contains('ll-mode-page') ||
              app.classList.contains('ll-mode-wide') ||
              app.classList.contains('ll-mode-quiz')
          );
        if (app.dataset.llScreen !== 'lobby' || dlgActive || hasSubPage) return;
        e.preventDefault();
        if (isOpen) closePhone();
        else openPhone();
      }
    });
  }

  if (!swipeBound) {
    swipeBound = true;
    let touchTrack = null;

    document.addEventListener(
      'pointerdown',
      (e) => {
        const app = document.getElementById('app');
        if (!app || app.dataset.llScreen !== 'lobby') return;
        if (document.getElementById('ll-intro')) return;
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        touchTrack = {
          id: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
        };
      },
      { passive: true }
    );

    document.addEventListener(
      'pointerup',
      (e) => {
        if (!touchTrack || touchTrack.id !== e.pointerId) return;
        const app = document.getElementById('app');
        const dx = e.clientX - touchTrack.startX;
        const dy = e.clientY - touchTrack.startY;
        const startX = touchTrack.startX;
        touchTrack = null;

        if (!app || app.dataset.llScreen !== 'lobby') return;
        const hasSubPage = Boolean(
          app.classList.contains('ll-mode-page') ||
            app.classList.contains('ll-mode-wide') ||
            app.classList.contains('ll-mode-quiz')
        );
        const modalOpen = Boolean(
          document.getElementById('modal') && !document.getElementById('modal').classList.contains('hidden')
        );
        if (isTransitioning || hasSubPage || modalOpen || app.classList.contains('is-dialog')) return;

        const intent = detectSwipeIntent({
          dx,
          dy,
          startX,
          viewportWidth: window.innerWidth,
          phoneOpen: isOpen,
        });
        if (intent === 'open') {
          openPhone();
        } else if (intent === 'close') {
          closePhone();
        }
      },
      { passive: true }
    );
  }
}

export function ensurePhoneHost() {
  const app = document.getElementById('app');
  if (!app) return null;

  if (!backdropEl || !backdropEl.isConnected) {
    backdropEl = document.getElementById('ll-phone-backdrop');
    if (!backdropEl) {
      backdropEl = document.createElement('div');
      backdropEl.id = 'll-phone-backdrop';
      backdropEl.className = 'll-phone-backdrop hidden';
      backdropEl.setAttribute('aria-hidden', 'true');
      backdropEl.addEventListener('click', () => {
        closePhone();
      });
      app.appendChild(backdropEl);
    }
  }

  if (!phoneEl || !phoneEl.isConnected) {
    phoneEl = document.getElementById('ll-phone');
    if (!phoneEl) {
      phoneEl = document.createElement('aside');
      phoneEl.id = 'll-phone';
      phoneEl.className = 'll-phone hidden';
      phoneEl.setAttribute('aria-hidden', 'true');
      app.appendChild(phoneEl);
    }
  }

  buildPhoneShell(phoneEl);
  syncPhoneWidthClass(phoneEl);
  if (!phoneResizeObs && typeof ResizeObserver === 'function') {
    phoneResizeObs = new ResizeObserver(() => {
      if (phoneEl) syncPhoneWidthClass(phoneEl);
    });
    phoneResizeObs.observe(phoneEl);
  }
  bindGlobalGestures();
  return phoneEl;
}

function syncPhoneWidthClass(host) {
  if (!host) return;
  const w = host.clientWidth;
  if (w > 0) {
    host.classList.toggle('is-narrow', w < 300);
  }
}

export function refreshPhoneProfile() {
  const host = ensurePhoneHost();
  if (!host) return;
  const snap = readPhoneSnapshot();
  if (!snap) return;

  const dtEl = host.querySelector('.ll-phone-dt');
  const avatarEl = host.querySelector('.ll-phone-avatar');
  const nameEl = host.querySelector('.ll-phone-name');
  const badgeWrap = host.querySelector('.ll-phone-badge-wrap');
  const roleEl = host.querySelector('.ll-phone-role');
  const certsEl = host.querySelector('.ll-phone-certs');
  const idEl = host.querySelector('.ll-phone-id');
  const repEl = host.querySelector('.ll-phone-rep');
  const xpFill = host.querySelector('.ll-phone-xp i');

  if (dtEl) dtEl.textContent = snap.dateTimeText;
  if (nameEl) nameEl.textContent = snap.name;
  if (badgeWrap) badgeWrap.innerHTML = `${snap.badgeHtml}<span class="ll-phone-lv">Lv.${snap.level}</span>`;
  if (roleEl) roleEl.textContent = snap.role;
  if (certsEl) certsEl.textContent = formatCertSummary(snap.certs, snap.certNames);
  if (idEl) idEl.textContent = `ID ${computeCareerId(snap)}`;
  if (repEl) repEl.textContent = `★ ${snap.rep}`;
  if (xpFill) xpFill.style.width = `${snap.xpPct.toFixed(1)}%`;

  if (avatarEl) {
    const faceUrl = window.LLHero?.faceUrl?.() || null;
    if (faceUrl) {
      avatarEl.innerHTML = `<img src="${faceUrl}" alt="${snap.name.replace(/"/g, '&quot;')}">`;
    } else {
      avatarEl.innerHTML = `<span class="ll-phone-avatar-svg">${snap.svgFace || ''}</span>`;
    }
  }
}

export function mountPhoneApps(hubButtons = [], { reset = false } = {}) {
  const host = ensurePhoneHost();
  if (!host) return false;
  const grid = host.querySelector('#ll-phone-grid');
  if (!grid) return false;

  const nonStatButtons = hubButtons.filter((btn) => {
    const key = btn.dataset.m || btn.dataset.m3 || btn.dataset.m5 || btn.dataset.m40 || '';
    if (key === 'stat') {
      btn.classList.add('ll-hub-hidden');
      return false;
    }
    return !btn.classList.contains('ll-hub-hidden');
  });

  if (reset) {
    grid.innerHTML = '';
  }

  let hasDot = Boolean(grid.querySelector('.dot'));
  let visibleIndex = grid.children.length;

  nonStatButtons.forEach((btn) => {
    const key = btn.dataset.m || btn.dataset.m3 || btn.dataset.m5 || btn.dataset.m40 || '';

    const dotEl = btn.querySelector('.dot');
    if (dotEl) hasDot = true;

    const rawText = Array.from(btn.childNodes)
      .filter((n) => n.nodeType === Node.TEXT_NODE)
      .map((n) => n.textContent || '')
      .join('')
      .trim();

    const meta = mapHubAppMeta(key, btn.dataset.llLabel || rawText);
    btn.dataset.llLabel = meta.label;
    const iconPath = ICONS.apps[meta.icon] || ICONS.apps.default;

    btn.classList.add('ll-app-tile');
    btn.style.setProperty('--ll-stagger', `${visibleIndex * 20}ms`);
    visibleIndex += 1;

    btn.innerHTML = `
      <span class="ll-app-squircle ll-tone-${meta.tone}">
        ${mdiSvg(iconPath, 'll-ico', 24)}
      </span>
      <span class="ll-app-lbl"></span>
      ${dotEl ? '<span class="dot"></span>' : ''}
    `;
    const lblEl = btn.querySelector('.ll-app-lbl');
    if (lblEl) lblEl.textContent = meta.label;

    if (!btn.dataset.llPhoneBound) {
      btn.dataset.llPhoneBound = '1';
      btn.addEventListener(
        'click',
        () => {
          setReturnToPhone(true);
        },
        { capture: true }
      );
    }

    grid.appendChild(btn);
  });

  return hasDot;
}

export function openPhone({ silent = false } = {}) {
  const app = document.getElementById('app');
  const host = ensurePhoneHost();
  if (!app || !host) return null;
  if (app.dataset.llScreen !== 'lobby') return null;

  const hdr = document.getElementById('ll-page-hdr');
  const hdrOpen = Boolean(hdr && !hdr.classList.contains('hidden'));
  const modalOpen = Boolean(
    document.getElementById('modal') && !document.getElementById('modal').classList.contains('hidden')
  );
  const hasSubPage =
    hdrOpen ||
    app.classList.contains('ll-mode-page') ||
    app.classList.contains('ll-mode-wide') ||
    app.classList.contains('ll-mode-quiz');

  if (
    !canAcceptPhoneToggle({
      isTransitioning,
      isLobby: app.dataset.llScreen === 'lobby',
      isDialog: app.classList.contains('is-dialog'),
      hasModal: modalOpen,
      hasSubPage,
      targetOpen: true,
      isOpen,
      force: silent,
    })
  ) {
    return null;
  }

  if (closeDrawerTimer) {
    clearTimeout(closeDrawerTimer);
    closeDrawerTimer = null;
  }

  refreshPhoneProfile();
  isOpen = true;
  const token = ++transitionToken;

  const revealDrawer = ({ instant = false, reduced = false } = {}) => {
    if (token !== transitionToken) return;
    backdropEl?.classList.remove('hidden', 'is-closing');
    backdropEl?.classList.toggle('is-reduced-fade', Boolean(reduced));
    backdropEl?.setAttribute('aria-hidden', 'false');
    host.classList.remove('hidden', 'is-closing');
    host.classList.toggle('is-instant', Boolean(instant));
    host.classList.toggle('is-reduced-fade', Boolean(reduced));
    host.setAttribute('aria-hidden', 'false');
    syncPhoneWidthClass(host);
  };

  app.classList.add('is-phone-open');
  app.classList.toggle('is-phone-instant', Boolean(silent));

  if (!silent) {
    evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip();');
  }

  if (silent || !transitionDriver?.open) {
    isTransitioning = false;
    revealDrawer({ instant: silent });
    if (transitionDriver?.open) {
      transitionDriver.open({
        silent: true,
        token,
        revealDrawer: (opts) => revealDrawer({ ...opts, instant: true }),
        finish: () => {},
      });
    }
    onStateChangeCb?.(true);
    return host;
  }

  isTransitioning = true;
  backdropEl?.classList.remove('hidden', 'is-closing');
  backdropEl?.setAttribute('aria-hidden', 'false');
  host.classList.add('hidden');
  host.classList.remove('is-closing', 'is-instant', 'is-reduced-fade');
  host.setAttribute('aria-hidden', 'true');

  transitionDriver.open({
    silent: false,
    token,
    revealDrawer: (opts) => revealDrawer(opts),
    finish: () => {
      if (token !== transitionToken) return;
      isTransitioning = false;
    },
  });

  onStateChangeCb?.(true);
  return host;
}

export function closePhone({ keepReturnFlag = false, immediate = false } = {}) {
  const app = document.getElementById('app');
  const host = ensurePhoneHost();

  if (!keepReturnFlag) {
    returnToPhone = false;
  }

  if (
    !canAcceptPhoneToggle({
      isTransitioning,
      targetOpen: false,
      isOpen,
      force: immediate,
    })
  ) {
    return;
  }

  if (closeDrawerTimer) {
    clearTimeout(closeDrawerTimer);
    closeDrawerTimer = null;
  }

  const token = ++transitionToken;

  if (immediate || !transitionDriver?.close) {
    isTransitioning = false;
    isOpen = false;
    transitionDriver?.cancel?.();
    app?.classList.remove('is-phone-open', 'is-phone-instant');
    backdropEl?.classList.add('hidden');
    backdropEl?.classList.remove('is-closing', 'is-reduced-fade');
    backdropEl?.setAttribute('aria-hidden', 'true');
    if (host) {
      host.classList.add('hidden');
      host.classList.remove('is-closing', 'is-instant', 'is-reduced-fade');
      host.setAttribute('aria-hidden', 'true');
    }
    onStateChangeCb?.(false);
    return;
  }

  isTransitioning = true;
  app?.classList.remove('is-phone-instant');
  backdropEl?.classList.add('is-closing');

  if (host && !host.classList.contains('hidden')) {
    host.classList.remove('is-instant');
    host.classList.add('is-closing');
    closeDrawerTimer = setTimeout(() => {
      closeDrawerTimer = null;
      if (token !== transitionToken) return;
      host.classList.add('hidden');
      host.classList.remove('is-closing', 'is-reduced-fade');
      host.setAttribute('aria-hidden', 'true');
    }, 210);
  }

  transitionDriver.close({
    token,
    finish: () => {
      if (token !== transitionToken) return;
      isTransitioning = false;
      isOpen = false;
      app?.classList.remove('is-phone-open', 'is-phone-instant');
      backdropEl?.classList.add('hidden');
      backdropEl?.classList.remove('is-closing', 'is-reduced-fade');
      backdropEl?.setAttribute('aria-hidden', 'true');
      if (host) {
        host.classList.add('hidden');
        host.classList.remove('is-closing', 'is-instant', 'is-reduced-fade');
        host.setAttribute('aria-hidden', 'true');
      }
      onStateChangeCb?.(false);
    },
  });
}
