import { openDistrict3D, closeDistrict3D, isDistrict3DOpen } from '../world3d/districtScene.js';
import { openVoiceMentor, closeVoiceMentor, isVoiceMentorOpen } from '../ai/voiceMentor.js';
import {
  openStrategist,
  closeStrategist,
  isStrategistOpen,
  attachPanelAiAssistantHook,
} from '../ai/strategist.js';
import { soundEngine } from '../audio/soundEngine.js';
import { installStage3DBridge } from '../stage3d/bridge.js';
import { stage3dEngine } from '../stage3d/stage3dEngine.js';
import './polish.css';

if (typeof window !== 'undefined') {
  window.LLAI = {
    openDistrict3D,
    closeDistrict3D,
    openVoiceMentor,
    closeVoiceMentor,
    openStrategist,
    closeStrategist,
    stage3d: stage3dEngine,
  };
}

function makeButton(cls, label, shortText, title, onClick) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = cls;
  btn.title = title;
  btn.innerHTML = `<b>${shortText}</b><span class="ll-up-lbl">${label}</span>`;
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    soundEngine.unlock();
    soundEngine.playClick();
    onClick();
  });
  return btn;
}

function injectHudUpgrades() {
  const actions = document.querySelector('#ll-hud .ll-hud-actions');
  if (!actions || actions.querySelector('[data-ll-up="1"]')) return;

  const holder = document.createElement('div');
  holder.dataset.llUp = '1';
  holder.style.display = 'inline-flex';
  holder.style.alignItems = 'center';
  holder.style.gap = '6px';

  const btn3d = makeButton(
    'll-hud-upgrade-btn',
    'Distrik 3D',
    '3D',
    'Jelajahi Distrik Finansial 3D (Tombol 3)',
    () => openDistrict3D()
  );

  const btnAi = makeButton(
    'll-hud-upgrade-btn',
    'Strategis AI',
    'AI',
    'Konsultasi Strategis & Buletin AI (Tombol G)',
    () => openStrategist({ tab: 'coach' })
  );

  const btnVoice = makeButton(
    'll-hud-upgrade-btn is-voice',
    'Mentor Suara',
    'Mic',
    'Bicara Langsung dengan Mentor AI (Tombol V)',
    () => openVoiceMentor()
  );

  const btnAudio = makeButton(
    `ll-hud-upgrade-btn ${soundEngine.isMuted() ? 'is-muted' : ''}`,
    soundEngine.isMuted() ? 'Bisu' : 'Musik',
    soundEngine.isMuted() ? 'Off' : 'On',
    'Nyalakan / Bisukan Musik & Efek Suara (Tombol M)',
    () => {
      const muted = soundEngine.toggleMute();
      syncAudioButton(btnAudio, muted);
    }
  );
  btnAudio.dataset.llAudioBtn = '1';

  holder.append(btn3d, btnAi, btnVoice, btnAudio);
  actions.prepend(holder);
}

function syncAudioButton(btn, muted) {
  if (!btn) return;
  btn.classList.toggle('is-muted', muted);
  const b = btn.querySelector('b');
  const s = btn.querySelector('.ll-up-lbl');
  if (b) b.textContent = muted ? 'Off' : 'On';
  if (s) s.textContent = muted ? 'Bisu' : 'Musik';
}

function injectPhoneTiles() {
  const grid = document.getElementById('ll-phone-grid');
  if (!grid || grid.querySelector('[data-ll-phone-up="1"]')) return;

  const makeTile = (tone, glyph, label, fn) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hub ll-app-tile';
    btn.dataset.llPhoneUp = '1';
    btn.innerHTML = `
      <span class="ll-app-squircle ll-tone-${tone}">
        <span style="font-size:15px;font-weight:800;letter-spacing:0.04em">${glyph}</span>
      </span>
      <span class="ll-app-lbl"></span>
    `;
    btn.querySelector('.ll-app-lbl').textContent = label;
    btn.addEventListener('click', () => {
      soundEngine.unlock();
      soundEngine.playClick();
      window.LLLayout?.closePhone?.({ immediate: true });
      fn();
    });
    return btn;
  };

  grid.prepend(
    makeTile('gold', '3D', 'Distrik 3D', () => openDistrict3D()),
    makeTile('cyan', 'MIC', 'Mentor Live', () => openVoiceMentor()),
    makeTile('violet', 'AI', 'Strategis AI', () => openStrategist({ tab: 'coach' }))
  );
}

