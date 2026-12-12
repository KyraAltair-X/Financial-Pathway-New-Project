export const RIVAL_STATS = ['ANL', 'TEL', 'KOM', 'KAR', 'INT', 'NET', 'STA'];

export const RIVAL_CERT_ORDER = ['brevetAB', 'ukpA', 'ukpB', 'ukpC'];
export const RIVAL_EXTRA_CERTS = ['ca', 'cpaid', 'brevetC', 'cpma', 's2', 'acca', 'cfa1', 'adit'];

const CERT_GRADE_MAP = {
  brevetAB: 'C',
  speak: 'C',
  excel: 'C',
  nego: 'C',
  cafb: 'B',
  brevetC: 'B',
  ukpA: 'B',
  asosiasi: 'B',
  cpma: 'A',
  ca: 'A',
  cpaid: 'A',
  ukpB: 'A',
  kuasa: 'A',
  acca: 'S',
  cgma: 'S',
  cfa: 'S',
  cfa1: 'S',
  ukpC: 'S',
  s2: 'S',
  adit: 'SS',
  llm: 'SS',
  s3: 'SS',
};

const GRADE_LIST = ['C', 'B', 'A', 'S', 'SS'];
const GRADE_INDEX = { C: 0, B: 1, A: 2, S: 3, SS: 4 };

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const DAY_NAMES = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export const RANK_NAMES = [
  'Magang',
  'Junior Associate',
  'Associate',
  'Senior Associate',
  'Supervisor',
  'Assistant Manager',
  'Manager',
  'Senior Manager',
  'Associate Director',
  'Director',
];

export const RIVAL_PROFILES = {
  aruna: {
    id: 'aruna',
    name: 'Aruna',
    epithet: 'Sang Fajar',
    firm: 'Fajar Aruna & Rekan',
    g: 'f',
    color: '#2b5ea8',
    accent: '#4fd1ff',
    bio: 'Lulusan perpajakan, seangkatan Brevet. Cerah, tajam, pantang menyerah; menantang terang-terangan.',
  },
  satya: {
    id: 'satya',
    name: 'Satya',
    epithet: 'Sang Penjaga Neraca',
    firm: 'Satya Neraca & Rekan',
    g: 'm',
    color: '#c9344c',
    accent: '#e8c272',
    bio: 'Lulusan akuntansi, seangkatan Brevet. Tenang, berprinsip, jenaka diam-diam; menantang dengan data.',
  },
};

export const RIVAL_CHAPTERS = [
  { bab: 1, name: 'Seangkatan', when: 'Hari pertama', desc: 'Rival diperkenalkan di kantor pertama, satu meja, satu angkatan Brevet.' },
  { bab: 2, name: 'Satu Atap', when: 'Minggu ke-2', desc: 'Duel Mingguan tiap Jumat di kantor, adu cepat naik pangkat, kelas & ujian yang sama.' },
  { bab: 3, name: 'Berpisah Jalan', when: 'Pangkat Associate / Hari ke-120 / Praktik sendiri', desc: 'Rival mendirikan firma pesaing dan masuk peringkat firma akhir tahun.' },
  { bab: 4, name: 'Arena', when: 'Bab lanjutan', desc: 'Bentrok di tender klien, peradilan semu, penghargaan tahunan, dan relasi.' },
  { bab: 5, name: 'Puncak', when: 'Grade S · menang ≥ 8 duel · Tahun ke-2', desc: 'Duel Puncak 3 babak menentukan yang terbaik.' },
  { bab: 6, name: 'Pengakuan', when: 'Menang Duel Puncak', desc: 'Rival mengakui kekalahan dan bisa direkrut sebagai partner Mythic.' },
];

