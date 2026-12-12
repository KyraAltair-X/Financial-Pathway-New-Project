// Logika murni: siapa tokoh di panggung, warna paletnya, monogram, dan posisi kamera.
import { CAST, HERO_CAST } from './cast.js';

export const HERO_ART_IDS = ['satya', 'aruna', 'aruna-hijab', 'arky'];

/** id mesin (w) → id folder gambar. */
export function artIdOf(who, { heroId = null, rivalId = null } = {}) {
  if (!who) return null;
  const w = String(who);
  if (w === 'me') return heroId || null;
  if (w === 'rival') return rivalId || null;
  if (w.startsWith('sp_')) return w.slice(3) || null;
  return w;
}

function hexOk(c) {
  return typeof c === 'string' && /^#[0-9a-f]{3,8}$/i.test(c.trim());
}

/** Palet tampilan: dari karakter_ikonik.json, protagonis, atau dari pakaian (look) tokoh umum. */
export function paletteFor(artId, look) {
  const row = (artId && (HERO_CAST[artId] || CAST[artId])) || null;
  if (row) {
    const [name, pal, aura, rar, g] = row;
    const p = (pal || []).filter(hexOk);
    return {
      name,
      pal: [p[0] || '#2b3d63', p[1] || p[0] || '#4b5d83', p[2] || p[1] || '#e8c272'],
      aura: hexOk(aura) ? aura : p[2] || '#e8c272',
      rar: Number(rar) || 0,
      g: g || (look && look.g) || '',
      known: true,
    };
  }
  const l = look || {};
  const a = hexOk(l.suit) ? l.suit : '#2b3d63';
  const b = hexOk(l.hij) ? l.hij : hexOk(l.shirt) ? l.shirt : hexOk(l.hc) ? l.hc : '#4b5d83';
  const c = hexOk(l.tie) ? l.tie : '#e8c272';
  return { name: '', pal: [a, b, c], aura: c, rar: 0, g: l.g || '', known: false };
}

/** Varian siluet dari data look mesin: hijab, rambut panjang, atau pendek. */
export function silhouetteVariant(look, g) {
  const l = look || {};
  if (l.hair === 'hijab' || l.hij) return 'hijab';
  const gender = l.g || g || '';
  if (/long|wavy|pony|bun|curl|braid/.test(String(l.hair || ''))) return 'long';
  if (gender === 'f') return 'long';
  return 'short';
}

const HONORIFIC = /^(pak|bu|bapak|ibu|mas|mbak|kak|prof\.?|dr\.?|drs\.?|ir\.?|h\.|hj\.)$/i;

/** Monogram dua huruf: "Prof. Dr. Arky Ristiandicta" → "AR", "Bu Ratna" → "R". */
export function initialsOf(name) {
  const clean = String(name || '')
    .split(',')[0]
    .replace(/\(.*?\)/g, ' ')
    .trim();
  const words = clean.split(/\s+/).filter((w) => w && !HONORIFIC.test(w) && /[A-Za-zÀ-ÿ]/.test(w));
  if (!words.length) return '?';
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return (first + last).toUpperCase();
}

/** Nama pendek untuk pelat: kata pertama setelah sapaan. */
export function shortName(name) {
  const clean = String(name || '').split(',')[0].trim();
  const words = clean.split(/\s+/).filter(Boolean);
  const hon = [];
  while (words.length > 1 && HONORIFIC.test(words[0])) hon.push(words.shift());
  if (!words.length) return clean;
  return (hon.length && /^(pak|bu)$/i.test(hon[hon.length - 1]) ? hon[hon.length - 1] + ' ' : '') + words[0];
}

/** Geser kamera (persen lebar) ke arah pembicara. */
export function cameraFor(pos, count) {
  const p = String(pos || 'center');
  const push = count > 1 ? 1.04 : 1.015;
  if (/left/.test(p)) return { x: count > 1 ? 3.2 : 1.2, s: push };
  if (/right/.test(p)) return { x: count > 1 ? -3.2 : -1.2, s: push };
  return { x: 0, s: push };
}

export const RARITY_KEYS = ['common', 'uncommon', 'rare', 'epic', 'unique', 'legendary', 'mythic'];
export function rarityKey(r) {
  const i = Math.max(0, Math.min(RARITY_KEYS.length - 1, Number(r) || 0));
  return RARITY_KEYS[i];
}
