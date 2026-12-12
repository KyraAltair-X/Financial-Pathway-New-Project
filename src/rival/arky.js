import {
  buildC3SyncSignature,
  collectArkyRequiredCerts,
  computeArkyCapStats,
  computeC3TeamBonus,
  computeRivalIcStats,
  evaluateArkyUnlockProgress,
  pickRivalTopSpecs,
} from './c3Logic.js';
import {
  buildRivalLookObject,
  getCurrentRivalId,
  getEngineSave,
  prewarmRivalAssets,
  renderHeroSpritePortraitHtml,
} from './dialog.js';
import { ensureRivalState, getRivalProfile, isRivalDebugEnabled } from './state.js';

let arkyHooksInstalled = false;
let staticDataRegistered = false;
let cachedArkyDef = null;
let lastC3SyncSig = null;
let cachedPenaState = { eqPena: undefined, invLen: -1, invRef: null, day: -1, hasPena: false };
let cachedStaffState = { sig: '', day: -1, partnerIds: [], rivalSpecs: [], rivalRecruited: false };

export const ARKY_FULL_TITLE =
  'Prof. Dr. Arky Ristiandicta, S.E., S.H., Ak., M.Ak., M.H., M.B.A., LL.M., Ph.D., CA, CPA, CPMA, FCCA, CFA, FCMA, CGMA, CTA, ADIT, CIA, CISA, FRM';

export const ARKY_INDONESIAN_LICENSES = [
  'Penilai Publik (properti & bisnis)',
  'Akuntan Publik',
  'Akuntan Berpraktik',
  'Kuasa Hukum Pengadilan Pajak (termasuk kepabeanan & cukai)',
  'Advokat',
  'Ahli Kepabeanan',
];

export const ARKY_REKAM_JEJAK = [
  'Tak terkalahkan di Pengadilan Pajak, baik sengketa pajak maupun kepabeanan dan cukai',
  'Memimpin perundingan MAP dan APA lintas negara',
  'Kuasa dan ahli dalam arbitrase internasional',
  'Penilai untuk transaksi lintas negara dan IPO dual listing',
  'Advokat sengketa korporasi dan keuangan',
  'Pembicara tetap di forum pajak dan keuangan dunia',
];

export const ARKY_TROPHY_REQS = [
  'b-court',
  'b-adv',
  'b-ahli',
  'b-apa',
  'g-branch',
  'j-myth',
  'rv-moot',
  'rv-best',
  'r-rekrut',
];

export const ARKY_PROFILE = {
  id: 'arky',
  n: 'Prof. Dr. Arky Ristiandicta',
  fullTitle: ARKY_FULL_TITLE,
  epithet: 'Sang Arsitek',
  role: 'Sang Arsitek · Penasihat Lintas Profesi',
  idCertSummary: 'Brevet A, B, C · Konsultan Pajak Sertifikat C (UKP A–C) · anggota asosiasi profesi',
  licenses: ARKY_INDONESIAN_LICENSES,
  rekamJejak: ARKY_REKAM_JEJAK,
  career:
    'Mantan pegawai DJP, lalu perusahaan swasta nasional, perusahaan PMA, kantor konsultan pajak, hingga BUMN terbuka yang multinasional dan tercatat di dua bursa',
  bio:
    'Mantan pegawai DJP yang menempuh hampir semua sisi dunia pajak dan keuangan. Tak pernah kalah di Pengadilan Pajak, memimpin perundingan MAP dan APA lintas negara, dan menjadi kuasa di arbitrase internasional. Namanya disegani di forum keuangan dunia. Kabarnya, dialah yang merancang jalur yang sedang kamu tempuh.',
  traitName: 'Arsitek Segala Lini',
  traitDesc: '+12% akurasi tim untuk seluruh tugas di semua badan usaha & memperkuat keyakinan Majelis di persidangan.',
  scheduleLabel: 'Sabtu malam di Lounge',
};

function evalEngine(code) {
  try {
    return (0, eval)(code);
  } catch {
    return null;
  }
}

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildArkyLookObject() {
  const look = {
    g: 'm',
    hair: 'slick',
    hc: '#141926',
    skin: '#e8c4a4',
    eye: '#1e2b4d',
    suit: '#11141e',
    shirt: '#f8fafc',
    tie: '#1e3a8a',
    glasses: false,
    cid: 'arky',
    rar: 6,
    sig: {
      aura: '#ff7ad9',
      coat: '#10131f',
      brooch: '#ffd54a',
      pocketsq: '#4fd1ff',
      star: 3,
      prop: 'law',
      title: 'Sang Arsitek',
    },
  };
  try {
    Object.defineProperty(look, '__llWho', { value: 'arky', enumerable: false, configurable: true });
    Object.defineProperty(look, '__llIsArky', { value: true, enumerable: false, configurable: true });
  } catch {
    // Non-fatal
  }
  return look;
}

export function getArkyRequirementSpec() {
  const certs = evalEngine(`
    (function(){
      if (typeof PROGRAMS === 'undefined' || typeof EXAMS === 'undefined') return [];
      return window.__llCollectArkyCerts(PROGRAMS, EXAMS);
    })()
  `) || [];
  return {
    certs,
    trophies: ARKY_TROPHY_REQS,
    met: ['kirana', 'ratu'],
    minRep: 800,
  };
}

