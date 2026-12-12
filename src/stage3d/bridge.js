import { stage3dEngine } from './stage3dEngine.js';

const VEH_KEYS = [
  'sepeda',
  'motor',
  'vespa',
  'lcgc',
  'suv',
  'sedan',
  'lux',
  'sport',
  'heli',
  'lux',
  'lux',
];

let bridgeInstalled = false;
let currentModeHint = '';
let lastActorSpecs = [];
let lastSpeaker = '';

function readEngineState() {
  try {
    return (0, eval)(`
      (function(){
        const hasS = typeof S !== 'undefined' && S;
        const phase = typeof timeOfDay === 'function' ? timeOfDay() : (hasS && S.phase ? S.phase : 'pagi');
        const homeTier = hasS && typeof S.home === 'number' ? S.home : 0;
        const vehIdx = hasS && typeof S.vehicle === 'number' ? S.vehicle : -1;
        const homeIn = typeof HOME_IN !== 'undefined' ? Boolean(HOME_IN) : false;
        const curDom = typeof CUR_DOM !== 'undefined' ? String(CUR_DOM || '') : '';
        return { phase, homeTier, vehIdx, homeIn, curDom };
      })()
    `);
  } catch {
    return { phase: 'pagi', homeTier: 0, vehIdx: -1, homeIn: true, curDom: '' };
  }
}

function vehicleKeyFromIdx(idx) {
  if (typeof idx !== 'number' || idx < 0) return 'jalan';
  return VEH_KEYS[idx] || 'sedan';
}

function classifySceneKey(svgStr = '', state = {}) {
  const s = String(svgStr || '').toUpperCase();
  const vehVisible = Boolean(document.querySelector('#veh svg'));

  if (currentModeHint === 'court' || /PENGADILAN|MAHKAMAH|SIDANG|KEBERATAN|HAKIM/.test(s)) {
    return 'court';
  }
  if (currentModeHint === 'nego' || /PERUNDINGAN|\bAPA\b|\bMAP\b|NEGOSIASI|RIVAL/.test(s)) {
    return 'nego';
  }
  if (/SEMINAR|KELAS|UJIAN|KAMPUS|AKADEMI|MATERI HARI INI/.test(s)) {
    return 'school';
  }
  if (/KAFE|PANTRY|KOPI|MAKAN SIANG|CAFE/.test(s)) {
    return 'cafe';
  }
  if (vehVisible || currentModeHint === 'home_exterior') {
    return 'home_exterior';
  }
  if (
    currentModeHint === 'office' ||
    /KANTOR|FIRMA|\bKPP\b|PABEAN|CONSULTING|ADVISORY|HOLDING|MINISTRY|MINISTERIUM/.test(s)
  ) {
    return 'office';
  }
  if (state.homeIn) {
    return 'home_interior';
  }
  if (s.includes('PENTHOUSE') || s.includes('#F2DFB4') || s.includes('HOME')) {
    return 'home_exterior';
  }
  return 'home_interior';
}

function syncStageScene(svgStr = '') {
  const st = readEngineState();
  const sceneKey = classifySceneKey(svgStr, st);
  const vehKey = vehicleKeyFromIdx(st.vehIdx);
  const phase = st.phase === 'malam' ? 'malam' : st.phase === 'kerja' ? 'kerja' : 'pagi';
  stage3dEngine.setScene(sceneKey, {
    homeTier: st.homeTier,
    vehKey,
    phase,
  });
}

