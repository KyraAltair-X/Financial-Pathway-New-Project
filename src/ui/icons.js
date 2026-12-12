// AIS-U0 — Ikon @mdi/js pengganti emoji, diterapkan otomatis pada teks antarmuka.
//
// Cara kerja: MutationObserver pada <body>. Setiap emoji di teks yang dirender mesin/modul diganti
// <i class="u-ei">svg + teks emoji tersembunyi</i>. Teks emoji tetap ada di DOM (disembunyikan secara
// visual), sehingga kode yang membaca textContent (src/layout/classify.js, hud.js, lobby.js) tetap jalan
// dan pembaca layar tetap menyebut maknanya.
// Dilewati: teks cerita di kotak dialog (#dlg .tx), log dialog, isian, <option>, svg, dan [data-u-noicon].
import { EMOJI, FLAGS, SYMBOLS, UI_ICONS } from './iconData.js';
import { buildEmojiRegex, normalizeEmoji, findUnmappedPictographs } from './iconLogic.js';

const KEYS = [...Object.keys(EMOJI), ...Object.keys(FLAGS)];
const RE = buildEmojiRegex(KEYS);
const RE_TEST = new RegExp(RE.source, 'u');
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION', 'TITLE', 'NOSCRIPT', 'CANVAS', 'CODE', 'PRE', 'svg', 'SVG']);
const SKIP_SEL = '.u-ei, .u-ic, [data-u-noicon], #dlg .tx, #dlg .u-tx, #dlg .nx, .u-por, .u-scn, .ll-log-txt, [contenteditable="true"], svg';
const reported = new Set();

export function svgMarkup(path, cls = '') {
  return `<svg class="u-svg${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${path}"/></svg>`;
}

/**
 * Ikon bernama (UI_ICONS) atau path mdi langsung, sebagai string HTML.
 * icon('money', { tone: 'gold', label: 'Uang' })
 */
export function icon(nameOrPath, { tone = '', cls = '', label = '' } = {}) {
  const path = UI_ICONS[nameOrPath] || nameOrPath || '';
  const t = tone ? ` u-t-${tone}` : '';
  const a = label ? ` role="img" aria-label="${String(label).replace(/"/g, '&quot;')}"` : ' aria-hidden="true"';
  return `<i class="u-ic${t}${cls ? ' ' + cls : ''}"${a}>${svgMarkup(path)}</i>`;
}

export function iconEl(nameOrPath, opts) {
  const tpl = document.createElement('template');
  tpl.innerHTML = icon(nameOrPath, opts);
  return tpl.content.firstElementChild;
}

/** Ikon untuk satu emoji (dipakai juga oleh modul yang ingin merender emoji mesin sebagai ikon). */
export function emojiIconHtml(raw) {
  const key = normalizeEmoji(raw);
  const safe = String(raw).replace(/</g, '&lt;');
  if (FLAGS[key]) {
    return `<i class="u-ei u-cc" data-e="${key}"><b>${FLAGS[key]}</b><span class="u-ei-t">${safe}</span></i>`;
  }
  const hit = EMOJI[key];
  if (!hit) return safe;
  const sym = SYMBOLS.has(key) ? ' u-ei--sym' : '';
  const tone = hit[1] ? ` u-t-${hit[1]}` : '';
  return `<i class="u-ei${tone}${sym}" data-e="${key}">${svgMarkup(hit[0])}<span class="u-ei-t">${safe}</span></i>`;
}

const tpl = typeof document !== 'undefined' ? document.createElement('template') : null;

function inSkip(textNode) {
  const p = textNode.parentElement;
  if (!p) return true;
  if (SKIP_TAGS.has(p.tagName)) return true;
  return !!p.closest(SKIP_SEL);
}

function reportUnmapped(text) {
  for (const ch of findUnmappedPictographs(text)) {
    if (reported.has(ch)) continue;
    reported.add(ch);
    try {
      console.info('[ui] emoji belum terpetakan ke ikon:', ch, '(tambahkan ke src/ui/iconData.js)');
    } catch {
      // abaikan
    }
    (window.__LL_UNMAPPED_EMOJI = window.__LL_UNMAPPED_EMOJI || []).push(ch);
  }
}

function processText(node) {
  const s = node.data;
  if (!s || !RE_TEST.test(s)) {
    if (s && s.length < 400) reportUnmapped(s);
    return;
  }
  if (inSkip(node)) return;
  RE.lastIndex = 0;
  let html = '';
  let last = 0;
  let m;
  const esc = (x) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  while ((m = RE.exec(s))) {
    html += esc(s.slice(last, m.index)) + emojiIconHtml(m[0]);
    last = m.index + m[0].length;
  }
  html += esc(s.slice(last));
  RE.lastIndex = 0;
  // Bungkus <u-t> supaya teks + ikon tetap satu item flex (mis. .box h3 mesin memakai space-between).
  // Elemen khusus dipakai, bukan <span>, agar tidak terkena selektor mesin seperti "h3 span".
  tpl.innerHTML = '<u-t>' + html + '</u-t>';
  node.replaceWith(tpl.content);
}

function processTree(root) {
  if (!root) return;
  if (root.nodeType === 3) {
    processText(root);
    return;
  }
  if (root.nodeType !== 1 && root.nodeType !== 11) return;
  if (root.nodeType === 1 && (SKIP_TAGS.has(root.tagName) || root.closest?.(SKIP_SEL))) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const hits = [];
  let n;
  while ((n = walker.nextNode())) {
    if (n.data && RE_TEST.test(n.data)) hits.push(n);
  }
  for (const t of hits) processText(t);
}

let observer = null;

/** Pasang penggantian otomatis. Aman dipanggil berkali-kali. */
export function installEmojiIcons(root = document.body) {
  if (observer || !root) return;
  processTree(root);
  observer = new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === 'characterData') {
        if (r.target.isConnected) processText(r.target);
        continue;
      }
      for (const node of r.addedNodes) {
        if (node.isConnected) processTree(node);
      }
    }
  });
  observer.observe(root, { childList: true, subtree: true, characterData: true });
}

/** Ganti emoji di string HTML/teks (untuk modul yang membangun markup sendiri). */
export function replaceEmojiInString(str) {
  return String(str || '').replace(RE, (m) => emojiIconHtml(m));
}

export { UI_ICONS };
