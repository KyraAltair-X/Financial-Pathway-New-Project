// AIS-B2 + AIS-U2 — Panggung cerita: latar sinematik/gambar, potret bergambar atau siluet palet,
// potret hidup (A3), kotak dialog baru, avatar daftar, dan layar sorotan momen besar.
// Membungkus fungsi mesin (portrait, setChars, say, setBg, generator latar) tanpa mengubah logikanya.
import './stage.css';
import { loadArtManifest, onArtManifest } from '../../art/manifest.js';
import { BG_KEYS } from '../../art/manifestLogic.js';
import { heroOf, readCurrentOrSavedState } from '../../hero/heroes.js';
import { getHeroAssetsSync, hasAnyHijabAsset, getFaceUrlSync, warmFaceUrl } from '../../hero/assets.js';
import { getCurrentRivalId } from '../../rival/dialog.js';
import { installSilhouetteMasks } from './placeholder.js';
import { portraitHtml, configurePortraits, installPortraitHydration, identify, warmArt } from './portrait.js';
import { paletteFor, rarityKey } from './whoLogic.js';
import { classifyRoom, classifyCourt, readSceneStamp, stampSvg, timeOfDayFrom } from './scenesLogic.js';
import { sceneHtml, sceneLabel, loadCityBlur, preloadBackgrounds } from './scenes.js';
import {
  applyAnimLevel,
  getAnimLevel,
  setAnimLevel,
  startBlinking,
  setTalking,
  setCamera,
  resetCamera,
  installParallax,
  crossfadeInto,
  enterChar,
  exitChar,
  react,
  startBreathing,
  restartBreathing,
} from './life.js';
import { installDialogUi, onLineStart, onTalkStart, onTalkStop, getTextSpeed, setTextSpeed } from './dialog.js';
import { showSpotlight } from './spotlight.js';

let installed = false;
let sceneCtx = null;
let curScene = { key: null, tod: null };
let cast = null; // { entries: [{w, look, pos, ex, dim}], scene }
let prevNodes = [];
let selfWrite = 0;

function evalEngine(code) {
  try {
    return (0, eval)(code);
  } catch {
    return null;
  }
}
const S = () => evalEngine('typeof S !== "undefined" ? S : null');

/* ---------------- identitas ---------------- */
function heroId() {
  try {
    const sv = readCurrentOrSavedState();
    if (!sv) return 'satya';
    return heroOf(sv, { hasHijabAssets: hasAnyHijabAsset(getHeroAssetsSync('aruna-hijab')) }) || 'satya';
  } catch {
    return 'satya';
  }
}
function rivalId() {
  try {
    return getCurrentRivalId() || null;
  } catch {
    return null;
  }
}
function engineName(w) {
  if (w === 'me') return (S() && S().name) || 'Kamu';
  return evalEngine(`(function(){var n=typeof NPC!=="undefined"&&NPC[${JSON.stringify(w)}];return n?n.n:"";})()`) || '';
}
function engineRole(w) {
  if (w === 'me') return '';
  const r = evalEngine(`(function(){var n=typeof NPC!=="undefined"&&NPC[${JSON.stringify(w)}];return n?n.role:"";})()`) || '';
  return String(r).split(/[,·]/)[0].slice(0, 34);
}

// look → w untuk look yang diberikan langsung (L.look / c.look) tanpa penanda __llWho
let lookIndex = new WeakMap();
let lookIndexN = -1;
function whoOfLook(look) {
  if (!look || typeof look !== 'object') return null;
  if (look.__llWho) return look.__llWho;
  const n = evalEngine('typeof NPC!=="undefined"?Object.keys(NPC).length:0') || 0;
  if (n !== lookIndexN) {
    lookIndexN = n;
    lookIndex = new WeakMap();
    const pairs = evalEngine('typeof NPC!=="undefined"?Object.keys(NPC).map(function(k){return [k,NPC[k]&&NPC[k].look];}):[]') || [];
    for (const [k, l] of pairs) if (l && typeof l === 'object') lookIndex.set(l, k);
  }
  return lookIndex.get(look) || null;
}
function tagLook(look, w) {
  if (!look || typeof look !== 'object' || !w || look.__llWho) return look;
  const c = Object.assign({}, look);
  try {
    Object.defineProperty(c, '__llWho', { value: w, enumerable: false, configurable: true });
  } catch {
    /* abaikan */
  }
  return c;
}