export const RIVAL_MSG_POOL = {
  aruna: [
    { key: 'bab1', text: '{nama}, jangan santai dulu di meja sebelah. Catatan Brevet-ku sudah penuh — ayo kita lihat siapa yang paling cepat menanjak.' },
    { key: 'bab2', text: 'Minggu kedua dimulai, {nama}! Mulai Jumat ini kita adu cepat dan tepat tiap akhir pekan kerja. Siap?' },
    { key: 'bab3', text: 'Aku resmi memimpin {firm}, {nama}. Panggung kita sekarang lebih luas — jangan sampai tertinggal di peringkat tahunan!' },
    { key: 'duel_win_player', text: 'Skormu barusan tajam, {nama}! Rekor kita sekarang {w}–{l}. Tapi Jumat depan aku tidak akan meleset.' },
    { key: 'duel_loss_player', text: 'Kali ini kasus Jumat milikku, {nama}. Rekor kita {w}–{l} — pelajari lagi pasal dasarnya sebelum kita bertemu lagi.' },
    { key: 'duel_tie_player', text: 'Kita benar dengan jumlah sama! Cuma selisih detik yang memisahkan kita, {nama}. Seru banget!' },
    { key: 'rank_ahead', text: 'Lihat papan HR barusan? Aku sudah di posisi {rank}, {nama}. Ayo kejar, aku tunggu di evaluasi berikutnya!' },
    { key: 'rank_behind', text: 'Kamu menyalip lebih dulu ke {rank}? Lumayan juga, {nama}. Tapi jaraknya tidak akan bertahan lama.' },
    { key: 'exam_pass', text: 'Kudengar kamu ikut ujian lagi? Aku juga baru menuntaskan {cert}. Jangan mau kalah belajar, {nama}!' },
    { key: 'class_note', text: 'Aku baru merangkum ulang materi tarif PPh dan PPN untuk latihan malam ini. Kamu masih begadang dengan buku catatan, {nama}?' },
    { key: 'weekend', text: 'Akhir pekan bukan alasan berhenti mengasah insting, {nama}. Kopi pagi sudah siap, berkas simulasi pun sudah terbuka.' },
    { key: 'challenge', text: 'Setiap neraca selalu punya cerita. Pastikan namamu ada di halaman depan laporan karier tahun ini, {nama}!' },
  ],
  satya: [
    { key: 'bab1', text: '{nama}, senang bekerja bersebelahan denganmu di Nusantara Tax Advisory. Mari buktikan ketelitian kita lewat angka nyata.' },
    { key: 'bab2', text: 'Memasuki minggu kedua, {nama}. Evaluasi Jumat akan menguji siapa yang benar-benar menguasai dasar hukum dan hitungan.' },
    { key: 'bab3', text: 'Saya mulai memimpin {firm}, {nama}. Posisi kantor boleh berbeda, tetapi tolok ukur kualitas kita tetap sama.' },
    { key: 'duel_win_player', text: 'Analisismu sangat rapi pada duel tadi, {nama}. Skor sementara {w}–{l}. Saya akan mengevaluasi kembali catatanku.' },
    { key: 'duel_loss_player', text: 'Perhitungan kasus Jumat berpihak pada dataku kali ini, {nama} ({w}–{l}). Detail kecil memang sering menentukan.' },
    { key: 'duel_tie_player', text: 'Nilai kita seimbang, hanya kecepatan eksekusi yang jadi pembeda tipis. Pertandingan yang sehat, {nama}.' },
    { key: 'rank_ahead', text: 'Evaluasi menetapkan saya di {rank} terlebih dahulu, {nama}. Jangan terburu-buru, tetapi jangan lengah juga.' },
    { key: 'rank_behind', text: 'Selamat atas pencapaianmu di {rank}, {nama}. Konsistensimu patut dicatat — saya akan menyusul di periode berikut.' },
    { key: 'exam_pass', text: 'Sertifikasi {cert} akhirnya selesai saya validasi minggu ini. Bagaimana persiapan ujianmu sendiri, {nama}?' },
    { key: 'class_note', text: 'Saya menyusun tabel rekonsiliasi fiskal untuk membandingkan perbedaan permanen dan temporer. Cukup menyenangkan.' },
    { key: 'weekend', text: 'Hari libur memberi ruang untuk membaca peraturan baru dengan kepala dingin. Semoga akhir pekanmu produktif, {nama}.' },
    { key: 'challenge', text: 'Klien terbaik selalu datang kepada praktisi yang siap sebelum diminta. Sampai jumpa di tantangan berikutnya, {nama}.' },
  ],
};

function formatDateCompact(day) {
  const d = Math.max(0, Math.floor(Number(day) || 0));
  const dow = d % 6;
  const week = Math.floor(d / 6) % 2;
  const month = Math.floor(d / 12) % 12;
  const year = Math.floor(d / 144) + 1;
  return `Thn ${year} · ${MONTH_NAMES[month]} Mg${week + 1} · ${DAY_NAMES[dow]}`;
}

function interpolate(template, vars = {}) {
  return String(template || '').replace(/\{([a-zA-Z0-9_]+)\}/g, (_, k) => {
    const val = vars[k];
    return val == null ? '' : String(val);
  });
}

export function rivalIdForPlayer(save) {
  const lookG = save?.look?.g || save?.g || 'm';
  return lookG === 'f' ? 'satya' : 'aruna';
}

export function isRivalDebugEnabled(search = globalThis?.location?.search) {
  if (typeof search !== 'string' || !search) return false;
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  if (!params.has('debug')) return false;
  const val = String(params.get('debug') || '').toLowerCase();
  return val !== '0' && val !== 'false';
}

export function getRivalProfile(rivalOrId) {
  const id = typeof rivalOrId === 'string' ? rivalOrId : rivalOrId?.id;
  return RIVAL_PROFILES[id === 'satya' ? 'satya' : 'aruna'];
}

export function gradeFromCerts(certs = {}) {
  let best = 0;
  for (const key of Object.keys(certs || {})) {
    if (!certs[key]) continue;
    const g = CERT_GRADE_MAP[key] || 'C';
    const gi = GRADE_INDEX[g] ?? 0;
    if (gi > best) best = gi;
  }
  return GRADE_LIST[best] || 'C';
}

export function countCerts(certs = {}) {
  let n = 0;
  for (const key of Object.keys(certs || {})) {
    if (certs[key]) n += 1;
  }
  return n;
}

export function computePlayerPower(save) {
  if (!save || typeof save !== 'object') return 100;
  const stats = save.stats || {};
  const statSum = RIVAL_STATS.reduce((acc, k) => acc + Math.max(0, Number(stats[k]) || 0), 0);
  const level = Math.max(1, Number(save.level) || 1);
  const rank = Math.max(0, Number(save.rank) || 0);
  const certs = save.certs || {};
  const certCount = countCerts(certs);
  const topGrade = GRADE_INDEX[gradeFromCerts(certs)] ?? 0;
  const rawRep = save._p && typeof save._p.rep === 'number' ? save._p.rep : Number(save.rep) || 0;
  const rep = Math.max(0, rawRep);

  return Math.round(
    40 +
      level * 7.5 +
      statSum * 1.45 +
      rank * 11 +
      certCount * 6.5 +
      topGrade * 12 +
      Math.sqrt(rep) * 3.5
  );
}

