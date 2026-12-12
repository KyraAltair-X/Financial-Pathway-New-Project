import { collectLiveGameContext } from './gameContext.js';
import './aiModal.css';

const PERSONAS = [
  { id: 'aruna', title: 'Aruna', sub: 'Senior Partner' },
  { id: 'arky', title: 'Arky', sub: 'Strategist' },
  { id: 'hakim', title: 'Majelis', sub: 'Penguji Sidang' },
];

let backdropEl = null;
let selectedPersona = 'aruna';
let ws = null;
let micStream = null;
let captureCtx = null;
let captureSource = null;
let captureProcessor = null;
let playbackCtx = null;
let nextPlayTime = 0;
const activeSources = new Set();
let isConnected = false;
let isMuted = false;
let waveLevel = 0;
let waveRaf = 0;
let pendingUserBubble = null;
let pendingModelBubble = null;

function downsampleTo16k(float32, inputRate) {
  if (inputRate === 16000) return float32;
  const ratio = inputRate / 16000;
  const outLen = Math.max(1, Math.floor(float32.length / ratio));
  const out = new Float32Array(outLen);
  for (let i = 0; i < outLen; i += 1) {
    const pos = i * ratio;
    const idx = Math.floor(pos);
    const frac = pos - idx;
    const a = float32[idx] || 0;
    const b = float32[Math.min(float32.length - 1, idx + 1)] || a;
    out[i] = a + (b - a) * frac;
  }
  return out;
}

function float32ToBase64Pcm16(float32) {
  const buf = new ArrayBuffer(float32.length * 2);
  const view = new DataView(buf);
  let peak = 0;
  for (let i = 0; i < float32.length; i += 1) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    peak = Math.max(peak, Math.abs(s));
    view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  waveLevel = Math.max(waveLevel * 0.75, peak);
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

function playPcm24kChunk(base64Data) {
  if (!playbackCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    playbackCtx = new AudioCtx({ sampleRate: 24000 });
    nextPlayTime = playbackCtx.currentTime;
  }
  if (playbackCtx.state === 'suspended') {
    playbackCtx.resume().catch(() => {});
  }

  const bin = atob(base64Data);
  const len = bin.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    bytes[i] = bin.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer);
  const sampleCount = Math.floor(len / 2);
  if (sampleCount === 0) return;

  const audioBuffer = playbackCtx.createBuffer(1, sampleCount, 24000);
  const channel = audioBuffer.getChannelData(0);
  let peak = 0;
  for (let i = 0; i < sampleCount; i += 1) {
    const v = view.getInt16(i * 2, true) / 0x8000;
    channel[i] = v;
    peak = Math.max(peak, Math.abs(v));
  }
  waveLevel = Math.max(waveLevel, peak * 1.1);

  const src = playbackCtx.createBufferSource();
  src.buffer = audioBuffer;
  src.connect(playbackCtx.destination);
  const startAt = Math.max(playbackCtx.currentTime + 0.01, nextPlayTime);
  src.start(startAt);
  nextPlayTime = startAt + audioBuffer.duration;
  activeSources.add(src);
  src.onended = () => activeSources.delete(src);
}

function interruptPlayback() {
  for (const s of activeSources) {
    try {
      s.stop();
    } catch {
      // Ignore already stopped source
    }
  }
  activeSources.clear();
  if (playbackCtx) {
    nextPlayTime = playbackCtx.currentTime;
  }
}

function setError(msg) {
  const errEl = backdropEl?.querySelector('.ll-ai-error');
  if (!errEl) return;
  if (!msg) {
    errEl.classList.add('hidden');
    errEl.textContent = '';
  } else {
    errEl.textContent = msg;
    errEl.classList.remove('hidden');
  }
}

function setStatus(text) {
  const st = backdropEl?.querySelector('.ll-ai-live-status');
  if (st) st.textContent = text;
}

function appendMessage(role, text, { streaming = false } = {}) {
  const box = backdropEl?.querySelector('.ll-ai-transcript');
  if (!box || !text) return;

  if (streaming) {
    if (role === 'user' && pendingUserBubble) {
      pendingUserBubble.textContent += text;
      box.scrollTop = box.scrollHeight;
      return;
    }
    if (role === 'model' && pendingModelBubble) {
      pendingModelBubble.textContent += text;
      box.scrollTop = box.scrollHeight;
      return;
    }
  }

  const div = document.createElement('div');
  div.className = `ll-ai-msg is-${role}`;
  div.textContent = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;

  if (streaming && role === 'user') pendingUserBubble = div;
  if (streaming && role === 'model') pendingModelBubble = div;
}

function updateButtons() {
  const startBtn = backdropEl?.querySelector('[data-live-start]');
  const stopBtn = backdropEl?.querySelector('[data-live-stop]');
  const muteBtn = backdropEl?.querySelector('[data-live-mute]');
  const sendBtn = backdropEl?.querySelector('[data-live-send]');

  if (startBtn) startBtn.disabled = isConnected;
  if (stopBtn) stopBtn.disabled = !isConnected;
  if (muteBtn) {
    muteBtn.disabled = !isConnected;
    muteBtn.textContent = isMuted ? 'Nyalakan Mikrofon' : 'Bisukan Mikrofon';
  }
  if (sendBtn) sendBtn.disabled = !isConnected;
}

