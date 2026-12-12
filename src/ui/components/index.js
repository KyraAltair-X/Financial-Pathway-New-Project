// AIS-U0 — Helper komponen sistem desain. Mengembalikan string HTML (cocok dengan gaya mesin yang
// merender lewat innerHTML) plus beberapa perilaku: toast berantrean, modal/konfirmasi, tab bergeser.
// Contoh lengkap: buka game dengan ?uikit
import { icon } from '../icons.js';

export const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const cls = (...xs) => xs.filter(Boolean).join(' ');

/** Tombol. variant: primary | secondary | ghost | danger | success; size: sm | lg; iconOnly: true */
export function button({ label = '', variant = 'secondary', size = '', iconName = '', iconOnly = false, block = false, attrs = '', disabled = false } = {}) {
  const c = cls('u-btn', `u-btn--${variant}`, size && `u-btn--${size}`, iconOnly && 'u-btn--icon', block && 'u-btn--block');
  const ic = iconName ? icon(iconName) : '';
  const aria = iconOnly ? ` aria-label="${esc(label)}" data-u-tip="${esc(label)}"` : '';
  return `<button type="button" class="${c}"${aria}${disabled ? ' disabled' : ''} ${attrs}>${ic}${iconOnly ? '' : `<span>${esc(label)}</span>`}</button>`;
}

/** Kepala bagian bermotif bintang empat sudut. */
export function sectionHead(title, aside = '') {
  return `<div class="u-sec">${icon('star4', { cls: 'u-sec__mark' })}<h3 class="u-sec__title">${esc(title)}</h3><span class="u-sec__line"></span>${aside ? `<span class="u-sec__aside">${esc(aside)}</span>` : ''}</div>`;
}

export function panel(inner, { hero = false, attrs = '' } = {}) {
  return `<section class="${cls('u-panel', hero && 'u-panel--hero')}" ${attrs}>${inner}</section>`;
}

export function card(inner, { interactive = false, attrs = '' } = {}) {
  return `<div class="${cls('u-card', interactive && 'u-card--interactive')}" ${attrs}>${inner}</div>`;
}

/** Tab. items: [{id, label, iconName?, count?}] */
export function tabs(items, activeId, { attrs = '' } = {}) {
  const t = items
    .map(
      (it) =>
        `<button type="button" role="tab" class="u-tab" data-tab="${esc(it.id)}" aria-selected="${it.id === activeId}">${it.iconName ? icon(it.iconName) : ''}<span>${esc(it.label)}</span>${it.count != null ? `<span class="u-tab__count">${esc(it.count)}</span>` : ''}</button>`
    )
    .join('');
  return `<div class="u-tabs" role="tablist" ${attrs}>${t}</div>`;
}

/** Item daftar. */
export function listItem({ title, meta = '', iconName = '', trail = '', button: asButton = false, attrs = '' } = {}) {
  const tag = asButton ? 'button type="button"' : 'div';
  const end = asButton ? 'button' : 'div';
  return `<${tag} class="u-item" ${attrs}>${iconName ? `<span class="u-item__icon">${icon(iconName)}</span>` : ''}<span class="u-item__body"><div class="u-item__title">${esc(title)}</div>${meta ? `<div class="u-item__meta">${esc(meta)}</div>` : ''}</span>${trail ? `<span class="u-item__trail">${esc(trail)}</span>` : ''}</${end}>`;
}

export const RARITIES = ['common', 'uncommon', 'rare', 'epic', 'unique', 'legendary', 'mythic'];
export const RARITY_LABEL = { common: 'Common', uncommon: 'Uncommon', rare: 'Rare', epic: 'Epic', unique: 'Unique', legendary: 'Legendary', mythic: 'Mythic' };

export function rarityBadge(r) {
  const k = RARITIES.includes(r) ? r : 'common';
  return `<span class="${cls('u-badge', `u-r-${k}`, k === 'mythic' && 'u-badge--mythic')}">${RARITY_LABEL[k]}</span>`;
}