export function getArkyProgressForSave(save = getEngineSave()) {
  const reqs = getArkyRequirementSpec();
  return evaluateArkyUnlockProgress(reqs, save);
}

function getEngineTopicKeys() {
  const keys = evalEngine('typeof TOPICS === "object" && TOPICS ? Object.keys(TOPICS) : null');
  if (Array.isArray(keys) && keys.length) return keys;
  return [
    'pph_op',
    'kup_pp',
    'pph_potput',
    'ppn',
    'bea_meterai',
    'pph_badan',
    'akuntansi',
    'pbb_p5l',
    'pph_badan_intl',
    'pajak_intl',
    'etika',
    'adv_global',
    'bisnis',
  ];
}

function buildArkyIcDefinition() {
  if (cachedArkyDef) return cachedArkyDef;
  const scapSS = evalEngine('typeof SCAP !== "undefined" ? SCAP.SS : 99') || 99;
  const rarStatFn = (r) => 1 + 0.08 * r;
  const { stats } = computeArkyCapStats(scapSS, rarStatFn);
  const reqs = getArkyRequirementSpec();
  const allUnlock = [
    ...reqs.certs.map((cert) => ({ cert })),
    ...reqs.trophies.map((tro) => ({ tro })),
    { met: 'kirana' },
    { met: 'ratu' },
    { rep: reqs.minRep },
  ];

  cachedArkyDef = {
    id: 'arky',
    n: ARKY_PROFILE.n,
    role: ARKY_PROFILE.role,
    rar: 6,
    rahasia: true,
    grade: 'SS',
    stats,
    spec: getEngineTopicKeys(),
    loc: 'lounge',
    days: [5], // Sabtu malam saja
    likes: ['g_buku', 'g_kopi'],
    comm: 0.3,
    biz: ['kkp', 'kja', 'kap', 'kjpp', 'ppjk'],
    ap: true,
    gift100: 'pena_arsitek',
    bio: ARKY_PROFILE.bio,
    look: buildArkyLookObject(),
    unlock: { all: allUnlock },
    uh: 'Tuntaskan seluruh penguasaan profesi & pencapaian tertinggi untuk membukanya.',
    lines: {
      meet:
        'Jadi kamu yang menaklukkan rivalmu, lalu mengajaknya berjalan bersama. Duduklah. Tidak banyak yang sampai ke meja ini.',
      r20:
        'Saya pernah duduk di semua sisi meja pajak: pemeriksa, wajib pajak, konsultan, sampai direksi. Pelajarannya sama: integritas lebih mahal daripada tarif.',
      r50:
        'Di Pengadilan Pajak, di meja MAP, di ruang arbitrase — argumen terbaik selalu yang paling jujur.',
      r80:
        'Dua bursa, banyak negara, satu standar kejujuran. Itu pekerjaan saya dulu. Sekarang itu pekerjaan kita.',
      r100:
        'Pena ini menemani saya dari ruang pemeriksaan sampai ruang direksi. Sekarang giliranmu menulis jalannya.',
    },
  };
  return cachedArkyDef;
}

function buildRivalIcDefinition(save) {
  const r = ensureRivalState(save, { isNewGame: false });
  const rivalId = r.id === 'satya' ? 'satya' : 'aruna';
  const profile = getRivalProfile(rivalId);
  const effFn = evalEngine('typeof eff === "function" ? eff : null');
  const stats = computeRivalIcStats(save, effFn);
  const specs = pickRivalTopSpecs(save);
  const look = buildRivalLookObject(rivalId);
  look.cid = 'rival';
  look.rar = 6;
  look.sig = {
    aura: '#ff7ad9',
    coat: rivalId === 'satya' ? '#1c2541' : '#1e3a8a',
    brooch: '#ffd54a',
    star: 2,
    prop: rivalId === 'satya' ? 'calc' : 'law',
    title: profile.epithet,
  };

  return {
    id: 'rival',
    n: profile.name,
    role: `${profile.epithet} · ${r.firm || profile.firm}`,
    rar: 6,
    grade: 'SS',
    stats,
    spec: specs,
    loc: rivalId === 'aruna' ? 'jazz' : 'catur',
    days: [1, 3, 5],
    likes: rivalId === 'aruna' ? ['g_kopi', 'g_bunga'] : ['g_teh', 'g_buku'],
    comm: 0.25,
    biz: ['kkp', 'kja', 'kap'],
    ap: true,
    bio: `${profile.bio} Ciri khusus: Rival Sejati (+8% akurasi tim pada topik keahlian & Latihan Bersama tiap Jumat).`,
    look,
    lines: {
      meet:
        rivalId === 'aruna'
          ? 'Sekarang kita resmi berjalan sejajar, rekan. Jangan harap aku berhenti mendorongmu lebih tinggi!'
          : 'Dari meja sebelah saat magang hingga puncak profesi. Senang akhirnya bisa berdiskusi setara denganmu.',
      r20:
        rivalId === 'aruna'
          ? 'Ritme analisis kita makin menyatu. Kalau lawan melihat kita berdua di berkas yang sama, mereka pasti berpikir dua kali.'
          : 'Sinergi kita membuat pembagian telaah kasus jauh lebih presisi dan efisien.',
      r50:
        rivalId === 'aruna'
          ? 'Satu firma denganmu? Siapkan saja perkara paling sulit — aku siap berjaga di sisimu!'
          : 'Kalau kita satu tim, tidak ada lagi yang bisa menyaingi kita.',
      r80:
        rivalId === 'aruna'
          ? 'Jujur saja, tidak ada orang lain yang lebih kupercaya menjaga garis belakang selain kamu.'
          : 'Standar ketelitian kita saling menjaga. Kolaborasi ini adalah investasi terbaik sepanjang karierku.',
      r100:
        rivalId === 'aruna'
          ? 'Dari saingan di angkatan Brevet sampai mitra seumur karier. Ayo tulis sejarah baru di dunia perpajakan!'
          : 'Apa pun perubahan regulasi dan sengketa di depan, kita menghadapinya sebagai satu tim yang utuh.',
    },
  };
}