function installEngineHooks() {
  if (!stage3dEngine.ensureInitialized()) return;

  window.__llStage3D = {
    onBg(svg) {
      if (svg && !String(svg).toUpperCase().includes('HOME')) {
        // Clear stale exterior/room mode overrides when fresh background SVG arrives
        const hasVeh = Boolean(document.querySelector('#veh svg'));
        if (!hasVeh && currentModeHint === 'home_exterior') currentModeHint = '';
      }
      syncStageScene(svg);
    },
    onChars(list) {
      lastActorSpecs = Array.isArray(list) ? list : [];
      stage3dEngine.syncActors(lastActorSpecs, { activeSpeaker: lastSpeaker });
    },
    onVeh(show) {
      if (show) {
        currentModeHint = 'home_exterior';
      } else if (currentModeHint === 'home_exterior') {
        currentModeHint = 'home_interior';
      }
      syncStageScene('');
    },
    onHomeIn() {
      currentModeHint = 'home_interior';
      syncStageScene('');
      if (lastActorSpecs.length > 0 && !document.querySelector('#chars .char')) {
        lastActorSpecs = [];
        stage3dEngine.syncActors([]);
      }
    },
    onModeHint(mode) {
      currentModeHint = mode || '';
      syncStageScene('');
    },
    onSpeak(speakerId, pos) {
      lastSpeaker = speakerId || '';
      stage3dEngine.setSpeakerFocus(pos || '');
      if (lastActorSpecs.length > 0) {
        stage3dEngine.syncActors(lastActorSpecs, { activeSpeaker: lastSpeaker });
      }
    },
    onCutin(col) {
      stage3dEngine.spawnBurst(col || '#ffe3a3');
      stage3dEngine.triggerShake(0.32);
    },
    onShake(amp) {
      stage3dEngine.triggerShake(amp || 0.25);
    },
    onSfxLevel() {
      stage3dEngine.spawnBurst('#ffd76a');
    },
  };

  try {
    (0, eval)(`
      (function(){
        if (typeof setBg === 'function' && !setBg.__ll3dWrapped) {
          const _origSetBg = setBg;
          setBg = function(svg){
            const r = _origSetBg.apply(this, arguments);
            if (window.__llStage3D) window.__llStage3D.onBg(svg);
            return r;
          };
          setBg.__ll3dWrapped = true;
        }

        if (typeof setChars === 'function' && !setChars.__ll3dWrapped) {
          const _origSetChars = setChars;
          setChars = function(list){
            const r = _origSetChars.apply(this, arguments);
            if (window.__llStage3D) window.__llStage3D.onChars(list);
            return r;
          };
          setChars.__ll3dWrapped = true;
        }

        if (typeof setVeh === 'function' && !setVeh.__ll3dWrapped) {
          const _origSetVeh = setVeh;
          setVeh = function(show){
            const r = _origSetVeh.apply(this, arguments);
            if (window.__llStage3D) window.__llStage3D.onVeh(Boolean(show));
            return r;
          };
          setVeh.__ll3dWrapped = true;
        }

        if (typeof drawHomeIn === 'function' && !drawHomeIn.__ll3dWrapped) {
          const _origDrawHomeIn3d = drawHomeIn;
          drawHomeIn = function(){
            const r = _origDrawHomeIn3d.apply(this, arguments);
            if (window.__llStage3D) window.__llStage3D.onHomeIn();
            return r;
          };
          drawHomeIn.__ll3dWrapped = true;
        }

        if (typeof lobby === 'function' && !lobby.__ll3dWrapped) {
          const _origLobby3d = lobby;
          lobby = function(){
            if (window.__llStage3D) window.__llStage3D.onModeHint('home_interior');
            return _origLobby3d.apply(this, arguments);
          };
          lobby.__ll3dWrapped = true;
        }

        if (typeof office === 'function' && !office.__ll3dWrapped) {
          const _origOffice3d = office;
          office = function(){
            if (window.__llStage3D) window.__llStage3D.onModeHint('office');
            return _origOffice3d.apply(this, arguments);
          };
          office.__ll3dWrapped = true;
        }

        if (typeof stageCourt === 'function' && !stageCourt.__ll3dWrapped) {
          const _origStageCourt3d = stageCourt;
          stageCourt = function(){
            if (window.__llStage3D) window.__ll3d3Active = true;
            if (window.__llStage3D) window.__llStage3D.onModeHint('court');
            return _origStageCourt3d.apply(this, arguments);
          };
          stageCourt.__ll3dWrapped = true;
        }

        if (typeof stageAPA === 'function' && !stageAPA.__ll3dWrapped) {
          const _origStageApa3d = stageAPA;
          stageAPA = function(){
            if (window.__llStage3D) window.__llStage3D.onModeHint('nego');
            return _origStageApa3d.apply(this, arguments);
          };
          stageAPA.__ll3dWrapped = true;
        }

        if (typeof stageMAP === 'function' && !stageMAP.__ll3dWrapped) {
          const _origStageMap3d = stageMAP;
          stageMAP = function(){
            if (window.__llStage3D) window.__llStage3D.onModeHint('nego');
            return _origStageMap3d.apply(this, arguments);
          };
          stageMAP.__ll3dWrapped = true;
        }

        if (typeof cutin === 'function' && !cutin.__ll3dWrapped) {
          const _origCutin3d = cutin;
          cutin = function(text, col){
            if (window.__llStage3D) window.__llStage3D.onCutin(col);
            return _origCutin3d.apply(this, arguments);
          };
          cutin.__ll3dWrapped = true;
        }

        if (typeof shake === 'function' && !shake.__ll3dWrapped) {
          const _origShake3d = shake;
          shake = function(){
            if (window.__llStage3D) window.__llStage3D.onShake(0.3);
            return _origShake3d.apply(this, arguments);
          };
          shake.__ll3dWrapped = true;
        }

        if (typeof say === 'function' && !say.__ll3dWrapped) {
          const _origSay3d = say;
          say = function(lines, done){
            const list = Array.isArray(lines) ? lines.filter(Boolean) : [];
            if (list.length && window.__llStage3D) {
              const first = list[0];
              window.__llStage3D.onSpeak(first.w || '', first.pos || '');
            }
            const wrappedDone = function(){
              if (window.__llStage3D) window.__llStage3D.onSpeak('', '');
              if (typeof done === 'function') return done.apply(this, arguments);
            };
            return _origSay3d.call(this, lines, wrappedDone);
          };
          say.__ll3dWrapped = true;
        }

        if (typeof SFX === 'object' && SFX && typeof SFX.lv === 'function' && !SFX.lv.__ll3dWrapped) {
          const _origSfxLv = SFX.lv;
          SFX.lv = function(){
            if (window.__llStage3D) window.__llStage3D.onSfxLevel();
            return _origSfxLv.apply(this, arguments);
          };
          SFX.lv.__ll3dWrapped = true;
        }
      })();
    `);
  } catch {
    // Non-fatal
  }

  // Sync phone zoom & dialog speaker focus from DOM attributes
  const appEl = document.getElementById('app');
  if (appEl) {
    const appObs = new MutationObserver(() => {
      const phoneOpen =
        appEl.classList.contains('is-phone-open') ||
        appEl.classList.contains('is-phone-bg-active');
      stage3dEngine.setPhoneZoom(phoneOpen);

      if (!appEl.classList.contains('is-dialog')) {
        stage3dEngine.setSpeakerFocus('');
        if (appEl.dataset.llScreen === 'lobby' && !document.querySelector('#chars .char')) {
          lastActorSpecs = [];
          stage3dEngine.syncActors([]);
        }
      }
    });
    appObs.observe(appEl, { attributes: true, attributeFilter: ['class', 'data-ll-screen'] });
  }

  // Track active character DOM dimming/speaking when dialog lines advance
  const charsEl = document.getElementById('chars');
  if (charsEl) {
    const charsObs = new MutationObserver(() => {
      const activeChar = charsEl.querySelector('.char:not(.dim)');
      if (activeChar) {
        const w = activeChar.getAttribute('data-w') || '';
        const pos = activeChar.classList.contains('left')
          ? 'left'
          : activeChar.classList.contains('right')
            ? 'right'
            : 'center';
        stage3dEngine.setSpeakerFocus(pos);
        if (lastActorSpecs.length > 0 && w !== lastSpeaker) {
          lastSpeaker = w;
          stage3dEngine.syncActors(lastActorSpecs, { activeSpeaker: lastSpeaker });
        }
      }
    });
    charsObs.observe(charsEl, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  }

  // Initial sync if game already started
  syncStageScene(document.getElementById('bg')?.innerHTML || '');
}

export function installStage3DBridge() {
  if (bridgeInstalled) return;
  bridgeInstalled = true;

  if (window.__T) {
    installEngineHooks();
  } else {
    window.addEventListener('ll-engine-ready', () => installEngineHooks(), { once: true });
  }
}
