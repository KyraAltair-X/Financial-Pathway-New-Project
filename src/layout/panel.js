import {
  classifyPanelMode,
  extractPageTitle,
  shouldUseTwoColOpts,
  shouldUseQuizGrid,
} from './classify.js';
import { ICONS, mdiSvg } from './icons.js';
import { getPageHeaderChips } from './hud.js';
import { resolvePageHeader } from '../ui/frame/menus.js';
import { icon as uiIcon } from '../ui/icons.js';

let pageHdrEl = null;
let scrimEl = null;
let activeMenuName = null;
let activeContext = null;
let quizDepth = 0;
let hooksInstalled = false;
let backTargetBtn = null;
let quizObserver = null;

function evalEngine(code) {
  try {
    return (0, eval)(code);
  } catch {
    return null;
  }
}

function stopQuizObserver() {
  if (quizObserver) {
    quizObserver.disconnect();
    quizObserver = null;
  }
}

function ensureChrome() {
  const app = document.getElementById('app');
  const panel = document.getElementById('panel');
  if (!app || !panel) return null;

  if (!scrimEl || !scrimEl.isConnected) {
    scrimEl = document.getElementById('ll-stage-scrim');
    if (!scrimEl) {
      scrimEl = document.createElement('div');
      scrimEl.id = 'll-stage-scrim';
      scrimEl.className = 'll-stage-scrim';
      app.insertBefore(scrimEl, panel);
    }
  }

  if (!pageHdrEl || !pageHdrEl.isConnected) {
    pageHdrEl = document.getElementById('ll-page-hdr');
    if (!pageHdrEl) {
      pageHdrEl = document.createElement('div');
      pageHdrEl.id = 'll-page-hdr';
      pageHdrEl.className = 'll-page-hdr hidden';
      pageHdrEl.innerHTML = `
        <div class="ll-page-hdr-left">
          <button type="button" class="ll-back-btn hidden" aria-label="Kembali">
            ${mdiSvg(ICONS.back, 'll-ico', 24)}
          </button>
          <span class="ll-page-ico hidden" aria-hidden="true"></span>
          <div class="ll-page-titles">
            <h2 class="ll-page-title"></h2>
            <span class="ll-page-sub"></span>
          </div>
        </div>
        <div class="ll-page-chips"></div>
      `;
      app.insertBefore(pageHdrEl, panel);

      const backBtn = pageHdrEl.querySelector('.ll-back-btn');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          if (backTargetBtn && backTargetBtn.isConnected) {
            backTargetBtn.click();
            return;
          }
          evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip(); if (typeof lobby === "function" && typeof S !== "undefined" && S) lobby();');
        });
      }
    }
  }

  return { app, panel, scrimEl, pageHdrEl };
}

function enforceBgSvgSlice() {
  const bg = document.getElementById('bg');
  if (!bg) return;
  const svgs = bg.querySelectorAll('svg');
  svgs.forEach((svg) => {
    const cur = svg.getAttribute('preserveAspectRatio');
    if (!cur || cur === 'xMidYMid meet') {
      svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    }
  });
}

function groupOptionButtons(panel, mode) {
  // Never clone or rebuild innerHTML; move exact DOM button nodes so onclick stays attached.
  const boxes = panel.querySelectorAll('.box');
  boxes.forEach((box) => {
    if (box.querySelector('.ll-opts-wrap')) return;
    const opts = Array.from(box.querySelectorAll('.opt')).filter(
      (el) => !el.closest('#fb, .verdict, .ll-quiz-verdict-sheet, .ll-opts-wrap')
    );
    if (opts.length < 2) return;

    const texts = opts.map((btn) => {
      const clone = btn.cloneNode(true);
      const b = clone.querySelector('b');
      if (b) b.remove();
      return (clone.textContent || '').trim();
    });

    let gridClass = '';
    if (mode === 'quiz' && shouldUseQuizGrid(texts)) {
      gridClass = 'll-quiz-grid';
    } else if (mode === 'sheet' && shouldUseTwoColOpts(texts)) {
      gridClass = 'll-opts-2col';
    }

    if (!gridClass && mode !== 'quiz') return;

    const origParent = opts[0].parentNode;
    const wrap = document.createElement('div');
    wrap.className = `ll-opts-wrap ${gridClass}`.trim();
    origParent.insertBefore(wrap, opts[0]);
    opts.forEach((btn) => wrap.appendChild(btn));

    // If options originally sat inside an empty plain wrapper div (as in runKonsultasi), lift .ll-opts-wrap into box
    if (origParent !== box && origParent.parentNode === box && origParent.children.length === 1) {
      box.insertBefore(wrap, origParent);
      origParent.remove();
    }
  });
}