export function chip(label, { tone = '', iconName = '' } = {}) {
  return `<span class="${cls('u-chip', tone && `u-chip--${tone}`)}">${iconName ? icon(iconName) : ''}${esc(label)}</span>`;
}

/** Bar progres. value 0..1. tone: '' | gold | ok | bad | hero */
export function bar(value, { tone = '', thick = false, label = '' } = {}) {
  const v = Math.max(0, Math.min(1, Number(value) || 0));
  return `<div class="${cls('u-bar', tone && `u-bar--${tone}`, thick && 'u-bar--thick')}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(v * 100)}"${label ? ` aria-label="${esc(label)}"` : ''}><i style="--v:${(v * 100).toFixed(1)}%"></i></div>`;
}

/** Pil sumber daya: kind money | energy | rep | rank */
export function resPill({ kind = 'money', label, value, iconName } = {}) {
  const ic = iconName || { money: 'money', energy: 'energy', rep: 'rep', rank: 'rank' }[kind] || 'star4';
  return `<div class="u-res u-res--${kind}"><span class="u-res__ic">${icon(ic)}</span><span class="u-res__txt"><span class="u-res__label">${esc(label)}</span><span class="u-res__val">${esc(value)}</span></span></div>`;
}

export function emptyState({ title = 'Belum ada apa-apa', text = '', iconName = 'empty', action = '' } = {}) {
  return `<div class="u-empty"><div class="u-empty__ic">${icon(iconName)}</div><div class="u-empty__title">${esc(title)}</div>${text ? `<div>${esc(text)}</div>` : ''}${action}</div>`;
}

/* ---------------------------- Perilaku ---------------------------- */

let toastHost = null;
const toastQueue = [];
let toastShowing = 0;
const TOAST_MAX = 3;

/** Toast berantrean (maks. 3 tampil bersamaan, sisanya menunggu). tone: '' | ok | bad | warn */
export function toast(message, { tone = '', iconName = '', duration = 2600 } = {}) {
  toastQueue.push({ message, tone, iconName, duration });
  pumpToasts();
}

function pumpToasts() {
  if (!toastHost) {
    toastHost = document.createElement('div');
    toastHost.className = 'u-toasts';
    toastHost.setAttribute('role', 'status');
    toastHost.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastHost);
  }
  while (toastShowing < TOAST_MAX && toastQueue.length) {
    const t = toastQueue.shift();
    toastShowing++;
    const el = document.createElement('div');
    el.className = cls('u-toast', t.tone && `u-toast--${t.tone}`);
    const ic = t.iconName || { ok: 'ok', bad: 'bad', warn: 'alert' }[t.tone] || 'star4';
    // iconName 'none': pesan sudah membawa ikon sendiri (emoji mesin yang diganti ikon)
    el.innerHTML = `${t.iconName === 'none' ? '' : icon(ic, { tone: t.tone || 'gold' })}<span>${t.message}</span>`;
    toastHost.appendChild(el);
    setTimeout(() => {
      el.classList.add('is-leaving');
      setTimeout(() => {
        el.remove();
        toastShowing--;
        pumpToasts();
      }, 220);
    }, t.duration);
  }
}

/** Modal umum. Mengembalikan fungsi tutup. actions: [{label, variant, value}] → onAction(value) */
export function modal({ title = '', body = '', actions = [{ label: 'Tutup', variant: 'secondary', value: null }], onAction, dismissible = true } = {}) {
  const back = document.createElement('div');
  back.className = 'u-modal-backdrop';
  const id = 'u-m-' + Math.random().toString(36).slice(2, 8);
  back.innerHTML = `<div class="u-modal" role="dialog" aria-modal="true" aria-labelledby="${id}"><div class="u-modal__head">${icon('star4', { tone: 'gold' })}<h2 class="u-modal__title" id="${id}">${esc(title)}</h2>${dismissible ? button({ label: 'Tutup', variant: 'ghost', iconName: 'close', iconOnly: true, attrs: 'data-u-close' }) : ''}</div><div class="u-modal__body">${body}</div><div class="u-modal__foot">${actions.map((a, i) => button({ label: a.label, variant: a.variant || 'secondary', attrs: `data-u-act="${i}"` })).join('')}</div></div>`;
  const prevFocus = document.activeElement;
  let closed = false;
  const close = (value) => {
    if (closed) return;
    closed = true;
    back.classList.add('is-closing');
    document.removeEventListener('keydown', onKey, true);
    setTimeout(() => back.remove(), 200);
    try {
      prevFocus?.focus?.();
    } catch {
      // abaikan
    }
    onAction?.(value);
  };
  const onKey = (e) => {
    if (e.key === 'Escape' && dismissible) {
      e.stopPropagation();
      close(null);
    }
  };
  back.addEventListener('click', (e) => {
    const act = e.target.closest('[data-u-act]');
    if (act) return close(actions[+act.dataset.uAct]?.value);
    if (e.target.closest('[data-u-close]') || (dismissible && e.target === back)) close(null);
  });
  document.addEventListener('keydown', onKey, true);
  document.body.appendChild(back);
  back.querySelector('[data-u-act]:last-child, [data-u-close]')?.focus();
  return close;
}

