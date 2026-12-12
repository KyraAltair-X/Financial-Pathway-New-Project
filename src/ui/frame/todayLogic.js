// AIS-U1 — logika murni kartu "Hari ini" di lobby (bisa diuji di node).

const PH = { pagi: 'Pagi', kerja: 'Jam kerja', malam: 'Malam', libur: 'Akhir pekan' };

export function scheduleLine(d) {
  if (!d) return '';
  const ph = PH[d.phase] || 'Pagi';
  if (d.phase === 'kerja') return `${ph} · ${d.hoursTxt || ''} tersisa`.trim();
  if (d.phase === 'malam' || d.phase === 'libur') return `${ph} · ${d.eve ?? 0} slot kegiatan`;
  return d.workplace ? `${ph} · berangkat ke ${d.workplace}` : `${ph} · siap memulai hari`;
}

export function studyLine(study) {
  if (!study || !study.n) return '';
  if (study.exam) return `Ujian ${study.n} menunggu`;
  return study.tot ? `Kelas ${study.n} · pertemuan ${study.i}/${study.tot}` : `Kelas ${study.n}`;
}

export function tasksLine(d) {
  if (!d || !d.tasks) return 'Tidak ada tugas terbuka';
  const left = d.due == null ? null : Math.max(0, d.due - (d.day || 0));
  const when = left == null ? '' : left === 0 ? ' · tenggat hari ini' : ` · tenggat terdekat ${left} hari`;
  return `${d.tasks} tugas terbuka${when}`;
}

export function rivalLine({ name = 'Rival', msg = '', next = '' } = {}) {
  const clean = String(msg || '').replace(/\s+/g, ' ').trim();
  if (clean) return `${name}: “${clean.length > 70 ? clean.slice(0, 68).trimEnd() + '…' : clean}”`;
  return next ? `${name} · ${next}` : '';
}