export function computeRivalRawPower(rival) {
  if (!rival || typeof rival !== 'object') return 105;
  const stats = rival.stats || {};
  const statSum = RIVAL_STATS.reduce((acc, k) => acc + Math.max(0, Number(stats[k]) || 0), 0);
  const lv = Math.max(1, Number(rival.lv) || 1);
  const rank = Math.max(0, Number(rival.rank) || 0);
  const certs = rival.certs || {};
  const certCount = countCerts(certs);
  const topGrade = GRADE_INDEX[rival.grade || gradeFromCerts(certs)] ?? 0;
  const rep = Math.max(0, Number(rival.rep) || 0);

  return Math.round(
    40 +
      lv * 7.5 +
      statSum * 1.45 +
      rank * 11 +
      certCount * 6.5 +
      topGrade * 12 +
      Math.sqrt(rep) * 3.5
  );
}

export function getTargetBandForBab(bab) {
  const b = Number(bab) || 1;
  if (b <= 3) return { min: 0.03, max: 0.1, mid: 0.065 };
  if (b <= 5) return { min: 0.0, max: 0.05, mid: 0.025 };
  return { min: -0.02, max: 0.04, mid: 0.01 };
}

function clampRatio(ratio) {
  return Math.max(0.8, Math.min(1.15, ratio));
}

export function computeNextClashLabel(save, rival) {
  if (!rival) return 'Evaluasi Mingguan';
  const day = Math.max(0, Math.floor(Number(save?.day) || 0));
  const f = rival.flags || {};

  if (rival.bab <= 1) {
    return 'Duel Mingguan mulai Minggu ke-2';
  }
  if (rival.bab === 2) {
    const dow = day % 6;
    if (dow === 4) return 'Hari ini · Duel Mingguan Jumat';
    const daysLeft = dow < 4 ? 4 - dow : 6 - dow + 4;
    return `Jumat (${daysLeft} hari lagi) · Duel Mingguan`;
  }
  if (rival.bab === 3) {
    return 'Menuju Bab 4 Arena & Peringkat Firma';
  }
  if (f.activeTender && !f.activeTender.completed) {
    const rem = Math.max(0, (Number(f.activeTender.dueDay) || day) - day);
    return `Tender: ${f.activeTender.clientName} (${rem === 0 ? 'hari terakhir' : `${rem} hari lagi`})`;
  }
  if (f.mootPending && !f.mootPending.done) {
    return 'Kompetisi Peradilan Semu Nasional (Bln 9)';
  }
  const monthIdx = Math.floor(day / 12) % 12;
  if (monthIdx === 7 || monthIdx === 8) {
    return 'Kompetisi Peradilan Semu Nasional (Bln 9)';
  }
  if (monthIdx >= 10) {
    return 'Anugerah Konsultan Muda & Peringkat Firma';
  }
  const weekIdx = Math.floor(day / 6);
  const lastTW = typeof f.lastTenderWeek === 'number' ? f.lastTenderWeek : -99;
  const weeksWait = Math.max(0, 3 - (weekIdx - lastTW));
  if (weeksWait === 0) return 'Tender Klien Besar siap dibuka';
  return `Tender Klien Besar (±${weeksWait} minggu lagi)`;
}

export function syncRivalCerts(save, rival, rng = Math.random) {
  const day = Math.max(0, Number(save?.day) || 0);
  const pCerts = save?.certs || {};
  const pCount = countCerts(pCerts);
  const targetMin = Math.min(
    RIVAL_CERT_ORDER.length + 4,
    Math.max(rival.bab >= 3 ? 2 : 0, Math.floor(day / 18) + (pCount > 0 ? Math.min(pCount, 3) : 0))
  );

  rival.certs = rival.certs && typeof rival.certs === 'object' ? { ...rival.certs } : {};
  let added = null;

  // Follow player core certification path first: Brevet A&B -> UKP A -> UKP B -> UKP C
  const stepDays = [
    ['brevetAB', 10],
    ['ukpA', 30],
    ['ukpB', 65],
    ['ukpC', 110],
  ];
  for (const [certId, minDay] of stepDays) {
    if (!rival.certs[certId] && (day >= minDay || pCerts[certId] || (certId === 'ukpA' && rival.bab >= 3))) {
      rival.certs[certId] = true;
      added = certId;
      break;
    }
  }

  // Additional professional certificates once UKP path progresses or target count is higher
  if (!added && countCerts(rival.certs) < targetMin && rival.certs.brevetAB) {
    const remaining = RIVAL_EXTRA_CERTS.filter((c) => !rival.certs[c]);
    if (remaining.length) {
      const idx = Math.floor(Math.max(0, Math.min(0.9999, rng())) * remaining.length);
      const chosen = remaining[idx];
      rival.certs[chosen] = true;
      added = chosen;
    }
  }

  rival.grade = gradeFromCerts(rival.certs);
  return added;
}

