// AIS-U3 — Layar permainan inti: papan kerja, kuis & ujian, sidang, perundingan (versus),
// layar imbalan, dan cut-in sinematik. Semua lewat dekorasi DOM hasil mesin + CSS:
// soal, bobot, peluang, dan perhitungan tidak disentuh.
import './play.css';
import { icon } from '../icons.js';
import {
  mdiClockOutline,
  mdiCalendarAlert,
  mdiCalendarClock,
  mdiCashMultiple,
  mdiAccountTie,
  mdiStar,
  mdiStarOutline,
  mdiTrendingUp,
  mdiShieldStar,
  mdiSchool,
  mdiBookOpenPageVariant,
  mdiGavel,
  mdiHandshake,
} from '@mdi/js';
import { parseClock, gradeOf, parseScoreVerdict, numberTokens, renderTokens, parseTaskMeta, cutinTone, rewardKind, splitReward } from './playLogic.js';

let installed = false;

function evalEngine(code) {
  try {
    return (0, eval)(code);
  } catch {
    return null;
  }
}
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
function animLevel() {
  const b = document.body.classList;
  return b.contains('u-anim-mati') ? 'mati' : b.contains('u-anim-hemat') ? 'hemat' : 'penuh';
}
// classList.add selalu menulis ulang atribut (memicu MutationObserver) → hanya tambah bila belum ada
function addCls(el, ...names) {
  if (!el) return;
  for (const n of names) if (!el.classList.contains(n)) el.classList.add(n);
}
function mark(el, key) {
  if (!el || el.dataset[key]) return false;
  el.dataset[key] = '1';
  return true;
}

/* ================= 1. Papan kerja ================= */
const TYPE_ICON = { kepatuhan: mdiBookOpenPageVariant, konsultasi: mdiAccountTie, pendampingan: mdiHandshake, sengketa: mdiGavel };

function decorateTasks(root) {
  root.querySelectorAll('.task').forEach((card) => {
    if (!mark(card, 'uTask')) return;
    addCls(card, 'u-task');
    const src = card.querySelector(':scope > .mut');
    const meta = src ? parseTaskMeta(src.textContent) : null;
    if (!meta) return;
    if (meta.type) card.dataset.uType = meta.type;
    if (meta.urgent || card.classList.contains('late')) addCls(card, 'u-task--urgent');
    const chips = [];
    if (meta.typeLabel) chips.push(`<span class="u-tchip u-tchip--type">${icon(TYPE_ICON[meta.type] || mdiAccountTie)}${esc(meta.typeLabel)}</span>`);
    chips.push(`<span class="u-tchip">${icon(mdiAccountTie)}${esc(meta.client)}</span>`);
    if (meta.hours) chips.push(`<span class="u-tchip">${icon(mdiClockOutline)}${esc(meta.hours)}</span>`);
    if (meta.due) chips.push(`<span class="u-tchip u-tchip--due${meta.urgent ? ' is-urgent' : ''}">${icon(meta.urgent ? mdiCalendarAlert : mdiCalendarClock)}${esc(meta.due)}</span>`);
    if (meta.reward) chips.push(`<span class="u-tchip u-tchip--rew">${icon(mdiCashMultiple)}${esc(meta.reward.replace(/^(fee|bonus)\s*/i, (m) => m.charAt(0).toUpperCase() + m.slice(1)))}</span>`);
    for (const x of meta.extra) chips.push(`<span class="u-tchip">${esc(x)}</span>`);
    const row = document.createElement('div');
    row.className = 'u-tchips';
    row.innerHTML = chips.join('');
    addCls(src, 'u-task-src');
    src.insertAdjacentElement('afterend', row);
  });
  // papan: kotak berisi kartu tugas
  root.querySelectorAll('.box').forEach((box) => {
    if (!box.querySelector(':scope > .task') || !mark(box, 'uBoard')) return;
    addCls(box, 'u-board');
    const h = box.querySelector(':scope > h3');
    const hrs = h && [...h.querySelectorAll('span')].find((s) => /jam tersisa/.test(s.textContent));
    if (hrs) {
      const left = parseFloat(hrs.textContent.replace(',', '.')) || 0;
      const max = Number(evalEngine('typeof maxHours==="function"?maxHours():8')) || 8;
      const pct = Math.max(0, Math.min(100, (left / max) * 100));
      addCls(hrs, 'u-hours');
      hrs.innerHTML = `${icon(mdiClockOutline)}<b>${esc(left.toFixed(1))}</b><small>/ ${esc(max)} jam</small><i class="u-hours-bar"><i style="width:${pct.toFixed(0)}%"></i></i>`;
    }
  });
}