function attachCollapsibleContext(ctxCard) {
  if (!ctxCard || ctxCard.dataset.llQuizCtxInit) return;
  ctxCard.dataset.llQuizCtxInit = '1';
  const textLen = (ctxCard.textContent || '').trim().length;
  if (textLen > 200) {
    const wrap = document.createElement('div');
    wrap.className = 'll-quiz-ctx-wrap';
    const defaultCollapsed = window.innerHeight <= 460 && textLen > 220;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'll-quiz-ctx-btn';
    const updateToggle = (collapsed) => {
      ctxCard.classList.toggle('ll-quiz-ctx-collapsed', collapsed);
      toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      toggle.innerHTML = `${mdiSvg(collapsed ? ICONS.down : ICONS.up, 'll-ico', 18)}<span>${
        collapsed ? 'Lihat ringkasan kasus' : 'Sembunyikan ringkasan kasus'
      }</span>`;
    };
    ctxCard.parentNode.insertBefore(wrap, ctxCard);
    wrap.appendChild(toggle);
    wrap.appendChild(ctxCard);
    updateToggle(defaultCollapsed);
    toggle.addEventListener('click', () => {
      const nextCollapsed = !ctxCard.classList.contains('ll-quiz-ctx-collapsed');
      updateToggle(nextCollapsed);
    });
  }
}

function attachQuizObserver(panel, box) {
  const bottomDock = box.querySelector('.ll-quiz-bottom-dock');
  const verdictSheet = box.querySelector('.ll-quiz-verdict-sheet');
  if (!bottomDock || !verdictSheet) return;

  const topCard = box.querySelector('.ll-quiz-top-card');
  const midSpacer = box.querySelector('.ll-quiz-stage-gap');
  const fbEl = box.querySelector('#fb');

  const syncVerdictSheet = () => {
    let hasVerdict = false;

    // Move any newly appended post-answer blocks (runKonsultasi, quizSteps) into verdictSheet
    Array.from(box.children).forEach((child) => {
      if (
        child === topCard ||
        child === midSpacer ||
        child === bottomDock ||
        child === verdictSheet
      ) {
        return;
      }
      verdictSheet.appendChild(child);
      hasVerdict = true;
    });

    if (fbEl && fbEl.children.length > 0) {
      hasVerdict = true;
    }

    if (verdictSheet.querySelector('.verdict, .item, #cl, #nx')) {
      hasVerdict = true;
    }

    if (hasVerdict) {
      // Pull any .rep50 injected into bottomDock during cutin delay so it stays visible in verdictSheet
      bottomDock.querySelectorAll('.rep50').forEach((repBtn) => {
        const navBtn = verdictSheet.querySelector('#cl, #nx');
        if (navBtn && navBtn.parentNode === verdictSheet) {
          verdictSheet.insertBefore(repBtn, navBtn);
        } else {
          verdictSheet.appendChild(repBtn);
        }
      });

      verdictSheet.classList.remove('hidden');
      panel.classList.add('ll-quiz-has-verdict');
      verdictSheet.scrollTop = 0;
    } else {
      verdictSheet.classList.add('hidden');
      panel.classList.remove('ll-quiz-has-verdict');
    }
  };

  syncVerdictSheet();

  quizObserver = new MutationObserver(() => {
    syncVerdictSheet();
  });
  quizObserver.observe(box, { childList: true, subtree: true });
}

