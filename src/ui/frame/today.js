// AIS-U1 — Kartu "Hari ini" di lobby: jadwal, tugas, kabar Rival. Dipanggil src/layout/lobby.js.
import { icon } from '../icons.js';
import { getRivalProfile, computeNextClashLabel } from '../../rival/state.js';
import { scheduleLine, studyLine, tasksLine, rivalLine } from './todayLogic.js';

function evalEngine(code) {
  try {
    return (0, eval)(code);
  } catch {
    return null;
  }
}

function readToday() {
  return evalEngine(`(function(){
    if (typeof S === 'undefined' || !S) return null;
    const open = (S.tasks || []).filter(t => t && !t.done);
    const due = open.length ? Math.min.apply(null, open.map(t => Number(t.due) || 0)) : null;
    let workplace = '';
    if (S.track === 'emp') workplace = typeof empCo === 'function' ? (empCo() || 'Kantor') : 'Kantor';
    else { const e = typeof entCur === 'function' ? entCur() : null; workplace = e ? e.name : (S.brand || 'praktik mandiri'); }
    const st = S.study ? { n: (typeof CERT_NAME !== 'undefined' && CERT_NAME[S.study.id]) || '', i: S.study.i || 0, tot: typeof studyN === 'function' ? studyN() : null, exam: !!S.study.exam } : null;
    return {
      day: S.day || 0, phase: S.phase || 'pagi', workplace,
      hoursTxt: Number(S.hours || 0).toFixed(1).replace('.', ',') + ' jam', eve: S.eve || 0,
      tasks: open.length, due, study: st,
    };
  })()`);
}

function readRival() {
  const S = evalEngine('typeof S !== "undefined" ? S : null');
  const r = S?.rival;
  if (!r) return null;
  const prof = getRivalProfile(r.id);
  let next = '';
  try {
    next = computeNextClashLabel(S, r);
  } catch {
    next = '';
  }
  return { name: prof?.name || 'Rival', msg: Array.isArray(r.msgs) && r.msgs[0] ? r.msgs[0].text : '', next, unread: !!r.flags?.unread };
}

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Pasang/perbarui kartu di #ll-lobby-ui, tepat di atas kartu Quest. */
export function syncTodayCard(lobbyUi) {
  if (!lobbyUi) return;
  let card = lobbyUi.querySelector('.u-today');
  if (!card) {
    card = document.createElement('section');
    card.className = 'u-today';
    card.setAttribute('aria-label', 'Ringkasan hari ini');
    const quest = lobbyUi.querySelector('.ll-quest-card');
    if (quest) quest.insertAdjacentElement('beforebegin', card);
    else lobbyUi.appendChild(card);
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-u-go="rival"]')) {
        evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip(); if (typeof MENUS !== "undefined" && MENUS.rival) MENUS.rival();');
      }
    });
  }
  const d = readToday();
  if (!d) {
    card.hidden = true;
    return;
  }
  const rv = readRival();
  const rows = [
    { ic: 'calendar', t: scheduleLine(d), s: studyLine(d.study) },
    { ic: 'mdiClipboardTextOutline', t: tasksLine(d), s: '' },
  ];
  const rl = rv ? rivalLine(rv) : '';
  const rivalRow = rl
    ? `<button type="button" class="u-today__row is-link" data-u-go="rival"><span class="u-today__ic u-t-sat">${icon('rival')}</span><span class="u-today__tx">${esc(rl)}</span>${rv.unread ? '<span class="u-dot"></span>' : ''}${icon('next', { cls: 'u-today__go' })}</button>`
    : '';
  card.hidden = false;
  card.innerHTML = `<div class="u-today__head">${icon('star4', { tone: 'gold' })}<span>Hari ini</span></div>${rows
    .map(
      (r) =>
        `<div class="u-today__row"><span class="u-today__ic">${icon(r.ic === 'mdiClipboardTextOutline' ? 'list' : r.ic)}</span><span class="u-today__tx">${esc(r.t)}${r.s ? `<small>${esc(r.s)}</small>` : ''}</span></div>`
    )
    .join('')}${rivalRow}`;
  const quest = lobbyUi.querySelector('.ll-quest-card');
  if (quest) lobbyUi.style.setProperty('--u-quest-h', `${Math.ceil(quest.offsetHeight || 76)}px`);
}
