// AIS-U0 — Galeri ?uikit: memamerkan semua token dan komponen untuk ditinjau pemilik.
import { icon, emojiIconHtml } from './icons.js';
import { EMOJI, FLAGS } from './iconData.js';
import {
  esc,
  button,
  sectionHead,
  tabs,
  bindTabs,
  listItem,
  rarityBadge,
  chip,
  bar,
  resPill,
  emptyState,
  toast,
  modal,
  confirmDialog,
  RARITIES,
  RARITY_LABEL,
} from './components/index.js';

const SWATCHES = [
  ['Permukaan', [
    ['bg-0 Obsidian', '--u-bg-0'], ['bg-1 Indigo malam', '--u-bg-1'], ['bg-2 Kartu', '--u-bg-2'], ['bg-3 Dinaikkan', '--u-bg-3'],
  ]],
  ['Teks', [['ink-1 Utama', '--u-ink-1'], ['ink-2 Kedua', '--u-ink-2'], ['ink-3 Metadata', '--u-ink-3']]],
  ['Emas & tokoh', [
    ['Emas', '--u-gold'], ['Emas terang', '--u-gold-hi'], ['Satya merah tua', '--u-satya'], ['Satya bara', '--u-satya-ember'],
    ['Aruna langit', '--u-aruna'], ['Aruna ungu', '--u-aruna-violet'],
  ]],
  ['Status', [['Sukses', '--u-ok'], ['Peringatan', '--u-warn'], ['Bahaya', '--u-bad'], ['Info', '--u-info']]],
];

function swatchHtml([label, v]) {
  const val = getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  return `<div class="uk-sw"><i style="background:var(${v})"></i><b>${esc(label)}</b><code>${esc(v)} · ${esc(val)}</code></div>`;
}

const CARDS = [
  { r: 'common', name: 'Pak Darto', role: 'Staf Arsip', sil: true },
  { r: 'uncommon', name: 'Mbak Lestari', role: 'Admin Pajak', sil: true },
  { r: 'rare', name: 'Raka', role: 'Raja Payroll', sil: true },
  { r: 'epic', name: 'Clara', role: 'Ratu Benchmark', sil: true },
  { r: 'unique', name: 'Aruna', role: 'Sang Fajar', art: 'art/hero/aruna/key.png' },
  { r: 'legendary', name: 'Satya', role: 'Sang Penjaga Neraca', art: 'art/hero/satya/key.png' },
  { r: 'mythic', name: 'Prof. Dr. Arky', role: 'Sang Arsitek', sil: true },
];

function ccard(c, stars = 0) {
  const art = c.art
    ? `<img class="u-ccard__art" src="${c.art}" alt="" loading="lazy" style="object-position:50% 6%;transform:scale(1.35);transform-origin:50% 0">`
    : `<span class="u-ccard__sil">${icon('tie')}</span>`;
  const st = stars ? `<span class="u-ccard__stars">${icon('rep').repeat(stars)}</span>` : '';
  return `<div class="u-ccard u-r-${c.r}"><div class="u-ccard__in">${art}<span class="u-ccard__tier">${rarityBadge(c.r)}</span><div class="u-ccard__foot">${st}<div class="u-ccard__name">${esc(c.name)}</div><div class="u-ccard__role">${esc(c.role)}</div></div></div></div>`;
}