function enhanceQuizBox(panel) {
  const box = panel.querySelector('.box');
  if (!box) return;

  if (box.dataset.llQuizEnhanced === '1') {
    attachQuizVerdictSafe(panel, box);
    return;
  }
  box.dataset.llQuizEnhanced = '1';

  const topCard = document.createElement('div');
  topCard.className = 'll-quiz-top-card';

  const midSpacer = document.createElement('div');
  midSpacer.className = 'll-quiz-stage-gap';
  midSpacer.setAttribute('aria-hidden', 'true');

  const bottomDock = document.createElement('div');
  bottomDock.className = 'll-quiz-bottom-dock';

  const verdictSheet = document.createElement('div');
  verdictSheet.className = 'll-quiz-verdict-sheet hidden';

  const optsWrap = box.querySelector('.ll-opts-wrap');
  const cxEl = box.querySelector('.cx');
  const hinEl = box.querySelector('#hin');
  const fbEl = box.querySelector('#fb');
  const goBtn = box.querySelector('#go');
  const navRow = box.querySelector('.row.sp');

  // Collect stat tags cleanly so #hin stays paired strictly with .cx on one row
  const statTags = Array.from(box.querySelectorAll('.tag'));

  const topNodes = [];
  const bottomRest = [];
  let passedOpts = false;

  Array.from(box.children).forEach((child) => {
    if (child === optsWrap) {
      passedOpts = true;
      return;
    }
    if (child === cxEl || child === hinEl || child === fbEl || child === goBtn || child === navRow) {
      passedOpts = true;
      return;
    }
    if ((hinEl && child.contains(hinEl)) || (cxEl && child.contains(cxEl))) {
      passedOpts = true;
      return;
    }
    if (!passedOpts) {
      topNodes.push(child);
    } else {
      bottomRest.push(child);
    }
  });

  topNodes.forEach((node) => topCard.appendChild(node));

  if (statTags.length) {
    const tagsBar = document.createElement('div');
    tagsBar.className = 'll-quiz-tags';
    statTags.forEach((tag) => tagsBar.appendChild(tag));
    topCard.appendChild(tagsBar);
  }

  const ctxCard =
    topCard.querySelector('.pt-card') ||
    topCard.querySelector('.ll-quiz-top-card > .mut:not(.clue)');
  attachCollapsibleContext(ctxCard);

  if (optsWrap) {
    bottomDock.appendChild(optsWrap);
  }

  if (cxEl || hinEl) {
    const toolsRow = document.createElement('div');
    toolsRow.className = 'll-quiz-tools-row';
    if (cxEl) toolsRow.appendChild(cxEl);
    if (hinEl) toolsRow.appendChild(hinEl);
    bottomDock.appendChild(toolsRow);
  }

  if (navRow) {
    navRow.classList.add('ll-quiz-actions');
    bottomDock.appendChild(navRow);
  } else if (goBtn) {
    const bar = document.createElement('div');
    bar.className = 'll-quiz-actions';
    bar.appendChild(goBtn);
    bottomDock.appendChild(bar);
  }

  bottomRest.forEach((node) => {
    if (node.classList?.contains('row') && !node.children.length) {
      node.remove();
    } else {
      bottomDock.appendChild(node);
    }
  });

  if (fbEl) {
    verdictSheet.appendChild(fbEl);
  }

  box.innerHTML = '';
  box.append(topCard, midSpacer, bottomDock, verdictSheet);

  attachQuizObserver(panel, box);
}

function attachQuizVerdictSafe(panel, box) {
  attachQuizObserver(panel, box);
}

