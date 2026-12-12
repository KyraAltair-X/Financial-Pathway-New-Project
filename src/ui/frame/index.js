// AIS-U1 — Bingkai game: antrean notifikasi, pengaturan berkelompok, geser tab, wallpaper ponsel.
// Membungkus fungsi mesin (toast, settings50) tanpa mengubah public/engine.
import { toast as uiToast, tabs as uiTabs, bindTabs, esc } from '../components/index.js';
import { icon } from '../icons.js';
import { heroOf, readCurrentOrSavedState } from '../../hero/heroes.js';
import { toastTone, dedupeKey } from './frameLogic.js';

function evalEngine(code) {
  try {
    return (0, eval)(code);
  } catch {
    return null;
  }
}

/* ---------------- 1. Satu antrean notifikasi ---------------- */
let lastToast = { key: '', t: 0 };
function routeToast(raw) {
  const msg = String(raw ?? '').trim();
  if (!msg) return;
  const key = dedupeKey(msg);
  const now = Date.now();
  if (key === lastToast.key && now - lastToast.t < 1200) return; // pesan sama beruntun → satu saja
  lastToast = { key, t: now };
  const ownIcon = /^[\p{Extended_Pictographic}\u2600-\u27BF]/u.test(msg);
  uiToast(esc(msg), { tone: toastTone(msg), iconName: ownIcon ? 'none' : '' });
}

function wrapEngineToast() {
  window.__uToast = routeToast;
  evalEngine(`(function(){
    if (typeof toast !== 'function' || toast.__uWrapped) return;
    const _orig = toast;
    toast = function(t){
      try { if (typeof window.__uToast === 'function') { window.__uToast(t); return; } } catch (e) {}
      return _orig.apply(this, arguments);
    };
    toast.__uWrapped = true;
  })()`);
}

/* ---------------- 2. Pengaturan per kelompok ---------------- */
const SET_GROUPS = [
  { id: 'tampilan', label: 'Tampilan', iconName: 'text' },
  { id: 'suara', label: 'Suara', iconName: 'volume' },
  { id: 'permainan', label: 'Permainan', iconName: 'game' },
  { id: 'simpanan', label: 'Simpanan', iconName: 'save' },
  { id: 'tentang', label: 'Tentang', iconName: 'info' },
];
let lastSetTab = 'tampilan';

function rowOf(el) {
  return el ? el.closest('label.row, div.row, .ll-set5-hero-row') || el : null;
}