/** Konfirmasi → Promise<boolean> */
export function confirmDialog({ title = 'Yakin?', body = '', okLabel = 'Ya', cancelLabel = 'Batal', danger = false } = {}) {
  return new Promise((resolve) => {
    modal({
      title,
      body,
      actions: [
        { label: cancelLabel, variant: 'ghost', value: false },
        { label: okLabel, variant: danger ? 'danger' : 'primary', value: true },
      ],
      onAction: (v) => resolve(v === true),
    });
  });
}

/**
 * Pasang perilaku tab: klik, panah kiri/kanan, dan geser jari (≥ 48 px) pada `swipeArea`.
 * onChange(id) dipanggil saat tab berganti.
 */
export function bindTabs(tabsEl, onChange, { swipeArea = null } = {}) {
  if (!tabsEl) return () => {};
  const list = () => [...tabsEl.querySelectorAll('.u-tab')];
  const select = (btn) => {
    if (!btn) return;
    list().forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    btn.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
    onChange?.(btn.dataset.tab);
  };
  const onClick = (e) => select(e.target.closest('.u-tab'));
  const onKey = (e) => {
    const all = list();
    const i = all.findIndex((b) => b.getAttribute('aria-selected') === 'true');
    if (e.key === 'ArrowRight') select(all[Math.min(all.length - 1, i + 1)]);
    if (e.key === 'ArrowLeft') select(all[Math.max(0, i - 1)]);
  };
  tabsEl.addEventListener('click', onClick);
  tabsEl.addEventListener('keydown', onKey);
  let x0 = null;
  let y0 = null;
  const area = swipeArea || tabsEl;
  const down = (e) => {
    x0 = e.clientX;
    y0 = e.clientY;
  };
  const up = (e) => {
    if (x0 == null) return;
    const dx = e.clientX - x0;
    const dy = e.clientY - y0;
    x0 = null;
    if (Math.abs(dx) < 48 || Math.abs(dy) > Math.abs(dx) * 0.7) return;
    const all = list();
    const i = all.findIndex((b) => b.getAttribute('aria-selected') === 'true');
    select(all[dx < 0 ? Math.min(all.length - 1, i + 1) : Math.max(0, i - 1)]);
  };
  area.addEventListener('pointerdown', down);
  area.addEventListener('pointerup', up);
  return () => {
    tabsEl.removeEventListener('click', onClick);
    tabsEl.removeEventListener('keydown', onKey);
    area.removeEventListener('pointerdown', down);
    area.removeEventListener('pointerup', up);
  };
}

/** Animasi hitung angka (dipakai bar status U1). */
export function countTo(el, to, { from = null, duration = 600, format = (v) => String(Math.round(v)) } = {}) {
  if (!el) return;
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('rm50');
  const start = from == null ? Number(el.dataset.uVal ?? to) : from;
  el.dataset.uVal = String(to);
  if (reduce || start === to) {
    el.textContent = format(to);
    return;
  }
  const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / duration);
    const e = 1 - Math.pow(1 - k, 3);
    el.textContent = format(start + (to - start) * e);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