export function syncRivalTargetBand(save, rng = Math.random) {
  if (!save || !save.rival) return null;
  const r = save.rival;
  r.flags = r.flags && typeof r.flags === 'object' ? r.flags : {};
  const playerPwr = Math.max(1, computePlayerPower(save));
  const band = getTargetBandForBab(r.bab);
  const jitter = (rng() - 0.5) * 0.025;
  const desiredRatio = Math.max(band.min, Math.min(band.max, band.mid + jitter));
  const desiredPower = Math.round(playerPwr * (1 + desiredRatio));

  const day = Math.max(0, Math.floor(Number(save.day) || 0));
  const weekIdx = Math.floor(day / 6);
  const monthIdx = Math.floor(day / 12);
  const pRank = Math.max(0, Math.min(9, Number(save.rank) || 0));
  const prevRank = Math.max(0, Math.min(9, Number(r.rank) || 0));
  r.rank = r.bab >= 3 ? Math.max(2, prevRank) : prevRank;

  // Keep level and rep close to player
  const pLv = Math.max(1, Number(save.level) || 1);
  r.lv = Math.max(1, Math.round(pLv + (r.bab <= 3 ? 0.5 : 0)));
  const pRep = Math.max(0, save._p && typeof save._p.rep === 'number' ? save._p.rep : Number(save.rep) || 0);
  r.rep = Math.max(1, Math.round(pRep * (1 + desiredRatio * 0.9) + (r.bab >= 2 ? 4 : 2)));

  // Adjust stats across 7 attributes so computed rival power hits desired target inside hard bounds [-20%, +15%]
  const stats = {};
  RIVAL_STATS.forEach((k) => {
    const baseVal = Number(save.stats?.[k]) || 6;
    stats[k] = Math.max(4, Math.round(baseVal));
  });
  r.stats = stats;

  const balanceStatsToBand = () => {
    let cur = computeRivalRawPower(r);
    let guard = 0;
    while (cur < desiredPower && guard++ < 140) {
      const k = RIVAL_STATS[guard % RIVAL_STATS.length];
      r.stats[k] = Math.min(100, r.stats[k] + 1);
      cur = computeRivalRawPower(r);
    }
    guard = 0;
    while (cur > Math.round(playerPwr * (1 + Math.min(0.145, band.max + 0.01))) && guard++ < 140) {
      const k = RIVAL_STATS[guard % RIVAL_STATS.length];
      if (r.stats[k] > 4) {
        r.stats[k] -= 1;
        cur = computeRivalRawPower(r);
      } else {
        break;
      }
    }

    // Hard clamp safety pass using level / stats if still outside [-20%, +15%]
    cur = computeRivalRawPower(r);
    const ratioNow = cur / playerPwr;
    if (ratioNow > 1.15) {
      const excessPts = Math.ceil((cur - playerPwr * 1.14) / 1.45);
      let left = excessPts;
      for (let i = 0; left > 0 && i < 200; i += 1) {
        const k = RIVAL_STATS[i % RIVAL_STATS.length];
        if (r.stats[k] > 4) {
          r.stats[k] -= 1;
          left -= 1;
        }
      }
      if (computeRivalRawPower(r) / playerPwr > 1.15 && r.lv > 1) {
        r.lv = Math.max(1, Math.floor((playerPwr * 1.12) / 15));
      }
    } else if (ratioNow < 0.8) {
      const deficitPts = Math.ceil((playerPwr * 0.85 - cur) / 1.45);
      let left = deficitPts;
      for (let i = 0; left > 0 && i < 200; i += 1) {
        const k = RIVAL_STATS[i % RIVAL_STATS.length];
        if (r.stats[k] < 100) {
          r.stats[k] += 1;
          left -= 1;
        }
      }
    }
    return computeRivalRawPower(r);
  };

  let curPwr = balanceStatsToBand();
  const curDeltaPct = Math.round((clampRatio(curPwr / playerPwr) - 1) * 1000) / 10;

  // Rank progression rules:
  // - Max 1 rank-up per game month (monthIdx = floor(day / 12))
  // - Never higher than player rank + 1 (keep >= 2 floor once Bab >= 3)
  // - Never decreases
  // - Catch-up when behind player: 30% chance per week
  // - Overtake when equal to player: 25% chance per month if rivalPower >= +5% (after month 0 / week 1)
  const capRank = Math.min(9, pRank + 1);
  let nextRank = r.rank;
  if (r.flags.lastRankUpMonth !== monthIdx && nextRank < capRank) {
    if (nextRank < pRank) {
      if (r.flags.lastRankCatchupWeek !== weekIdx) {
        r.flags.lastRankCatchupWeek = weekIdx;
        if (rng() < 0.3) {
          nextRank = Math.min(capRank, nextRank + 1);
          r.flags.lastRankUpMonth = monthIdx;
        }
      }
    } else if (nextRank === pRank && monthIdx >= 1) {
      if (r.flags.lastRankAheadMonth !== monthIdx) {
        r.flags.lastRankAheadMonth = monthIdx;
        if (curDeltaPct >= 5 && rng() < 0.25) {
          nextRank = Math.min(capRank, nextRank + 1);
          r.flags.lastRankUpMonth = monthIdx;
        }
      }
    }
  }

  r.rank = Math.max(prevRank, r.bab >= 3 ? Math.max(2, nextRank) : nextRank);
  if (r.rank !== prevRank) {
    curPwr = balanceStatsToBand();
  }

  const ratio = clampRatio(curPwr / playerPwr);
  return {
    player: playerPwr,
    rival: curPwr,
    ratio,
    deltaPct: Math.round((ratio - 1) * 1000) / 10,
  };
}

export function rivalPower(save) {
  if (!save || !save.rival) {
    const player = computePlayerPower(save);
    return { player, rival: Math.round(player * 1.06), ratio: 1.06, deltaPct: 6 };
  }
  const player = Math.max(1, computePlayerPower(save));
  const rival = Math.max(1, computeRivalRawPower(save.rival));
  const rawRatio = rival / player;
  const clamped = clampRatio(rawRatio);
  return {
    player,
    rival,
    ratio: clamped,
    deltaPct: Math.round((clamped - 1) * 1000) / 10,
  };
}

