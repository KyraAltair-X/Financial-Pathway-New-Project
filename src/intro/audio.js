let ctx = null;
let unlocked = false;
let activeNodes = [];
let titleMusicStarted = false;

function trackNode(node) {
  activeNodes.push(node);
  return node;
}

export function isAudioUnlocked() {
  return unlocked && !!ctx && ctx.state === 'running';
}

export function unlockAudio() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    unlocked = true;
    return true;
  } catch {
    return false;
  }
}

export function stopIntroAudio() {
  for (const node of activeNodes) {
    try {
      if (typeof node.stop === 'function') node.stop();
      if (typeof node.disconnect === 'function') node.disconnect();
    } catch {
      // Ignore already-stopped nodes
    }
  }
  activeNodes = [];
}

export function playStudioChime() {
  if (!unlocked || !ctx) return;
  try {
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = trackNode(ctx.createOscillator());
      const gain = trackNode(ctx.createGain());
      const t = now + idx * 0.06;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.055 - idx * 0.008, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.95);
    });
  } catch {
    // Ignore audio errors
  }
}

export function playLogoBoom() {
  if (!unlocked || !ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = trackNode(ctx.createOscillator());
    const gain = trackNode(ctx.createGain());
    osc.type = 'sine';
    osc.frequency.setValueAtTime(92, now);
    osc.frequency.exponentialRampToValueAtTime(36, now + 0.38);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.44);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.46);
  } catch {
    // Ignore audio errors
  }
}

export function playLogoImpact() {
  if (!unlocked || !ctx) return;
  try {
    const now = ctx.currentTime;

    // Low warm whoom
    const sub = trackNode(ctx.createOscillator());
    const subGain = trackNode(ctx.createGain());
    sub.type = 'triangle';
    sub.frequency.setValueAtTime(110, now);
    sub.frequency.exponentialRampToValueAtTime(48, now + 0.55);
    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.linearRampToValueAtTime(0.14, now + 0.05);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
    sub.connect(subGain);
    subGain.connect(ctx.destination);
    sub.start(now);
    sub.stop(now + 0.72);

    // Bell ding (denting lonceng)
    [880, 1318.5, 1760].forEach((freq, idx) => {
      const bell = trackNode(ctx.createOscillator());
      const bellGain = trackNode(ctx.createGain());
      const t = now + 0.04 + idx * 0.035;
      bell.type = 'sine';
      bell.frequency.setValueAtTime(freq, t);
      bellGain.gain.setValueAtTime(0.0001, t);
      bellGain.gain.linearRampToValueAtTime(0.06 / (idx + 1), t + 0.015);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
      bell.connect(bellGain);
      bellGain.connect(ctx.destination);
      bell.start(t);
      bell.stop(t + 1.15);
    });
  } catch {
    // Ignore audio errors
  }
}

export function playSwish() {
  if (!unlocked || !ctx) return;
  try {
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.28);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const src = trackNode(ctx.createBufferSource());
    src.buffer = buffer;

    const filter = trackNode(ctx.createBiquadFilter());
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(2200, now + 0.22);
    filter.Q.value = 1.6;

    const gain = trackNode(ctx.createGain());
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.28);
  } catch {
    // Ignore audio errors
  }
}

export function startTitleMusic() {
  if (!unlocked || titleMusicStarted) return;
  const T = window.__T;
  if (!T || typeof T.setMusic !== 'function') return;
  stopIntroAudio();
  titleMusicStarted = true;
  try {
    T.setMusic('title');
  } catch {
    // Ignore music errors
  }
}

export function resetTitleMusicFlag() {
  titleMusicStarted = false;
}
