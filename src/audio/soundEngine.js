const MUTE_KEY = 'll_audio_muted';

const CHORDS = {
  title: [
    [293.66, 349.23, 440.0, 523.25], // Dm7
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [233.08, 293.66, 349.23, 440.0], // Bbmaj7
    [220.0, 261.63, 329.63, 392.0],  // Am7
  ],
  lobby: [
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [220.0, 261.63, 329.63, 440.0],  // Am9
    [174.61, 220.0, 261.63, 349.23], // Fmaj7
    [196.0, 246.94, 293.66, 392.0],  // G6
  ],
  tension: [
    [220.0, 261.63, 329.63, 415.3],  // Am(maj7)
    [196.0, 246.94, 293.66, 349.23], // G7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [164.81, 207.65, 246.94, 329.63], // E7
  ],
};

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = this.#readMuted();
    this.mood = 'lobby';
    this.step = 0;
    this.timer = null;
    this.unlocked = false;
  }

  #readMuted() {
    try {
      return localStorage.getItem(MUTE_KEY) === '1';
    } catch {
      return false;
    }
  }

  #ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.24;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock() {
    const ctx = this.#ensureContext();
    if (!ctx) return;
    this.unlocked = true;
    if (!this.timer && !this.muted) {
      this.#startLoop();
    }
  }

  isMuted() {
    return this.muted;
  }

  toggleMute() {
    this.muted = !this.muted;
    try {
      localStorage.setItem(MUTE_KEY, this.muted ? '1' : '0');
    } catch {
      // Ignore storage error
    }
    const ctx = this.#ensureContext();
    if (ctx && this.master) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.24, ctx.currentTime, 0.05);
    }
    if (!this.muted) {
      this.unlocked = true;
      this.#startLoop();
      this.playTone(587.33, 0.08, 'sine', 0.12);
    }
    window.dispatchEvent(new CustomEvent('ll-audio-state', { detail: { muted: this.muted } }));
    return this.muted;
  }

  setMood(nextMood) {
    if (CHORDS[nextMood] && this.mood !== nextMood) {
      this.mood = nextMood;
    }
  }

  playTone(freq, dur = 0.12, type = 'triangle', vol = 0.14, delay = 0) {
    if (this.muted) return;
    const ctx = this.#ensureContext();
    if (!ctx || !this.master) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.001, vol), now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  playClick() {
    this.playTone(740, 0.055, 'triangle', 0.08);
  }

  playSuccess() {
    this.playTone(523.25, 0.12, 'triangle', 0.13, 0);
    this.playTone(659.25, 0.14, 'triangle', 0.13, 0.07);
    this.playTone(783.99, 0.22, 'sine', 0.15, 0.14);
  }

  playWarn() {
    this.playTone(220, 0.16, 'sawtooth', 0.09, 0);
    this.playTone(185, 0.2, 'sawtooth', 0.09, 0.09);
  }

  #startLoop() {
    if (this.timer) return;
    this.timer = setInterval(() => {
      if (this.muted || !this.unlocked || document.hidden) return;
      const bank = CHORDS[this.mood] || CHORDS.lobby;
      const chordIdx = Math.floor(this.step / 4) % bank.length;
      const noteIdx = this.step % 4;
      const chord = bank[chordIdx];
      const freq = chord[noteIdx];

      if (noteIdx === 0) {
        // Warm root bass pulse
        this.playTone(chord[0] * 0.5, 0.9, 'sine', 0.11);
      }
      // Gentle arpeggio shimmer
      const shimmerGain = this.mood === 'tension' ? 0.065 : 0.045;
      this.playTone(freq, 0.42, 'sine', shimmerGain);
      this.step = (this.step + 1) % 64;
    }, this.mood === 'tension' ? 420 : 540);
  }
}

export const soundEngine = new SoundEngine();

if (typeof window !== 'undefined') {
  window.LLAudio = soundEngine;
}