export function rivalDuelScore(save, nSoal = 3, rng = Math.random) {
  const count = Math.max(1, Math.floor(Number(nSoal) || 3));
  const pwr = rivalPower(save);
  const lv = Math.max(1, Number(save?.rival?.lv) || 1);
  const baseAcc = 0.64 + (pwr.deltaPct / 100) * 0.85 + Math.min(0.1, lv * 0.004);
  const jitter = (rng() - 0.5) * 0.1;
  const prob = Math.max(0.45, Math.min(0.92, baseAcc + jitter));

  let score = 0;
  for (let i = 0; i < count; i += 1) {
    if (rng() < prob) score += 1;
  }

  const avgMsPerQ = Math.round(10500 + (1 - prob) * 8000 + rng() * 6500);
  return {
    score,
    total: count,
    ms: Math.max(4000, avgMsPerQ * count),
    prob: Math.round(prob * 100) / 100,
  };
}

export function rivalSay(rivalOrId, key, vars = {}) {
  const profile = getRivalProfile(rivalOrId);
  const id = profile.id;
  const v = {
    nama: vars.nama || 'Rekan',
    firm: vars.firm || profile.firm,
    rank: vars.rank || 'Associate',
    cert: vars.cert || 'Brevet A & B',
    w: vars.w ?? 0,
    l: vars.l ?? 0,
    ...vars,
  };

  if (key === 'bab1') {
    const line =
      id === 'aruna'
        ? 'Aku Aruna. Jangan anggap remeh hanya karena aku baru pegang kalkulator. Di angkatan ini, aku tidak mau jadi nomor dua.'
        : 'Saya Satya. Senang satu meja denganmu, {nama}. Angka selalu adil—lihat saja siapa yang paling siap di evaluasi nanti.';
    return interpolate(line, v);
  }
  if (key === 'bab3') {
    const line =
      id === 'aruna'
        ? 'Aku keluar dari Nusantara Tax Advisory, {nama}. Firma baruku, Fajar Aruna & Rekan, akan bersaing di panggung yang sama. Sampai jumpa di puncak.'
        : 'Sudah waktunya melangkah lebih jauh, {nama}. Saya memimpin Satya Neraca & Rekan sekarang. Persaingan kita baru saja dimulai.';
    return interpolate(line, v);
  }
  if (key === 'duel_intro') {
    const line =
      id === 'aruna'
        ? 'Evaluasi Jumat! Kasus yang sama, waktu yang sama. Ayo kita lihat siapa yang paling tajam minggu ini, {nama}!'
        : 'Saatnya evaluasi mingguan, {nama}. Saya sudah menyiapkan perhitunganku — mari kita bandingkan hasilnya.';
    return interpolate(line, v);
  }
  if (key === 'duel_win_player') {
    return interpolate(
      id === 'aruna'
        ? 'Hmph, cepat juga kamu menyelesaikannya, {nama}. Minggu depan aku yang pegang skor tertinggi!'
        : 'Rapi sekali, {nama}. Kecepatan dan ketepatanmu pada kasus tadi layak diapresiasi.',
      v
    );
  }
  if (key === 'duel_loss_player') {
    return interpolate(
      id === 'aruna'
        ? 'Kali ini aku menang, {nama}! Jangan mau kalah Jumat depan ya.'
        : 'Untuk minggu ini, jawabanku sedikit lebih presisi, {nama}. Terus asah analisis kasusnya.',
      v
    );
  }
  if (key === 'rank_ahead') {
    return interpolate(
      id === 'aruna'
        ? 'Hei {nama}, namaku sudah duluan naik ke posisi {rank}! Jangan lama-lama di belakang, ya.'
        : 'Sekadar memberi kabar, {nama}: evaluasi bulan ini menempatkan saya di {rank}. Sampai jumpa di jenjang yang sama.',
      v
    );
  }
  if (key === 'bab4') {
    return interpolate(
      id === 'aruna'
        ? 'Sekarang kita sama-sama di arena bebas, {nama}. Tender klien, sidang semu, sampai panggung penghargaan — bersiaplah bertemu denganku!'
        : 'Bab baru dimulai, {nama}. Persaingan di tender klien dan forum nasional akan menguji kesiapan firma kita.',
      v
    );
  }
  if (key === 'tender_intro') {
    return interpolate(
      id === 'aruna'
        ? 'Oh, kamu juga membidik {client}? Klien besar tidak butuh janji manis — ayo buktikan analisis siapa yang paling tajam!'
        : '{nama}, firma saya juga diundang memaparkan proposal untuk {client}. Mari bersaing secara profesional.',
      v
    );
  }
  if (key === 'tender_win') {
    return interpolate(
      id === 'aruna'
        ? 'Proposalmu untuk {client} memang meyakinkan, {nama}. Aku akui kali ini kamu unggul — tapi tender berikutnya bukan milikmu!'
        : 'Selamat atas keberhasilanmu memenangkan {client}, {nama}. Pendekatanmu tepat sasaran.',
      v
    );
  }
  if (key === 'tender_loss') {
    return interpolate(
      id === 'aruna'
        ? 'Klien {client} memilih {firm}, {nama}! Catat strategi presentasiku barusan sebagai referensi.'
        : 'Klien {client} mempercayakan mandat kepada {firm}. Terima kasih atas persaingan yang sehat, {nama}.',
      v
    );
  }
  if (key === 'moot_intro') {
    return interpolate(
      id === 'aruna'
        ? 'Kita berhadapan di ruang sidang Peradilan Semu Nasional, {nama}! Di depan Majelis, hanya dalil terkuat yang menang!'
        : 'Menarik sekali bertemu di kubu berlawanan pada Kompetisi Peradilan Semu, {nama}. Silakan ajukan dalil terbaikmu.',
      v
    );
  }
  if (key === 'moot_win') {
    return interpolate(
      id === 'aruna'
        ? 'Palu Majelis berpihak padamu hari ini, {nama}. Luar biasa—tapi gelar tahun depan tetap kukejar!'
        : 'Putusan yang pantas, {nama}. Argumentasimu di hadapan Majelis sangat solid.',
      v
    );
  }
  if (key === 'moot_loss') {
    return interpolate(
      id === 'aruna'
        ? 'Piala Peradilan Semu tahun ini pulang ke {firm}! Sampai ketemu di sidang sesungguhnya, {nama}.'
        : 'Majelis memenangkan argumen pihak kami hari ini, {nama}. Semoga tahun depan kita kembali beradu dalil.',
      v
    );
  }
  if (key === 'award_win') {
    return interpolate(
      id === 'aruna'
        ? 'Konsultan Muda Terbaik tahun ini namamu lagi, {nama}. Aku kasih selamat — tapi lihat saja tahun depan!'
        : 'Selamat atas gelar Konsultan Muda Terbaik, {nama}. Pencapaianmu sepanjang tahun memang konsisten.',
      v
    );
  }
  if (key === 'award_loss') {
    return interpolate(
      id === 'aruna'
        ? 'Piala Konsultan Muda Terbaik tahun ini di tanganku, {nama}! Jadikan motivasi untuk mengejar musim depan.'
        : 'Tahun ini skor gabungan berpihak kepada saya, {nama}. Persaingan kita sepanjang tahun mendorong standar kita berdua naik.',
      v
    );
  }
  if (key === 'duel_puncak_loss') {
    return interpolate(
      id === 'aruna'
        ? 'Kali ini panggung puncak berpihak padaku, {nama}. Tapi kamu lawan terbaik yang pernah kuhadapi — tahun depan kita ulangi lagi!'
        : 'Final tahun ini menjadi milik saya, {nama}, namun jarak kita sangat tipis. Mari berhadapan lagi di panggung ini tahun depan.',
      v
    );
  }
  if (key === 'rekrut_join') {
    return interpolate(
      id === 'aruna'
        ? 'Satu syarat: aku tetap boleh menantangmu tiap Jumat.'
        : 'Kalau kita satu tim, tidak ada lagi yang bisa menyaingi kita.',
      v
    );
  }

  const pool = RIVAL_MSG_POOL[id] || RIVAL_MSG_POOL.aruna;
  const found = pool.find((m) => m.key === key) || pool[0];
  return interpolate(found.text, v);
}