function startWaveformDraw() {
  if (waveRaf) return;
  const canvas = backdropEl?.querySelector('.ll-ai-wave');
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return;

  let phase = 0;
  const draw = () => {
    if (!backdropEl || backdropEl.classList.contains('hidden')) {
      waveRaf = 0;
      return;
    }
    phase += 0.14;
    waveLevel *= 0.88;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = isConnected ? '#6fb6ff' : 'rgba(159, 176, 221, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    const amp = isConnected ? 4 + waveLevel * 22 : 2;
    for (let x = 0; x <= w; x += 6) {
      const y = h / 2 + Math.sin(x * 0.04 + phase) * amp * Math.sin((x / w) * Math.PI);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    waveRaf = requestAnimationFrame(draw);
  };
  waveRaf = requestAnimationFrame(draw);
}

async function startMicCapture() {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error('Browser ini tidak mendukung akses mikrofon WebRTC.');
  }
  micStream = await navigator.mediaDevices.getUserMedia({
    audio: {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    },
  });

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  captureCtx = new AudioCtx({ sampleRate: 16000 });
  if (captureCtx.state === 'suspended') {
    await captureCtx.resume();
  }

  captureSource = captureCtx.createMediaStreamSource(micStream);
  captureProcessor = captureCtx.createScriptProcessor(2048, 1, 1);
  captureProcessor.onaudioprocess = (ev) => {
    if (!isConnected || isMuted || !ws || ws.readyState !== WebSocket.OPEN) return;
    const input = ev.inputBuffer.getChannelData(0);
    const pcm16k = downsampleTo16k(input, captureCtx.sampleRate);
    const b64 = float32ToBase64Pcm16(pcm16k);
    ws.send(JSON.stringify({ type: 'audio', data: b64 }));
  };

  captureSource.connect(captureProcessor);
  captureProcessor.connect(captureCtx.destination);
}

function stopMicCapture() {
  if (captureProcessor) {
    try {
      captureProcessor.disconnect();
    } catch {
      // Ignore disconnect error
    }
    captureProcessor = null;
  }
  if (captureSource) {
    try {
      captureSource.disconnect();
    } catch {
      // Ignore disconnect error
    }
    captureSource = null;
  }
  if (captureCtx) {
    captureCtx.close().catch(() => {});
    captureCtx = null;
  }
  if (micStream) {
    micStream.getTracks().forEach((t) => t.stop());
    micStream = null;
  }
}

export function stopVoiceSession() {
  isConnected = false;
  pendingUserBubble = null;
  pendingModelBubble = null;
  stopMicCapture();
  interruptPlayback();
  if (ws) {
    try {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'stop' }));
      }
      ws.close();
    } catch {
      // Ignore close error
    }
    ws = null;
  }
  setStatus('Terputus · Siap memulai sesi suara');
  updateButtons();
}

async function startVoiceSession(initialNote = '') {
  stopVoiceSession();
  setError('');
  setStatus('Menghubungkan ke Gemini Live & meminta izin mikrofon…');

  try {
    await startMicCapture();
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Akses mikrofon ditolak.';
    setError(`Mikrofon tidak tersedia (${msg}). Anda tetap dapat menutup pesan atau memeriksa izin browser.`);
    setStatus('Gagal mengakses mikrofon');
    return;
  }

  const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
  ws = new WebSocket(`${proto}//${location.host}/ws/live`);

  ws.onopen = () => {
    const ctx = collectLiveGameContext(initialNote);
    ws?.send(
      JSON.stringify({
        type: 'start',
        persona: selectedPersona,
        context: ctx,
      })
    );
  };

  ws.onmessage = (ev) => {
    let msg;
    try {
      msg = JSON.parse(ev.data);
    } catch {
      return;
    }

    if (msg.type === 'ready') {
      isConnected = true;
      updateButtons();
      setStatus(`Terhubung langsung · ${msg.label || 'Mentor AI'}`);
      appendMessage('sys', `Sesi suara aktif bersama ${msg.label}. Silakan berbicara.`);
      return;
    }

    if (msg.type === 'audio' && msg.data) {
      playPcm24kChunk(msg.data);
      return;
    }

    if (msg.type === 'input_transcript' && msg.text) {
      pendingModelBubble = null;
      appendMessage('user', msg.text, { streaming: true });
      return;
    }

    if (msg.type === 'output_transcript' && msg.text) {
      pendingUserBubble = null;
      appendMessage('model', msg.text, { streaming: true });
      return;
    }

    if (msg.type === 'turn_complete') {
      pendingUserBubble = null;
      pendingModelBubble = null;
      return;
    }

    if (msg.type === 'interrupted') {
      pendingModelBubble = null;
      interruptPlayback();
      return;
    }

    if (msg.type === 'error') {
      setError(msg.message || 'Terjadi gangguan pada koneksi suara Live.');
      stopVoiceSession();
      return;
    }

    if (msg.type === 'closed') {
      stopVoiceSession();
    }
  };

  ws.onerror = () => {
    setError('Gagal terhubung ke server WebSocket Gemini Live.');
    stopVoiceSession();
  };

  ws.onclose = () => {
    if (isConnected) {
      stopVoiceSession();
    }
  };
}