function collectPanelMetrics(panel) {
  const isLobby = Boolean(
    panel.querySelector('#bWork, #bEve, #bSleep, .wk5, [data-m="inv"], .grid3')
  );
  const isOffice = Boolean(panel.querySelector('#bHome'));
  const isCreation = Boolean(panel.querySelector('#nm') && panel.querySelector('[data-g]'));
  const isTitle = Boolean(panel.querySelector('#bNew, #bCont'));
  const hasBk = Boolean(panel.querySelector('#bk'));
  const opts = Array.from(panel.querySelectorAll('.opt'));
  const hasLetteredOpts =
    opts.length >= 2 &&
    opts.every((b) => /^[A-E]\./i.test((b.querySelector('b')?.textContent || '').trim()));
  const hasCalcOrHint = Boolean(panel.querySelector('.cx, #hin'));

  const hasTaskQuizUi =
    !isLobby &&
    !isOffice &&
    !isCreation &&
    !isTitle &&
    !hasBk &&
    opts.length >= 2 &&
    (hasCalcOrHint || hasLetteredOpts);

  const hasQuizUi =
    quizDepth > 0 ||
    activeContext === 'quiz' ||
    Boolean(panel.querySelector('#tm') && panel.querySelector('.opt')) ||
    Boolean(panel.querySelector('#fb') && panel.querySelector('.opt'));

  return {
    isLobby,
    isOffice,
    isCreation,
    isTitle,
    hasQuizUi,
    hasTaskQuizUi,
    hasBt: Boolean(panel.querySelector('.bt, .bt-field')),
    hasNgb6: Boolean(panel.querySelector('.ngb6, .ng6')),
    hasLib: Boolean(panel.querySelector('#lib40, .lib60')),
    hasUu: Boolean(panel.querySelector('.uubox6, #uuq')),
    hasMk5: Boolean(panel.querySelector('.mk5')),
    hasBk603: Boolean(panel.querySelector('.bk603, #bks603')),
    hasItr6: Boolean(panel.querySelector('.itr6, #itr603')),
    hasSpark: Boolean(panel.querySelector('.spark')),
    boxCount: panel.querySelectorAll(':scope > .box').length || (panel.children.length ? 1 : 0),
    optCount: opts.length,
  };
}

function measureContentHeight(panel) {
  let total = 0;
  Array.from(panel.children).forEach((el) => {
    total += el.getBoundingClientRect().height;
  });
  return total;
}

