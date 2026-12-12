import { ICONS, iconSvg } from '../intro/icons.js';
import { computeStageLayout } from '../intro/logic.js';
import { getHeroDef, isHeroReducedMotion } from './heroes.js';
import {
  resolveHeroAssets,
  hasAnyHijabAsset,
  getKeyedUrl,
  prewarmHeroPortraits,
} from './assets.js';

function getEnginePortraitHtml(look, expr = 'smile') {
  try {
    const fn = (0, eval)('typeof portrait === "function" ? portrait : null');
    if (typeof fn === 'function') {
      return fn(look, expr);
    }
  } catch {
    // Fallback if portrait unavailable
  }
  return '';
}

function showEngineToast(msg) {
  try {
    const fn = (0, eval)('typeof toast === "function" ? toast : null');
    if (typeof fn === 'function') fn(msg);
  } catch {
    // Ignore
  }
}

function completeEngineCreation(name, look) {
  const safeName = JSON.stringify(name);
  const safeLook = JSON.stringify(look);
  (0, eval)(
    `(function(){
      var lk = Object.assign({}, ${safeLook});
      if (typeof RANK_SUIT !== 'undefined' && RANK_SUIT[0]) lk.suit = RANK_SUIT[0];
      S = newGame({ name: ${safeName}, g: lk.g, look: lk });
      buildRegistry();
      save();
      intro();
    })()`
  );
}

function buildDawnCityFallbackSvg() {
  return `
    <svg class="ll-hs-city-svg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ll-hs-skygrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0b1030"/>
          <stop offset="0.48" stop-color="#2c2454"/>
          <stop offset="0.76" stop-color="#8b4d51"/>
          <stop offset="0.92" stop-color="#d28d57"/>
          <stop offset="1" stop-color="#141126"/>
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#ll-hs-skygrad)"/>
      <circle cx="930" cy="465" r="145" fill="rgba(255,214,140,0.22)"/>
      <g fill="#151430">
        <rect x="-20" y="420" width="90" height="300"/>
        <rect x="82" y="380" width="70" height="340"/>
        <rect x="166" y="450" width="96" height="270"/>
        <rect x="280" y="395" width="84" height="325"/>
        <rect x="380" y="445" width="76" height="275"/>
        <rect x="470" y="410" width="94" height="310"/>
        <rect x="590" y="435" width="82" height="285"/>
        <rect x="708" y="330" width="44" height="390"/>
        <rect x="780" y="405" width="98" height="315"/>
        <rect x="900" y="255" width="54" height="465"/>
        <polygon points="900,255 927,196 954,255"/>
        <rect x="975" y="385" width="96" height="335"/>
        <rect x="1090" y="430" width="82" height="290"/>
        <rect x="1190" y="370" width="110" height="350"/>
      </g>
    </svg>
  `;
}

let characterSelectSeq = 0;