function buildModal() {
  if (backdropEl && backdropEl.isConnected) return backdropEl;

  backdropEl = document.createElement('div');
  backdropEl.id = 'll-ai-mentor';
  backdropEl.className = 'll-ai-backdrop hidden';
  backdropEl.setAttribute('role', 'dialog');
  backdropEl.setAttribute('aria-modal', 'true');
  backdropEl.setAttribute('aria-label', 'Mentor Suara Live AI');

  backdropEl.innerHTML = `
    <div class="ll-ai-card">
      <div class="ll-ai-head">
        <div class="ll-ai-title-wrap">
          <strong>Mentor Suara Live (Gemini Live)</strong>
          <span>Diskusi suara dua arah soal pajak, akuntansi, kepabeanan & strategi karier</span>
        </div>
        <button type="button" class="ll-ai-close" aria-label="Tutup">&times;</button>
      </div>

      <div class="ll-ai-body">
        <div class="ll-ai-tabs">
          ${PERSONAS.map(
            (p) => `
              <button type="button" class="ll-ai-tab ${p.id === selectedPersona ? 'is-active' : ''}" data-live-persona="${p.id}">
                ${p.title} · <small>${p.sub}</small>
              </button>
            `
          ).join('')}
        </div>

        <div class="ll-ai-status-bar">
          <span class="ll-ai-live-status">Siap memulai sesi suara</span>
          <span class="ll-ai-live-ctx" style="font-size:11.5px;color:#9fb0dd"></span>
        </div>

        <div class="ll-ai-error hidden"></div>

        <canvas class="ll-ai-wave" width="600" height="62"></canvas>

        <div class="ll-ai-transcript">
          <div class="ll-ai-msg is-sys">Pilih karakter mentor lalu tekan "Mulai Bicara" untuk membuka saluran suara langsung.</div>
        </div>

        <div class="ll-ai-controls">
          <button type="button" class="ll-ai-btn is-gold" data-live-start>Mulai Bicara</button>
          <button type="button" class="ll-ai-btn" data-live-mute disabled>Bisukan Mikrofon</button>
          <button type="button" class="ll-ai-btn is-danger" data-live-stop disabled>Akhiri Sesi</button>
        </div>

        <form class="ll-ai-input-row">
          <input type="text" class="ll-ai-input" placeholder="Atau ketik pertanyaan cepat selama sesi berlangsung…" maxlength="400">
          <button type="submit" class="ll-ai-btn" data-live-send disabled>Kirim</button>
        </form>
      </div>
    </div>
  `;

  backdropEl.addEventListener('click', (e) => {
    if (e.target === backdropEl) closeVoiceMentor();
  });

  backdropEl.querySelector('.ll-ai-close')?.addEventListener('click', () => closeVoiceMentor());

  backdropEl.querySelectorAll('[data-live-persona]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedPersona = btn.dataset.livePersona || 'aruna';
      backdropEl.querySelectorAll('[data-live-persona]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.livePersona === selectedPersona);
      });
      if (isConnected) {
        startVoiceSession();
      }
    });
  });

  backdropEl.querySelector('[data-live-start]')?.addEventListener('click', () => startVoiceSession());
  backdropEl.querySelector('[data-live-stop]')?.addEventListener('click', () => stopVoiceSession());
  backdropEl.querySelector('[data-live-mute]')?.addEventListener('click', () => {
    isMuted = !isMuted;
    updateButtons();
  });

  backdropEl.querySelector('.ll-ai-input-row')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = backdropEl.querySelector('.ll-ai-input');
    const txt = input?.value?.trim();
    if (!txt || !ws || ws.readyState !== WebSocket.OPEN || !isConnected) return;
    appendMessage('user', txt);
    ws.send(JSON.stringify({ type: 'text', text: txt }));
    input.value = '';
  });

  document.body.appendChild(backdropEl);
  return backdropEl;
}

export function openVoiceMentor({ initialNote = '' } = {}) {
  const host = buildModal();
  const ctx = collectLiveGameContext(initialNote);
  const ctxEl = host.querySelector('.ll-ai-live-ctx');
  if (ctxEl) {
    ctxEl.textContent = `${ctx.name} · Lv.${ctx.level}`;
  }
  setError('');
  host.classList.remove('hidden');
  updateButtons();
  startWaveformDraw();
}

export function closeVoiceMentor() {
  stopVoiceSession();
  if (backdropEl) {
    backdropEl.classList.add('hidden');
  }
}

export function isVoiceMentorOpen() {
  return Boolean(backdropEl && !backdropEl.classList.contains('hidden'));
}