export function refreshPanelLayout() {
  const refs = ensureChrome();
  if (!refs) return;
  const { app, panel, scrimEl: scrim, pageHdrEl: hdr } = refs;

  if (app.scrollTop || app.scrollLeft) {
    app.scrollTop = 0;
    app.scrollLeft = 0;
  }

  stopQuizObserver();
  enforceBgSvgSlice();

  const dlgActive = Boolean(evalEngine('typeof DLG !== "undefined" && DLG !== null'));
  const locked = panel.classList.contains('lock') || dlgActive;

  panel.classList.remove(
    'll-sheet',
    'll-page',
    'll-wide',
    'll-quiz',
    'll-quiz-has-verdict',
    'll-has-bk'
  );
  app.classList.remove('ll-mode-sheet', 'll-mode-page', 'll-mode-wide', 'll-mode-quiz');
  delete app.dataset.llScreen;
  delete app.dataset.llHudClear;
  backTargetBtn = null;

  if (locked || !panel.innerHTML.trim()) {
    hdr.classList.add('hidden');
    scrim.dataset.mode = dlgActive ? 'dialog' : 'none';
    return;
  }

  const metrics = collectPanelMetrics(panel);

  if (metrics.isLobby) {
    app.dataset.llScreen = 'lobby';
    app.dataset.llHudClear = '1';
    scrim.dataset.mode = 'none';
    hdr.classList.add('hidden');
    return;
  }

  if (metrics.isCreation) app.dataset.llScreen = 'creation';
  else if (metrics.isTitle) app.dataset.llScreen = 'title';
  else if (metrics.isOffice) app.dataset.llScreen = 'office';

  // Measure height unobtrusively when classifying potential bottom sheets
  const tempHeight = measureContentHeight(panel);
  const mode = classifyPanelMode({
    html: panel.innerHTML,
    textLength: (panel.textContent || '').trim().length,
    renderedHeight: tempHeight,
    viewportHeight: window.innerHeight,
    context: activeContext,
    menuName: activeMenuName,
    metrics,
  });

  panel.classList.add(`ll-${mode === 'wide' ? 'page' : mode}`);
  if (mode === 'wide') {
    panel.classList.add('ll-wide');
  }
  app.classList.add(`ll-mode-${mode}`);
  scrim.dataset.mode = mode;

  if (mode === 'quiz') {
    app.dataset.llHudClear = '1';
    groupOptionButtons(panel, 'quiz');
    enhanceQuizBox(panel);
    hdr.classList.add('hidden');
    return;
  }

  if (mode === 'sheet') {
    groupOptionButtons(panel, 'sheet');
    hdr.classList.add('hidden');
    return;
  }

  // Page / Wide modes
  const bkBtn = panel.querySelector('#bk');
  const hasBk = Boolean(bkBtn && /^Kembali/i.test((bkBtn.textContent || '').trim()));
  const showHeader =
    !metrics.isOffice &&
    !metrics.isCreation &&
    !metrics.isTitle &&
    (hasBk || Boolean(activeMenuName) || Boolean(activeContext && activeContext !== 'page'));

  if (!showHeader) {
    hdr.classList.add('hidden');
    if (metrics.isOffice || (!metrics.isCreation && !metrics.isTitle)) {
      app.dataset.llHudClear = '1';
    }
    return;
  }

  const firstH3 = panel.querySelector('.box > h3');
  const parsed = firstH3 ? extractPageTitle(firstH3.outerHTML) : { title: '', subtitle: '' };
  const titleEl = hdr.querySelector('.ll-page-title');
  const subEl = hdr.querySelector('.ll-page-sub');
  const backEl = hdr.querySelector('.ll-back-btn');
  const chipsEl = hdr.querySelector('.ll-page-chips');

  // AIS-U1: kepala halaman konsisten (judul menu, keterangan, ikon)
  const head = resolvePageHeader(activeMenuName, parsed);
  const icoEl = hdr.querySelector('.ll-page-ico');
  titleEl.textContent = head.title;
  subEl.textContent = head.sub || '';
  subEl.classList.toggle('hidden', !head.sub);
  if (icoEl) {
    icoEl.innerHTML = head.icon ? uiIcon(head.icon) : '';
    icoEl.classList.toggle('hidden', !head.icon);
  }
  hdr.dataset.uMenu = activeMenuName || '';
  hdr.classList.remove('u-hdr-enter');
  void hdr.offsetWidth;
  hdr.classList.add('u-hdr-enter');
  chipsEl.innerHTML = getPageHeaderChips();

  if (hasBk && bkBtn) {
    backTargetBtn = bkBtn;
    bkBtn.classList.add('ll-bk-proxied');
    panel.classList.add('ll-has-bk');
    backEl.classList.remove('hidden');
  } else if (activeMenuName) {
    backEl.classList.remove('hidden');
  } else {
    backEl.classList.add('hidden');
  }

  if (firstH3 && parsed.title && head.proxyH3 && !firstH3.querySelector('button, input, select')) {
    firstH3.classList.add('ll-h3-proxied');
  }

  hdr.classList.remove('hidden');
}

function scheduleLayoutRefresh() {
  queueMicrotask(refreshPanelLayout);
}