function invalidateC3Caches({ resetStatic = false } = {}) {
  lastC3SyncSig = null;
  cachedPenaState.eqPena = undefined;
  cachedStaffState.sig = '';
  if (resetStatic) {
    staticDataRegistered = false;
    cachedArkyDef = null;
  }
}

function registerC3StaticData() {
  if (staticDataRegistered) return;
  const done = evalEngine(`
    (function(){
      if (typeof TRAITS === 'object' && TRAITS) {
        TRAITS.all5 = '+5% semua stat efektif';
      }
      if (typeof ITEMS !== 'undefined' && ITEMS instanceof Map) {
        ITEMS.set('pena_arsitek', {
          id: 'pena_arsitek',
          kind: 'equip',
          slot: 'pena',
          n: 'Pena Sang Arsitek',
          r: 'legendary',
          p: 0,
          st: { ANL: 5, TEL: 5, KOM: 5, KAR: 5, INT: 5, NET: 5, STA: 5 },
          tr: ['all5'],
          d: 'Pena berukir emas milik Prof. Dr. Arky Ristiandicta. Memberi +5% pada semua stat efektif saat dipakai.'
        });
      }
      if (typeof EQV === 'object' && EQV) {
        EQV.pena_arsitek = { pen: '#11131a', cap: '#ffd700' };
      }
      if (typeof TROPHIES !== 'undefined' && Array.isArray(TROPHIES)) {
        const extra = [
          {
            id: 'r-akui',
            t: 'platinum',
            n: 'Pengakuan Sang Rival',
            d: 'Menangkan Duel Puncak Bab 5 dan raih pengakuan dari Rival.',
            c: () => Boolean(typeof S !== 'undefined' && S && S.rival && S.rival.bab >= 6)
          },
          {
            id: 'r-rekrut',
            t: 'gold',
            n: 'Rekan Sejati',
            d: 'Rekrut Rival sebagai partner setelah memenangkan Bab 5.',
            c: () => Boolean(typeof S !== 'undefined' && S && S.rival && S.rival.recruited)
          },
          {
            id: 'arky-meet',
            t: 'platinum',
            hidden: true,
            n: 'Bertemu Sang Arsitek',
            d: 'Temui Prof. Dr. Arky Ristiandicta secara langsung di Lounge.',
            c: () => Boolean(typeof S !== 'undefined' && S && S.icd && S.icd.arky && S.icd.arky.met)
          }
        ];
        extra.forEach(function(tr){
          if (!TROPHIES.some(function(x){ return x.id === tr.id; })) {
            const idx = TROPHIES.findIndex(function(x){ return x.id === 'p-legend'; });
            if (idx >= 0) TROPHIES.splice(idx, 0, tr);
            else TROPHIES.push(tr);
          }
        });
      }
      return Boolean(typeof ITEMS !== 'undefined' && ITEMS instanceof Map && ITEMS.has('pena_arsitek'));
    })()
  `);
  if (done) staticDataRegistered = true;
}

