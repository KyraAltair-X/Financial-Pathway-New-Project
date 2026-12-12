import { HEROES, isHeroReducedMotion, resolveHeroPortraitExpr } from '../hero/heroes.js';
import {
  getHeroAssetsSync,
  getKeyedUrl,
  peekKeyedUrl,
  prewarmHeroPortraits,
  resolveHeroAssets,
} from '../hero/assets.js';
import { getRivalProfile, rivalIdForPlayer } from './state.js';

let dialogHooksInstalled = false;
let rivalBlinkTimer = null;

const PORTRAIT_KEY_OPTS = { maxWidth: 720, maxHeight: 960, padRatio: 0.015 };
const BUST_KEY_OPTS = { maxWidth: 1200, maxHeight: 1600, padRatio: 0.02 };

function evalEngine(code) {
  try {
    return (0, eval)(code);
  } catch {
    return null;
  }
}

export function getEngineSave() {
  return evalEngine('typeof S !== "undefined" && S ? S : null');
}

export function getCurrentRivalId(save = getEngineSave()) {
  if (save?.rival?.id === 'satya' || save?.rival?.id === 'aruna') {
    return save.rival.id;
  }
  return rivalIdForPlayer(save);
}

function stopRivalBlink() {
  if (rivalBlinkTimer) {
    clearInterval(rivalBlinkTimer);
    rivalBlinkTimer = null;
  }
}

export function prewarmRivalAssets(rivalId = getCurrentRivalId()) {
  const targets = [resolveHeroAssets('satya'), resolveHeroAssets('aruna')];
  if (rivalId === 'arky') {
    targets.push(resolveHeroAssets('arky'));
  }
  return Promise.all(targets).then(() => {
    if (rivalId) {
      prewarmHeroPortraits(rivalId);
    }
  });
}

function hydrateRivalPortraitsAndBlink() {
  stopRivalBlink();
  const wraps = Array.from(document.querySelectorAll('#stage .ll-rival-portrait[data-ll-hero]'));
  if (!wraps.length) return;

  wraps.forEach((wrap) => {
    const img = wrap.querySelector('img.ll-portrait-img');
    if (!img) return;
    const rawUrl = wrap.dataset.llRawUrl;
    const rawKey = wrap.dataset.llRawKey;

    if (rawUrl) {
      getKeyedUrl(rawUrl, PORTRAIT_KEY_OPTS).then((blobUrl) => {
        if (blobUrl && img.isConnected && img.dataset.llActiveKind !== 'talk') {
          img.src = blobUrl;
        }
      });
    } else if (rawKey) {
      getKeyedUrl(rawKey, BUST_KEY_OPTS).then((blobUrl) => {
        if (blobUrl && img.isConnected) {
          img.src = blobUrl;
        }
      });
    }
  });

  if (isHeroReducedMotion()) return;
  const spriteWraps = wraps.filter((w) => w.dataset.llRawUrl && w.closest('#chars .char'));
  if (!spriteWraps.length) return;

  rivalBlinkTimer = setInterval(() => {
    if (document.hidden) return;
    const targetWrap = document.querySelector('#chars .char .ll-rival-portrait[data-ll-raw-url]');
    if (!targetWrap) return;
    const img = targetWrap.querySelector('img.ll-portrait-img');
    if (!img || img.dataset.llActiveKind === 'talk') return;

    const heroId = targetWrap.dataset.llHero;
    const assets = getHeroAssetsSync(heroId);
    const blinkRaw = assets?.portraits?.blink;
    const curExpr = targetWrap.dataset.llRestExpr || targetWrap.dataset.llExpr || 'neutral';
    // A3: kedip hanya saat ekspresi aktif = neutral (blink.png berpose sama dengan neutral)
    if (curExpr !== 'neutral') return;
    const restRaw = assets?.portraits?.[curExpr] || assets?.portraits?.neutral;
    if (!blinkRaw || !restRaw) return;

    const blinkSrc = peekKeyedUrl(blinkRaw, PORTRAIT_KEY_OPTS) || blinkRaw;
    const restSrc = peekKeyedUrl(restRaw, PORTRAIT_KEY_OPTS) || restRaw;
    img.src = blinkSrc;
    setTimeout(() => {
      if (img.isConnected && img.dataset.llActiveKind !== 'talk') {
        img.src = restSrc;
      }
    }, 125);
  }, 4600);
}

