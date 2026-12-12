import { collectLiveGameContext } from './gameContext.js';
import './aiModal.css';

let backdropEl = null;
let activeTab = 'coach';
let isLoading = false;
let observerBound = false;

function buildStrategistModal() {
  if (backdropEl && backdropEl.isConnected) return backdropEl;

  backdropEl = document.createElement('div');
  backdropEl.id = 'll-ai-strategist';
  backdropEl.className = 'll-ai-backdrop hidden';
  backdropEl.setAttribute('role', 'dialog');
  backdropEl.setAttribute('aria-modal', 'true');
  backdropEl.setAttribute('aria-label', 'Penasihat Strategis AI');

  backdropEl.innerHTML = `
    <div class="ll-ai-card">
      <div class="ll-ai-head">
        <div class="ll-ai-title-wrap">
          <strong>Asisten Strategis & Buletin AI</strong>
          <span>Analisis kasus pajak/akuntansi real-time dan strategi karier pribadi</span>
        </div>
        <button type="button" class="ll-ai-close" aria-label="Tutup">&times;</button>
      </div>

      <div class="ll-ai-body">
        <div class="ll-ai-tabs is-two">
          <button type="button" class="ll-ai-tab is-active" data-strat-tab="coach">Analisis Kasus & Karier</button>
          <button type="button" class="ll-ai-tab" data-strat-tab="briefing">Buletin Pasar & Regulasi</button>
        </div>

        <div class="ll-ai-status-bar">
          <span class="ll-ai-strat-ctx" style="font-size:12px;color:#dce6ff"></span>
          <button type="button" class="ll-ai-btn is-gold" data-strat-run>Analisis Sekarang</button>
        </div>

        <form class="ll-ai-input-row" data-strat-form>
          <input type="text" class="ll-ai-input" data-strat-input placeholder="Opsional: ajukan fokus pertanyaan (mis. strategi ambil Brevet C vs CPA)…" maxlength="360">
          <button type="submit" class="ll-ai-btn">Tanya</button>
        </form>

        <div class="ll-ai-error hidden"></div>

        <div class="ll-ai-strat-out"></div>
      </div>
    </div>
  `;

  backdropEl.addEventListener('click', (e) => {
    if (e.target === backdropEl) closeStrategist();
  });

  backdropEl.querySelector('.ll-ai-close')?.addEventListener('click', () => closeStrategist());

  backdropEl.querySelectorAll('[data-strat-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.stratTab || 'coach';
      backdropEl.querySelectorAll('[data-strat-tab]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.stratTab === activeTab);
      });
      const form = backdropEl.querySelector('[data-strat-form]');
      if (form) form.classList.toggle('hidden', activeTab !== 'coach');
      runQuery();
    });
  });

  backdropEl.querySelector('[data-strat-run]')?.addEventListener('click', () => runQuery());
  backdropEl.querySelector('[data-strat-form]')?.addEventListener('submit', (e) => {
    e.preventDefault();
    runQuery();
  });

  document.body.appendChild(backdropEl);
  return backdropEl;
}

function setStratError(msg) {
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

function renderCoachOutput(data) {
  const out = backdropEl?.querySelector('.ll-ai-strat-out');
  if (!out) return;
  out.innerHTML = '';

  const mkSection = (title, bodyNode) => {
    const sec = document.createElement('div');
    sec.className = 'll-ai-section';
    const h = document.createElement('h4');
    h.textContent = title;
    sec.appendChild(h);
    sec.appendChild(bodyNode);
    out.appendChild(sec);
  };

  const p1 = document.createElement('p');
  p1.textContent = data?.ringkasan || '-';
  mkSection('Ringkasan Situasi', p1);

  const ul1 = document.createElement('ul');
  (Array.isArray(data?.dasarAturan) ? data.dasarAturan : []).forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    ul1.appendChild(li);
  });
  mkSection('Dasar Peraturan & Prinsip', ul1);

  const ul2 = document.createElement('ul');
  (Array.isArray(data?.langkahTaktis) ? data.langkahTaktis : []).forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    ul2.appendChild(li);
  });
  mkSection('Langkah Taktis Berikutnya', ul2);

  const p2 = document.createElement('p');
  p2.textContent = data?.peluangKarier || '-';
  mkSection('Rekomendasi Jangka Menengah', p2);
}