export function syncC3Registrations({ force = false } = {}) {
  registerC3StaticData();
  const save = getEngineSave();
  const arkyPresent = evalEngine('typeof ICS !== "undefined" && typeof ICS_LOCK !== "undefined" && (ICS.has("arky") || ICS_LOCK.has("arky"))');

  if (!save) {
    if (!force && lastC3SyncSig === 'no-save' && arkyPresent) return;
    lastC3SyncSig = 'no-save';
  } else {
    const partnerIds = evalEngine(`
      (function(){
        const set = new Set();
        if (typeof allPartners === 'function') (allPartners() || []).forEach(function(id){ if (id) set.add(id); });
        const e = typeof entCur === 'function' ? entCur() : null;
        if (e && Array.isArray(e.partners)) e.partners.forEach(function(id){ if (id) set.add(id); });
        if (S && Array.isArray(S.partners)) S.partners.forEach(function(id){ if (id) set.add(id); });
        return Array.from(set);
      })()
    `) || [];

    const sig = buildC3SyncSignature(save, partnerIds);
    if (!force && lastC3SyncSig === sig && arkyPresent) {
      return;
    }
    lastC3SyncSig = sig;
    cachedPenaState.eqPena = undefined;
    cachedStaffState.sig = '';
  }

  const arkyDef = buildArkyIcDefinition();
  window.__llArkyDef = arkyDef;

  if (save?.rival && save.rival.bab >= 6) {
    const rivalDef = buildRivalIcDefinition(save);
    window.__llRivalIcDef = rivalDef;
    evalEngine(`
      (function(){
        const rd = window.__llRivalIcDef;
        delete window.__llRivalIcDef;
        if (rd && typeof ICS !== 'undefined' && ICS instanceof Map) {
          ICS.set('rival', rd);
          if (typeof ICS_LOCK !== 'undefined') ICS_LOCK.delete('rival');
          if (typeof NPC === 'object' && NPC) NPC.rival = { n: rd.n, role: rd.role, look: rd.look };
          if (typeof CHAINS === 'object' && CHAINS) {
            CHAINS.rival = [
              { need: 10, t: 'Uji tanding berdua', intro: ['Sudah lama kita beradu di ruang terpisah. Sekarang mari uji dua soal dari topik terkuatku!'], obj: { type: 'gen', topics: rd.spec, n: 2, k: 1 }, rw: { aff: 8, st: { ANL: 3, TEL: 2 }, m: 2500000 } },
              { need: 30, t: 'Jeda kopi rekan sejawat', intro: ['Sesekali kita perlu keluar dari berkas sengketa. Bawakan bingkisan kesukaanku kalau sempat mampir ke toko.'], obj: { type: 'gift', item: rd.likes[0] || 'g_kopi' }, rw: { aff: 10, st: { KOM: 3, KAR: 2 } } },
              { need: 60, t: 'Kisah ' + rd.n + ': Mandat puncak', intro: ['Ada gelombang perkara bernilai tinggi minggu ini. Tuntaskan 3 tugas dalam 5 hari bersama jaringan kita.'], obj: { type: 'work', ty: 'any', n: 3, days: 5 }, rw: { aff: 15, st: { ANL: 3, KPM: 3 }, loot: 'high' } }
            ];
          }
          if (S && S.icd && !S.icd.rival) {
            S.icd.rival = { aff: 60, met: true, lv: 5, xp: 0, grade: 'SS', stats: Object.assign({}, rd.stats), earned: 0, ranks: {}, hang: -1, gift: -1 };
          } else if (S && S.icd && S.icd.rival) {
            S.icd.rival.met = true;
            S.icd.rival.grade = 'SS';
            S.icd.rival.aff = Math.max(60, S.icd.rival.aff || 0);
            S.icd.rival.stats = Object.assign({}, rd.stats);
          }
        }
      })()
    `);
  } else {
    evalEngine(`
      (function(){
        if (typeof ICS !== 'undefined' && ICS instanceof Map) ICS.delete('rival');
        if (typeof ICS_LOCK !== 'undefined' && ICS_LOCK instanceof Map) ICS_LOCK.delete('rival');
      })()
    `);
  }

  evalEngine(`
    (function(){
      const ad = window.__llArkyDef;
      delete window.__llArkyDef;
      if (!ad) return;
      const hasMet = Boolean(S && S.icd && S.icd.arky && S.icd.arky.met);
      const isKnown = Boolean(S && ((typeof unlockOK === 'function' && unlockOK(ad.unlock)) || (S.icu && S.icu.arky) || hasMet));
      if (isKnown && typeof ICS !== 'undefined' && ICS instanceof Map) {
        ICS.set('arky', ad);
        if (typeof ICS_LOCK !== 'undefined') ICS_LOCK.delete('arky');
      } else {
        if (typeof ICS !== 'undefined' && ICS instanceof Map) ICS.delete('arky');
        if (typeof ICS_LOCK !== 'undefined' && ICS_LOCK instanceof Map) ICS_LOCK.set('arky', ad);
      }
      if (typeof NPC === 'object' && NPC) NPC.arky = { n: ad.n, role: ad.role, look: ad.look };
      if (typeof CHAINS === 'object' && CHAINS && !CHAINS.arky) {
        CHAINS.arky = [
          { need: 10, t: 'Audit sang arsitek', intro: ['Mari uji ketajamanmu membaca dua ketentuan kunci lintas batas.'], obj: { type: 'gen', topics: ['pajak_intl', 'pph_badan_intl'], n: 2, k: 1 }, rw: { aff: 8, st: { ANL: 3, INT: 2 }, m: 4000000 } },
          { need: 30, t: 'Catatan di balik meja', intro: ['Buku yang tepat pada waktu yang tepat sering membuka solusi yang tidak tertulis di pasal mana pun.'], obj: { type: 'gift', item: 'g_buku' }, rw: { aff: 10, st: { TEL: 3, NET: 3 } } },
          { need: 60, t: 'Mandat lintas negara', intro: ['Selesaikan tiga tugas apa pun dalam lima hari. Kita lihat seberapa rapi eksekusi timmu.'], obj: { type: 'work', ty: 'any', n: 3, days: 5 }, rw: { aff: 15, st: { KOM: 3, KPM: 3 }, loot: 'high' } }
        ];
      }
    })()
  `);
}