export function pushRivalMsg(save, { key = 'challenge', text = '', vars = {}, force = false } = {}) {
  if (!save || !save.rival) return null;
  const r = save.rival;
  r.msgs = Array.isArray(r.msgs) ? r.msgs : [];
  r.flags = r.flags && typeof r.flags === 'object' ? r.flags : {};

  const day = Math.max(0, Number(save.day) || 0);
  const weekIdx = Math.floor(day / 6);
  if (r.flags.msgWeek !== weekIdx) {
    r.flags.msgWeek = weekIdx;
    r.flags.msgWeekCount = 0;
  }

  if (!force && (r.flags.msgWeekCount || 0) >= 2) {
    return null;
  }

  const profile = getRivalProfile(r.id);
  const body =
    text ||
    rivalSay(r.id, key, {
      nama: save.name || 'Rekan',
      firm: r.firm || profile.firm,
      rank: RANK_NAMES[r.rank] || RANK_NAMES[0],
      w: r.rec?.w || 0,
      l: r.rec?.l || 0,
      ...vars,
    });

  const entry = {
    day,
    date: formatDateCompact(day),
    key,
    text: body,
  };

  r.msgs.unshift(entry);
  if (r.msgs.length > 30) r.msgs.length = 30;
  r.flags.msgWeekCount = (r.flags.msgWeekCount || 0) + 1;
  r.flags.unread = true;
  r.flags.unreadMsgs = true;
  return entry;
}

export function addRivalLog(save, text) {
  if (!save || !save.rival || !text) return;
  const r = save.rival;
  r.log = Array.isArray(r.log) ? r.log : [];
  const line = `${formatDateCompact(save.day || 0)} · ${text}`;
  r.log.unshift(line);
  if (r.log.length > 40) r.log.length = 40;
}

export function syncRivalFirmInRankings(save) {
  if (!save || !save.rival || save.rival.bab < 3) return false;
  const profile = getRivalProfile(save.rival.id);
  const firmName = save.rival.firm || profile.firm;
  save.rival.firm = firmName;

  const pwr = rivalPower(save);
  const baseScore = Math.max(145, Math.round(pwr.rival * 1.12));

  const ensureList = (list) => {
    if (!Array.isArray(list)) return;
    const existing = list.find((item) => item && (item.rival || item.n === firmName));
    if (existing) {
      existing.n = firmName;
      existing.rival = true;
      if (typeof existing.s !== 'number' || existing.s < baseScore * 0.7) {
        existing.s = baseScore;
      }
      if (!existing.g) existing.g = 1.38;
      return;
    }
    list.push({ n: firmName, s: baseScore, g: 1.38, rival: true });
  };

  if (save._p && Array.isArray(save._p.rivals)) {
    ensureList(save._p.rivals);
  } else if (Array.isArray(save.rivals)) {
    ensureList(save.rivals);
  }

  const ents = save.biz && save.biz.ents;
  if (ents && typeof ents === 'object') {
    Object.values(ents).forEach((ent) => {
      if (ent && Array.isArray(ent.rivals)) {
        ensureList(ent.rivals);
      }
    });
  }
  return true;
}