export function renderHeroSpritePortraitHtml(heroId, expr = 'neutral', { size = 'stage' } = {}) {
  const id = heroId === 'satya' ? 'satya' : heroId === 'arky' ? 'arky' : 'aruna';
  // AIS-U2: panggung baru memakai set potret berpotongan sama (tanpa latar polos yang sempat terlihat)
  if (typeof window.LLStage?.cardHtml === 'function') {
    try {
      const html = window.LLStage.cardHtml(id, expr || 'neutral');
      if (html) return `<div class="ll-portrait-wrap ll-rival-portrait u-stage-card ${size === 'card' ? 'is-card' : ''}">${html}</div>`;
    } catch {
      // jatuh ke cara lama
    }
  }
  const assets = getHeroAssetsSync(id);
  const displayName = id === 'arky' ? 'Prof. Dr. Arky Ristiandicta' : getRivalProfile(id).name;

  if (assets?.portraits) {
    const resolvedExpr = resolveHeroPortraitExpr(assets.portraits, expr || 'neutral');
    const rawUrl = resolvedExpr ? assets.portraits[resolvedExpr] : null;
    if (rawUrl) {
      const cachedUrl = peekKeyedUrl(rawUrl, PORTRAIT_KEY_OPTS) || rawUrl;
      const restExpr = resolvedExpr;
      setTimeout(hydrateRivalPortraitsAndBlink, 0);
      return `
        <div class="ll-portrait-wrap ll-rival-portrait ${size === 'card' ? 'is-card' : ''}"
             data-ll-hero="${id}"
             data-ll-rival="1"
             data-ll-expr="${resolvedExpr}"
             data-ll-rest-expr="${restExpr}"
             data-ll-raw-url="${rawUrl}">
          <img class="ll-portrait-img" src="${cachedUrl}" alt="${displayName}">
        </div>
      `;
    }
  }

  if (assets?.key) {
    const cachedKey = peekKeyedUrl(assets.key, BUST_KEY_OPTS) || assets.key;
    setTimeout(hydrateRivalPortraitsAndBlink, 0);
    return `
      <div class="ll-portrait-wrap ll-rival-portrait is-key-portrait ${size === 'card' ? 'is-card' : ''}"
           data-ll-hero="${id}"
           data-ll-rival="1"
           data-ll-raw-key="${assets.key}">
        <img class="ll-portrait-img is-key-bust" src="${cachedKey}" alt="${displayName}">
      </div>
    `;
  }

  return '';
}

export function renderRivalPortraitHtml(rivalId, expr = 'neutral', opts = {}) {
  return renderHeroSpritePortraitHtml(rivalId, expr, opts);
}

export function buildRivalLookObject(id = getCurrentRivalId()) {
  const rivalId = id === 'satya' ? 'satya' : 'aruna';
  const def = HEROES[rivalId] || HEROES.aruna;
  const save = getEngineSave();
  const rankIdx = Math.max(0, Number(save?.rival?.rank) || 0);
  const rankSuit = evalEngine(`
    (function(){
      if (typeof RANK_SUIT !== 'undefined' && Array.isArray(RANK_SUIT)) {
        return RANK_SUIT[Math.min(RANK_SUIT.length - 1, ${rankIdx})];
      }
      return null;
    })()
  `);

  const look = {
    ...(def?.look || { g: rivalId === 'satya' ? 'm' : 'f' }),
    suit: rankSuit || def?.look?.suit || '#1e3068',
  };
  try {
    Object.defineProperty(look, '__llWho', { value: rivalId, enumerable: false, configurable: true });
    Object.defineProperty(look, '__llIsRival', { value: true, enumerable: false, configurable: true });
  } catch {
    // Non-fatal
  }
  return look;
}

