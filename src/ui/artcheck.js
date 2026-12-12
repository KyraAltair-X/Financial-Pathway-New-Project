// AIS-B2 — Halaman ?artcheck: laporan gambar untuk pemilik (bukan bagian permainan).
// Menampilkan apa yang sudah dipakai, nama berkas yang keliru, latar polos yang tidak
// terhapus bersih, ukuran ekspresi yang tidak sama, dan apa yang masih kosong.
import { loadArtManifest, artUrl } from '../art/manifest.js';
import { BG_KEYS, PORTRAIT_EXPRS } from '../art/manifestLogic.js';
import { analyzePortraitSet } from '../art/portraitSet.js';
import { CAST, HERO_CAST } from './stage/cast.js';
import { silhouetteHtml, installSilhouetteMasks } from './stage/placeholder.js';
import { paletteFor, rarityKey } from './stage/whoLogic.js';
import { esc, sectionHead, chip, rarityBadge, emptyState, button } from './components/index.js';

const RAR_NAME = ['Common', 'Uncommon', 'Rare', 'Epic', 'Unique', 'Legendary', 'Mythic'];

function css() {
  return `
  html.u-ac-on, html.u-ac-on body { overflow: auto !important; height: auto !important; }
  html.u-ac-on #app, html.u-ac-on #ll-intro, html.u-ac-on .ll-portrait-guard { display: none !important; }
  #ll-artcheck { position: relative; z-index: 1; min-height: 100vh; padding: 28px clamp(16px, 4vw, 56px) 80px; color: var(--u-ink-1);
    background: radial-gradient(110% 60% at 85% -10%, rgba(232,194,114,.14), transparent 55%), var(--u-bg-0); font-family: var(--u-font); }
  #ll-artcheck .ac-kicker { font: 700 12px/1 var(--u-font-display); letter-spacing: .14em; text-transform: uppercase; color: var(--u-gold); }
  #ll-artcheck h1 { font: 800 clamp(26px, 3.4vw, 38px)/1.1 var(--u-font-display); margin: 6px 0 8px; }
  #ll-artcheck .ac-lead { color: var(--u-ink-2); max-width: 780px; line-height: 1.55; margin: 0 0 18px; }
  #ll-artcheck section { margin-top: 30px; }
  #ll-artcheck .ac-stats { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 12px; }
  #ll-artcheck .ac-stat { background: var(--u-bg-2); border: 1px solid var(--u-line); border-radius: var(--u-rad-m); padding: 14px 16px; }
  #ll-artcheck .ac-stat b { display: block; font: 800 28px/1 var(--u-font-display); color: var(--u-gold); }
  #ll-artcheck .ac-stat span { color: var(--u-ink-2); font-size: 13px; }
  #ll-artcheck .ac-issue { display: flex; gap: 10px; align-items: baseline; padding: 10px 14px; border-radius: var(--u-rad-s); background: rgba(255,184,77,.08); border-left: 3px solid var(--u-warn); margin-bottom: 8px; }
  #ll-artcheck .ac-issue code { color: var(--u-ink-1); font-size: 13px; }
  #ll-artcheck .ac-issue span { color: var(--u-ink-2); font-size: 14px; }
  #ll-artcheck .ac-ok { color: var(--u-ok); }
  #ll-artcheck .ac-char { background: var(--u-bg-2); border: 1px solid var(--u-line); border-radius: var(--u-rad-l); padding: 16px; margin-bottom: 14px; }
  #ll-artcheck .ac-char h3 { margin: 0 0 4px; font: 700 18px/1.2 var(--u-font-display); display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
  #ll-artcheck .ac-flags { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0 12px; }
  #ll-artcheck .ac-row { display: flex; gap: 10px; overflow-x: auto; padding-bottom: 6px; }
  #ll-artcheck .ac-th { flex: 0 0 auto; width: 120px; text-align: center; font-size: 12px; color: var(--u-ink-2); }
  #ll-artcheck .ac-th .ac-img { height: 160px; border-radius: var(--u-rad-s); border: 1px solid var(--u-line);
    background: repeating-conic-gradient(#1a2235 0% 25%, #121a2b 0% 50%) 0 0 / 16px 16px; display: grid; place-items: end center; overflow: hidden; position: relative; }
  #ll-artcheck .ac-th img { max-width: 100%; max-height: 100%; display: block; }
  #ll-artcheck .ac-th.bad .ac-img { border-color: var(--u-bad); }
  #ll-artcheck .ac-th .ac-face { width: 64px; height: 64px; border-radius: 50%; margin: 8px auto 0; overflow: hidden; border: 1px solid var(--u-line-gold); }
  #ll-artcheck .ac-th .ac-face img { width: 100%; height: 100%; object-fit: cover; }
  #ll-artcheck .ac-bgs { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; }
  #ll-artcheck .ac-bg { border-radius: var(--u-rad-m); overflow: hidden; border: 1px solid var(--u-line); background: var(--u-bg-2); }
  #ll-artcheck .ac-bg .ac-bgimg { aspect-ratio: 16/9; background: #0b1120 center / cover no-repeat; display: grid; place-items: center; color: var(--u-ink-3); font-size: 13px; }
  #ll-artcheck .ac-bg div.ac-cap { padding: 8px 12px; font-size: 13px; display: flex; justify-content: space-between; gap: 8px; }
  #ll-artcheck .ac-missing { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
  #ll-artcheck .ac-m { background: var(--u-bg-2); border: 1px solid var(--u-line); border-radius: var(--u-rad-m); padding: 8px; text-align: center; font-size: 12px; color: var(--u-ink-2); }
  #ll-artcheck .ac-m .ac-ph { position: relative; height: 120px; }
  #ll-artcheck .ac-m b { display: block; color: var(--u-ink-1); font-size: 13px; margin-top: 6px; }
  #ll-artcheck .ac-m code { font-size: 11px; color: var(--u-ink-3); }
  #ll-artcheck .ac-spin { color: var(--u-ink-3); font-size: 13px; }
  `;
}