export function openArkyDossierModal() {
  const save = getEngineSave();
  const ic = evalEngine('typeof ICS !== "undefined" ? ICS.get("arky") : null') || buildArkyIcDefinition();
  const x = evalEngine('typeof icd === "function" ? icd("arky") : null') || { aff: 0, met: false, lv: 1, grade: 'SS', stats: ic.stats };
  let portraitHtml = renderHeroSpritePortraitHtml('arky', 'smile', { size: 'card' });
  if (!portraitHtml && ic?.look) {
    window.__llTmpArkyLook = ic.look;
    portraitHtml =
      evalEngine('typeof portrait === "function" && window.__llTmpArkyLook ? portrait(window.__llTmpArkyLook, "smile") : ""') ||
      '';
    delete window.__llTmpArkyLook;
  }
  const rawStats =
    x.stats && Object.keys(x.stats).length
      ? x.stats
      : ic.stats && Object.keys(ic.stats).length
      ? ic.stats
      : ARKY_PROFILE.stats || {};
  const statEntries = Object.entries(rawStats);

  const html = `
    <div class="ll-arky-dossier">
      <div class="ll-arky-head">
        <div class="ll-arky-portrait uqf rf-mythic rf-rahasia" data-rl="RAHASIA">
          ${portraitHtml || '<div class="ll-car-rival-monogram">A</div>'}
        </div>
        <div class="ll-arky-meta">
          <div class="ll-arky-badges">
            <span class="ll-arky-pill-rahasia">👑 RAHASIA · MYTHIC</span>
            <span class="ll-rv-bab-pill">Grade SS · Lv.${x.lv || 1}</span>
          </div>
          <h3>${escapeHtml(ARKY_PROFILE.n)}</h3>
          <div class="ll-arky-titles">${escapeHtml(ARKY_PROFILE.fullTitle)}</div>
          <div class="mut" style="margin-top:4px">📍 ${escapeHtml(ARKY_PROFILE.scheduleLabel)} · Afinitas ${x.aff || 0}/100</div>
        </div>
      </div>

      <div class="ll-arky-section">
        <b>✨ Ciri Khusus · ${escapeHtml(ARKY_PROFILE.traitName)}</b>
        <p>${escapeHtml(ARKY_PROFILE.traitDesc)}</p>
      </div>

      <div class="ll-arky-section">
        <b>📊 Stat Puncak Mythic (SS)</b>
        <div class="ll-arky-stats">
          ${statEntries.map(([k, v]) => `<span><b>${escapeHtml(k)}</b> ${v}</span>`).join('')}
        </div>
      </div>

      <div class="ll-arky-section">
        <b>🪪 6 Izin Profesi & Sertifikasi Indonesia</b>
        <div class="mut" style="margin-bottom:4px">${escapeHtml(ARKY_PROFILE.idCertSummary)}</div>
        <ul>
          ${ARKY_INDONESIAN_LICENSES.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}
        </ul>
      </div>

      <div class="ll-arky-section">
        <b>🏛️ Rekam Jejak</b>
        <ul>
          ${ARKY_REKAM_JEJAK.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
        </ul>
      </div>

      <div class="ll-arky-section">
        <b>🧭 Karier & Latar Belakang</b>
        <p>${escapeHtml(ARKY_PROFILE.career)}.</p>
        <p style="margin-top:4px">${escapeHtml(ARKY_PROFILE.bio)}</p>
      </div>

      <button type="button" class="btn gold" id="llArkyModalClose" style="width:100%;margin-top:8px">Tutup</button>
    </div>
  `;

  window.__llArkyDossierHtml = html;
  evalEngine(`
    (function(){
      const m = modal(window.__llArkyDossierHtml);
      delete window.__llArkyDossierHtml;
      on('#llArkyModalClose', closeModal, m);
    })()
  `);
}

export function openRivalIcDossierModal() {
  const save = getEngineSave();
  if (!save?.rival) return;
  const r = save.rival;
  const profile = getRivalProfile(r.id);
  const ic = evalEngine('typeof ICS !== "undefined" ? ICS.get("rival") : null');
  const x = evalEngine('typeof icd === "function" ? icd("rival") : null') || {};
  const specs = (ic?.spec || pickRivalTopSpecs(save)).map((tp) => {
    const label = evalEngine(`typeof TOPICS !== 'undefined' && TOPICS[${JSON.stringify(tp)}] ? TOPICS[${JSON.stringify(tp)}].n : ${JSON.stringify(tp)}`);
    return label || tp;
  });
  const portraitHtml = renderHeroSpritePortraitHtml(r.id, 'smile', { size: 'card' });
  const rawStats =
    x.stats && Object.keys(x.stats).length
      ? x.stats
      : ic?.stats && Object.keys(ic.stats).length
      ? ic.stats
      : r.stats || {};
  const statEntries = Object.entries(rawStats);

  window.__llRivalDossierHtml = `
    <div class="ll-arky-dossier">
      <div class="ll-arky-head">
        <div class="ll-arky-portrait uqf rf-mythic" data-rl="MYTHIC">
          ${portraitHtml || `<div class="ll-car-rival-monogram">${escapeHtml(profile.name[0])}</div>`}
        </div>
        <div class="ll-arky-meta">
          <div class="ll-arky-badges">
            <span class="rtag r-myth">★ MYTHIC</span>
            <span class="ll-rv-bab-pill">Grade ${escapeHtml(x.grade || 'SS')} · Lv.${x.lv || r.lv}</span>
          </div>
          <h3>${escapeHtml(profile.name)} · ${escapeHtml(profile.epithet)}</h3>
          <div class="mut">${escapeHtml(r.firm || profile.firm)} · Afinitas ${x.aff || 60}/100</div>
        </div>
      </div>
      <div class="ll-arky-section">
        <b>⚔️ Ciri Khusus · Rival Sejati</b>
        <p>+8% akurasi tim pada topik keahlian (${escapeHtml(specs.join(' & '))}) serta sesi Latihan Bersama berhadiah XP tiap Jumat tanpa penalti kalah.</p>
      </div>
      <div class="ll-arky-section">
        <b>📊 Stat Saat Ini</b>
        <div class="ll-arky-stats">
          ${statEntries.map(([k, v]) => `<span><b>${escapeHtml(k)}</b> ${v}</span>`).join('')}
        </div>
      </div>
      <div class="ll-arky-section">
        <b>📖 Profil</b>
        <p>${escapeHtml(profile.bio)}</p>
      </div>
      <button type="button" class="btn gold" id="llRivalDossierClose" style="width:100%;margin-top:8px">Tutup</button>
    </div>
  `;
  evalEngine(`
    (function(){
      const m = modal(window.__llRivalDossierHtml);
      delete window.__llRivalDossierHtml;
      on('#llRivalDossierClose', closeModal, m);
    })()
  `);
}