/* ---------------- potret ---------------- */
let getChibi = () => false;
function stagePortrait(inner) {
  return function (p, expr, opts) {
    if (!p || typeof p !== 'object') return inner.apply(this, arguments);
    try {
      if (getChibi()) {
        const html = inner.apply(this, arguments);
        const m = /^<div class="uqf[^>]*>/.exec(html || '');
        const av = portraitHtml(p, expr, { who: whoOfLook(p) });
        return m ? `${m[0].replace('class="uqf', 'class="uqf u-uqf')}${av}</div>` : av;
      }
      return portraitHtml(p, expr, { who: whoOfLook(p) });
    } catch (err) {
      console.warn('[LLStage] potret gagal, memakai SVG:', err);
      return inner.apply(this, arguments);
    }
  };
}

/* ---------------- #chars: pergantian sosok, pemeran, kamera ---------------- */
function markChars(host) {
  host.querySelectorAll(':scope > .char').forEach((c) => {
    if (c.querySelector(':scope > .u-por')) c.classList.add('u-st');
  });
  host.querySelectorAll(':scope > .char > .u-por').forEach(startBreathing);
}
function charPos(el) {
  const c = el.className || '';
  return /left/.test(c) ? 'left' : /right/.test(c) ? 'right' : 'center';
}
function whoOfChar(el) {
  return el.getAttribute('data-w') || el.querySelector('.u-por')?.dataset.uWho || '';
}

function transitionFrom(prev, host) {
  const now = [...host.querySelectorAll(':scope > .char.u-st')];
  const used = new Set();
  now.forEach((n, i) => {
    const w = whoOfChar(n);
    const pos = charPos(n);
    const match = prev.find((p) => !used.has(p) && w && whoOfChar(p) === w) || prev.find((p) => !used.has(p) && !w && !whoOfChar(p) && charPos(p) === pos);
    if (match) {
      used.add(match);
      const a = match.querySelector('.u-por');
      const b = n.querySelector('.u-por');
      if (a && b && a.dataset.uEx !== b.dataset.uEx) crossfadeInto(b, a);
    } else {
      enterChar(n, pos, i * 70);
    }
  });
  prev.forEach((p) => {
    if (!used.has(p) && p.classList && p.classList.contains('u-st')) exitChar(p, host);
  });
}

function snapshot(host) {
  prevNodes = [...host.querySelectorAll(':scope > .char')].filter((c) => !c.classList.contains('u-exit'));
}

function charNodeFromHtml(pos, w, html, extra = '') {
  const d = document.createElement('div');
  d.className = `char ${pos || 'center'} u-st${extra ? ' ' + extra : ''}`;
  if (w) d.setAttribute('data-w', w);
  d.innerHTML = html;
  return d;
}

function lookFor(e) {
  if (e.look) return e.w ? tagLook(e.look, e.w) : e.look;
  if (!e.w) return null;
  const l = evalEngine(`typeof lookOf==="function"?lookOf(${JSON.stringify(e.w)}):null`);
  return l;
}

/** Baris say(): tokoh pembicara tetap bersama pemeran lain (bila ada), lainnya diredupkan. */
function stageLine(L) {
  const host = document.getElementById('chars');
  if (!host) return;
  const prev = prevNodes;
  const spk = L && L.w && L.w !== 'narr' ? L.w : null;
  const single = host.querySelector(':scope > .char');
  if (!spk || !single) {
    snapshot(host);
    resetCamera();
    return;
  }
  single.setAttribute('data-w', spk);
  single.classList.add('u-st');
  const idx = cast && cast.scene === curScene.key ? cast.entries.findIndex((e) => e.w && e.w === spk) : -1;
  if (idx >= 0) {
    cast.entries[idx].ex = L.ex || 'talk';
    const nodes = cast.entries.map((e, i) => {
      if (i === idx) {
        single.className = `char ${e.pos} u-st u-spk`;
        return single;
      }
      const old = prev.find((p) => (e.w ? whoOfChar(p) === e.w : !whoOfChar(p) && charPos(p) === e.pos.split(' ')[0]));
      if (old) {
        old.classList.remove('u-spk', 'u-exit');
        old.classList.add('dim', 'u-st');
        old.querySelector('.u-por')?.classList.remove('u-talking');
        old.querySelectorAll('.a-bub').forEach((b) => b.remove()); // gelembung "…" hanya untuk pembicara
        return old;
      }
      const look = lookFor(e);
      return charNodeFromHtml(e.pos, e.w, look ? portraitHtml(look, e.ex, { who: e.w || whoOfLook(look) }) : '', 'dim');
    });
    selfWrite++;
    host.replaceChildren(...nodes);
    const oldSpk = prev.find((p) => whoOfChar(p) === spk);
    const a = oldSpk?.querySelector('.u-por');
    const b = single.querySelector('.u-por');
    if (a && b && a !== b && a.dataset.uEx !== b.dataset.uEx) crossfadeInto(b, a);
    markChars(host);
    setCamera(cast.entries[idx].pos, nodes.length);
  } else {
    single.classList.add('u-spk');
    markChars(host);
    transitionFrom(prev, host);
    setCamera(single.className, 1);
  }
  react(single.querySelector('.u-por'), L.ex);
  snapshot(host);
}