export function installPanelHooks() {
  ensureChrome();
  enforceBgSvgSlice();

  if (hooksInstalled) return;
  hooksInstalled = true;

  window.__llSchedulePanelLayout = scheduleLayoutRefresh;
  window.__llSetMenuCtx = (name) => {
    activeMenuName = name;
    activeContext = null;
    quizDepth = 0;
  };
  window.__llSetPanelCtx = (ctx) => {
    activeContext = ctx;
    if (ctx) activeMenuName = null;
    if (ctx !== 'quiz') quizDepth = 0;
  };
  window.__llQuizPush = () => {
    quizDepth += 1;
    activeContext = 'quiz';
  };
  window.__llQuizPop = () => {
    quizDepth = Math.max(0, quizDepth - 1);
    if (quizDepth === 0 && activeContext === 'quiz') {
      activeContext = null;
    }
  };

  try {
    (0, eval)(`
      (function(){
        if (typeof P === 'function' && !P.__llLayoutWrapped) {
          const _origPLayout = P;
          P = function(html, keep){
            const r = _origPLayout.apply(this, arguments);
            if (typeof window.__llSchedulePanelLayout === 'function') {
              window.__llSchedulePanelLayout();
            }
            return r;
          };
          P.__llLayoutWrapped = true;
        }

        if (typeof setBg === 'function' && !setBg.__llLayoutWrapped) {
          const _origSetBgLayout = setBg;
          setBg = function(){
            const r = _origSetBgLayout.apply(this, arguments);
            const bg = document.getElementById('bg');
            if (bg) {
              bg.querySelectorAll('svg').forEach(svg => {
                const cur = svg.getAttribute('preserveAspectRatio');
                if (!cur || cur === 'xMidYMid meet') {
                  svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
                }
              });
            }
            return r;
          };
          setBg.__llLayoutWrapped = true;
        }

        // Wrap top-level navigation / scene entry points to track semantic screen context
        ['lobby', 'office', 'creation', 'title', 'evening', 'indoor', 'outdoorMap'].forEach(fnName => {
          const fn = typeof window[fnName] === 'function' ? window[fnName] : eval('typeof ' + fnName + ' === "function" ? ' + fnName + ' : null');
          if (typeof fn === 'function' && !fn.__llCtxWrapped) {
            const wrapped = function(){
              if (typeof window.__llSetMenuCtx === 'function') window.__llSetMenuCtx(null);
              if (typeof window.__llSetPanelCtx === 'function') {
                window.__llSetPanelCtx(
                  fnName === 'evening' ? 'evening' :
                  fnName === 'indoor' ? 'indoor' :
                  fnName === 'outdoorMap' ? 'outdoor' : 'page'
                );
              }
              return fn.apply(this, arguments);
            };
            wrapped.__llCtxWrapped = true;
            eval(fnName + ' = wrapped;');
          }
        });

        ['battle', 'stageCourt', 'stageAPA', 'stageMAP', 'uuReader'].forEach(fnName => {
          const fn = eval('typeof ' + fnName + ' === "function" ? ' + fnName + ' : null');
          if (typeof fn === 'function' && !fn.__llCtxWrapped) {
            const wrapped = function(){
              if (typeof window.__llSetPanelCtx === 'function') window.__llSetPanelCtx(fnName);
              return fn.apply(this, arguments);
            };
            wrapped.__llCtxWrapped = true;
            eval(fnName + ' = wrapped;');
          }
        });

        // Wrap MENUS entries dynamically
        if (typeof MENUS === 'object' && MENUS) {
          Object.keys(MENUS).forEach(k => {
            const origMenu = MENUS[k];
            if (typeof origMenu === 'function' && !origMenu.__llMenuWrapped) {
              MENUS[k] = function(){
                if (typeof window.__llSetMenuCtx === 'function') window.__llSetMenuCtx(k);
                return origMenu.apply(this, arguments);
              };
              MENUS[k].__llMenuWrapped = true;
            }
          });
        }

        // Wrap quiz runners so quiz context is 100% deterministic until completion callback fires
        ['runQuiz', 'v3Quiz', 'quizSteps'].forEach(qName => {
          const origQ = eval('typeof ' + qName + ' === "function" ? ' + qName + ' : null');
          if (typeof origQ === 'function' && !origQ.__llQuizWrapped) {
            const wrappedQ = function(cfg, done){
              if (typeof window.__llQuizPush === 'function') window.__llQuizPush();
              let popped = false;
              const popOnce = () => {
                if (popped) return;
                popped = true;
                if (typeof window.__llQuizPop === 'function') window.__llQuizPop();
              };
              const wrappedDone = function(){
                popOnce();
                if (typeof done === 'function') return done.apply(this, arguments);
              };
              try {
                return origQ.call(this, cfg, wrappedDone);
              } catch (err) {
                popOnce();
                throw err;
              }
            };
            wrappedQ.__llQuizWrapped = true;
            eval(qName + ' = wrappedQ;');
          }
        });
      })();
    `);
  } catch {
    // Non-fatal
  }

  refreshPanelLayout();
}