function enhanceRelMenuForC3(tab) {
  if (tab && tab !== 'ic') return;
  const save = getEngineSave();
  if (!save) return;
  const panel = document.getElementById('panel');
  if (!panel) return;

  // 1. Apply Rahasia frame & dossier button to unlocked Arky, and dossier button to Mythic Rival
  const itemCards = panel.querySelectorAll('.item');
  itemCards.forEach((card) => {
    const titleEl = card.querySelector('b');
    const txt = titleEl?.textContent?.trim() || '';
    if (!txt) return;

    if (txt === ARKY_PROFILE.n) {
      card.classList.add('ll-arky-rel-card');
      const uqf = card.querySelector('.uqf');
      if (uqf) {
        uqf.classList.add('rf-mythic', 'rf-rahasia');
        uqf.setAttribute('data-rl', 'RAHASIA');
      }
      const rtag = card.querySelector('.rtag');
      if (rtag) {
        rtag.className = 'rtag ll-rtag-rahasia';
        rtag.textContent = '★ RAHASIA';
      }
      if (!card.querySelector('[data-ll-arky-dossier]')) {
        card.style.cursor = 'pointer';
        card.addEventListener('click', (e) => {
          if (e.target.closest('button')) return;
          openArkyDossierModal();
        });
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn sm gold';
        btn.dataset.llArkyDossier = '1';
        btn.style.marginTop = '6px';
        btn.textContent = '📜 Lihat Profil & Lisensi Sang Arsitek';
        btn.addEventListener('click', () => openArkyDossierModal());
        card.appendChild(btn);
      }
    }

    const rivalProfile = getRivalProfile(getCurrentRivalId(save));
    if (save.rival?.bab >= 6 && txt === rivalProfile.name && !card.querySelector('[data-ll-rival-dossier]')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn sm ghost';
      btn.dataset.llRivalDossier = '1';
      btn.style.marginTop = '6px';
      btn.textContent = `⚔️ Detail Rival Sejati (${rivalProfile.name})`;
      btn.addEventListener('click', () => openRivalIcDossierModal());
      card.appendChild(btn);
    }
  });

  // 2. Replace Arky locked card in "Belum dikenal" with Rahasia x/N progress (never revealing unmet items)
  const lockCards = panel.querySelectorAll('.item.lockc');
  lockCards.forEach((card) => {
    const mut = card.querySelector('.mut')?.textContent || '';
    if (!mut.includes('Sang Arsitek')) return;
    const prog = getArkyProgressForSave(save);
    card.classList.add('ll-arky-lock-card');
    card.innerHTML = `
      <div class="sil ll-arky-lock-sil uqf rf-mythic rf-rahasia" data-rl="RAHASIA">👑</div>
      <div style="flex:1">
        <div class="row sp">
          <b>???</b>
          <span class="rtag ll-rtag-rahasia">★ RAHASIA</span>
        </div>
        <div class="mut">${escapeHtml(ARKY_PROFILE.epithet)} · Muncul ${escapeHtml(ARKY_PROFILE.scheduleLabel)}</div>
        <div class="mut" style="font-size:11.5px;color:#ffd65a;margin-top:2px">
          🔒 ${prog.metCount}/${prog.totalCount} syarat terpenuhi · syarat yang belum terpenuhi dirahasiakan
        </div>
      </div>
    `;
  });
}

