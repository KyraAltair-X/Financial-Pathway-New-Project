// AIS-U1 — Judul, keterangan, dan ikon kepala halaman untuk setiap menu (MENUS mesin + Rival).
// Dipakai src/layout/panel.js supaya semua layar punya kepala halaman yang konsisten.
export const MENU_META = {
  inv: { title: 'Investasi', sub: 'Portofolio, harga, dan transaksi', icon: 'chart' },
  edu: { title: 'Pendidikan', sub: 'Program, ujian kompetensi, izin, dan buku catatan', icon: 'school' },
  jobs: { title: 'Karier', sub: 'Lowongan dan jenjang jabatan', icon: 'work' },
  hr: { title: 'Tim & SDM', sub: 'Staf, rekrutmen, dan beban kerja', icon: 'people' },
  rel: { title: 'Relasi', sub: 'Karakter penting, Bintang Firma, dan catatan clue', icon: 'heart' },
  gear: { title: 'Perlengkapan', sub: 'Slot perlengkapan, konsumsi, hadiah, buku, dan perabot', icon: 'gear' },
  shop: { title: 'Belanja', sub: 'Katalog toko dan penawaran', icon: 'shop' },
  asset: { title: 'Aset', sub: 'Hunian, kendaraan, dan kekayaan', icon: 'home' },
  car: { title: 'Karier', sub: 'Jabatan, Rival, lowongan, dan sengketa', icon: 'tie' },
  kodeks: { title: 'Kitab Aturan', sub: 'Peraturan dan pasal yang sudah kamu pelajari', icon: 'court' },
  books: { title: 'Buku', sub: 'Koleksi bacaan', icon: 'book' },
  quest: { title: 'Quest', sub: 'Misi aktif dan tawaran baru', icon: 'quest' },
  trophy: { title: 'Trofi', sub: 'Pencapaian yang sudah dan belum diraih', icon: 'trophy' },
  holding: { title: 'Holding', sub: 'Badan usaha dan kepemilikan', icon: 'building' },
  proj: { title: 'Proyek', sub: 'Proyek berjalan dan hasilnya', icon: 'list' },
  sim: { title: 'Simulasi', sub: 'Latihan kasus tanpa risiko', icon: 'flask' },
  stat: { title: 'Status', sub: 'Statistik, keahlian, dan riwayat karier', icon: 'user' },
  itr: { title: 'ITR', sub: 'Catatan dan ringkasan', icon: 'doc' },
  rival: { title: 'Rival', sub: 'Persaingan, pesan, dan jadwal duel', icon: 'rival' },
};

/** Buang emoji/ikon di depan judul supaya bisa dibandingkan dengan judul menu. */
export function plainTitle(s) {
  return String(s || '')
    .replace(/[\p{Extended_Pictographic}☀-➿️‍]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Tentukan judul & keterangan kepala halaman.
 * - Menu dikenal: judul = nama menu; keterangan = keterangan bawaan mesin bila h3 pertama memang judul menu,
 *   jika tidak, h3 pertama (judul bagian) menjadi keterangan dan tetap tampil di halaman.
 * - Selain itu: pakai h3 pertama seperti sebelumnya.
 */
export function resolvePageHeader(menuName, parsed) {
  const meta = menuName ? MENU_META[menuName] : null;
  const pTitle = plainTitle(parsed?.title);
  if (!meta) {
    return { title: parsed?.title || 'Menu', sub: parsed?.subtitle || '', icon: '', proxyH3: Boolean(parsed?.title) };
  }
  const same = pTitle && pTitle.toLowerCase().includes(meta.title.toLowerCase());
  return {
    title: meta.title,
    sub: same ? parsed.subtitle || meta.sub : meta.sub,
    icon: meta.icon,
    proxyH3: Boolean(same),
  };
}