/* ---------------- latar ---------------- */
function withCtx(key, fn, self, args) {
  if (sceneCtx) return fn.apply(self, args);
  sceneCtx = key;
  try {
    return fn.apply(self, args);
  } finally {
    sceneCtx = null;
  }
}

let locTimer = null;
function showLocation(label) {
  const st = document.getElementById('stage');
  if (!st || !label) return;
  const scr = document.getElementById('app')?.dataset.llScreen;
  if (scr === 'lobby' || scr === 'start') return;
  let el = document.getElementById('u-loc');
  if (!el) {
    el = document.createElement('div');
    el.id = 'u-loc';
    el.className = 'u-loc';
    el.setAttribute('aria-hidden', 'true');
    st.appendChild(el);
  }
  el.innerHTML = `<i class="u-loc-dot"></i><span>${label.replace(/[<>&]/g, '')}</span>`;
  el.classList.remove('is-on');
  void el.offsetWidth;
  el.classList.add('is-on');
  clearTimeout(locTimer);
  locTimer = setTimeout(() => el.classList.remove('is-on'), 2600);
}

function sceneFromSvg(svg) {
  const st = readSceneStamp(svg);
  if (!st) return null;
  const tod = st.tod || timeOfDayFrom(S(), evalEngine('typeof timeOfDay==="function"&&typeof S!=="undefined"&&S?timeOfDay():null'));
  return { key: st.key, tod, label: st.label };
}

/* ---------------- momen besar ---------------- */
function heroFigure() {
  const look = evalEngine('typeof lookOf==="function"&&typeof S!=="undefined"&&S?lookOf("me"):null');
  return look ? portraitHtml(look, 'smile', { who: 'me', full: true }) : '';
}
function spotPromotion() {
  const st = S();
  const rank = evalEngine('typeof RANKS!=="undefined"&&typeof S!=="undefined"&&S&&RANKS[S.rank]?RANKS[S.rank].n:""') || '';
  showSpotlight({ kicker: 'Naik jabatan', title: rank || 'Promosi!', sub: st ? `Selamat, ${st.name}! Kerja kerasmu diakui.` : '', figureHtml: heroFigure(), accent: '#e8c272' });
}
const TRO_NAME = { gold: 'Trofi Emas', platinum: 'Trofi Platinum' };
function spotTrophy(x) {
  showSpotlight({ kicker: TRO_NAME[x.t] || 'Trofi', title: x.n || 'Trofi baru', sub: x.d || '', figureHtml: heroFigure(), accent: x.t === 'platinum' ? '#9fe7ff' : '#e8c272' });
}
let lastVerdict = null;
let lastTroSpot = 0;
function watchVerdicts() {
  const panel = document.getElementById('panel');
  if (!panel) return;
  new MutationObserver(() => {
    // Hanya momen besar: putusan banding DIKABULKAN, sengketa MENANG TELAK, juara Duel Puncak.
    // (.verdict.v-best juga dipakai untuk umpan balik "TEPAT" per soal & hasil tugas biasa.)
    const v = [...panel.querySelectorAll('.verdict.v-best')].find(
      (x) => x.closest('.ll-dp-result-box') || /^(DIKABULKAN|MENANG TELAK|JUARA)/i.test(x.textContent.trim())
    );
    if (!v || v === lastVerdict) return;
    lastVerdict = v;
    const duel = v.closest('.ll-dp-result-box');
    const h = (v.closest('.box')?.querySelector('h3')?.textContent || '').replace(/\s+/g, ' ').trim();
    showSpotlight(
      duel
        ? { kicker: 'Duel Puncak', title: 'Juara Nusantara', sub: 'Konsultan Pajak Terbaik Nusantara', figureHtml: heroFigure(), accent: '#ffd76a' }
        : { kicker: 'Putusan', title: v.textContent.trim() || 'Menang!', sub: h.replace(/^\W+/, ''), figureHtml: heroFigure(), accent: '#4fd18b' }
    );
  }).observe(panel, { childList: true, subtree: true });
}