export function installArkyHooks() {
  if (arkyHooksInstalled) return;
  arkyHooksInstalled = true;

  window.__llCollectArkyCerts = collectArkyRequiredCerts;
  window.__llSyncC3Registrations = syncC3Registrations;
  window.__llOpenArkyDossier = openArkyDossierModal;
  window.__llOpenRivalDossier = openRivalIcDossierModal;
  window.__llFilterLockedIc = (d) => {
    if (!d || d.id !== 'arky') return true;
    const save = getEngineSave();
    return Boolean(save?.tro?.['r-rekrut'] || save?.rival?.recruited);
  };

  window.__llInvalidateC3Caches = invalidateC3Caches;
  window.__llC3ComputeTeamAccuracyBonus = (task, directCtx = null) => {
    const save = directCtx?.save || getEngineSave();
    if (!save) return 0;

    let partnerIds;
    let topic;
    if (directCtx) {
      topic = directCtx.topic || task?.topic || null;
      const day = Number(save.day) || 0;
      const pRaw = [
        ...(Array.isArray(directCtx.allPartners) ? directCtx.allPartners : []),
        ...(Array.isArray(directCtx.entPartners) ? directCtx.entPartners : []),
        ...(Array.isArray(save.partners) ? save.partners : []),
      ];
      const rRec = save.rival?.recruited ? 1 : 0;
      const kmSum = Object.values(save.km || {}).reduce((acc, v) => acc + Math.round(Number(v) || 0), 0);
      const staffSig = `${day}|${rRec}|${kmSum}|${pRaw.join(',')}`;
      if (cachedStaffState.sig === staffSig) {
        return computeC3TeamBonus({
          partnerIds: cachedStaffState.partnerIds,
          rivalRecruited: cachedStaffState.rivalRecruited,
          rivalSpecs: cachedStaffState.rivalSpecs,
          taskTopic: topic,
        }).bonus;
      }
      const set = new Set();
      pRaw.forEach((id) => { if (id) set.add(id); });
      partnerIds = Array.from(set);
      const rivalSpecs = pickRivalTopSpecs(save, getEngineTopicKeys());
      cachedStaffState = {
        sig: staffSig,
        day,
        partnerIds,
        rivalSpecs,
        rivalRecruited: Boolean(rRec),
      };
      return computeC3TeamBonus({
        partnerIds,
        rivalRecruited: Boolean(rRec),
        rivalSpecs,
        taskTopic: topic,
      }).bonus;
    }

    partnerIds = evalEngine(`
      (function(){
        const set = new Set();
        if (typeof allPartners === 'function') (allPartners() || []).forEach(function(id){ if (id) set.add(id); });
        const e = typeof entCur === 'function' ? entCur() : null;
        if (e && Array.isArray(e.partners)) e.partners.forEach(function(id){ if (id) set.add(id); });
        if (S && Array.isArray(S.partners)) S.partners.forEach(function(id){ if (id) set.add(id); });
        return Array.from(set);
      })()
    `) || [];
    window.__llTmpTask = task;
    topic = evalEngine(`
      (function(){
        const t = window.__llTmpTask;
        delete window.__llTmpTask;
        const tp = typeof taskTopic === 'function' && t ? taskTopic(t) : null;
        return tp || (t && t.topic) || null;
      })()
    `);
    const rivalSpecs = pickRivalTopSpecs(save, getEngineTopicKeys());
    const { bonus } = computeC3TeamBonus({
      partnerIds,
      rivalRecruited: Boolean(save.rival?.recruited),
      rivalSpecs,
      taskTopic: topic,
    });
    return bonus;
  };

  window.__llC3HasPenaArsitek = (directSave = null) => {
    const save = directSave || getEngineSave();
    const eqPena = save?.eq?.pena ?? null;
    const inv = save?.inv;
    const invLen = Array.isArray(inv) ? inv.length : -1;
    const day = Number(save?.day) || 0;
    if (
      cachedPenaState.eqPena === eqPena &&
      cachedPenaState.invLen === invLen &&
      cachedPenaState.invRef === inv &&
      cachedPenaState.day === day
    ) {
      return cachedPenaState.hasPena;
    }
    let hasPena = false;
    if (eqPena === 'pena_arsitek') {
      hasPena = true;
    } else if (eqPena && Array.isArray(inv)) {
      const it = inv.find((x) => x && x.u === eqPena);
      hasPena = it?.id === 'pena_arsitek';
    }
    cachedPenaState = { eqPena, invLen, invRef: inv, day, hasPena };
    return hasPena;
  };

  window.__llC3EnhanceRel = (tab) => enhanceRelMenuForC3(tab);

  try {
    (0, eval)(`
      (function(){
        if (typeof buildRegistry === 'function' && !buildRegistry.__llC3Wrapped) {
          const _origBuildRegC3 = buildRegistry;
          buildRegistry = function(){
            const res = _origBuildRegC3.apply(this, arguments);
            if (typeof window.__llInvalidateC3Caches === 'function') window.__llInvalidateC3Caches({ resetStatic: true });
            if (typeof window.__llSyncC3Registrations === 'function') window.__llSyncC3Registrations({ force: true });
            return res;
          };
          buildRegistry.__llC3Wrapped = true;
        }

        if (typeof icSync === 'function' && !icSync.__llC3Wrapped) {
          const _origIcSyncC3 = icSync;
          icSync = function(quiet){
            if (typeof window.__llSyncC3Registrations === 'function') window.__llSyncC3Registrations();
            const res = _origIcSyncC3.apply(this, arguments);
            return res;
          };
          icSync.__llC3Wrapped = true;
        }

        if (typeof eff === 'function' && !eff.__llC3Wrapped) {
          const _origEffC3 = eff;
          eff = function(k){
            let v = _origEffC3.apply(this, arguments);
            if (typeof window.__llC3HasPenaArsitek === 'function' && window.__llC3HasPenaArsitek(typeof S !== 'undefined' ? S : null)) {
              v = Math.round(v * 1.05);
            }
            return v;
          };
          eff.__llC3Wrapped = true;
        }

        if (typeof staffChance === 'function' && !staffChance.__llC3Wrapped) {
          const _origSchC3 = staffChance;
          staffChance = function(st, t){
            let c = _origSchC3.apply(this, arguments);
            let bonus = 0;
            if (typeof window.__llC3ComputeTeamAccuracyBonus === 'function') {
              const e = typeof entCur === 'function' ? entCur() : null;
              let topic = (t && t.topic) || null;
              if (!topic && typeof taskTopic === 'function' && t) {
                try { topic = taskTopic(t); } catch (_) { topic = null; }
              }
              bonus = window.__llC3ComputeTeamAccuracyBonus(t, {
                save: typeof S !== 'undefined' ? S : null,
                allPartners: typeof allPartners === 'function' ? allPartners() : null,
                entPartners: e && Array.isArray(e.partners) ? e.partners : null,
                topic: topic,
              });
            }
            return clamp(c + bonus, 0.25, 0.98);
          };
          staffChance.__llC3Wrapped = true;
        }

        if (typeof alliesFor === 'function' && !alliesFor.__llC3Wrapped) {
          const _origAlliesC3 = alliesFor;
          alliesFor = function(){
            const out = _origAlliesC3.apply(this, arguments) || [];
            const pool = typeof allPartners === 'function' ? allPartners() : (S && S.partners) || [];
            const ensureAlly = (id, w) => {
              if (!pool.includes(id) || out.some(a => a && a.id === id)) return;
              const d = typeof ICS !== 'undefined' ? ICS.get(id) : null;
              if (d) out.unshift({ id: id, n: d.n.split(',')[0], look: d.look, w: w });
            };
            ensureAlly('arky', 'any');
            ensureAlly('rival', (typeof ICS !== 'undefined' && ICS.get('rival') && ICS.get('rival').spec && ICS.get('rival').spec[0]) || 'any');
            return out.slice(0, 3);
          };
          alliesFor.__llC3Wrapped = true;
        }

        if (typeof stageCourt === 'function' && !stageCourt.__llC3CourtWrapped) {
          const _origStageCourtC3 = stageCourt;
          stageCourt = function(t, D){
            const pool = typeof allPartners === 'function' ? allPartners() : (S && S.partners) || [];
            if (pool.includes('arky') && D && Array.isArray(D.F)) {
              D.F.forEach(function(f){
                if (!f.valid && !f._arkyBoosted) {
                  f._arkyBoosted = 1;
                  f.acc = clamp((f.acc != null ? f.acc : 30) + 12, 0, 95);
                }
              });
            }
            return _origStageCourtC3.apply(this, arguments);
          };
          stageCourt.__llC3CourtWrapped = true;
        }

        if (typeof MENUS === 'object' && MENUS && typeof MENUS.rel === 'function' && !MENUS.rel.__llC3Wrapped) {
          const _origRelC3 = MENUS.rel;
          MENUS.rel = function(tab){
            if (typeof window.__llSyncC3Registrations === 'function') window.__llSyncC3Registrations();
            const res = _origRelC3.apply(this, arguments);
            if (typeof window.__llC3EnhanceRel === 'function') window.__llC3EnhanceRel(tab || (S && S.flags && S.flags.rtab) || 'ic');
            return res;
          };
          MENUS.rel.__llC3Wrapped = true;
        }

        if (typeof cheatDo === 'function' && !cheatDo.__llC3Wrapped) {
          const _origCheatDoC3 = cheatDo;
          cheatDo = function(k, quiet){
            const res = _origCheatDoC3.apply(this, arguments);
            if (k === 'char' || k === 'cert' || k === 'stat') {
              if (typeof window.__llSyncC3Registrations === 'function') window.__llSyncC3Registrations({ force: true });
            }
            return res;
          };
          cheatDo.__llC3Wrapped = true;
        }
      })();
    `);
  } catch (err) {
    console.warn('AIS-C3 Arky hooks failed:', err);
  }

  syncC3Registrations({ force: true });
  prewarmRivalAssets('arky');

  if (isRivalDebugEnabled()) {
    window.LLRival = Object.assign(window.LLRival || {}, {
      getArkyStatus: () => {
        const save = getEngineSave();
        const prog = getArkyProgressForSave(save);
        const visible = Boolean(save?.tro?.['r-rekrut'] || save?.rival?.recruited);
        const unlocked = Boolean(evalEngine('typeof ICS !== "undefined" && ICS.has("arky")'));
        const met = Boolean(save?.icd?.arky?.met);
        return { visible, unlocked, met, progress: prog };
      },
      unlockArkyAllReqs: () => {
        const save = getEngineSave();
        if (!save) return false;
        const reqs = getArkyRequirementSpec();
        reqs.certs.forEach((id) => { save.certs[id] = true; });
        reqs.trophies.forEach((id) => { save.tro[id] = (save.day || 0) + 1; });
        save.icd = save.icd || {};
        ['kirana', 'ratu'].forEach((id) => {
          save.icd[id] = save.icd[id] || { aff: 40, met: true, lv: 3, xp: 0, grade: 'S', stats: { ANL: 60 }, earned: 0, ranks: {}, hang: -1, gift: -1 };
          save.icd[id].met = true;
        });
        save.rep = Math.max(Number(save.rep) || 0, 800);
        if (save._p) save._p.rep = Math.max(Number(save._p.rep) || 0, 800);
        if (save.rival) {
          save.rival.bab = 6;
          save.rival.recruited = true;
        }
        syncC3Registrations({ force: true });
        evalEngine('if (typeof icSync === "function") icSync(true); if (typeof save === "function") save();');
        return true;
      },
      syncC3: () => syncC3Registrations({ force: true }),
    });
  }
}