function stat(n, label) {
  return `<div class="ac-stat"><b>${n}</b><span>${esc(label)}</span></div>`;
}

function imgSize(url) {
  return new Promise((resolve) => {
    const im = new Image();
    im.onload = () => resolve([im.naturalWidth, im.naturalHeight]);
    im.onerror = () => resolve(null);
    im.src = url;
  });
}

async function renderChar(id, files, host) {
  const box = document.createElement('div');
  box.className = 'ac-char';
  const name = (HERO_CAST[id] || CAST[id] || [id])[0];
  const rar = (HERO_CAST[id] || CAST[id] || [])[3];
  box.innerHTML = `<h3>${esc(name)} <code>portraits/${esc(id)}/</code>${rar != null ? rarityBadge(rarityKey(rar)) : ''}</h3><div class="ac-spin">Sedang memeriksa…</div>`;
  host.appendChild(box);
  const abs = {};
  for (const [k, v] of Object.entries(files)) abs[k] = artUrl(v);
  let res = null;
  try {
    res = await analyzePortraitSet(abs, { maxH: 480 });
  } catch {
    res = null;
  }
  const flags = [];
  const exprs = Object.keys(files).filter((k) => k !== 'face');
  const missing = PORTRAIT_EXPRS.filter((e) => e !== 'blink' && !files[e]);
  if (!res) {
    box.querySelector('.ac-spin').outerHTML = `<div class="ac-issue"><span>Gambar gagal dimuat atau diolah.</span></div>`;
    return;
  }
  const sizes = exprs.map((e) => (res.stats[e] && res.stats[e].size ? res.stats[e].size.join('×') : '?'));
  const uniq = [...new Set(sizes)];
  if (uniq.length > 1) flags.push(chip(`Ukuran berbeda: ${uniq.join(', ')}`, { tone: 'warn', iconName: 'alert' }));
  const dirty = exprs.filter((e) => res.stats[e] && !res.stats[e].skipped && (res.stats[e].residual > 0.01 || res.stats[e].coverage >= 0.985));
  if (dirty.length) flags.push(chip(`Latar belum bersih: ${dirty.join(', ')}`, { tone: 'bad', iconName: 'bad' }));
  const patched = exprs.filter((e) => res.stats[e] && res.stats[e].sparkle);
  if (patched.length) flags.push(chip(`Tanda Gemini di pojok ditambal otomatis: ${patched.join(', ')}`, { iconName: 'info' }));
  if (missing.length) flags.push(chip(`Belum ada: ${missing.join(', ')}`, { iconName: 'list' }));
  if (!dirty.length && uniq.length <= 1) flags.push(chip('Siap dipakai', { tone: 'ok', iconName: 'ok' }));
  const thumbs = exprs
    .sort((a, b) => PORTRAIT_EXPRS.indexOf(a) - PORTRAIT_EXPRS.indexOf(b))
    .map((e) => {
      const url = res.items[e] ? URL.createObjectURL(res.items[e]) : '';
      const bad = dirty.includes(e);
      return `<div class="ac-th${bad ? ' bad' : ''}"><div class="ac-img">${url ? `<img src="${url}" alt="${esc(e)}">` : ''}</div>${esc(e)}<br><small>${esc(sizes[exprs.indexOf(e)] || '')}</small></div>`;
    })
    .join('');
  const face = res.face ? `<div class="ac-th"><div class="ac-face"><img src="${URL.createObjectURL(res.face)}" alt="avatar"></div>avatar daftar</div>` : '';
  box.querySelector('.ac-spin').outerHTML = `<div class="ac-flags">${flags.join('')}</div><div class="ac-row">${thumbs}${face}</div>`;
}