/* ---------------- pengaturan ---------------- */
function segRow({ id, label, hint, value, options, onPick }) {
  const row = document.createElement('div');
  row.className = 'row u-set-row';
  row.id = id;
  row.innerHTML =
    `<span class="u-set-row__t">${label}<small class="mut">${hint}</small></span>` +
    `<div class="u-seg" role="radiogroup" aria-label="${label}">` +
    options.map(([v, t]) => `<button type="button" role="radio" data-v="${v}" aria-checked="${v === value}" class="${v === value ? 'is-on' : ''}">${t}</button>`).join('') +
    `</div>`;
  row.querySelector('.u-seg').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-v]');
    if (!b) return;
    row.querySelectorAll('button[data-v]').forEach((x) => {
      const on = x === b;
      x.classList.toggle('is-on', on);
      x.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    onPick(b.dataset.v);
    evalEngine('if (typeof SFX!=="undefined"&&SFX.blip) SFX.blip();');
  });
  return row;
}
function settingsRows(pane) {
  const host = pane && pane.tampilan;
  if (!host || host.querySelector('#u-set-anim')) return;
  host.appendChild(
    segRow({
      id: 'u-set-anim',
      label: 'Animasi karakter',
      hint: 'Napas, kedip, kamera, dan efek latar',
      value: getAnimLevel(),
      options: [
        ['penuh', 'Penuh'],
        ['hemat', 'Hemat'],
        ['mati', 'Mati'],
      ],
      onPick: (v) => {
        setAnimLevel(v);
        restartBreathing();
      },
    })
  );
  host.appendChild(
    segRow({
      id: 'u-set-txt',
      label: 'Kecepatan teks dialog',
      hint: 'Ketuk saat teks berjalan untuk langsung menampilkannya',
      value: getTextSpeed(),
      options: [
        ['normal', 'Normal'],
        ['cepat', 'Cepat'],
        ['instan', 'Langsung'],
      ],
      onPick: setTextSpeed,
    })
  );
}

