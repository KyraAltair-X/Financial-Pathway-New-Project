// Logika murni U4: rarity tertinggi untuk aura, tingkat trofi, kostum protagonis.

export const RARITY_NAMES = ['Common', 'Uncommon', 'Rare', 'Epic', 'Unique', 'Legendary', 'Mythic'];

function norm(c) {
  return String(c || '')
    .trim()
    .toLowerCase();
}

/**
 * Indeks rarity tertinggi dari daftar warna slot (--rc) berdasarkan tabel warna mesin (RAR_C).
 * Warna yang tidak ada di tabel (mis. slot kosong #2f4699) diabaikan. -1 bila kosong.
 */
export function highestRarity(colors, rarColors) {
  const table = (rarColors || []).map(norm);
  let best = -1;
  for (const c of colors || []) {
    const i = table.indexOf(norm(c));
    if (i > best) best = i;
  }
  return best;
}

/** Aura hanya tampil mulai Rare. */
export function auraTier(idx) {
  if (idx >= 6) return 'mythic';
  if (idx >= 5) return 'legendary';
  if (idx >= 4) return 'unique';
  if (idx >= 3) return 'epic';
  if (idx >= 2) return 'rare';
  return null;
}

/** Tingkat trofi dari label mesin ("Perak", "Emas", "Platinum"). */
export function trophyTier(text) {
  const t = String(text || '').toLowerCase();
  if (/platinum/.test(t)) return 'platinum';
  if (/emas|gold/.test(t)) return 'gold';
  if (/perak|silver/.test(t)) return 'silver';
  return 'plain';
}

export const COSTUMES = [
  ['ikonik', 'Ikonik'],
  ['sidang', 'Sidang'],
  ['gala', 'Gala'],
];

/** Kostum yang gambarnya tersedia di manifest hero[id] (key-<kostum>). "ikonik" = key.png. */
export function availableCostumes(heroArt) {
  const h = heroArt || {};
  return COSTUMES.filter(([k]) => (k === 'ikonik' ? Boolean(h.key || h['key-ikonik']) : Boolean(h[`key-${k}`])));
}

/** Kunci berkas key art untuk kostum terpilih, dengan cadangan ke key.png. */
export function costumeKey(heroArt, costume) {
  const h = heroArt || {};
  if (costume && costume !== 'ikonik' && h[`key-${costume}`]) return `key-${costume}`;
  if (costume === 'ikonik' && h['key-ikonik']) return 'key-ikonik';
  return h.key ? 'key' : null;
}
