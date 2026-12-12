import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildEmojiRegex, tokenizeEmoji, normalizeEmoji, findUnmappedPictographs } from './iconLogic.js';

const here = path.dirname(new URL(import.meta.url).pathname);
const root = path.resolve(here, '../..');
const dataSrc = fs.readFileSync(path.join(here, 'iconData.js'), 'utf8');

// Ambil kunci EMOJI dan FLAGS dari teks iconData.js (tanpa mengimpor @mdi/js di node).
function keysOf(block) {
  const m = dataSrc.match(new RegExp(`export const ${block} = \\{([\\s\\S]*?)\\n?\\};?`));
  return m ? [...m[1].matchAll(/"([^"]+)":/g)].map((x) => x[1]) : [];
}
const EMOJI_KEYS = keysOf('EMOJI');
const FLAG_KEYS = Object.keys(JSON.parse(dataSrc.match(/export const FLAGS = (\{.*\});/)[1]));

test('normalizeEmoji membuang variation selector', () => {
  assert.equal(normalizeEmoji('⚠️'), '⚠');
  assert.equal(normalizeEmoji('✅'), '✅');
});

test('tokenizeEmoji memecah teks dan mengenali FE0F, ZWJ, dan bendera', () => {
  const re = buildEmojiRegex(['⚠', '👨‍🏫', '🇮🇩', '✅']);
  const t = tokenizeEmoji('⚠️ Awas 👨‍🏫 guru 🇮🇩 ✅', re);
  assert.deepEqual(
    t.filter((x) => x.t === 'emoji').map((x) => x.key),
    ['⚠', '👨‍🏫', '🇮🇩', '✅']
  );
  assert.equal(t.map((x) => x.v).join(''), '⚠️ Awas 👨‍🏫 guru 🇮🇩 ✅');
});

test('semua emoji yang dipakai mesin & modul sudah punya ikon', () => {
  const files = [];
  for (const d of ['public/engine', 'src']) {
    const walk = (p) => {
      for (const f of fs.readdirSync(p)) {
        const full = path.join(p, f);
        if (fs.statSync(full).isDirectory()) walk(full);
        else if (f.endsWith('.js') && !f.endsWith('.test.js') && !full.includes(`${path.sep}ui${path.sep}`)) files.push(full);
      }
    };
    walk(path.join(root, d));
  }
  const re = buildEmojiRegex([...EMOJI_KEYS, ...FLAG_KEYS]);
  const missing = new Set();
  for (const f of files) {
    const s = fs.readFileSync(f, 'utf8');
    // sisa emoji bergambar sesudah semua kunci yang dikenal dibuang
    const rest = s.replace(re, '');
    for (const ch of findUnmappedPictographs(rest)) missing.add(ch);
  }
  // Bagian dari urutan ZWJ/komponen yang tidak berdiri sendiri boleh diabaikan
  for (const ch of ['‍']) missing.delete(ch);
  assert.deepEqual([...missing], [], 'emoji tanpa ikon: ' + [...missing].join(' '));
});

test('peta ikon cukup lengkap (≥ 240 emoji + bendera)', () => {
  assert.ok(EMOJI_KEYS.length + FLAG_KEYS.length >= 240);
});