export async function openCharacterSelect({ onCancelToStart } = {}) {
  const mySeq = ++characterSelectSeq;
  const existing = document.getElementById('ll-hero-select');
  if (existing) existing.remove();

  const rm = isHeroReducedMotion();

  const [satyaAssets, arunaAssets, hijabAssets] = await Promise.all([
    resolveHeroAssets('satya'),
    resolveHeroAssets('aruna'),
    resolveHeroAssets('aruna-hijab'),
  ]);
  if (mySeq !== characterSelectSeq) return;
  const hasHijab = hasAnyHijabAsset(hijabAssets);

  const assetMap = {
    satya: satyaAssets,
    aruna: arunaAssets,
    'aruna-hijab': hijabAssets,
  };

  const keyedMap = {};
  await Promise.all(
    ['satya', 'aruna', 'aruna-hijab'].map(async (id) => {
      if (assetMap[id]?.key) {
        keyedMap[id] = await getKeyedUrl(assetMap[id].key, { maxWidth: 1100, maxHeight: 1500 });
      }
    })
  );
  if (mySeq !== characterSelectSeq) return;

  // Also prewarm Satya/Aruna dialogue portraits early in background
  prewarmHeroPortraits('satya');
  prewarmHeroPortraits('aruna');

  document.getElementById('ll-hero-select')?.remove();

  const overlay = document.createElement('section');
  overlay.id = 'll-hero-select';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Pilih Protagonis');
  if (rm) overlay.classList.add('is-rm');

  overlay.innerHTML = `
    <div class="ll-hs-bg">
      <div class="ll-hs-bg-slot is-city is-shown" data-bg-slot="city">
        ${buildDawnCityFallbackSvg()}
        <div class="ll-hs-bg-scrim"></div>
      </div>
      <div class="ll-hs-bg-slot is-scene" data-bg-slot="a"><img><div class="ll-hs-bg-scrim"></div></div>
      <div class="ll-hs-bg-slot is-scene" data-bg-slot="b"><img><div class="ll-hs-bg-scrim"></div></div>
    </div>
    <div class="ll-hs-stage">
      <header class="ll-hs-top">
        <div class="ll-hs-title-wrap">
          <div class="ll-hs-kicker">PERJALANAN KARIER BARU</div>
          <h2>Pilih Protagonis</h2>
        </div>
      </header>
      <div class="ll-hs-grid" id="ll-hs-cards"></div>
      <aside class="ll-hs-detail" id="ll-hs-detail" hidden></aside>
      <div class="ll-hs-confirm-fx" id="ll-hs-confirm-fx" aria-hidden="true"></div>
    </div>
    <div class="ll-hs-portrait-note" hidden>Putar perangkat untuk pengalaman terbaik</div>
  `;

  document.body.appendChild(overlay);

  const stageEl = overlay.querySelector('.ll-hs-stage');
  const portraitNote = overlay.querySelector('.ll-hs-portrait-note');
  const bgCity = overlay.querySelector('[data-bg-slot="city"]');
  const bgA = overlay.querySelector('[data-bg-slot="a"]');
  const bgB = overlay.querySelector('[data-bg-slot="b"]');
  const cardsEl = overlay.querySelector('#ll-hs-cards');
  const detailEl = overlay.querySelector('#ll-hs-detail');
  const confirmFxEl = overlay.querySelector('#ll-hs-confirm-fx');

  let activeBgSlot = 'city';
  let focusedId = null;
  let selectedBase = null;
  let arunaHijabOn = false;
  let customNames = { satya: 'Satya', aruna: 'Aruna' };
  let typeTimer = null;
  let confirming = false;
  let disposed = false;

  const updateScale = () => {
    const layout = computeStageLayout(window.innerWidth, window.innerHeight, 1280, 720);
    overlay.style.setProperty('--ll-scale', String(layout.scale));
    if (stageEl) {
      stageEl.style.transform = `translate(-50%, -50%) scale(${layout.scale})`;
    }
    if (portraitNote) {
      portraitNote.hidden = !layout.portrait;
    }
  };
  updateScale();
  window.addEventListener('resize', updateScale);
  window.addEventListener('orientationchange', updateScale);

  function setBackdropForHero(heroId) {
    const sceneUrl = heroId ? assetMap[heroId]?.scene || null : null;
    if (!sceneUrl) {
      bgCity.classList.add('is-shown');
      bgA.classList.remove('is-shown');
      bgB.classList.remove('is-shown');
      activeBgSlot = 'city';
      return;
    }

    const targetSlot = activeBgSlot === 'a' ? bgB : bgA;
    const otherSlot = activeBgSlot === 'a' ? bgA : bgB;
    const img = targetSlot.querySelector('img');
    if (img.getAttribute('src') !== sceneUrl) {
      img.src = sceneUrl;
    }
    targetSlot.classList.add('is-shown');
    otherSlot.classList.remove('is-shown');
    bgCity.classList.remove('is-shown');
    activeBgSlot = activeBgSlot === 'a' ? 'b' : 'a';
  }

  function renderHeroArtwork(id) {
    const def = getHeroDef(id);
    const keyedUrl = keyedMap[id];
    if (keyedUrl) {
      return `
        <div class="ll-hs-art is-keyed">
          <img src="${keyedUrl}" alt="${def.name}">
        </div>
      `;
    }
    const svgHtml = getEnginePortraitHtml(def.look, 'smile');
    return `
      <div class="ll-hs-art is-svg-fallback">
        <div class="ll-hs-svg-aura">${svgHtml}</div>
        <span class="ll-hs-soon-badge">Ilustrasi menyusul</span>
      </div>
    `;
  }

  function getActiveHeroId(baseId) {
    if (baseId === 'aruna' && arunaHijabOn && hasHijab) return 'aruna-hijab';
    return baseId;
  }

  function clearTypewriter() {
    if (typeTimer) {
      clearInterval(typeTimer);
      typeTimer = null;
    }
  }

  function renderCards() {
    const baseIds = ['satya', 'aruna'];
    cardsEl.innerHTML = baseIds
      .map((baseId, idx) => {
        const activeId = getActiveHeroId(baseId);
        const def = getHeroDef(activeId);
        const isSelected = selectedBase === baseId;
        const isHidden = selectedBase && !isSelected;
        return `
          <button type="button"
                  class="ll-hs-card is-${baseId}${isSelected ? ' is-selected' : ''}${isHidden ? ' is-dismissed' : ''}"
                  data-hero="${baseId}"
                  style="--ll-card-idx:${idx}">
            <div class="ll-hs-card-frame">
              <div class="ll-hs-card-glow"></div>
              ${renderHeroArtwork(activeId)}
              <div class="ll-hs-card-fade"></div>
              <div class="ll-hs-card-info">
                <div class="ll-hs-card-head">
                  <span class="ll-hs-name">${def.name}</span>
                  <span class="ll-hs-epithet">${def.epithet}</span>
                </div>
                <p class="ll-hs-bio">${def.bio}</p>
                <div class="ll-hs-item-chip">
                  <span class="ll-hs-item-ico">${iconSvg(ICONS[def.icon], 18)}</span>
                  <span>${def.item}</span>
                </div>
              </div>
              <div class="ll-hs-card-sweep" aria-hidden="true"></div>
            </div>
          </button>
        `;
      })
      .join('');

    cardsEl.querySelectorAll('.ll-hs-card').forEach((card) => {
      const baseId = card.dataset.hero;
      const enterFocus = () => {
        if (selectedBase || confirming) return;
        focusedId = getActiveHeroId(baseId);
        setBackdropForHero(focusedId);
        cardsEl.querySelectorAll('.ll-hs-card').forEach((other) => {
          const isMe = other === card;
          other.classList.toggle('is-hovered', isMe);
          other.classList.toggle('is-dimmed', !isMe);
        });
      };
      const leaveFocus = () => {
        if (selectedBase || confirming) return;
        focusedId = null;
        setBackdropForHero(null);
        cardsEl.querySelectorAll('.ll-hs-card').forEach((other) => {
          other.classList.remove('is-hovered', 'is-dimmed');
        });
      };

      card.addEventListener('mouseenter', enterFocus);
      card.addEventListener('focus', enterFocus);
      card.addEventListener('mouseleave', leaveFocus);
      card.addEventListener('blur', (e) => {
        if (!card.contains(e.relatedTarget)) leaveFocus();
      });

      card.addEventListener('click', () => {
        if (confirming) return;
        if (selectedBase === baseId) return;
        selectHero(baseId);
      });
    });

    if (!selectedBase) {
      requestAnimationFrame(() => cardsEl.classList.add('is-entered'));
    }
  }

  function renderDetailPanel() {
    clearTypewriter();
    if (!selectedBase) {
      detailEl.hidden = true;
      detailEl.innerHTML = '';
      overlay.classList.remove('has-selection');
      return;
    }

    overlay.classList.add('has-selection');
    const activeId = getActiveHeroId(selectedBase);
    const def = getHeroDef(activeId);
    const currentName = customNames[selectedBase] ?? def.name;

    detailEl.hidden = false;
    detailEl.innerHTML = `
      <div class="ll-hs-detail-card">
        <div class="ll-hs-detail-badge">${def.epithet}</div>
        <h3>${def.name}</h3>
        <p class="ll-hs-detail-bio">${def.bio}</p>
        <blockquote class="ll-hs-quote" id="ll-hs-quote"></blockquote>
        <div class="ll-hs-item-row">
          <span class="ll-hs-item-ico">${iconSvg(ICONS[def.icon], 20)}</span>
          <span>Benda khas: <strong>${def.item}</strong></span>
        </div>
        ${
          selectedBase === 'aruna' && hasHijab
            ? `
          <div class="ll-hs-variant-row">
            <span>Busana</span>
            <div class="ll-hs-variant-group" role="group" aria-label="Pilihan busana Aruna">
              <button type="button" class="ll-hs-var-btn ${!arunaHijabOn ? 'is-on' : ''}" data-hijab="0">Standar</button>
              <button type="button" class="ll-hs-var-btn ${arunaHijabOn ? 'is-on' : ''}" data-hijab="1">Berhijab</button>
            </div>
          </div>`
            : ''
        }
        <label class="ll-hs-name-label" for="ll-hs-name">
          <span>Nama panggilan (maks. 18 huruf)</span>
          <input type="text" class="ll-hs-name-input" id="ll-hs-name" maxlength="18" value="${currentName.replace(/"/g, '&quot;')}" placeholder="Nama pemain">
        </label>
        <div class="ll-hs-err" id="ll-hs-err" aria-live="polite"></div>
        <div class="ll-hs-actions">
          <button type="button" class="ll-hs-back-btn" id="ll-hs-back">‹ Ganti tokoh</button>
          <button type="button" class="ll-hs-go-btn" id="ll-hs-go">Mulai karier sebagai Magang ▶</button>
        </div>
      </div>
    `;

    const quoteEl = detailEl.querySelector('#ll-hs-quote');
    const fullLine = `“${def.line}”`;
    if (rm) {
      quoteEl.textContent = fullLine;
    } else {
      let idx = 0;
      quoteEl.textContent = '';
      typeTimer = setInterval(() => {
        idx += 2;
        quoteEl.textContent = fullLine.slice(0, idx);
        if (idx >= fullLine.length) {
          clearTypewriter();
        }
      }, 22);
    }

    const nameInput = detailEl.querySelector('#ll-hs-name');
    const errEl = detailEl.querySelector('#ll-hs-err');
    nameInput.addEventListener('input', () => {
      customNames[selectedBase] = nameInput.value;
      if (errEl) errEl.textContent = '';
    });

    detailEl.querySelectorAll('[data-hijab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        arunaHijabOn = btn.dataset.hijab === '1';
        const nextActive = getActiveHeroId('aruna');
        setBackdropForHero(nextActive);
        prewarmHeroPortraits(nextActive);
        renderCards();
        renderDetailPanel();
      });
    });

    detailEl.querySelector('#ll-hs-back').addEventListener('click', () => {
      if (confirming) return;
      selectedBase = null;
      focusedId = null;
      setBackdropForHero(null);
      cardsEl.classList.remove('is-entered');
      renderCards();
      renderDetailPanel();
    });

    detailEl.querySelector('#ll-hs-go').addEventListener('click', confirmSelection);
  }

  function selectHero(baseId) {
    selectedBase = baseId;
    const activeId = getActiveHeroId(baseId);
    focusedId = activeId;
    setBackdropForHero(activeId);
    prewarmHeroPortraits(activeId);
    renderCards();
    renderDetailPanel();

    const selectedCard = cardsEl.querySelector(`.ll-hs-card[data-hero="${baseId}"]`);
    if (selectedCard && !rm) {
      selectedCard.classList.add('is-item-gleam');
    }
  }

  async function confirmSelection() {
    if (confirming || !selectedBase) return;
    const nameInput = detailEl.querySelector('#ll-hs-name');
    const errEl = detailEl.querySelector('#ll-hs-err');
    const trimmed = String(nameInput ? nameInput.value : customNames[selectedBase] || '').trim();
    if (!trimmed) {
      if (errEl) errEl.textContent = 'Isi nama dulu.';
      showEngineToast('Isi nama dulu');
      nameInput?.focus();
      return;
    }

    confirming = true;
    const activeId = getActiveHeroId(selectedBase);
    const def = getHeroDef(activeId);

    if (!rm) {
      confirmFxEl.innerHTML = `
        <svg class="ll-hs-confirm-svg" viewBox="0 0 1280 720" preserveAspectRatio="none">
          <defs>
            <linearGradient id="ll-hs-pathg" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stop-color="#e8c272" stop-opacity="0.2"/>
              <stop offset="0.55" stop-color="#ffe7a6"/>
              <stop offset="1" stop-color="#ffffff"/>
            </linearGradient>
          </defs>
          <path class="ll-hs-confirm-path" d="M 330 675 C 520 550, 740 460, 1080 285"
                fill="none" stroke="url(#ll-hs-pathg)" stroke-width="6" stroke-linecap="round"/>
        </svg>
        <div class="ll-hs-confirm-flash"></div>
      `;
      confirmFxEl.classList.add('is-active');
      await new Promise((r) => setTimeout(r, 780));
    }

    cleanup();
    completeEngineCreation(trimmed.slice(0, 18), def.look);
    window.LLHero?.refresh?.();
  }

  function cleanup() {
    if (disposed) return;
    disposed = true;
    clearTypewriter();
    window.removeEventListener('resize', updateScale);
    window.removeEventListener('orientationchange', updateScale);
    window.removeEventListener('keydown', onKeyDown);
    overlay.remove();
  }

  function onKeyDown(e) {
    if (e.key === 'Escape' && !confirming) {
      e.preventDefault();
      if (selectedBase) {
        selectedBase = null;
        focusedId = null;
        setBackdropForHero(null);
        renderCards();
        renderDetailPanel();
      } else {
        cleanup();
        if (typeof onCancelToStart === 'function') {
          onCancelToStart();
        } else if (window.LLIntro && typeof window.LLIntro.showStart === 'function') {
          window.LLIntro.showStart();
        }
      }
    }
  }

  window.addEventListener('keydown', onKeyDown);

  renderCards();
}
