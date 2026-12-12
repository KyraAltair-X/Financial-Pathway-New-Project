// AIS-U4 — Layar sistem & koleksi: Perlengkapan dengan key art & aura rarity (A6b tanpa sosok SVG),
// lemari kostum, galeri Relasi + profil tokoh, kartu aset/hunian, lencana trofi, dan pemuatan
// bertahap daftar panjang. Dekorasi DOM hasil mesin; aturan & angka tidak disentuh.
import './collect.css';
import { icon } from '../icons.js';
import { mdiClose, mdiMapMarker, mdiHeart, mdiHanger } from '@mdi/js';
import { getArtManifestSync, artUrl } from '../../art/manifest.js';
import { heroOf, readCurrentOrSavedState } from '../../hero/heroes.js';
import { getHeroAssetsSync, hasAnyHijabAsset } from '../../hero/assets.js';
import { highestRarity, auraTier, trophyTier, availableCostumes, RARITY_NAMES } from './collectLogic.js';
import { getCostume, setCostume } from './costume.js';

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
function addCls(el, ...names) {
  if (!el) return;
  for (const n of names) if (!el.classList.contains(n)) el.classList.add(n);
}
function mark(el, key) {
  if (!el || el.dataset[key]) return false;
  el.dataset[key] = '1';
  return true;
}
function rarColors() {
  return evalEngine('typeof RAR_C!=="undefined"?["common","uncommon","rare","epic","unique","legendary","mythic"].map(function(k){return RAR_C[k];}):[]') || [];
}
function heroId() {
  try {
    const sv = readCurrentOrSavedState();
    return (sv && heroOf(sv, { hasHijabAssets: hasAnyHijabAsset(getHeroAssetsSync('aruna-hijab')) })) || 'satya';
  } catch {
    return 'satya';
  }
}

/* ---------------- aura (perlengkapan terbaik yang dipakai) ---------------- */
function equippedRarity() {
  const idx = evalEngine(`(function(){ try {
      if (typeof S==='undefined'||!S||!S.eq||typeof itemDef!=='function') return -1;
      var order=['common','uncommon','rare','epic','unique','legendary','mythic'], best=-1;
      Object.keys(S.eq).forEach(function(k){ var u=S.eq[k]; if(u==null) return; var it=(S.inv||[]).find(function(x){return x.u===u;}); var d=it&&itemDef(it.id); if(!d) return;
        var r = typeof d.r==='number' ? d.r : order.indexOf(d.r); if (r>best) best=r; });
      return best; } catch(e) { return -1; } })()`);
  return typeof idx === 'number' ? idx : -1;
}
function syncLobbyAura() {
  const app = document.getElementById('app');
  if (!app) return;
  const idx = equippedRarity();
  const tier = auraTier(idx);
  const col = idx >= 0 ? rarColors()[idx] : null;
  if (tier && col) {
    app.style.setProperty('--u-gear-aura', col);
    if (app.dataset.uAura !== tier) app.dataset.uAura = tier;
  } else if (app.dataset.uAura) {
    delete app.dataset.uAura;
  }
}

/* ---------------- 1. Perlengkapan ---------------- */
function heroFigureHtml() {
  const id = heroId();
  const m = getArtManifestSync();
  const h = (m.hero || {})[id] || {};
  const cos = getCostume(id);
  const key = cos !== 'ikonik' && h[`key-${cos}`] ? h[`key-${cos}`] : h.key;
  if (key) return `<img class="u-gear-key" src="${esc(artUrl(key))}" alt="" draggable="false">`;
  const look = evalEngine('typeof lookOf==="function"&&typeof S!=="undefined"&&S?lookOf("me"):null');
  return look && window.LLStage ? window.LLStage.portraitHtml(look, 'smile', { who: 'me', full: true }) : '';
}