const ENGINE_DEMO = `
<div class="box">
  <div class="row wrap"><span class="pill on">🎒 Perlengkapan</span><span class="pill">🧃 Konsumsi</span><span class="pill">🎁 Hadiah</span><span class="pill">📚 Buku</span></div>
  <h3 style="margin-top:12px">💼 Kantor — tugas hari ini</h3>
  <div class="task"><div class="tt">📄 Rekonsiliasi PPh 21 Januari</div><div class="mut">⏱ Tenggat 2 hari · 💰 Rp1,2 jt · ⭐ +3 reputasi</div></div>
  <div class="task late"><div class="tt">⚠️ SPT Masa PPN terlambat</div><div class="mut">🔒 Denda bila lewat besok</div></div>
  <div class="slots">
    <div class="slot" style="--rc:#b8bec9"><span class="si">👓</span><span class="sn">Kacamata</span></div>
    <div class="slot" style="--rc:#4f9dff"><span class="si">👔</span><span class="sn">Dasi</span></div>
    <div class="slot" style="--rc:#c084fc"><span class="si">⌚</span><span class="sn">Jam</span></div>
    <div class="slot" style="--rc:#ff9f43"><span class="si">🖋️</span><span class="sn">Pena</span></div>
  </div>
  <button class="opt"><b>A</b>Faktur pajak diterbitkan paling lambat akhir bulan berikutnya.</button>
  <button class="opt good"><b>B</b>Faktur pajak dibuat saat penyerahan barang/jasa. ✅</button>
  <button class="opt bad"><b>C</b>Faktur pajak tidak wajib bagi PKP. ❌</button>
  <div class="statline"><span>📈 Keahlian Pajak</span><b>Lv 4</b></div>
  <div class="bar"><i style="width:62%"></i></div>
  <div class="row wrap" style="margin-top:12px;gap:8px">
    <button class="btn gold">▶ Berangkat kerja</button><button class="btn">📖 Kitab Aturan</button>
    <button class="btn green">✅ Terima</button><button class="btn red">❌ Tolak</button>
    <button class="btn ghost sm">⚙️ Atur</button><button class="btn" disabled>🔒 Terkunci</button>
  </div>
  <div class="row wrap" style="margin-top:10px;gap:6px"><span class="tag">🇮🇩 Indonesia</span><span class="tag">🇸🇬 Singapura</span><span class="chip">🤝 Relasi +2</span><span class="rar" style="--rc:#c084fc">Epic</span></div>
</div>`;