/* ================= 2. Kuis & ujian ================= */
const quizMax = new Map(); // judul kuis → detik awal
let lastBadAt = 0;

function quizTitle(h3) {
  const sp = h3 && h3.querySelector('span');
  return (sp ? sp.textContent : h3 ? h3.textContent : '').replace(/\s*·\s*\d+\/\d+\s*$/, '').trim();
}

function ringHtml(pct, label, cls = '') {
  const r = 16;
  const c = 2 * Math.PI * r;
  return (
    `<span class="u-ring ${cls}" style="--p:${pct.toFixed(3)}"><svg viewBox="0 0 40 40" aria-hidden="true">` +
    `<circle cx="20" cy="20" r="${r}" class="u-ring-bg"/><circle cx="20" cy="20" r="${r}" class="u-ring-fg" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${(c * (1 - pct)).toFixed(2)}"/>` +
    `</svg><b>${esc(label)}</b></span>`
  );
}

function syncTimer(tm) {
  const left = parseClock(tm.textContent);
  if (left == null) return;
  const box = tm.closest('.box');
  const title = quizTitle(box && box.querySelector('h3'));
  let max = quizMax.get(title);
  if (!max || left > max) {
    max = left;
    quizMax.set(title, max);
  }
  const pct = max ? left / max : 0;
  let ring = tm.parentElement && tm.parentElement.querySelector(':scope > .u-qtimer');
  if (!ring) {
    ring = document.createElement('span');
    ring.className = 'u-qtimer';
    tm.insertAdjacentElement('beforebegin', ring);
    addCls(tm, 'u-tm-src');
  }
  const mm = Math.floor(left / 60);
  const ss = String(left % 60).padStart(2, '0');
  const html = ringHtml(pct, `${mm}:${ss}`, pct < 0.2 ? 'is-urgent' : '');
  if (ring.__uLast === html) return; // jangan menulis ulang tanpa perubahan (cegah putaran observer)
  ring.__uLast = html;
  ring.innerHTML = html;
}

const tmObservers = new WeakSet();
function decorateQuiz(root) {
  root.querySelectorAll('.box').forEach((box) => {
    const opts = box.querySelectorAll(':scope > .opt, :scope .opt');
    if (opts.length < 2) return;
    if (mark(box, 'uQuiz')) addCls(box, 'u-qbox');
    // tombol pilihan: label A–D sebagai chip
    opts.forEach((o) => {
      if (o.dataset.uOpt) return;
      o.dataset.uOpt = '1';
      const b = o.querySelector(':scope > b:first-child');
      if (b && /^[A-G]\.$/.test(b.textContent.trim())) {
        addCls(b, 'u-key');
        b.textContent = b.textContent.trim().charAt(0);
      }
    });
    // teks soal
    const q = box.querySelector(':scope > b, :scope > p > b, .ll-quiz-top-card > b, .ll-quiz-top-card > p > b');
    addCls(q, 'u-qtext');
    // kemajuan "Judul · 2/10"
    const h3 = box.querySelector('h3'); // sesudah tata letak A1, judul ada di dalam kartu atas
    const m = h3 && /(\d+)\/(\d+)\s*$/.exec((h3.querySelector('span') || h3).textContent);
    if (m && !h3.querySelector('.u-qprog')) {
      const i = Number(m[1]);
      const n = Math.min(40, Number(m[2]));
      const seg = Array.from({ length: n }, (_, k) => `<i class="${k + 1 < i ? 'is-done' : k + 1 === i ? 'is-now' : ''}"></i>`).join('');
      // di DALAM judul: tata letak kuis A1 memindahkan anak baru kotak soal ke lembar putusan
      addCls(h3, 'u-qh3');
      h3.insertAdjacentHTML('beforeend', `<div class="u-qprog" style="--n:${n}" aria-hidden="true">${seg}</div>`);
    }
    // pengatur waktu melingkar
    const tm = box.querySelector('#tm');
    if (tm) {
      syncTimer(tm);
      if (!tmObservers.has(tm)) {
        tmObservers.add(tm);
        new MutationObserver(() => syncTimer(tm)).observe(tm, { childList: true, characterData: true, subtree: true });
      }
    }
    // umpan balik sesudah menjawab (quizSteps: tombol dinonaktifkan + .good/.bad)
    const answered = box.querySelector('.opt:disabled.good, .opt:disabled.bad');
    if (answered && mark(box, 'uFb')) {
      addCls(box, 'u-qbox--answered');
      const bad = box.querySelector('.opt:disabled.bad');
      if (bad) {
        addCls(bad, 'u-shake');
        if (animLevel() !== 'mati' && Date.now() - lastBadAt > 600 && navigator.vibrate) {
          try {
            navigator.vibrate(40);
          } catch {
            /* abaikan */
          }
        }
        lastBadAt = Date.now();
      } else {
        addCls(box.querySelector('.opt:disabled.good'), 'u-pop');
      }
    }
  });
  // penjelasan "📘 …" sesudah putusan soal → panel lipat (terbuka)
  root.querySelectorAll('.verdict + .mut, .verdict ~ .mut').forEach((mut) => {
    if (!/📘/.test(mut.textContent) || mut.closest('details') || !mark(mut, 'uExpl')) return;
    const d = document.createElement('details');
    d.className = 'u-expl';
    d.open = true;
    d.innerHTML = `<summary>${icon(mdiSchool)}Penjelasan</summary>`;
    mut.replaceWith(d);
    d.appendChild(mut);
  });
}