/* ---------------- pasang ---------------- */
function wrapEngine() {
  window.__uStage = {
    portrait: null,
    sayLine: (L) => {
      try {
        stageLine(L);
        const who = L && L.w && L.w !== 'narr' ? L.w : null;
        let colors = {};
        if (who) {
          const look = L.look || evalEngine(`typeof lookOf==="function"?lookOf(${JSON.stringify(who)}):null`);
          const { artId } = identify(look || {}, who);
          const pal = paletteFor(artId, look);
          colors = { color: pal.pal[0], color2: pal.aura };
        }
        onLineStart(L, colors);
      } catch (err) {
        console.warn('[LLStage] baris dialog:', err);
      }
    },
    prepLines: (lines) =>
      (lines || []).map((L) => {
        if (!L || typeof L !== 'object' || !L.w || L.w === 'narr' || !L.look) return L;
        return Object.assign({}, L, { look: tagLook(L.look, L.w) });
      }),
    prepChars: (list) => {
      const out = (list || []).map((c) => (c && c.look && c.w ? Object.assign({}, c, { look: tagLook(c.look, c.w) }) : c));
      const real = out.filter(Boolean);
      cast = real.length >= 2 ? { entries: real.map((c) => ({ w: c.w || '', look: c.look || null, pos: c.pos || 'center', ex: c.ex || 'neutral', dim: Boolean(c.dim) })), scene: curScene.key } : null;
      return out;
    },
    afterChars: () => {
      const host = document.getElementById('chars');
      if (!host) return;
      const prev = prevNodes;
      markChars(host);
      host.querySelectorAll(':scope > .char').forEach((c) => {
        const w = c.getAttribute('data-w');
        if (w) c.classList.toggle('u-spk', !c.classList.contains('dim'));
      });
      transitionFrom(prev, host);
      const lead = host.querySelector(':scope > .char.u-spk:not(.dim)');
      const n = host.querySelectorAll(':scope > .char.u-st').length;
      if (lead && n > 1) setCamera(charPos(lead), n);
      else resetCamera();
      snapshot(host);
    },
    talkStart: () => {
      onTalkStart();
      setTalking(true);
    },
    talkStop: () => {
      setTalking(false);
      onTalkStop();
    },
    bg: (svg) => {
      const sc = sceneFromSvg(svg);
      if (!sc) {
        // SVG tanpa tanda (mis. interior rumah berisi perabot pemain) tetap ditampilkan apa adanya
        if (typeof svg === 'string' && /^\s*<svg/i.test(svg)) curScene = { key: null, tod: null };
        return svg;
      }
      const changed = sc.key !== curScene.key;
      curScene = { key: sc.key, tod: sc.tod };
      if (changed) {
        cast = cast && cast.scene === sc.key ? cast : null;
        const lab = sceneLabel(sc.key, sc.label);
        if (lab) setTimeout(() => showLocation(lab), 30);
      }
      return sceneHtml(sc.key, sc.tod);
    },
    room: (svg, o) => stampSvg(svg, sceneCtx || classifyRoom(o), { tod: o && o.night ? 'malam' : null }),
    court: (svg, kind, label) => stampSvg(svg, classifyCourt(kind), { label: label || null }),
    home: (svg, t) => stampSvg(svg, sceneCtx || 'rumah', { tod: /^(pagi|siang|sore|malam)$/.test(t) ? t : null }),
    ctx: withCtx,
    cutin: (text) => {
      if (/^PROMOSI/.test(String(text || ''))) setTimeout(spotPromotion, 650);
    },
    tro: (x) => {
      // Trofi emas/platinum → layar sorotan; bila beberapa datang beruntun, sisanya tetap notifikasi biasa
      if (!x || (x.t !== 'gold' && x.t !== 'platinum')) return false;
      const now = Date.now();
      if (now - lastTroSpot < 8000) return false;
      lastTroSpot = now;
      spotTrophy(x);
      return true;
    },
  };

  evalEngine(`(function(){
    var U = window.__uStage;
    if (!U || window.__uStageWrapped) return;
    window.__uStageWrapped = true;
    window.__uGetChibi = function(){ return typeof CHIBI_CTX !== 'undefined' && !!CHIBI_CTX; };
    window.__uSetPortrait = function(f){ portrait = f; };
    window.__uInnerPortrait = portrait;

    var _sc = setChars;
    setChars = function(list){ var r = _sc.call(this, U.prepChars(list)); try { U.afterChars(); } catch(e){} return r; };

    var _say = say;
    say = function(lines, done){
      var L2 = U.prepLines((lines || []).filter(Boolean)).map(function(L){
        if (!L || typeof L !== 'object') return L;
        var f = L.fx;
        return Object.assign({}, L, { fx: function(){ try { U.sayLine(L); } catch(e){} if (typeof f === 'function') return f.apply(this, arguments); } });
      });
      return _say.call(this, L2, done);
    };
    Object.keys(_say).forEach(function(k){ say[k] = _say[k]; });

    var _st = startTalk, _sp = stopTalk;
    startTalk = function(){ var r = _st.apply(this, arguments); try { U.talkStart(); } catch(e){} return r; };
    stopTalk = function(){ var r = _sp.apply(this, arguments); try { U.talkStop(); } catch(e){} return r; };

    var _bg = setBg;
    setBg = function(svg){ var a = arguments; try { a = [U.bg(svg)]; } catch(e){} return _bg.apply(this, a); };
    Object.keys(_bg).forEach(function(k){ setBg[k] = _bg[k]; });

    if (typeof room === 'function') { var _room = room; room = function(o){ return U.room(_room.apply(this, arguments), o); }; }
    if (typeof courtBG === 'function') { var _court = courtBG; courtBG = function(k, l){ return U.court(_court.apply(this, arguments), k, l); }; }
    if (typeof homeScene === 'function') { var _home = homeScene; homeScene = function(lv, t){ return U.home(_home.apply(this, arguments), t); }; }

    var CTX = { sceneOffice:'kantor', sceneKPP:'klarifikasi', sceneMeet:'rapat', sceneClass:'kampus', sceneSeminar:'seminar', sceneAward:'panggung', sceneLobby:'lobi', outdoorMap:'kota' };
    Object.keys(CTX).forEach(function(n){
      try {
        var f = (0, eval)(n);
        if (typeof f !== 'function') return;
        var w = function(){ return U.ctx(CTX[n], f, this, arguments); };
        (0, eval)('(function(w){ ' + n + ' = w; })')(w);
      } catch(e) {}
    });
    if (typeof locScene === 'function') { var _loc = locScene; locScene = function(id){ return U.ctx(String(id || 'umum'), _loc, this, arguments); }; }

    if (typeof cutin === 'function') { var _cut = cutin; cutin = function(t){ var r = _cut.apply(this, arguments); try { U.cutin(t); } catch(e){} return r; }; }
    if (typeof toastTro === 'function') { var _tt = toastTro; toastTro = function(x){ try { if (U.tro(x)) return; } catch(e){} return _tt.apply(this, arguments); }; }
  })()`);

  getChibi = window.__uGetChibi || getChibi;
  const inner = window.__uInnerPortrait;
  if (typeof inner === 'function' && typeof window.__uSetPortrait === 'function') {
    const wrapped = stagePortrait(inner);
    window.__uSetPortrait(wrapped);
    window.portrait = wrapped;
  }
}

