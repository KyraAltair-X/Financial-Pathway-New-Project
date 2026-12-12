import { splitTopChips } from './classify.js';
import { ICONS, mdiSvg } from './icons.js';
import { icon as uiIcon } from '../ui/icons.js';
import { hudValueDelta, formatDelta } from '../ui/frame/hudLogic.js';

let hudHost = null;
let moreOpen = false;
let boundDocClose = false;
let lastRenderedKey = '';

function evalEngine(code) {
  try {
    return (0, eval)(code);
  } catch {
    return null;
  }
}

function closeMoreMenu() {
  if (!moreOpen) return;
  moreOpen = false;
  const pop = hudHost?.querySelector('.ll-hud-more-pop');
  if (pop) pop.classList.add('hidden');
  const btn = hudHost?.querySelector('.ll-hud-more-btn');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

export function ensureHudHost() {
  const app = document.getElementById('app');
  if (!app) return null;
  if (!hudHost || !hudHost.isConnected) {
    hudHost = document.getElementById('ll-hud');
    if (!hudHost) {
      hudHost = document.createElement('header');
      hudHost.id = 'll-hud';
      hudHost.className = 'll-hud hidden';
      hudHost.setAttribute('aria-label', 'Status Pemain');
      app.appendChild(hudHost);
    }
  }
  if (!boundDocClose) {
    boundDocClose = true;
    document.addEventListener('click', (e) => {
      if (!moreOpen || !hudHost) return;
      if (!hudHost.contains(e.target)) {
        closeMoreMenu();
      }
    });
  }
  return hudHost;
}

function readHudSnapshot() {
  return evalEngine(`
    (function(){
      if (typeof S === 'undefined' || !S) return null;
      const pg = typeof pGrade === 'function' ? pGrade() : { g: 'C', st: '' };
      const ph = S.phase || 'pagi';
      const e = typeof entCur === 'function' ? entCur() : null;
      const phTxt = ({ pagi: '☀️ Pagi', kerja: '💼 Kerja', malam: '🌙 Malam', libur: '🏖️ Libur' })[ph] || '';
      const tm = ph === 'kerja'
        ? (Number(S.hours || 0).toFixed(1).replace('.', ',') + ' jam')
        : (ph === 'malam' || ph === 'libur')
          ? ((S.eve || 0) + ' slot')
          : 'Siap';
      const role = S.track === 'emp'
        ? ((typeof empTitle === 'function' ? empTitle() : (typeof RANKS !== 'undefined' && RANKS[S.rank] ? RANKS[S.rank].n : '')) +
           (typeof empCo === 'function' && empCo() ? ' · ' + empCo() : ''))
        : (e && typeof BIZ_T !== 'undefined' && BIZ_T[e.t]
            ? BIZ_T[e.t].ab + ' ' + e.name
            : 'Praktisi mandiri' + (S.biz && S.biz.name ? ' · ' + S.biz.name : ''));
      const pm = S._p ? S._p.money : S.money;
      const prep = S._p ? S._p.rep : S.rep;
      const need = typeof xpNeed === 'function' ? xpNeed(S.level) : 100;
      const xpPct = Math.max(0, Math.min(100, ((S.xp || 0) / Math.max(1, need)) * 100));
      const dateShort = typeof dateLabel === 'function'
        ? dateLabel().replace('Thn ', 'Th').replace(/ · /g, ' ')
        : '';
      const moneyTxt = typeof fmtRp === 'function' ? fmtRp(pm) : String(pm);
      const entMoneyTxt = e && typeof fmtRp === 'function' ? fmtRp(e.money) : '';
      const entAb = e && typeof BIZ_T !== 'undefined' && BIZ_T[e.t] ? BIZ_T[e.t].ab : '';
      const badgeHtml = typeof gBadge === 'function' ? gBadge(pg.g, pg.st) : '';
      let svgFace = '';
      try {
        if (typeof portrait === 'function' && typeof lookOf === 'function') {
          svgFace = portrait(lookOf('me'), 'smile');
        }
      } catch (err) {}
      return {
        ph,
        moneyRaw: Number(pm) || 0,
        entMoneyRaw: e ? Number(e.money) || 0 : 0,
        name: S.name || '',
        role,
        grade: pg.g,
        badgeHtml,
        level: S.level || 1,
        xpPct,
        track: S.track,
        kpi: S.kpi,
        rep: Math.round(prep || 0),
        dateShort,
        phTxt,
        tm,
        moneyTxt,
        ent: e ? { id: e.id, ab: entAb, moneyTxt: entMoneyTxt, rep: Math.round(e.rep || 0) } : null,
        svgFace,
      };
    })()
  `);
}

// AIS-U1: ikon & label fase tanpa emoji
const PHASE_META = {
  pagi: { label: 'Pagi', icon: 'sun' },
  kerja: { label: 'Kerja', icon: 'work' },
  malam: { label: 'Malam', icon: 'night' },
  libur: { label: 'Libur', icon: 'beach' },
};

function buildChipList(snap) {
  const pm = PHASE_META[snap.ph] || PHASE_META.pagi;
  const chips = [
    {
      id: 'day',
      label: 'Tanggal',
      value: snap.dateShort,
      priority: 7,
      cls: '',
      icon: 'calendar',
    },
    {
      id: 'time',
      label: pm.label,
      value: snap.tm,
      priority: 9,
      cls: '',
      icon: pm.icon,
    },
    {
      id: 'money',
      label: 'Saldo pribadi',
      value: snap.moneyTxt,
      priority: 10,
      cls: 'money',
      icon: 'money',
      raw: snap.moneyRaw,
      fmt: 'rp',
    },
  ];

  if (snap.ent) {
    chips.push({
      id: 'ent',
      label: `Kas ${snap.ent.ab}`,
      value: snap.ent.moneyTxt,
      priority: 8,
      cls: 'ent',
      icon: 'wallet',
      raw: snap.entMoneyRaw,
      fmt: 'rp',
    });
    chips.push({
      id: 'grp',
      label: `Rep ${snap.ent.ab}`,
      value: String(snap.ent.rep),
      priority: 4,
      cls: 'gold',
      icon: 'rep',
      raw: snap.ent.rep,
      fmt: 'int',
    });
  }

  chips.push({
    id: 'rep',
    label: 'Reputasi',
    value: String(snap.rep),
    priority: 6,
    cls: 'gold',
    icon: 'rep',
    raw: snap.rep,
    fmt: 'int',
  });

  if (snap.track === 'emp') {
    chips.push({
      id: 'kpi',
      label: 'KPI',
      value: String(snap.kpi ?? 0),
      priority: 5,
      cls: '',
      icon: 'kpi',
      raw: Number(snap.kpi) || 0,
      fmt: 'int',
    });
  }

  return chips;
}

// AIS-U1: pil sumber daya (ikon + label kecil + angka besar). Kelas .ll-chip dipertahankan.
function renderChipHtml(chip) {
  const anim = hudAnim[chip.id];
  const shown = anim ? formatHudValue(anim.cur, chip.fmt) : chip.value;
  return `
    <button type="button" class="ll-chip u-hchip u-hchip--${chip.id} ${chip.cls}${anim ? ' is-bump' : ''}" data-ll-tip="${chip.id}">
      <span class="u-hchip__ic">${uiIcon(chip.icon || 'star4')}</span>
      <span class="u-hchip__txt">
        <small>${chip.label}</small>
        <b data-u-num="${chip.id}">${shown}</b>
      </span>
    </button>
  `;
}

/* ---------- AIS-U1: animasi hitung saat nilai berubah ---------- */
const hudPrev = {};
const hudAnim = {};
let hudRaf = 0;

function formatHudValue(v, fmt) {
  if (fmt === 'rp') {
    const f = evalEngine('typeof fmtRp === "function" ? fmtRp : null');
    return f ? f(Math.round(v)) : String(Math.round(v));
  }
  return String(Math.round(v));
}

function isHudReducedMotion() {
  return (
    document.body.classList.contains('rm50') ||
    (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  );
}

function spawnHudDelta(id, delta, fmt) {
  const el = hudHost?.querySelector(`.u-hchip--${id}`);
  if (!el) return;
  const d = document.createElement('span');
  d.className = `u-hchip__delta ${delta > 0 ? 'is-up' : 'is-down'}`;
  d.textContent = formatDelta(delta, fmt === 'rp' ? (v) => formatHudValue(v, 'rp') : (v) => String(Math.round(v)));
  el.appendChild(d);
  setTimeout(() => d.remove(), 1400);
}

function trackHudChanges(chips) {
  const rm = isHudReducedMotion();
  for (const c of chips) {
    if (c.raw == null) continue;
    const prev = hudPrev[c.id];
    hudPrev[c.id] = c.raw;
    const delta = hudValueDelta(prev, c.raw);
    if (!delta) continue;
    spawnHudDelta(c.id, delta, c.fmt);
    if (rm) continue;
    hudAnim[c.id] = { from: prev, to: c.raw, cur: prev, t0: performance.now(), dur: 700, fmt: c.fmt };
  }
  if (!hudRaf && Object.keys(hudAnim).length) hudRaf = requestAnimationFrame(stepHudAnim);
}

function stepHudAnim(t) {
  hudRaf = 0;
  for (const [id, a] of Object.entries(hudAnim)) {
    const k = Math.min(1, (t - a.t0) / a.dur);
    a.cur = a.from + (a.to - a.from) * (1 - Math.pow(1 - k, 3));
    const el = hudHost?.querySelector(`[data-u-num="${id}"]`);
    if (el) el.textContent = formatHudValue(a.cur, a.fmt);
    if (k >= 1) {
      delete hudAnim[id];
      hudHost?.querySelector(`.u-hchip--${id}`)?.classList.remove('is-bump');
    }
  }
  if (Object.keys(hudAnim).length) hudRaf = requestAnimationFrame(stepHudAnim);
}

function adoptEngineButtons(actionsEl, preservedBell = null, preservedGear = null) {
  const bell = document.querySelector('#hud #hbell') || preservedBell || document.getElementById('hbell');
  const gear = document.querySelector('#hud #hgear') || preservedGear || document.getElementById('hgear');

  if (bell) {
    const badge = bell.querySelector('.h5n');
    if (badge) badge.classList.add('u-dot');
    const badgeHtml = badge ? badge.outerHTML : '';
    bell.className = 'll-hud-icon-btn';
    bell.innerHTML = `${mdiSvg(ICONS.bell, 'll-ico', 20)}${badgeHtml}`;
    actionsEl.appendChild(bell);
  }

  if (gear) {
    gear.className = 'll-hud-icon-btn';
    gear.innerHTML = mdiSvg(ICONS.gear, 'll-ico', 20);
    actionsEl.appendChild(gear);
  }
}

export function syncHud() {
  const host = ensureHudHost();
  if (!host) return;

  const snap = readHudSnapshot();
  const app = document.getElementById('app');
  if (!snap) {
    host.classList.add('hidden');
    host.innerHTML = '';
    app?.style.removeProperty('--ll-hud-clear-top');
    lastRenderedKey = '';
    closeMoreMenu();
    return;
  }

  host.classList.remove('hidden');

  const preservedBell = host.querySelector('#hbell');
  const preservedGear = host.querySelector('#hgear');
  preservedBell?.remove();
  preservedGear?.remove();

  const faceUrl = window.LLHero?.faceUrl?.() || null;
  const chips = buildChipList(snap);
  const { primary, overflow } = splitTopChips(chips, window.innerWidth);

  const avatarHtml = faceUrl
    ? `<img class="ll-hud-avatar-img" src="${faceUrl}" alt="${snap.name.replace(/"/g, '&quot;')}">`
    : `<span class="ll-hud-avatar-svg">${snap.svgFace || ''}</span>`;

  const moreBtnHtml = overflow.length
    ? `<div class="ll-hud-more-wrap">
         <button type="button" class="ll-hud-icon-btn ll-hud-more-btn" aria-label="Info status lainnya" aria-expanded="${moreOpen ? 'true' : 'false'}">
           ${mdiSvg(ICONS.more, 'll-ico', 20)}
         </button>
         <div class="ll-hud-more-pop ${moreOpen ? '' : 'hidden'}">
           ${overflow.map(renderChipHtml).join('')}
         </div>
       </div>`
    : '';

  const renderKey = JSON.stringify({
    name: snap.name,
    role: snap.role,
    grade: snap.grade,
    lv: snap.level,
    xp: Math.round(snap.xpPct),
    faceUrl: Boolean(faceUrl),
    chips: chips.map((c) => c.id + ':' + c.value),
    w: window.innerWidth < 780 ? 's' : window.innerWidth < 1040 ? 'm' : 'l',
  });

  // Always rebuild shell + re-adopt #hbell and #hgear so badge & onclick stay fresh
  host.innerHTML = `
    <div class="ll-hud-left">
      <button type="button" class="ll-hud-profile" aria-label="Buka status karakter">
        <span class="ll-hud-avatar">${avatarHtml}</span>
        <span class="ll-hud-meta">
          <span class="ll-hud-name-row">
            <b class="ll-hud-name"></b>
            ${snap.badgeHtml}
            <span class="ll-hud-lv">Lv.${snap.level}</span>
          </span>
          <span class="ll-hud-role"></span>
          <span class="ll-hud-xp"><i style="width:${snap.xpPct.toFixed(1)}%"></i></span>
        </span>
      </button>
    </div>
    <div class="ll-hud-right">
      <div class="ll-hud-chips">${primary.map(renderChipHtml).join('')}</div>
      ${moreBtnHtml}
      <div class="ll-hud-actions"></div>
    </div>
  `;

  trackHudChanges(chips);

  host.querySelector('.ll-hud-name').textContent = snap.name;
  host.querySelector('.ll-hud-role').textContent = snap.role;

  const actionsEl = host.querySelector('.ll-hud-actions');
  adoptEngineButtons(actionsEl, preservedBell, preservedGear);

  const profileBtn = host.querySelector('.ll-hud-profile');
  if (profileBtn) {
    profileBtn.addEventListener('click', () => {
      closeMoreMenu();
      evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip(); if (typeof MENUS !== "undefined" && MENUS.stat) MENUS.stat();');
    });
  }

  host.querySelectorAll('[data-ll-tip]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const k = btn.dataset.llTip;
      evalEngine(`if (typeof SFX !== "undefined" && SFX.blip) SFX.blip(); if (typeof toast === "function" && typeof H5TIP !== "undefined") toast(H5TIP[${JSON.stringify(k)}] || "");`);
    });
  });

  const moreBtn = host.querySelector('.ll-hud-more-btn');
  const morePop = host.querySelector('.ll-hud-more-pop');
  if (moreBtn && morePop) {
    moreBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      moreOpen = !moreOpen;
      morePop.classList.toggle('hidden', !moreOpen);
      moreBtn.setAttribute('aria-expanded', moreOpen ? 'true' : 'false');
    });
  }

  if (!faceUrl && window.LLHero?.current?.() && !host.dataset.llFacePending) {
    host.dataset.llFacePending = '1';
    setTimeout(() => {
      if (host.isConnected) {
        delete host.dataset.llFacePending;
        if (window.LLHero?.faceUrl?.()) syncHud();
      }
    }, 350);
  }

  if (app) {
    const hudBottom = Math.ceil(host.offsetTop + host.offsetHeight + 8);
    app.style.setProperty('--ll-hud-clear-top', `${Math.max(58, hudBottom)}px`);
  }

  lastRenderedKey = renderKey;
  return lastRenderedKey;
}

export function installHudHooks() {
  ensureHudHost();

  try {
    (0, eval)(`
      (function(){
        if (typeof hud !== 'function' || hud.__llLayoutWrapped) return;
        const _origHudLayout = hud;
        hud = function(){
          const res = _origHudLayout.apply(this, arguments);
          if (typeof window.__llSyncHud === 'function') window.__llSyncHud();
          return res;
        };
        hud.__llLayoutWrapped = true;
      })();
    `);
    window.__llSyncHud = syncHud;
  } catch {
    // Non-fatal
  }

  syncHud();
}

export function getPageHeaderChips() {
  const snap = readHudSnapshot();
  if (!snap) return '';
  const items = [
    `<span class="ll-hdr-chip money">${uiIcon('money')}${snap.moneyTxt}</span>`,
    `<span class="ll-hdr-chip gold">${uiIcon('rep')}${snap.rep}</span>`,
  ];
  if (snap.ent) {
    items.unshift(`<span class="ll-hdr-chip ent">${uiIcon('wallet')}${snap.ent.ab} ${snap.ent.moneyTxt}</span>`);
  }
  return items.join('');
}