function regroupSettings() {
  const box = document.querySelector('#mbody .set5');
  if (!box || box.dataset.uGrouped === '1') return;
  box.dataset.uGrouped = '1';
  box.classList.add('u-set');

  const q = (s) => box.querySelector(s);
  const pane = {};
  for (const g of SET_GROUPS) {
    const p = document.createElement('div');
    p.className = 'u-set__pane';
    p.dataset.pane = g.id;
    p.setAttribute('role', 'tabpanel');
    pane[g.id] = p;
  }
  const put = (id, el) => el && pane[id].appendChild(el);

  // Tampilan
  put('tampilan', rowOf(q('#s5walk')));
  put('tampilan', rowOf(q('#s5rm')));
  put('tampilan', rowOf(q('[data-ts]')));
  // Suara
  put('suara', rowOf(q('#s5snd')));
  put('suara', rowOf(q('#s5mus')));
  put('suara', rowOf(q('#s5vol')));
  put('suara', rowOf(q('#s5voi')));
  put('suara', rowOf(q('#s5vr')));
  put('suara', q('#vt'));
  // Permainan
  put('permainan', q('#s5rename_row'));
  const cheat = q('#s5ch');
  const kod = q('#s5kod');
  const repInfo = [...box.querySelectorAll(':scope > .mut, :scope > div.mut')].find((d) => /laporan/i.test(d.textContent || ''));
  if (repInfo || q('#s5rc')) {
    const h = document.createElement('div');
    h.className = 'u-set__label';
    h.textContent = 'Laporan soal';
    pane.permainan.appendChild(h);
  }
  put('permainan', repInfo);
  put('permainan', rowOf(q('#s5rc')));
  put('permainan', q('#s5rt'));
  if (cheat) {
    const r = document.createElement('div');
    r.className = 'row wrap';
    r.appendChild(cheat);
    pane.permainan.appendChild(r);
  }
  // Simpanan
  const saveNow = document.createElement('button');
  saveNow.type = 'button';
  saveNow.className = 'btn sm';
  saveNow.id = 'u-set-save';
  saveNow.textContent = '💾 Simpan sekarang';
  saveNow.addEventListener('click', () => {
    evalEngine('if (typeof save === "function") save(); if (typeof SFX !== "undefined" && SFX.blip) SFX.blip(); if (typeof toast === "function") toast("💾 Progres tersimpan");');
  });
  const sr = document.createElement('div');
  sr.className = 'row wrap';
  sr.appendChild(saveNow);
  if (kod) sr.appendChild(kod);
  pane.simpanan.appendChild(sr);
  const sNote = document.createElement('div');
  sNote.className = 'mut';
  sNote.textContent = 'Simpanan otomatis tersimpan di perangkat ini. "Save, patch & pengaturan lengkap" membuka ekspor/impor simpanan dan patch isi.';
  pane.simpanan.appendChild(sNote);
  // Tentang
  const ver = [...box.querySelectorAll(':scope > .mut, :scope > div')].find((d) => /ENGINE|v\d|save:/i.test(d.textContent || '') && !d.closest('.u-set__pane'));
  const about = document.createElement('div');
  about.className = 'u-set__about';
  about.innerHTML = `<div class="u-set__brand"><span class="u-jp">本懐</span> Phantasy: The Financial Pathways</div><div class="mut">Game edukasi karier profesi keuangan dan perpajakan Indonesia. Semua tokoh, perusahaan, dan kasus fiktif; materi mengikuti peraturan saat versi ini dibuat dan bukan nasihat hukum atau pajak.</div>`;
  pane.tentang.appendChild(about);
  put('tentang', ver);

  // Baris tambahan dari modul lain (mis. src/ui/stage: Animasi karakter, Kecepatan teks)
  for (const fn of window.__uSetExtras || []) {
    try {
      fn(pane);
    } catch {
      // abaikan
    }
  }

  // Buang judul kelompok lama (h4) dan baris yang sudah kosong
  box.querySelectorAll(':scope > h4').forEach((h) => h.remove());
  box.querySelectorAll(':scope > .row').forEach((r) => {
    if (!r.children.length) r.remove();
  });

  const title = box.querySelector(':scope > h3');
  const okBtn = q('#s5ok');
  const tabsHost = document.createElement('div');
  tabsHost.innerHTML = uiTabs(SET_GROUPS, lastSetTab, { attrs: 'aria-label="Kelompok pengaturan"' });
  const tabsEl = tabsHost.firstElementChild;
  const panes = document.createElement('div');
  panes.className = 'u-set__panes';
  SET_GROUPS.forEach((g) => panes.appendChild(pane[g.id]));
  // Sisa elemen yang tidak dikenal tetap ditampilkan di Permainan supaya tidak ada fungsi yang hilang
  [...box.children].forEach((c) => {
    if (c === title || c === okBtn || c === tabsEl || c === panes) return;
    pane.permainan.appendChild(c);
  });
  if (title) title.insertAdjacentElement('afterend', tabsEl);
  else box.prepend(tabsEl);
  tabsEl.insertAdjacentElement('afterend', panes);
  if (okBtn) box.appendChild(okBtn);

  const show = (id) => {
    lastSetTab = id;
    panes.querySelectorAll('.u-set__pane').forEach((p) => (p.hidden = p.dataset.pane !== id));
  };
  show(lastSetTab);
  bindTabs(tabsEl, show, { swipeArea: panes });
}