function decorateGear(root) {
  const doll = root.querySelector('.doll');
  const slots = root.querySelector('.slots');
  if (!doll || !slots) return;
  const box = doll.closest('.box') || doll.parentElement;
  if (!mark(doll, 'uGear')) return;
  addCls(box, 'u-gearbox');
  // panggung: tokoh besar di kiri, slot di kanan
  const stage = document.createElement('div');
  stage.className = 'u-gear';
  doll.insertAdjacentElement('beforebegin', stage);
  const heroCol = document.createElement('div');
  heroCol.className = 'u-gear-hero';
  stage.appendChild(heroCol);
  stage.appendChild(slots);
  addCls(slots, 'u-gear-slots');
  heroCol.appendChild(doll);
  addCls(doll, 'u-gear-doll');
  const fig = doll.querySelector('.fig');
  if (fig) {
    fig.innerHTML = `<div class="u-gear-fig">${heroFigureHtml()}</div>`;
    addCls(fig, 'u-gear-figwrap');
  }
  // aura dari rarity tertinggi yang dipakai
  const colors = [...slots.querySelectorAll('.slot')].map((s) => s.style.getPropertyValue('--rc'));
  const idx = highestRarity(colors, rarColors());
  const tier = auraTier(idx);
  if (tier) {
    heroCol.dataset.uAura = tier;
    heroCol.style.setProperty('--u-ga', rarColors()[idx]);
    heroCol.insertAdjacentHTML('afterbegin', `<span class="u-gear-tier">Aura ${esc(RARITY_NAMES[idx])}</span>`);
  }
  // slot terisi vs kosong
  slots.querySelectorAll('.slot').forEach((s) => {
    const rc = (s.style.getPropertyValue('--rc') || '').trim().toLowerCase();
    if (rc && rc !== '#2f4699') addCls(s, 'u-slot-on');
  });
  // lemari kostum (bila ada key-<kostum>.png)
  const id = heroId();
  const m = getArtManifestSync();
  const costumes = availableCostumes((m.hero || {})[id]);
  if (costumes.length > 1) {
    const cur = getCostume(id);
    const ward = document.createElement('div');
    ward.className = 'u-ward';
    ward.innerHTML =
      `<span class="u-ward-t">${icon(mdiHanger)}Lemari</span>` +
      costumes.map(([k, n]) => `<button type="button" class="u-ward-b${k === cur ? ' is-on' : ''}" data-cos="${k}">${esc(n)}</button>`).join('');
    ward.addEventListener('click', (e) => {
      const b = e.target.closest('[data-cos]');
      if (!b) return;
      setCostume(id, b.dataset.cos);
      ward.querySelectorAll('[data-cos]').forEach((x) => x.classList.toggle('is-on', x === b));
      const f = heroCol.querySelector('.u-gear-fig');
      if (f) f.innerHTML = heroFigureHtml();
      window.dispatchEvent(new CustomEvent('ll-hero-costume', { detail: { id, costume: b.dataset.cos } }));
    });
    heroCol.appendChild(ward);
  }
  syncLobbyAura();
}

/* ---------------- 2. Aset / hunian / toko ---------------- */
function decorateAssets(root) {
  root.querySelectorAll('.box').forEach((box) => {
    const items = box.querySelectorAll(':scope > .item');
    if (items.length < 2 || !box.querySelector(':scope > .item .ath40') || !mark(box, 'uAsset')) return;
    addCls(box, 'u-assetgrid');
    items.forEach((it) => addCls(it, 'u-asset'));
  });
}

/* ---------------- 3. Relasi: galeri + profil ---------------- */
function npcIdByName(name) {
  return evalEngine(`(function(){ var n=${JSON.stringify(String(name || '').trim())}; if(typeof NPC==='undefined') return null; for (var k in NPC) { if (NPC[k] && NPC[k].n===n) return k; } return null; })()`);
}

function openProfile(item) {
  // b[data-r] = nama lengkap (bukan <b> di pelat avatar)
  const name = (item.querySelector('b[data-r]') || item.querySelector(':scope > .row > div:last-child b'))?.textContent.trim() || '';
  const id = npcIdByName(name);
  const look = id ? evalEngine(`typeof lookOf==="function"?lookOf(${JSON.stringify(id)}):null`) : null;
  const bio = id ? evalEngine(`(function(){ var x=typeof ICS!=="undefined"&&ICS.get?ICS.get(${JSON.stringify(id)}):null; return x&&x.bio?x.bio:(NPC[${JSON.stringify(id)}]&&NPC[${JSON.stringify(id)}].bio)||''; })()`) : '';
  const mut = item.querySelectorAll('.mut');
  const role = mut[0] ? mut[0].innerHTML : '';
  const aff = mut[mut.length - 1] ? mut[mut.length - 1].textContent.trim() : '';
  const bar = item.querySelector('.bar i');
  const pct = bar ? parseFloat(bar.style.width) || 0 : 0;
  const rar = item.querySelector('.rtag')?.textContent.trim() || '';
  const rc = item.style.getPropertyValue('--u-rc') || '#e8c272';
  const secret = item.classList.contains('u-secret');
  const fig = look && window.LLStage ? window.LLStage.portraitHtml(look, 'smile', { who: id, full: true }) : '';
  const html =
    `<div class="u-prof${secret ? ' u-secret' : ''}" style="--u-rc:${esc(rc)}">` +
    `<div class="u-prof-fig">${fig}</div>` +
    `<div class="u-prof-body"><div class="u-prof-kick">${esc(secret ? 'Rahasia' : rar)}</div><h3>${esc(name)}</h3>` +
    `<div class="u-prof-role">${role}</div>` +
    (bio ? `<p class="u-prof-bio">${esc(bio)}</p>` : '') +
    `<div class="u-prof-aff">${icon(mdiHeart)}<div class="u-prof-bar"><i style="width:${pct}%"></i></div><span>${esc(aff)}</span></div>` +
    `<button class="btn ghost" id="u-prof-x" style="width:100%;margin-top:10px">${icon(mdiClose)}Tutup</button></div></div>`;
  evalEngine(`modal(${JSON.stringify(html)})`);
  document.getElementById('u-prof-x')?.addEventListener('click', () => evalEngine('closeModal()'));
}