function watchChars() {
  const host = document.getElementById('chars');
  if (!host) return;
  new MutationObserver(() => {
    if (selfWrite) {
      selfWrite = 0;
      return;
    }
    markChars(host);
    // Tulisan langsung ke #chars (mis. sceneOffice, rumah) → pemeran lama tidak berlaku lagi
    if (!host.querySelector('.u-por') || host.querySelector('.hchibi, .walker40')) cast = null;
    snapshot(host);
  }).observe(host, { childList: true });
}

function refreshCurrentScene() {
  const bg = document.getElementById('bg');
  const scn = bg && bg.querySelector('.u-scn');
  if (!scn || !curScene.key) return;
  bg.innerHTML = sceneHtml(curScene.key, curScene.tod);
}

function install() {
  if (installed) return;
  installed = true;
  installSilhouetteMasks();
  applyAnimLevel();
  configurePortraits({
    heroId,
    rivalId,
    heroFace: () => {
      const id = heroId();
      const f = getFaceUrlSync(id);
      if (!f) warmFaceUrl(id);
      return f;
    },
    engineName,
    engineRole,
  });
  installPortraitHydration();
  wrapEngine();
  watchChars();
  watchVerdicts();
  installDialogUi();
  startBlinking();
  installParallax();
  (window.__uSetExtras ||= []).push(settingsRows);
  new MutationObserver(() => applyAnimLevel()).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  loadArtManifest().then(() => {
    loadCityBlur().then(refreshCurrentScene);
    preloadBackgrounds([...BG_KEYS, 'seminar', 'panggung', 'rumah', 'kota', 'klarifikasi', 'makan']);
    // pemain dan rival kemungkinan besar segera tampil
    setTimeout(() => warmArt([heroId(), rivalId()].filter(Boolean)), 1500);
  });
  onArtManifest(() => refreshCurrentScene());

  window.LLStage = {
    spotlight: showSpotlight,
    portraitHtml,
    getAnimLevel,
    setAnimLevel: (v) => {
      setAnimLevel(v);
      restartBreathing();
    },
    sceneHtml,
    cardHtml: (id, expr) => {
      const look = evalEngine(`typeof lookOf==="function"?lookOf(${JSON.stringify(id)}):null`) || {};
      return portraitHtml(look, expr, { who: id, full: true });
    },
    rarityKey,
    scene: () => ({ ...curScene }),
  };
}

export function bootStage() {
  const go = () => setTimeout(install, 0); // setelah pembungkus src/hero & src/rival
  if (window.__T) go();
  else window.addEventListener('ll-engine-ready', go, { once: true });
  const poll = setInterval(() => {
    if (window.__T) {
      clearInterval(poll);
      go();
    }
  }, 500);
  setTimeout(() => clearInterval(poll), 30000);
}