function injectStartRailUpgrades() {
  const rail = document.querySelector('#ll-f4 .ll-rail');
  if (!rail || rail.querySelector('[data-ll-start-up="1"]')) return;

  const mkRailBtn = (glyph, label, fn) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'll-rail-btn is-upgrade';
    b.dataset.llStartUp = '1';
    b.innerHTML = `
      <span style="font-size:16px;font-weight:800;color:#ffe3a3;line-height:34px">${glyph}</span>
      <span>${label}</span>
    `;
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      soundEngine.unlock();
      soundEngine.playClick();
      fn();
    });
    return b;
  };

  rail.prepend(
    mkRailBtn('3D', 'Distrik 3D', () => openDistrict3D()),
    mkRailBtn('AI', 'Mentor Live', () => openVoiceMentor())
  );
}

function syncSoundMood() {
  if (document.getElementById('ll-intro')) {
    soundEngine.setMood('title');
    return;
  }
  const panel = document.getElementById('panel');
  if (panel && panel.querySelector('.opt, .stmt')) {
    soundEngine.setMood('tension');
    return;
  }
  soundEngine.setMood('lobby');
}

function bindGlobalShortcuts() {
  document.addEventListener('pointerdown', () => soundEngine.unlock(), { once: true, passive: true });

  document.addEventListener('keydown', (e) => {
    soundEngine.unlock();
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    // Close overlays cleanly with Escape
    if (e.key === 'Escape') {
      if (isVoiceMentorOpen()) {
        e.preventDefault();
        closeVoiceMentor();
        return;
      }
      if (isStrategistOpen()) {
        e.preventDefault();
        closeStrategist();
        return;
      }
    }

    // 3D District keeps its own WASD + H + Esc bindings
    if (isDistrict3DOpen()) return;
    if (isVoiceMentorOpen() || isStrategistOpen()) return;

    const k = e.key.toLowerCase();
    const optMap = { '1': 0, '2': 1, '3': 2, '4': 3 };
    if (
      Object.prototype.hasOwnProperty.call(optMap, k) &&
      !e.shiftKey &&
      !e.ctrlKey &&
      !e.metaKey &&
      !document.getElementById('ll-intro') &&
      !document.getElementById('ll-hero-select')
    ) {
      const panel = document.getElementById('panel');
      const opts = panel ? Array.from(panel.querySelectorAll('.opt:not(.elim)')) : [];
      const target = opts[optMap[k]];
      if (target) {
        e.preventDefault();
        soundEngine.playClick();
        target.click();
        return;
      }
    }

    if (k === '3') {
      e.preventDefault();
      openDistrict3D();
      return;
    }
    if (k === 'v') {
      e.preventDefault();
      openVoiceMentor();
      return;
    }
    if (k === 'g') {
      e.preventDefault();
      openStrategist({ tab: 'coach' });
      return;
    }
    if (k === 'm') {
      e.preventDefault();
      const muted = soundEngine.toggleMute();
      document.querySelectorAll('[data-ll-audio-btn]').forEach((b) => syncAudioButton(b, muted));
      return;
    }

    if (document.getElementById('ll-intro') || document.getElementById('ll-hero-select')) return;

    // Advance active dialog with Space or Enter when modal closed
    const modalOpen = Boolean(
      document.getElementById('modal') && !document.getElementById('modal').classList.contains('hidden')
    );
    if (!modalOpen && (e.key === ' ' || e.key === 'Enter')) {
      const dlg = document.getElementById('dlg');
      if (dlg && !dlg.classList.contains('hidden')) {
        e.preventDefault();
        soundEngine.playClick();
        dlg.click();
      }
    }
  });
}

function initGameShellPolish() {
  installStage3DBridge();
  injectHudUpgrades();
  injectPhoneTiles();
  injectStartRailUpgrades();
  attachPanelAiAssistantHook();
  syncSoundMood();
  bindGlobalShortcuts();

  const rootObserver = new MutationObserver(() => {
    injectHudUpgrades();
    injectPhoneTiles();
    injectStartRailUpgrades();
    syncSoundMood();
  });

  rootObserver.observe(document.body, { childList: true, subtree: true });
  window.addEventListener('ll-start-mounted', injectStartRailUpgrades);
  window.addEventListener('ll-audio-state', (ev) => {
    const muted = Boolean(ev.detail?.muted);
    document.querySelectorAll('[data-ll-audio-btn]').forEach((b) => syncAudioButton(b, muted));
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initGameShellPolish, { once: true });
} else {
  initGameShellPolish();
}