function decorateRelations(root) {
  root.querySelectorAll('.box').forEach((box) => {
    const items = [...box.querySelectorAll(':scope > .item')].filter((it) => it.querySelector('.uqf') || it.classList.contains('lockc'));
    if (items.length < 1) return;
    if (mark(box, 'uRel')) addCls(box, 'u-relgrid');
    items.forEach((it) => {
      if (!mark(it, 'uRelc')) return;
      addCls(it, 'u-relcard');
      // kartu "Belum dikenal": siluet, warna dari label rarity; Mythic terkunci = bingkai Rahasia
      if (it.classList.contains('lockc')) {
        addCls(it, 'u-rel-locked');
        const rt = it.querySelector('.rtag');
        const lrc = rt ? rt.style.getPropertyValue('--rc') : '';
        if (lrc) it.style.setProperty('--u-rc', lrc.trim());
        if ((rt && rt.classList.contains('r-myth')) || it.querySelector('.ll-rtag-rahasia')) addCls(it, 'u-secret');
        return;
      }
      const uqf = it.querySelector('.uqf');
      const rc = uqf ? uqf.style.getPropertyValue('--uc') : '';
      if (rc) it.style.setProperty('--u-rc', rc.trim());
      const nm = it.querySelector('b[data-r]')?.textContent || '';
      if (/Arky/i.test(nm) || it.querySelector('.ll-rtag-rahasia')) addCls(it, 'u-secret');
      it.setAttribute('role', 'button');
      it.tabIndex = 0;
      it.addEventListener('click', (e) => {
        if (e.target.closest('button, a, .btn')) return;
        openProfile(it);
      });
      it.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProfile(it);
        }
      });
    });
  });
}

/* ---------------- 4. Trofi: lencana ---------------- */
function decorateTrophies(root) {
  root.querySelectorAll('.box').forEach((box) => {
    const items = box.querySelectorAll(':scope > .item');
    if (items.length < 6) return;
    const isTro = [...items].slice(0, 3).every((it) => /Perak|Emas|Platinum|Trofi tersembunyi/.test(it.textContent));
    if (!isTro || !mark(box, 'uTro')) return;
    addCls(box, 'u-trogrid');
    items.forEach((it) => {
      addCls(it, 'u-tro');
      const sp = it.querySelector(':scope > .mut, .mut');
      it.dataset.uTier = trophyTier(it.querySelector('b + .mut, .mut')?.textContent || '');
      if (/opacity:\s*\.6/.test(it.getAttribute('style') || '')) addCls(it, 'u-tro-locked');
      void sp;
    });
  });
}

/* ---------------- pasang ---------------- */
let raf = 0;
function decorateAll() {
  raf = 0;
  const root = document.getElementById('panel');
  if (!root) return;
  try {
    decorateGear(root);
    decorateAssets(root);
    decorateRelations(root);
    decorateTrophies(root);
  } catch (err) {
    console.warn('[LLCollect] dekorasi gagal:', err);
  }
  if (document.getElementById('app')?.dataset.llScreen === 'lobby') syncLobbyAura();
}
function schedule() {
  if (!raf) raf = requestAnimationFrame(decorateAll);
}

function install() {
  if (installed) return;
  installed = true;
  const panel = document.getElementById('panel');
  if (panel) new MutationObserver(schedule).observe(panel, { childList: true, subtree: false });
  decorateAll();
  syncLobbyAura();
}

export function bootCollect() {
  const go = () => setTimeout(install, 60);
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