export function installRivalDialogHooks() {
  if (dialogHooksInstalled) return;
  dialogHooksInstalled = true;

  prewarmRivalAssets();

  // 1. Wrap lookOf(w) so lookOf('rival') and lookOf(rivalId) return Rival's look + non-enumerable marker
  window.__llRivalLookOf = (w) => {
    const curRivalId = getCurrentRivalId();
    if (w === 'rival' || w === curRivalId) {
      return buildRivalLookObject(w === 'rival' ? curRivalId : w);
    }
    return null;
  };

  try {
    (0, eval)(`
      (function(){
        if (typeof lookOf !== 'function' || lookOf.__llRivalWrapped) return;
        const _origLookOfRival = lookOf;
        lookOf = function(w){
          if (typeof window.__llRivalLookOf === 'function') {
            const rLook = window.__llRivalLookOf(w);
            if (rLook) return rLook;
          }
          return _origLookOfRival.apply(this, arguments);
        };
        lookOf.__llRivalWrapped = true;
      })();
    `);
  } catch {
    // Non-fatal
  }

  // 2. Wrap portrait(p, expr, opts) so Rival uses portraits/<id>/<expr>.png -> key.png bust -> SVG fallback (with async upgrade)
  const origPortrait = evalEngine('typeof portrait === "function" ? portrait : null');
  if (typeof origPortrait === 'function') {
    const wrappedPortrait = function (p, expr, opts) {
      if (p && (p.__llIsRival || p.__llIsArky || p.cid === 'arky')) {
        const isChibiCtx = evalEngine('typeof CHIBI_CTX !== "undefined" && Boolean(CHIBI_CTX)');
        const targetId = p.__llWho || (p.cid === 'arky' ? 'arky' : getCurrentRivalId());
        if (!isChibiCtx) {
          const reqExpr = expr || 'neutral';
          const html = renderHeroSpritePortraitHtml(targetId, reqExpr, { size: 'stage' });
          if (html) return html;
          const svgHtml = origPortrait.apply(this, arguments);
          resolveHeroAssets(targetId).then(() => {
            const pendingEls = document.querySelectorAll(`.ll-rival-pending[data-ll-pending-rival="${targetId}"]`);
            if (!pendingEls.length) return;
            const fresh = renderHeroSpritePortraitHtml(targetId, reqExpr, { size: 'stage' });
            if (!fresh) return;
            pendingEls.forEach((el) => {
              if (el.isConnected) el.outerHTML = fresh;
            });
          });
          return `<div class="ll-rival-pending" data-ll-pending-rival="${targetId}" data-ll-expr="${reqExpr}" style="width:100%;height:100%">${svgHtml}</div>`;
        }
      }
      return origPortrait.apply(this, arguments);
    };
    window.portrait = wrappedPortrait;
    try {
      (0, eval)('window.__llSetRivalPortrait = function(fn){ portrait = fn; };');
      window.__llSetRivalPortrait(wrappedPortrait);
      delete window.__llSetRivalPortrait;
    } catch {
      // Non-fatal
    }
  }

  // 3. Wrap say(lines, done) to resolve speaker 'rival' | rivalId and set name + portrait look
  window.__llPrepareRivalLines = (lines) => {
    if (!Array.isArray(lines)) return lines;
    const save = getEngineSave();
    const curRivalId = getCurrentRivalId(save);
    let touchedRival = false;

    const mapped = lines.map((rawLine) => {
      let line = rawLine;
      if (!line || typeof line !== 'object') return line;
      if (typeof window.__llRivalMapDialogLine === 'function') {
        line = window.__llRivalMapDialogLine(line) || line;
      }
      if (line.w === 'rival' || line.w === curRivalId) {
        touchedRival = true;
        const targetId = line.w === 'rival' ? curRivalId : line.w;
        const profile = getRivalProfile(targetId);
        return {
          ...line,
          w: targetId,
          name: line.name || profile.name,
          look: line.look || buildRivalLookObject(targetId),
        };
      }
      return line;
    });

    if (touchedRival) {
      prewarmRivalAssets(curRivalId);
    }
    return mapped;
  };

  try {
    (0, eval)(`
      (function(){
        if (typeof say !== 'function' || say.__llRivalWrapped) return;
        const _origSayRival = say;
        say = function(lines, done){
          const prepared = typeof window.__llPrepareRivalLines === 'function'
            ? window.__llPrepareRivalLines(lines)
            : lines;
          return _origSayRival.call(this, prepared, done);
        };
        say.__llRivalWrapped = true;
      })();
    `);
  } catch {
    // Non-fatal
  }

  // 4. Add subtle talking class for key-portrait fallback during startTalk/stopTalk
  try {
    (0, eval)(`
      (function(){
        if (typeof startTalk !== 'function' || startTalk.__llRivalKeyTalkWrapped) return;
        const _origStartRival = startTalk;
        const _origStopRival = stopTalk;
        startTalk = function(){
          _origStartRival.apply(this, arguments);
          const kp = document.querySelector('#chars .char:last-child .ll-rival-portrait.is-key-portrait');
          if (kp) kp.classList.add('is-talking');
        };
        stopTalk = function(){
          _origStopRival.apply(this, arguments);
          document.querySelectorAll('#chars .ll-rival-portrait.is-key-portrait.is-talking').forEach(el => {
            el.classList.remove('is-talking');
          });
        };
        startTalk.__llRivalKeyTalkWrapped = true;
      })();
    `);
  } catch {
    // Non-fatal
  }
}