function wrapSettings() {
  window.__uRegroupSettings = () => queueMicrotask(regroupSettings);
  evalEngine(`(function(){
    if (typeof settings50 !== 'function' || settings50.__uWrapped) return;
    const _orig = settings50;
    settings50 = function(){
      const r = _orig.apply(this, arguments);
      try { if (typeof window.__uRegroupSettings === 'function') window.__uRegroupSettings(); } catch (e) {}
      return r;
    };
    settings50.__uWrapped = true;
    Object.keys(_orig).forEach(function(k){ if (k !== '__uWrapped') settings50[k] = _orig[k]; });
  })()`);
}

/* ---------------- 3. Geser jari untuk berganti tab mesin (.pill) ---------------- */
function installTabSwipe() {
  const panel = document.getElementById('panel');
  if (!panel || panel.dataset.uSwipe) return;
  panel.dataset.uSwipe = '1';
  let x0 = null;
  let y0 = null;
  let t0 = 0;
  panel.addEventListener('pointerdown', (e) => {
    if (e.target.closest('input, textarea, select, .opt, .cx, [data-u-noswipe], .bt, .mk5 .chips')) {
      x0 = null;
      return;
    }
    x0 = e.clientX;
    y0 = e.clientY;
    t0 = performance.now();
  });
  panel.addEventListener('pointerup', (e) => {
    if (x0 == null) return;
    const dx = e.clientX - x0;
    const dy = e.clientY - y0;
    const dt = performance.now() - t0;
    x0 = null;
    if (Math.abs(dx) < 64 || Math.abs(dy) > Math.abs(dx) * 0.6 || dt > 1500) return;
    if (!panel.classList.contains('ll-page')) return;
    const on = [...panel.querySelectorAll('.box .row > .pill.on, .box .row > .cat.on')].find((p) => p.offsetParent);
    if (!on) return;
    const sibs = [...on.parentElement.children].filter((c) => c.classList.contains('pill') || c.classList.contains('cat'));
    const i = sibs.indexOf(on);
    const next = sibs[dx < 0 ? i + 1 : i - 1];
    if (next) next.click();
  });
}

/* ---------------- 4. Wallpaper ponsel dari ilustrasi tokoh ---------------- */
function syncPhoneWallpaper() {
  const phone = document.querySelector('.ll-phone');
  if (!phone) return;
  const id = heroOf(readCurrentOrSavedState());
  const base = id && id.startsWith('aruna') ? 'aruna' : id === 'satya' ? 'satya' : '';
  if (base && phone.dataset.uWall !== base) {
    phone.dataset.uWall = base;
    // URL absolut: url() relatif di variabel CSS akan dibaca relatif terhadap berkas CSS, bukan halaman.
    const abs = new URL(`art/hero/${base}/scene.png`, document.baseURI).href;
    phone.style.setProperty('--u-phone-wall', `url("${abs}")`);
  }
}

/* ---------------- Pasang ---------------- */
function installFrame() {
  wrapEngineToast();
  wrapSettings();
  installTabSwipe();
  syncPhoneWallpaper();
  const mo = new MutationObserver(() => syncPhoneWallpaper());
  mo.observe(document.body, { childList: true });
  window.addEventListener('ll-hero-view-changed', syncPhoneWallpaper);
  setInterval(syncPhoneWallpaper, 5000);
}

export function bootFrame() {
  if (window.__T) {
    installFrame();
  } else {
    window.addEventListener('ll-engine-ready', () => installFrame(), { once: true });
    // Cadangan bila event sudah lewat
    const poll = setInterval(() => {
      if (window.__T) {
        clearInterval(poll);
        installFrame();
      }
    }, 500);
    setTimeout(() => clearInterval(poll), 30000);
  }
}

export { icon };