export function ensureRivalState(save, { isNewGame = false, rng = Math.random } = {}) {
  if (!save || typeof save !== 'object') return null;
  const expectedId = rivalIdForPlayer(save);
  const profile = getRivalProfile(expectedId);
  const day = Math.max(0, Number(save.day) || 0);
  const hadRival = Boolean(save.rival && typeof save.rival === 'object');

  const baseStats = {};
  RIVAL_STATS.forEach((k) => {
    baseStats[k] = Math.max(4, Math.round(Number(save.stats?.[k]) || 6));
  });

  if (!hadRival) {
    let bab = 1;
    if (!isNewGame) {
      if ((Number(save.rank) || 0) >= 2 || day >= 120 || save.track === 'own') {
        bab = 3;
      } else if (day >= 7) {
        bab = 2;
      }
    }

    const bab1Done = !isNewGame && (day > 0 || bab > 1 || save.track === 'own' || (save.tasks && save.tasks.length > 0) || save.phase !== 'pagi');
    const bab3Done = bab >= 3;

    save.rival = {
      id: expectedId,
      bab,
      lv: Math.max(1, Number(save.level) || 1),
      grade: 'C',
      rank: bab >= 3 ? Math.max(2, Number(save.rank) || 2) : Math.max(0, Number(save.rank) || 0),
      stats: baseStats,
      certs: {},
      rep: Math.max(1, Number(save._p?.rep ?? save.rep) || 2),
      firm: bab3Done ? profile.firm : null,
      rec: { w: 0, l: 0 },
      log: [],
      msgs: [],
      nextClash: null,
      recruited: false,
      flags: {
        bab1Done,
        bab3Done,
        unread: bab1Done,
        unreadMsgs: bab1Done,
        lastGrowDay: day,
        recentClashes: [],
        lastMajorClashWeek: -1,
        lastTenderWeek: -99,
        activeTender: null,
        lastMootYear: -1,
        mootInviteYear: -1,
        mootPending: null,
        contests: {},
        yrDuel: { w: 0, l: 0 },
        mainDuelWins: 0,
        simWins: 0,
        simLosses: 0,
        tenderWins: 0,
        tenderLosses: 0,
        mootWins: 0,
        yrAwardWins: 0,
        bab4Done: false,
      },
    };

    if (!isNewGame) {
      syncRivalCerts(save, save.rival, rng);
      if (bab >= 2) syncRivalCerts(save, save.rival, rng);
      if (bab >= 3) syncRivalCerts(save, save.rival, rng);
    }

    syncRivalTargetBand(save, rng);
    save.rival.nextClash = computeNextClashLabel(save, save.rival);

    if (!isNewGame && bab1Done) {
      addRivalLog(
        save,
        bab >= 3
          ? `${profile.name} memimpin ${profile.firm} sebagai rival seangkatan.`
          : bab === 2
            ? `${profile.name} bersaing di Nusantara Tax Advisory (Bab 2: Satu Atap).`
            : `${profile.name} bergabung di angkatan yang sama.`
      );
      pushRivalMsg(save, {
        key: bab >= 3 ? 'bab3' : bab === 2 ? 'bab2' : 'bab1',
        force: true,
      });
    }
  } else {
    const r = save.rival;
    r.id = expectedId;
    r.bab = Math.max(1, Math.min(6, Number(r.bab) || 1));
    r.lv = Math.max(1, Number(r.lv) || 1);
    r.rank = Math.max(0, Math.min(9, Number(r.rank) || 0));
    r.stats = r.stats && typeof r.stats === 'object' ? r.stats : {};
    RIVAL_STATS.forEach((k) => {
      if (typeof r.stats[k] !== 'number' || Number.isNaN(r.stats[k])) {
        r.stats[k] = baseStats[k];
      }
    });
    r.certs = r.certs && typeof r.certs === 'object' ? r.certs : {};
    r.grade = r.grade || gradeFromCerts(r.certs);
    r.rep = Math.max(0, Number(r.rep) || 0);
    if (r.bab >= 3 && !r.firm) r.firm = profile.firm;
    r.rec = r.rec && typeof r.rec === 'object' ? { w: Number(r.rec.w) || 0, l: Number(r.rec.l) || 0 } : { w: 0, l: 0 };
    r.log = Array.isArray(r.log) ? r.log : [];
    r.msgs = Array.isArray(r.msgs) ? r.msgs : [];
    r.recruited = Boolean(r.recruited);
    r.flags = r.flags && typeof r.flags === 'object' ? r.flags : {};
    if (!Array.isArray(r.flags.recentClashes)) r.flags.recentClashes = [];
    if (typeof r.flags.lastMajorClashWeek !== 'number') r.flags.lastMajorClashWeek = -1;
    if (typeof r.flags.lastTenderWeek !== 'number') r.flags.lastTenderWeek = -99;
    if (!r.flags.contests || typeof r.flags.contests !== 'object') r.flags.contests = {};
    if (!r.flags.yrDuel || typeof r.flags.yrDuel !== 'object') r.flags.yrDuel = { w: 0, l: 0 };
    if (typeof r.flags.mainDuelWins !== 'number') r.flags.mainDuelWins = Number(r.rec.w) || 0;
    if (typeof r.flags.simWins !== 'number') r.flags.simWins = 0;
    if (typeof r.flags.simLosses !== 'number') r.flags.simLosses = 0;
    if (typeof r.flags.tenderWins !== 'number') r.flags.tenderWins = 0;
    if (typeof r.flags.tenderLosses !== 'number') r.flags.tenderLosses = 0;
    if (typeof r.flags.mootWins !== 'number') r.flags.mootWins = 0;
    if (typeof r.flags.yrAwardWins !== 'number') r.flags.yrAwardWins = 0;
    if (typeof r.flags.bab4Done !== 'boolean') r.flags.bab4Done = r.bab >= 4;
    if (!r.nextClash) r.nextClash = computeNextClashLabel(save, r);
  }

  if (save.rival.bab >= 3) {
    syncRivalFirmInRankings(save);
  }
  return save.rival;
}