/* skor ujian di modal: cincin skor, grade, bintang */
function decorateScore(root) {
  root.querySelectorAll('.verdict').forEach((v) => {
    if (v.dataset.uScore) return;
    const sc = parseScoreVerdict(v.textContent);
    if (!sc) return;
    // hanya hasil ujian/kuis (bukan putusan sidang atau hasil tugas)
    v.dataset.uScore = '1';
    const { g, stars } = gradeOf(sc.pct);
    const pass = sc.pass != null ? sc.pass : sc.pct >= 60;
    const starHtml = [0, 1, 2].map((k) => `<span class="u-star${k < stars ? ' is-on' : ''}" style="--k:${k}">${icon(k < stars ? mdiStar : mdiStarOutline)}</span>`).join('');
    v.insertAdjacentHTML(
      'beforebegin',
      `<div class="u-score ${pass ? 'is-pass' : 'is-fail'}">${ringHtml(sc.pct / 100, String(sc.pct), 'u-ring--score')}<div class="u-score-g"><span class="u-grade u-grade--${g}">${g}</span><div class="u-stars">${starHtml}</div></div></div>`
    );
  });
}

/* ================= 3. Sidang ================= */
const meterLast = new Map();
function decorateCourt(root) {
  // majelis: chibi → avatar bundar (penanda data-u-who dari pembungkus chibi)
  root.querySelectorAll('.judges').forEach((j) => {
    addCls(j, 'u-judges');
    j.querySelectorAll('.sp').forEach((sp) => {
      if (sp.dataset.uAv) return;
      const svg = sp.querySelector('[data-u-who]');
      const who = svg && svg.getAttribute('data-u-who');
      if (!who || !window.LLStage) return;
      const look = evalEngine(`typeof lookOf==="function"?lookOf(${JSON.stringify(who)}):null`);
      if (!look) return;
      sp.dataset.uAv = '1';
      sp.innerHTML = window.LLStage.portraitHtml(look, 'neutral', { who });
    });
  });
  // bar keyakinan majelis: animasikan dari nilai sebelumnya
  root.querySelectorAll('.meter').forEach((m) => {
    if (m.dataset.uMeter) return;
    m.dataset.uMeter = '1';
    addCls(m, 'u-meter');
    const label = m.previousElementSibling && m.previousElementSibling.classList.contains('row') ? m.previousElementSibling : null;
    addCls(label, 'u-meter-label');
    const bar = m.querySelector('i');
    if (!bar) return;
    const key = label ? (label.querySelector('span') || label).textContent.trim() : 'meter';
    const now = parseFloat(bar.style.width) || 0;
    const prev = meterLast.get(key);
    meterLast.set(key, now);
    m.style.setProperty('--u-mp', String(Math.max(1, now)));
    if (prev != null && Math.abs(prev - now) > 0.5 && animLevel() !== 'mati') {
      bar.style.width = `${prev}%`;
      addCls(m, now > prev ? 'is-up' : 'is-down');
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          bar.style.width = `${now}%`;
        })
      );
    }
  });
  root.querySelectorAll('.pt-card').forEach((c) => addCls(c, 'u-ev'));
  root.querySelectorAll('.letter').forEach((c) => addCls(c, 'u-letter'));
}