export function mountUikit() {
  document.documentElement.classList.add('u-kit-on');
  const root = document.createElement('div');
  root.id = 'ukd';
  root.setAttribute('data-ll-uikit', '');
  const emojiCount = Object.keys(EMOJI).length + Object.keys(FLAGS).length;
  root.innerHTML = `
  <style>
    html.u-kit-on, html.u-kit-on body { overflow: auto !important; height: auto !important; }
    html.u-kit-on #app, html.u-kit-on #ll-intro, html.u-kit-on .ll-portrait-guard { display: none !important; }
    #ukd { position: relative; z-index: 1; min-height: 100vh; padding: 28px clamp(16px, 4vw, 56px) 80px; color: var(--u-ink-1);
      background: radial-gradient(120% 60% at 80% -10%, rgba(166,38,57,.22), transparent 55%), radial-gradient(90% 50% at 0% 0%, rgba(111,182,255,.14), transparent 60%), var(--u-bg-0); }
    #ukd .uk-hero { padding: 26px 28px; }
    #ukd .uk-hero h1 { margin: 8px 0 8px; font-size: clamp(26px, 3.4vw, 40px); }
    #ukd .uk-hero p { margin: 0 0 18px; color: var(--u-ink-2); max-width: 760px; line-height: 1.55; font-size: 15px; }
    #ukd .uk-row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
    #ukd .uk-grid { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); }
    #ukd .uk-sw { display: grid; grid-template-columns: 44px 1fr; gap: 2px 12px; align-items: center; padding: 10px; border-radius: var(--u-rad-m); background: var(--u-bg-1); border: 1px solid var(--u-line); }
    #ukd .uk-sw i { grid-row: span 2; width: 44px; height: 44px; border-radius: var(--u-rad-s); border: 1px solid var(--u-line-2); }
    #ukd .uk-sw b { font-size: 13px; }
    #ukd .uk-sw code { font: 11.5px var(--u-font-mono); color: var(--u-ink-3); }
    #ukd .uk-type > * { margin: 0 0 10px; }
    #ukd .uk-cards { display: flex; flex-wrap: wrap; gap: 16px; }
    #ukd .uk-icons { display: grid; gap: 6px; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); }
    #ukd .uk-ic { display: flex; align-items: center; gap: 8px; padding: 7px 9px; border-radius: var(--u-rad-s); background: var(--u-bg-1); border: 1px solid var(--u-line); font-size: 20px; }
    #ukd .uk-ic small { font: 12px var(--u-font); color: var(--u-ink-3); }
    #ukd .uk-two { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); align-items: start; }
    #ukd .uk-stage { position: relative; height: 230px; border-radius: var(--u-rad-l); overflow: hidden; background: url(art/hero/aruna/scene.png) center/cover; }
    #ukd .uk-stage .u-vn { position: absolute; left: 16px; right: 16px; bottom: 16px; }
    #ukd .uk-hud { display: flex; flex-wrap: wrap; gap: 8px; padding: 10px; border-radius: var(--u-rad-l); background: url(art/hero/satya/scene.png) center 30%/cover; }
  </style>
  <section class="u-panel uk-hero">
    <div class="u-eyebrow"><span class="u-jp">本懐</span> · Sistem desain Neraca Malam</div>
    <h1>Galeri UI Kit <span style="color:var(--u-gold)">U0</span></h1>
    <p>Fondasi antarmuka 本懐 Phantasy: permukaan gelap berlapis bernuansa malam Jakarta, garis tipis bersudut, aksen emas dan motif bintang empat sudut dari logo. Huruf judul Montserrat, teks & angka Inter, kanji serif Jepang. ${emojiCount} emoji mesin tampil sebagai ikon @mdi/js.</p>
    <div class="uk-row">
      ${button({ label: 'Masuk ke Game', variant: 'primary', iconName: 'play', attrs: 'data-go="game"' })}
      ${button({ label: 'Cek Parity', variant: 'secondary', iconName: 'ok', attrs: 'data-go="parity"' })}
      ${chip('Satya', { tone: 'bad', iconName: 'star4' })}${chip('Aruna', { iconName: 'star4' })}
    </div>
  </section>

  ${sectionHead('Palet & token warna', 'src/ui/tokens.css')}
  ${SWATCHES.map(([g, list]) => `<div class="u-eyebrow" style="margin:14px 0 8px">${esc(g)}</div><div class="uk-grid">${list.map(swatchHtml).join('')}</div>`).join('')}
  <div class="u-eyebrow" style="margin:14px 0 8px">Rarity (sama dengan mesin)</div>
  <div class="uk-row">${RARITIES.map((r) => rarityBadge(r)).join('')}</div>

  ${sectionHead('Tipografi')}
  <div class="u-panel uk-type">
    <h1>Judul tampilan 34 — Montserrat 800</h1>
    <h2>Judul halaman 27 — Kantor Nusantara Tax Advisory</h2>
    <h3 class="u-sec__title">Kepala bagian — huruf kapital berjarak</h3>
    <p style="font-size:15px;line-height:1.6;color:var(--u-ink-1)">Paragraf 15 px Inter. Faktur pajak dibuat pada saat penyerahan barang kena pajak atau jasa kena pajak; keterlambatan dikenai sanksi administrasi.</p>
    <p style="font-size:14px;color:var(--u-ink-2)">Teks kedua 14 px — batas minimum paragraf A0b.</p>
    <p style="font-size:12px;color:var(--u-ink-3);letter-spacing:.14em;text-transform:uppercase;font-weight:700">Label 12 px</p>
    <div class="uk-row"><span class="u-num">Rp 12.480.000</span><span class="u-num" style="color:var(--u-gold)">★ 1.250</span><span class="u-jp" style="font-size:34px;font-weight:700">本懐</span></div>
  </div>

  ${sectionHead('Tombol', 'utama · kedua · hantu · bahaya · sukses · ikon')}
  <div class="u-panel">
    <div class="uk-row">
      ${button({ label: 'Berangkat kerja', variant: 'primary', iconName: 'work' })}
      ${button({ label: 'Kitab Aturan', variant: 'secondary', iconName: 'book' })}
      ${button({ label: 'Nanti saja', variant: 'ghost' })}
      ${button({ label: 'Hapus simpanan', variant: 'danger', iconName: 'bad' })}
      ${button({ label: 'Terima tawaran', variant: 'success', iconName: 'ok' })}
      ${button({ label: 'Pengaturan', variant: 'secondary', iconName: 'cog', iconOnly: true })}
      ${button({ label: 'Terkunci', variant: 'primary', iconName: 'lock', disabled: true })}
    </div>
    <div class="uk-row" style="margin-top:12px">
      ${button({ label: 'Kecil', variant: 'secondary', size: 'sm' })}
      ${button({ label: 'Besar — Mulai karier', variant: 'primary', size: 'lg', iconName: 'play' })}
    </div>
  </div>

  ${sectionHead('Panel, tab, daftar')}
  <div class="uk-two">
    <div class="u-panel u-panel--hero">
      ${tabs([{ id: 'eq', label: 'Perlengkapan', iconName: 'gear' }, { id: 'cons', label: 'Konsumsi', iconName: 'gift', count: 3 }, { id: 'book', label: 'Buku', iconName: 'book' }], 'eq', { attrs: 'id="uk-tabs"' })}
      <div id="uk-tabout" class="u-list" style="margin-top:12px">
        ${listItem({ title: 'Pena Emas Satya', meta: 'Legendary · +8% presisi audit', iconName: 'edit', trail: 'Dipakai' })}
        ${listItem({ title: 'Tablet Buku Besar', meta: 'Epic · +6% kecepatan', iconName: 'doc', trail: 'Rp4,2 jt', button: true })}
        ${listItem({ title: 'Jam Tangan Klasik', meta: 'Rare · +2 karisma', iconName: 'clock', trail: 'Rp1,1 jt', button: true })}
      </div>
      <p style="color:var(--u-ink-3);font-size:12.5px;margin:10px 0 0">Tab bisa diklik, dipilih dengan panah kiri/kanan, atau digeser jari.</p>
    </div>
    <div class="u-panel">
      ${sectionHead('Bar stat & progres')}
      <div class="u-statrow"><span>Keahlian pajak</span>${bar(0.72, { label: 'Keahlian pajak' })}<b>72</b></div>
      <div class="u-statrow" style="margin-top:10px"><span>Reputasi</span>${bar(0.45, { tone: 'gold' })}<b>450</b></div>
      <div class="u-statrow" style="margin-top:10px"><span>Energi</span>${bar(0.3, { tone: 'ok' })}<b>30%</b></div>
      <div class="u-statrow" style="margin-top:10px"><span>Tekanan</span>${bar(0.85, { tone: 'bad' })}<b>85%</b></div>
      <div class="u-statrow" style="margin-top:10px"><span>Ikatan tokoh</span>${bar(0.6, { tone: 'hero', thick: true })}<b>Lv 3</b></div>
      ${sectionHead('Lencana & chip')}
      <div class="uk-row">${chip('Hari ini', { tone: 'gold', iconName: 'calendar' })}${chip('Lulus', { tone: 'ok', iconName: 'ok' })}${chip('Terlambat', { tone: 'bad', iconName: 'alert' })}${chip('Butuh energi', { tone: 'warn', iconName: 'energy' })}${chip('PPh 21')}</div>
    </div>
  </div>

  ${sectionHead('Bar status (contoh U1)')}
  <div class="uk-hud">
    ${resPill({ kind: 'money', label: 'Saldo', value: 'Rp6,0 jt' })}
    ${resPill({ kind: 'energy', label: 'Energi', value: '82 / 100' })}
    ${resPill({ kind: 'rep', label: 'Reputasi', value: '1.250' })}
    ${resPill({ kind: 'rank', label: 'Pangkat', value: 'Magang' })}
    ${resPill({ kind: 'rank', label: 'Tanggal', value: 'Th1 · Jan Mg1', iconName: 'calendar' })}
  </div>

  ${sectionHead('Kartu karakter berbingkai rarity', '7 tingkat')}
  <div class="uk-cards">${CARDS.map((c, i) => ccard(c, Math.min(5, i))).join('')}</div>

  ${sectionHead('Kotak dialog (U2)')}
  <div class="uk-stage"><div class="u-vn"><span class="u-vn__name">Aruna</span>Neraca boleh seimbang, tapi aku tidak akan kalah darimu di ujian brevet nanti, Satya!${icon('down', { cls: 'u-vn__next' })}</div></div>

  ${sectionHead('Modal, toast, tooltip, keadaan kosong')}
  <div class="uk-two">
    <div class="u-panel">
      <div class="uk-row">
        ${button({ label: 'Buka modal', variant: 'secondary', iconName: 'info', attrs: 'data-demo="modal"' })}
        ${button({ label: 'Konfirmasi', variant: 'secondary', iconName: 'alert', attrs: 'data-demo="confirm"' })}
        ${button({ label: 'Toast beruntun', variant: 'secondary', iconName: 'bell', attrs: 'data-demo="toast"' })}
        <span class="u-chip" tabindex="0" data-u-tip="Reputasi naik bila tugas selesai tepat waktu">${icon('help')} Arahkan ke sini</span>
      </div>
    </div>
    <div class="u-panel">${emptyState({ title: 'Tas kosong', text: 'Beli di menu Belanja atau dapatkan dari quest.', iconName: 'gear', action: button({ label: 'Buka Belanja', variant: 'secondary', size: 'sm', iconName: 'shop' }) })}</div>
  </div>

  ${sectionHead('Elemen mesin sesudah U0', 'gaya global — tanpa mengubah kode mesin')}
  ${ENGINE_DEMO}

  ${sectionHead(`Ikon pengganti emoji (${emojiCount})`, 'src/ui/iconData.js')}
  <div class="uk-icons">${[...Object.keys(EMOJI), ...Object.keys(FLAGS)].map((e) => `<div class="uk-ic">${emojiIconHtml(e)}<small data-u-noicon>${esc(e)}</small></div>`).join('')}</div>
  `;
  document.body.appendChild(root);

  root.addEventListener('click', async (e) => {
    const go = e.target.closest('[data-go]');
    if (go) {
      location.href = location.pathname + (go.dataset.go === 'parity' ? '?parity' : '');
      return;
    }
    const d = e.target.closest('[data-demo]');
    if (!d) return;
    if (d.dataset.demo === 'modal') {
      modal({
        title: 'Naik pangkat!',
        body: `<p>Selamat, kamu kini <b style="color:var(--u-gold-hi)">Junior Associate</b>. Gaji pokok naik dan menu Tim terbuka.</p>${bar(0.35, { tone: 'gold' })}`,
        actions: [{ label: 'Lihat Tim', variant: 'secondary', value: 'team' }, { label: 'Lanjut', variant: 'primary', value: 'ok' }],
        onAction: (v) => v && toast(`Dipilih: ${v}`, { tone: 'ok' }),
      });
    }
    if (d.dataset.demo === 'confirm') {
      const ok = await confirmDialog({ title: 'Hapus simpanan?', body: 'Simpanan ini tidak bisa dikembalikan.', okLabel: 'Hapus', danger: true });
      toast(ok ? 'Simpanan dihapus (contoh)' : 'Dibatalkan', { tone: ok ? 'bad' : '' });
    }
    if (d.dataset.demo === 'toast') {
      toast('Tugas selesai: +Rp1,2 jt', { tone: 'ok', iconName: 'money' });
      toast('Reputasi +3', { iconName: 'rep' });
      toast('Energi tinggal 20%', { tone: 'warn' });
      toast('Rival naik pangkat!', { tone: 'bad', iconName: 'rival' });
      toast('Antrean: muncul setelah yang lain hilang', { iconName: 'bell' });
    }
  });

  const tabsEl = root.querySelector('#uk-tabs');
  bindTabs(tabsEl, (id) => toast(`Tab: ${id}`, { duration: 1200 }), { swipeArea: root.querySelector('#uk-tabout') });
  void RARITY_LABEL;
}