export function growRivalDaily(save, { rng = Math.random, certNameMap = {} } = {}) {
  if (!save || typeof save !== 'object') return null;
  const r = ensureRivalState(save, { isNewGame: false, rng });
  const profile = getRivalProfile(r.id);
  const day = Math.max(0, Number(save.day) || 0);

  if (r.flags.lastGrowDay === day) {
    return {
      babChanged: false,
      newCert: null,
      newsText: null,
      bab3Ready: r.bab < 3 && ((Number(save.rank) || 0) >= 2 || day >= 120 || save.track === 'own'),
      power: rivalPower(save),
    };
  }
  r.flags.lastGrowDay = day;

  let babChanged = false;
  // Transition Bab 1 -> Bab 2 on Week 2 (day >= 6) while employee
  if (r.bab === 1 && day >= 6 && save.track === 'emp') {
    r.bab = 2;
    babChanged = true;
    addRivalLog(save, `Memasuki Bab 2: Satu Atap. ${profile.name} siap Duel Mingguan tiap Jumat.`);
    pushRivalMsg(save, { key: 'bab2', force: true });
  }

  // Transition Bab 3 -> Bab 4 Arena once Bab 3 settled (next day after Bab 3 farewell or rank >= 3 / own)
  let bab4Unlocked = false;
  if (r.bab === 3 && r.flags.bab3Done && (day > (r.flags.bab3Day ?? day - 1) || (Number(save.rank) || 0) >= 3 || save.track === 'own')) {
    r.bab = 4;
    r.flags.bab4Done = true;
    r.flags.unread = true;
    bab4Unlocked = true;
    addRivalLog(save, `Memasuki Bab 4: Arena. Persaingan terbuka di tender, peradilan semu, dan penghargaan tahunan.`);
    pushRivalMsg(save, { key: 'bab4', force: true });
  }

  const bab3Ready = r.bab < 3 && ((Number(save.rank) || 0) >= 2 || day >= 120 || save.track === 'own');

  // Expire missed Tender or Moot invitations gently (zero player money penalty)
  if (r.flags.activeTender && !r.flags.activeTender.completed && day > r.flags.activeTender.dueDay) {
    const expired = r.flags.activeTender;
    r.flags.activeTender = null;
    addRivalLog(save, `Tender ${expired.clientName} berakhir dan diambil oleh ${r.firm || profile.firm}.`);
  }
  if (r.flags.mootPending && !r.flags.mootPending.done && day > r.flags.mootPending.dueDay) {
    r.flags.mootPending = null;
  }

  // Step-by-step certifications & class activity
  let newCert = null;
  if (day > 0 && (day % 6 === 2 || rng() < 0.14)) {
    newCert = syncRivalCerts(save, r, rng);
    if (newCert) {
      const certLabel = certNameMap[newCert] || newCert.toUpperCase();
      addRivalLog(save, `${profile.name} lulus ${certLabel}.`);
      pushRivalMsg(save, {
        key: 'exam_pass',
        vars: { cert: certLabel },
      });
    }
  } else if (day > 0 && day % 6 === 3 && rng() < 0.55) {
    addRivalLog(save, `${profile.name} menyelesaikan sesi latihan kasus malam.`);
  }

  const power = syncRivalTargetBand(save, rng);
  r.nextClash = computeNextClashLabel(save, r);

  // Weekly Kabar Rival into S.news & Rival log
  let newsText = null;
  const weekIdx = Math.floor(day / 6);
  if (day >= 6 && r.flags.lastNewsWeek !== weekIdx) {
    r.flags.lastNewsWeek = weekIdx;
    const rankName = RANK_NAMES[r.rank] || RANK_NAMES[0];
    const headline = newCert
      ? `${profile.name} lulus sertifikasi ${certNameMap[newCert] || newCert}`
      : r.bab >= 3
        ? `${r.firm || profile.firm} menuntaskan audit & konsultasi klien besar`
        : `${profile.name} (${rankName}, Grade ${r.grade}) mencetak skor evaluasi mingguan tinggi`;
    newsText = `${formatDateCompact(day)} · Kabar Rival: ${headline}.`;
    if (Array.isArray(save.news)) {
      save.news.unshift(newsText);
      if (save.news.length > 8) save.news.length = 8;
    }
    addRivalLog(save, `Kabar Rival: ${headline}.`);

    // Ensure steady 1-2 short Rival messages per week
    if ((r.flags.msgWeekCount || 0) === 0 && day >= 6) {
      const keys = ['class_note', 'weekend', 'challenge'];
      const chosenKey = keys[weekIdx % keys.length];
      pushRivalMsg(save, { key: chosenKey });
    }
  }

  return {
    babChanged,
    bab4Unlocked,
    newCert,
    newsText,
    bab3Ready,
    power,
  };
}