/* ================= 4. Perundingan: strip versus ================= */
function decorateVersus(root) {
  root.querySelectorAll('.box').forEach((box) => {
    const board = box.querySelector(':scope > svg.ng6, svg.ng6');
    if (!board || !mark(box, 'uVs')) return;
    addCls(box, 'u-vsbox');
    const name = evalEngine('typeof S!=="undefined"&&S?S.name:""') || 'Kamu';
    const labels = [...board.querySelectorAll('text')].map((t) => t.textContent.trim()).filter((t) => t.length > 3);
    const first = String(name).split(' ')[0];
    const opp = labels.find((t) => !t.includes(first) && /DJP|Pejabat|KHT|Otoritas/i.test(t)) || labels.find((t) => !t.includes(first)) || 'Pihak lawan';
    const mine = labels.find((t) => t.includes(first)) || `${name}`;
    const h3 = box.querySelector(':scope > h3');
    const round = h3 ? h3.textContent.replace(/^\W+/, '').split('·').slice(1).join('·').trim() : '';
    const meLook = evalEngine('typeof lookOf==="function"&&typeof S!=="undefined"&&S?lookOf("me"):null');
    const meAv = meLook && window.LLStage ? window.LLStage.portraitHtml(meLook, 'neutral', { who: 'me' }) : '';
    const meter = box.querySelector('.meter i');
    const score = meter ? `${Math.round(parseFloat(meter.style.width) || 0)}%` : '';
    const strip = document.createElement('div');
    strip.className = 'u-vs';
    strip.innerHTML =
      `<div class="u-vs-side u-vs-me"><span class="u-vs-av">${meAv}</span><div><small>Kamu</small><b>${esc(mine)}</b></div></div>` +
      `<div class="u-vs-mid"><span class="u-vs-tag">VS</span>${round ? `<small>${esc(round)}</small>` : ''}${score ? `<b>${esc(score)}</b>` : ''}</div>` +
      `<div class="u-vs-side u-vs-opp"><div><small>Lawan runding</small><b>${esc(opp)}</b></div><span class="u-vs-av u-vs-av--opp">${icon(mdiShieldStar)}</span></div>`;
    // di dalam pembungkus papan (bukan anak baru kotak; lihat catatan kuis A1 di atas)
    const wrap = board.parentElement && board.parentElement !== box ? board.parentElement : null;
    if (wrap) wrap.insertBefore(strip, wrap.firstChild);
    else board.insertAdjacentElement('beforebegin', strip);
  });
}

/* ================= 5. Imbalan ================= */
const REW_ICON = { money: mdiCashMultiple, kpi: mdiTrendingUp, rep: mdiShieldStar, xp: mdiStar, skill: mdiSchool };

