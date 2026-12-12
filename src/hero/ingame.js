import {
  getHeroDef,
  heroOf,
  resolveHeroPortraitExpr,
  isHeroReducedMotion,
  readCurrentOrSavedState,
} from './heroes.js';
import {
  getHeroAssetsSync,
  hasAnyHijabAsset,
  getKeyedUrl,
  peekKeyedUrl,
  resolveHeroAssets,
  prewarmHeroPortraits,
  getFaceUrlSync,
  warmFaceUrl,
} from './assets.js';
import { openCharacterSelect } from './select.js';
import { openRenameModal } from './rename.js';

let installed = false;
let iconicTalkTimer = null;
let iconicBlinkTimer = null;

function stopIconicBlink() {
  if (iconicBlinkTimer) {
    clearInterval(iconicBlinkTimer);
    iconicBlinkTimer = null;
  }
}

function stopIconicTalk() {
  if (iconicTalkTimer) {
    clearInterval(iconicTalkTimer);
    iconicTalkTimer = null;
  }
}

function resolveActiveHeroIdForGame() {
  const sv = readCurrentOrSavedState();
  if (!sv) return null;
  const hijabAssets = getHeroAssetsSync('aruna-hijab');
  return heroOf(sv, { hasHijabAssets: hasAnyHijabAsset(hijabAssets) });
}

function startDefaultSatyaFallback() {
  const satya = getHeroDef('satya');
  if (!satya) return;
  window.__llHeroNewGame = { name: 'Satya', g: satya.g, look: { ...satya.look } };
  try {
    (0, eval)(`
      (function(){
        const d = window.__llHeroNewGame;
        if (!d || typeof newGame !== 'function') return;
        if (typeof showTitle === 'function') showTitle(null);
        S = newGame({ name: d.name, g: d.g, look: Object.assign({}, d.look) });
        if (typeof buildRegistry === 'function') buildRegistry();
        if (typeof save === 'function') save();
        if (typeof intro === 'function') intro();
      })();
    `);
  } finally {
    delete window.__llHeroNewGame;
  }
}

function hydratePendingPortraitsAndBlink() {
  stopIconicBlink();
  const imgs = Array.from(document.querySelectorAll('#stage .ll-portrait-wrap[data-ll-hero]'));
  imgs.forEach((wrap) => {
    const heroId = wrap.dataset.llHero;
    const rawUrl = wrap.dataset.llRawUrl;
    const img = wrap.querySelector('img.ll-portrait-img');
    if (!img || !heroId) return;

    if (rawUrl) {
      getKeyedUrl(rawUrl, { maxWidth: 720, maxHeight: 960, padRatio: 0.015 }).then((blobUrl) => {
        if (blobUrl && img.isConnected && img.dataset.llActiveKind !== 'talk') {
          img.src = blobUrl;
        }
      });
    }
  });

  // Blink interval for visible iconic player portraits
  const rm = isHeroReducedMotion();
  if (rm) return;
  const playerWraps = imgs.filter((w) => w.closest('#chars .char'));
  if (!playerWraps.length) return;

  iconicBlinkTimer = setInterval(() => {
    if (document.hidden || iconicTalkTimer) return;
    const targetWrap = document.querySelector('#chars .char .ll-portrait-wrap[data-ll-hero]');
    if (!targetWrap) return;
    const heroId = targetWrap.dataset.llHero;
    const assets = getHeroAssetsSync(heroId);
    const blinkRaw = assets?.portraits?.blink;
    const curExpr = targetWrap.dataset.llRestExpr || targetWrap.dataset.llExpr || 'neutral';
    // A3: blink.png berpose sama dengan neutral → hanya berkedip saat ekspresi aktif = neutral
    if (curExpr !== 'neutral') return;
    const restRaw = assets?.portraits?.[curExpr] || assets?.portraits?.neutral;
    if (!blinkRaw || !restRaw) return;
    const img = targetWrap.querySelector('img.ll-portrait-img');
    if (!img) return;

    const blinkSrc = peekKeyedUrl(blinkRaw, { maxWidth: 720, maxHeight: 960, padRatio: 0.015 }) || blinkRaw;
    const restSrc = peekKeyedUrl(restRaw, { maxWidth: 720, maxHeight: 960, padRatio: 0.015 }) || restRaw;

    img.src = blinkSrc;
    setTimeout(() => {
      if (img.isConnected && !iconicTalkTimer) {
        img.src = restSrc;
      }
    }, 125);
  }, 4300);
}