function renderBriefingOutput(data) {
  const out = backdropEl?.querySelector('.ll-ai-strat-out');
  if (!out) return;
  out.innerHTML = '';

  const headSec = document.createElement('div');
  headSec.className = 'll-ai-section';
  const h = document.createElement('h4');
  h.textContent = data?.edisi || 'Edisi Hari Ini';
  const p = document.createElement('p');
  p.textContent = data?.tipsHarian || '';
  headSec.appendChild(h);
  headSec.appendChild(p);
  out.appendChild(headSec);

  (Array.isArray(data?.berita) ? data.berita : []).forEach((item) => {
    const sec = document.createElement('div');
    sec.className = 'll-ai-section';
    const ih = document.createElement('h4');
    ih.textContent = `${item.sektor || 'Sektor'} — ${item.judul || ''}`;
    const ip = document.createElement('p');
    ip.textContent = item.dampak || '';
    sec.appendChild(ih);
    sec.appendChild(ip);
    out.appendChild(sec);
  });
}

async function runQuery() {
  if (isLoading || !backdropEl) return;
  const runBtn = backdropEl.querySelector('[data-strat-run]');
  const out = backdropEl.querySelector('.ll-ai-strat-out');
  const customInput = backdropEl.querySelector('[data-strat-input]');
  const extraPrompt = customInput?.value?.trim() || '';

  const ctx = collectLiveGameContext(extraPrompt);
  const ctxLabel = backdropEl.querySelector('.ll-ai-strat-ctx');
  if (ctxLabel) {
    ctxLabel.textContent = `${ctx.name} (Lv.${ctx.level}) · ${ctx.activeCase ? 'Kasus aktif terdeteksi' : ctx.rank}`;
  }

  isLoading = true;
  if (runBtn) runBtn.disabled = true;
  setStratError('');
  if (out) {
    out.innerHTML = `<div class="ll-ai-section"><p>Sedang menyusun analisis berbasis konteks permainan…</p></div>`;
  }

  try {
    const endpoint = activeTab === 'briefing' ? '/api/ai/briefing' : '/api/ai/coach';
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ context: ctx }),
    });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(payload?.error || `Permintaan gagal (${res.status}).`);
    }

    if (activeTab === 'briefing') {
      renderBriefingOutput(payload.briefing);
    } else {
      renderCoachOutput(payload.analysis);
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Gagal menghubungi layanan AI.';
    setStratError(msg);
    if (out) out.innerHTML = '';
  } finally {
    isLoading = false;
    if (runBtn) runBtn.disabled = false;
  }
}

export function openStrategist({ tab = 'coach' } = {}) {
  const host = buildStrategistModal();
  activeTab = tab;
  host.querySelectorAll('[data-strat-tab]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.stratTab === activeTab);
  });
  const form = host.querySelector('[data-strat-form]');
  if (form) form.classList.toggle('hidden', activeTab !== 'coach');
  host.classList.remove('hidden');
  runQuery();
}

export function closeStrategist() {
  if (backdropEl) {
    backdropEl.classList.add('hidden');
  }
}

export function isStrategistOpen() {
  return Boolean(backdropEl && !backdropEl.classList.contains('hidden'));
}

export function attachPanelAiAssistantHook() {
  if (observerBound) return;
  observerBound = true;

  const panel = document.getElementById('panel');
  if (!panel) return;

  const syncInlineBtn = () => {
    const hasInteractiveCase = Boolean(panel.querySelector('.opt, .stmt'));
    const existing = panel.querySelector('.ll-ai-inline-bar');
    if (!hasInteractiveCase) {
      existing?.remove();
      return;
    }
    if (existing) return;

    const bar = document.createElement('div');
    bar.className = 'll-ai-inline-bar';
    bar.innerHTML = `
      <button type="button" class="ll-ai-inline-btn" data-inline-coach>Konsultasi AI</button>
      <button type="button" class="ll-ai-inline-btn" data-inline-voice>Tanya Suara</button>
    `;
    bar.querySelector('[data-inline-coach]')?.addEventListener('click', () => {
      openStrategist({ tab: 'coach' });
    });
    bar.querySelector('[data-inline-voice]')?.addEventListener('click', () => {
      window.LLAI?.openVoiceMentor?.();
    });
    panel.prepend(bar);
  };

  const mo = new MutationObserver(syncInlineBtn);
  mo.observe(panel, { childList: true, subtree: true });
  syncInlineBtn();
}