function countUp(el, finalText, delay) {
  const tokens = numberTokens(finalText);
  if (!tokens.some((t) => t.n != null) || animLevel() === 'mati') {
    el.textContent = finalText;
    return;
  }
  const dur = animLevel() === 'hemat' ? 450 : 900;
  el.textContent = renderTokens(tokens, 0);
  const t0 = performance.now() + delay;
  const step = (t) => {
    if (!el.isConnected) return;
    if (el.dataset.uDone) {
      el.textContent = finalText;
      return;
    }
    const p = Math.max(0, Math.min(1, (t - t0) / dur));
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = p >= 1 ? finalText : renderTokens(tokens, e);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function decorateRewards(root) {
  root.querySelectorAll('.grid2').forEach((grid) => {
    if (grid.dataset.uRew) return;
    const cells = [...grid.children].filter((c) => c.classList.contains('box'));
    if (cells.length < 3) return;
    const kinds = cells.map((c) => rewardKind(c.textContent));
    if (kinds.filter(Boolean).length < 3) return;
    grid.dataset.uRew = '1';
    addCls(grid, 'u-rew');
    const v = grid.closest('.box')?.querySelector('.verdict');
    const tier = v ? (v.classList.contains('v-best') ? 'gold' : v.classList.contains('v-ok') ? 'silver' : 'plain') : 'plain';
    grid.dataset.uTier = tier;
    cells.forEach((c, i) => {
      const kind = kinds[i] || 'skill';
      const { label, value, up } = splitReward(c.textContent);
      addCls(c, 'u-rew-card', `u-rew--${kind}`);
      c.removeAttribute('style');
      c.style.setProperty('--i', String(i));
      c.innerHTML =
        `<span class="u-rew-ic">${icon(REW_ICON[kind] || mdiStar)}</span>` +
        `<span class="u-rew-l">${esc(label)}</span><b class="u-rew-v"></b>` +
        (up ? `<span class="u-rew-up">LEVEL UP!</span>` : '');
      const vEl = c.querySelector('.u-rew-v');
      if (kind === 'skill') vEl.textContent = value;
      else countUp(vEl, value, 180 + i * 140);
    });
    // ketuk untuk melewati animasi
    grid.addEventListener(
      'click',
      () => {
        addCls(grid, 'u-rew--done');
        grid.querySelectorAll('.u-rew-v').forEach((x) => {
          x.dataset.uDone = '1';
        });
      },
      { once: true }
    );
  });
  // verdict hasil kerja sebagai cap besar
  root.querySelectorAll('.verdict').forEach((v) => addCls(v, 'u-verdict'));
}

/* ================= 6. Cut-in sinematik ================= */
function wrapCutin() {
  const inner = evalEngine('typeof cutin==="function"?cutin:null');
  if (!inner || inner.__u3) return;
  const wrapped = function (text) {
    const r = inner.apply(this, arguments);
    try {
      const fx = document.getElementById('fx');
      const host = document.getElementById('app');
      if (fx && fx.firstElementChild && host) {
        // Lapisan sendiri di atas panel kaca (di dalam #stage cut-in ikut terburamkan panel)
        fx.innerHTML = '';
        const tone = cutinTone(text);
        const words = String(text || '').trim();
        document.querySelectorAll('.u-cutfx').forEach((x) => x.remove());
        const layer = document.createElement('div');
        layer.className = 'u-cutfx';
        layer.innerHTML =
          `<div class="u-cut u-cut--${tone}" aria-hidden="true"><div class="u-cut-flash"></div>` +
          `<div class="u-cut-band"><i class="u-cut-lines"></i><span class="u-cut-text">${esc(words)}</span></div></div>`;
        host.appendChild(layer);
        setTimeout(() => layer.remove(), 1150);
      }
    } catch {
      /* biarkan versi mesin */
    }
    return r;
  };
  wrapped.__u3 = true;
  Object.keys(inner).forEach((k) => {
    wrapped[k] = inner[k];
  });
  window.__u3Cutin = wrapped;
  evalEngine('cutin = window.__u3Cutin;');
}

/* chibi(): tandai siapa pemiliknya supaya majelis/anggota bisa diganti avatar */
function wrapChibi() {
  const inner = evalEngine('typeof chibi==="function"?chibi:null');
  if (!inner || inner.__u3) return;
  const wrapped = function (look) {
    const html = inner.apply(this, arguments);
    try {
      const who = look && look.__llWho;
      if (who && who !== 'me' && typeof html === 'string' && /^\s*<svg/i.test(html)) {
        return html.replace(/<svg/i, `<svg data-u-who="${esc(who)}"`);
      }
      if (!who && look && typeof html === 'string' && /^\s*<svg/i.test(html)) {
        const w = evalEngine('typeof NPC!=="undefined"?NPC:null');
        if (w) {
          for (const k in w) {
            if (w[k] && w[k].look === look && k !== 'me') return html.replace(/<svg/i, `<svg data-u-who="${esc(k)}"`);
          }
        }
      }
    } catch {
      /* abaikan */
    }
    return html;
  };
  wrapped.__u3 = true;
  window.__u3Chibi = wrapped;
  evalEngine('chibi = window.__u3Chibi;');
}

/* ================= pasang ================= */
let raf = 0;
function decorateAll() {
  raf = 0;
  for (const id of ['panel', 'mbody']) {
    const root = document.getElementById(id);
    if (!root) continue;
    try {
      decorateTasks(root);
      decorateQuiz(root);
      decorateCourt(root);
      decorateVersus(root);
      decorateRewards(root);
      if (id === 'mbody') decorateScore(root);
    } catch (err) {
      console.warn('[LLPlay] dekorasi gagal:', err);
    }
  }
}
function schedule() {
  if (!raf) raf = requestAnimationFrame(decorateAll);
}

function install() {
  if (installed) return;
  installed = true;
  wrapCutin();
  wrapChibi();
  for (const id of ['panel', 'mbody']) {
    const el = document.getElementById(id);
    if (el) new MutationObserver(schedule).observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'disabled'] });
  }
  decorateAll();
}

export function bootPlay() {
  const go = () => setTimeout(install, 30); // sesudah panggung U2 terpasang
  if (window.__T) go();
  else window.addEventListener('ll-engine-ready', go, { once: true });
  const poll = setInterval(() => {
    if (window.__T) {
      clearInterval(poll);
      go();
    }
  }, 500);
  setTimeout(() => clearInterval(poll), 30000);
}