export function installInGameHooks({ onHeroStateChanged } = {}) {
  if (installed) return;
  installed = true;

  // Pre-resolve portraits in background
  Promise.all([
    resolveHeroAssets('satya'),
    resolveHeroAssets('aruna'),
    resolveHeroAssets('aruna-hijab'),
  ]).then(() => {
    const curId = resolveActiveHeroIdForGame();
    if (curId) prewarmHeroPortraits(curId);
  });

  // 1. Wrap creation() so Mulai baru always opens Pilih Protagonis (never legacy customization)
  const origCreation = (0, eval)('typeof creation === "function" ? creation : null');
  if (typeof origCreation === 'function') {
    const wrappedCreation = function () {
      return Promise.resolve(
        openCharacterSelect({
          onCancelToStart: () => {
            if (window.LLIntro && typeof window.LLIntro.showStart === 'function') {
              window.LLIntro.showStart();
            } else {
              try {
                (0, eval)('if (typeof title === "function") title();');
              } catch {
                // Ignore
              }
            }
          },
        })
      ).catch((err) => {
        console.error('[LLHero] Gagal membuka Pilih Protagonis, memakai Satya default:', err);
        startDefaultSatyaFallback();
      });
    };
    window.creation = wrappedCreation;
    try {
      (0, eval)('window.__llSetCreation = function(fn){ creation = fn; };');
      window.__llSetCreation(wrappedCreation);
      delete window.__llSetCreation;
    } catch {
      // Non-fatal
    }
    const bNewNow = document.getElementById('bNew');
    if (bNewNow) {
      bNewNow.onclick = () => {
        try {
          (0, eval)('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip();');
        } catch {
          // Ignore
        }
        wrappedCreation();
      };
    }
  }

  // 2. Wrap lookOf(w):
  //    - Tag 'me' non-enumerably for portrait()
  //    - Apply active hero default chibi look when rendering 'me' without mutating S.look in storage
  window.__llApplyHeroChibiLook = (baseLook) => {
    const heroId = resolveActiveHeroIdForGame();
    const def = heroId ? getHeroDef(heroId) : null;
    if (!def?.look) return baseLook;
    return {
      ...baseLook,
      ...def.look,
      suit: baseLook.suit || def.look.suit,
      badge: baseLook.badge,
    };
  };

  try {
    (0, eval)(`
      (function(){
        if (typeof lookOf !== 'function' || lookOf.__llWrapped) return;
        const _origLookOf = lookOf;
        lookOf = function(w){
          let res = _origLookOf.apply(this, arguments);
          if (w === 'me' && res && typeof res === 'object' && typeof window.__llApplyHeroChibiLook === 'function') {
            res = window.__llApplyHeroChibiLook(res);
          }
          if (res && typeof res === 'object') {
            try {
              Object.defineProperty(res, '__llWho', { value: w, enumerable: false, configurable: true });
            } catch (e) {}
          }
          return res;
        };
        lookOf.__llWrapped = true;
      })();
    `);
  } catch {
    // Non-fatal
  }

  // 3. Wrap portrait(p, expr, opts)
  const origPortrait = (0, eval)('typeof portrait === "function" ? portrait : null');
  if (typeof origPortrait === 'function') {
    const wrappedPortrait = function (p, expr, opts) {
      if (p && p.__llWho === 'me') {
        const heroId = resolveActiveHeroIdForGame();
        if (heroId) {
          const assets = getHeroAssetsSync(heroId);
          const resolvedExpr = resolveHeroPortraitExpr(assets?.portraits, expr || 'neutral');
          if (resolvedExpr && assets?.portraits?.[resolvedExpr]) {
            const rawUrl = assets.portraits[resolvedExpr];
            const cachedUrl =
              peekKeyedUrl(rawUrl, { maxWidth: 720, maxHeight: 960, padRatio: 0.015 }) || rawUrl;
            const def = getHeroDef(heroId);
            const restExpr = resolvedExpr;
            setTimeout(hydratePendingPortraitsAndBlink, 0);
            return `
              <div class="ll-portrait-wrap"
                   data-ll-hero="${heroId}"
                   data-ll-expr="${resolvedExpr}"
                   data-ll-rest-expr="${restExpr}"
                   data-ll-req-expr="${String(expr || 'neutral')}"
                   data-ll-raw-url="${rawUrl}">
                <img class="ll-portrait-img" src="${cachedUrl}" alt="${def?.name || ''}">
              </div>
            `;
          }
        }
      }
      return origPortrait.apply(this, arguments);
    };
    window.portrait = wrappedPortrait;
    try {
      (0, eval)('window.__llSetPortrait = function(fn){ portrait = fn; };');
      window.__llSetPortrait(wrappedPortrait);
      delete window.__llSetPortrait;
    } catch {
      // Non-fatal
    }
  }

  // 4. Wrap startTalk & stopTalk for iconic mouth frame swap (talk.png <-> neutral.png)
  try {
    (0, eval)(`
      (function(){
        if (typeof startTalk !== 'function' || startTalk.__llWrapped) return;
        const _origStart = startTalk;
        const _origStop = stopTalk;
        window.__llOnStartTalk = null;
        window.__llOnStopTalk = null;
        startTalk = function(ex){
          _origStart.apply(this, arguments);
          if (typeof window.__llOnStartTalk === 'function') window.__llOnStartTalk(ex);
        };
        stopTalk = function(){
          _origStop.apply(this, arguments);
          if (typeof window.__llOnStopTalk === 'function') window.__llOnStopTalk();
        };
        startTalk.__llWrapped = true;
      })();
    `);

    // A3: setiap ekspresi adalah pose penuh → bicara TIDAK bergantian frame talk-neutral.
    // Cukup ayunan halus (kelas is-talking; gaya di src/hero/styles.css). Panggung U2
    // (src/ui/stage) menangani potret bergambar sendiri; ini hanya cadangan bila panggung mati.
    window.__llOnStartTalk = () => {
      stopIconicTalk();
      const wrap = document.querySelector('#chars .char:last-child .ll-portrait-wrap[data-ll-hero]');
      if (wrap) wrap.classList.add('is-talking');
    };

    window.__llOnStopTalk = () => {
      stopIconicTalk();
      document.querySelectorAll('#chars .ll-portrait-wrap.is-talking').forEach((w) => w.classList.remove('is-talking'));
    };
  } catch {
    // Non-fatal
  }

  // 5. Wrap MENUS.stat to display LLHero.faceUrl() circular avatar
  try {
    (0, eval)(`
      (function(){
        if (typeof MENUS === 'undefined' || typeof MENUS.stat !== 'function' || MENUS.stat.__llWrapped) return;
        const _origStat = MENUS.stat;
        MENUS.stat = function(){
          const r = _origStat.apply(this, arguments);
          if (typeof window.__llDecorateStatMenu === 'function') window.__llDecorateStatMenu();
          return r;
        };
        MENUS.stat.__llWrapped = true;
      })();
    `);

    window.__llDecorateStatMenu = () => {
      const heroId = resolveActiveHeroIdForGame();
      if (!heroId) return;
      const h3 = document.querySelector('#panel .box h3 span');
      if (!h3 || h3.querySelector('.ll-stat-avatar')) return;

      const attachAvatar = (src) => {
        if (!src || !h3.isConnected || h3.querySelector('.ll-stat-avatar')) return;
        const img = document.createElement('img');
        img.className = 'll-stat-avatar';
        img.src = src;
        img.alt = getHeroDef(heroId)?.name || 'Avatar';
        h3.prepend(img);
      };

      const cached = getFaceUrlSync(heroId);
      if (cached) {
        attachAvatar(cached);
      } else {
        warmFaceUrl(heroId).then(attachAvatar);
      }
    };
  } catch {
    // Non-fatal
  }

  // 6. Wrap settings50() to inject "Ganti nama" option (and remove legacy avatar toggle)
  try {
    (0, eval)(`
      (function(){
        if (typeof settings50 !== 'function' || settings50.__llWrapped) return;
        const _origSettings = settings50;
        settings50 = function(){
          const r = _origSettings.apply(this, arguments);
          if (typeof window.__llInjectHeroSetting === 'function') window.__llInjectHeroSetting();
          return r;
        };
        settings50.__llWrapped = true;
      })();
    `);

    window.__llInjectHeroSetting = () => {
      const box = document.querySelector('#mbody .set5');
      if (!box || box.querySelector('#s5rename_row')) return;

      const rmEl = box.querySelector('#s5rm');
      const targetRow = rmEl?.closest('label.row');
      if (!targetRow) return;

      const curName = readCurrentOrSavedState()?.name || '';
      const wrap = document.createElement('div');
      wrap.id = 's5rename_row';
      wrap.className = 'll-set5-hero-row';
      wrap.innerHTML = `
        <div class="ll-set5-hero-label">
          <span>Nama pemain</span>
          <small class="mut">Saat ini: <b id="s5cur_name"></b></small>
        </div>
        <button type="button" class="btn sm ghost" id="s5rename">✏️ Ganti nama</button>
      `;
      const nameSpan = wrap.querySelector('#s5cur_name');
      if (nameSpan) nameSpan.textContent = curName;

      targetRow.insertAdjacentElement('afterend', wrap);

      wrap.querySelector('#s5rename')?.addEventListener('click', () => {
        try {
          (0, eval)('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip();');
        } catch {
          // Ignore
        }
        openRenameModal({
          onSaved: () => {
            if (typeof onHeroStateChanged === 'function') onHeroStateChanged();
          },
        });
      });
    };
  } catch {
    // Non-fatal
  }
}