export async function mountArtcheck() {
  document.documentElement.classList.add('u-ac-on');
  installSilhouetteMasks();
  const root = document.createElement('div');
  root.id = 'll-artcheck';
  root.innerHTML = `<style>${css()}</style>
    <div class="ac-kicker">Paket B · laporan pemilik</div>
    <h1>Cek gambar</h1>
    <p class="ac-lead">Halaman ini membaca <code>public/art/manifest.json</code> dan memeriksa setiap gambar seperti yang akan dipakai di panggung:
    latar polos dihapus, semua ekspresi satu tokoh dipotong dengan bingkai yang sama. Tidak tampil di permainan.</p>
    <div class="u-row">${button({ label: 'Kembali ke permainan', variant: 'secondary', iconName: 'back', attrs: 'data-ac="back"' })}</div>
    <div id="ac-body"><p class="ac-spin">Memuat daftar gambar…</p></div>`;
  document.body.appendChild(root);
  root.querySelector('[data-ac="back"]')?.addEventListener('click', () => {
    location.href = location.pathname;
  });

  const m = await loadArtManifest();
  const body = root.querySelector('#ac-body');
  const ids = Object.keys(m.portraits || {});
  const castIds = Object.keys(CAST);
  const withArt = castIds.filter((id) => (m.portraits || {})[id]);
  const bgHave = BG_KEYS.filter((k) => (m.bg || {})[k]);
  const cards = Object.keys(m.cards || {});
  const issues = m.issues || [];

  body.innerHTML = `
    <section>${sectionHead('Ringkasan')}
      <div class="ac-stats">
        ${stat(`${ids.length}`, 'tokoh punya potret (termasuk protagonis)')}
        ${stat(`${withArt.length}/${castIds.length}`, 'tokoh penting berpotret')}
        ${stat(`${bgHave.length}/${BG_KEYS.length}`, 'latar lokasi')}
        ${stat(`${cards.length}`, 'kartu tokoh')}
        ${stat(`${issues.length}`, 'catatan nama berkas')}
      </div>
    </section>
    <section>${sectionHead('Catatan nama & letak berkas')}
      ${issues.length ? issues.map((i) => `<div class="ac-issue"><code>${esc(i.path)}</code><span>${esc(i.msg)}</span></div>`).join('') : `<p class="ac-ok">Tidak ada nama berkas yang keliru.</p>`}
    </section>
    <section>${sectionHead('Potret yang sudah diunggah')}<div id="ac-chars"></div></section>
    <section>${sectionHead('Latar lokasi')}<div class="ac-bgs" id="ac-bgs"></div></section>
    <section>${sectionHead('Tokoh penting yang belum punya gambar')}
      <p class="ac-lead">Untuk sementara tampil sebagai siluet warna palet seperti di bawah. Urut dari rarity tertinggi.</p>
      <div class="ac-missing" id="ac-missing"></div>
    </section>`;

  const chars = body.querySelector('#ac-chars');
  if (!ids.length) chars.innerHTML = emptyState({ title: 'Belum ada potret', text: 'Unggah ke public/art/portraits/<idTokoh>/neutral.png', iconName: 'user' });
  // urut: protagonis dulu, lalu rarity
  ids.sort((a, b) => ((HERO_CAST[b] ? 9 : (CAST[b] || [])[3] || 0) - (HERO_CAST[a] ? 9 : (CAST[a] || [])[3] || 0)));
  for (const id of ids) await renderChar(id, m.portraits[id], chars);

  const bgs = body.querySelector('#ac-bgs');
  for (const k of BG_KEYS) {
    const url = (m.bg || {})[k] ? artUrl(m.bg[k]) : null;
    const cell = document.createElement('div');
    cell.className = 'ac-bg';
    cell.innerHTML = `<div class="ac-bgimg"${url ? ` style="background-image:url('${url}')"` : ''}>${url ? '' : 'pakai latar buatan kode'}</div><div class="ac-cap"><code>bg/${k}</code><span class="ac-sz">${url ? '…' : 'kosong'}</span></div>`;
    bgs.appendChild(cell);
    if (url) {
      imgSize(url).then((sz) => {
        const el = cell.querySelector('.ac-sz');
        if (!sz) {
          el.textContent = 'gagal dimuat';
          return;
        }
        const ratio = sz[0] / sz[1];
        const warn = sz[0] < 1280 ? ' · kecil' : Math.abs(ratio - 16 / 9) > 0.12 ? ' · bukan 16:9' : '';
        el.textContent = `${sz[0]}×${sz[1]}${warn}`;
        if (warn) el.style.color = 'var(--u-warn)';
      });
    }
  }

  const miss = body.querySelector('#ac-missing');
  const missing = castIds.filter((id) => !(m.portraits || {})[id]).sort((a, b) => (CAST[b][3] || 0) - (CAST[a][3] || 0));
  miss.innerHTML = missing
    .slice(0, 60)
    .map((id) => {
      const pal = paletteFor(id);
      const g = CAST[id][4];
      return `<div class="ac-m" style="--u-a:${pal.pal[0]};--u-b:${pal.pal[1]};--u-c:${pal.pal[2]};--u-aura:${pal.aura}"><div class="ac-ph">${silhouetteHtml(g === 'f' ? 'long' : 'short', g === 'm')}</div><b>${esc(pal.name)}</b><code>${esc(id)} · ${RAR_NAME[CAST[id][3]] || ''}</code></div>`;
    })
    .join('') + (missing.length > 60 ? `<div class="ac-m"><b>+${missing.length - 60} lagi</b></div>` : '');
}
