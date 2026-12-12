#!/usr/bin/env node
// Memindai public/art/ dan menulis public/art/manifest.json (daftar potret, latar, kartu).
// Dijalankan otomatis oleh GitHub Actions (.github/workflows/art-manifest.yml) saat ada gambar baru.
// Bisa juga dijalankan manual: node scripts/make-art-manifest.mjs
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join, relative, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildArtManifest, HERO_IDS } from '../src/art/manifestLogic.js';

const SCAN_DIRS = ['portraits', 'bg', 'cards', 'hero'];

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    if (name.startsWith('.')) continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

function hashFile(p) {
  return createHash('sha1').update(readFileSync(p)).digest('hex').slice(0, 10);
}

function readKnownIds(root) {
  const ids = new Set(HERO_IDS);
  const f = join(root, 'docs', 'desain', 'karakter_ikonik.json');
  try {
    const list = JSON.parse(readFileSync(f, 'utf8'));
    for (const c of Array.isArray(list) ? list : []) if (c && c.id) ids.add(String(c.id).toLowerCase());
  } catch {
    return null; // tanpa daftar → jangan laporkan id tak dikenal
  }
  return ids;
}

export function makeArtManifest(root = process.cwd()) {
  const artDir = join(root, 'public', 'art');
  const files = SCAN_DIRS.flatMap((d) => walk(join(artDir, d)));
  const entries = files.map((p) => ({
    path: relative(artDir, p).split('\\').join('/'),
    hash: /\.(png|jpe?g|webp)$/i.test(p) ? hashFile(p) : '',
  }));
  return buildArtManifest(entries, { knownIds: readKnownIds(root) });
}

/** Tulis manifest bila isinya berubah. Mengembalikan { changed, manifest }. */
export function writeArtManifest(root = process.cwd(), { quiet = false } = {}) {
  const manifest = makeArtManifest(root);
  const target = join(root, 'public', 'art', 'manifest.json');
  const text = JSON.stringify(manifest, null, 2) + '\n';
  let prev = '';
  try {
    prev = readFileSync(target, 'utf8');
  } catch {
    prev = '';
  }
  const changed = prev !== text;
  if (changed) writeFileSync(target, text);
  if (!quiet) {
    const np = Object.keys(manifest.portraits).length;
    const nb = Object.keys(manifest.bg).length;
    const nc = Object.keys(manifest.cards).length;
    console.log(`[art-manifest] ${np} tokoh berpotret, ${nb} latar, ${nc} kartu${manifest.issues.length ? `, ${manifest.issues.length} catatan` : ''}${changed ? ' (diperbarui)' : ''}`);
    for (const i of manifest.issues.slice(0, 20)) console.log(`  - ${i.path}: ${i.msg}`);
  }
  return { changed, manifest };
}

const isMain = (() => {
  try {
    return resolve(process.argv[1] || '') === fileURLToPath(import.meta.url);
  } catch {
    return false;
  }
})();

if (isMain) {
  try {
    const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
    writeArtManifest(root);
  } catch (err) {
    // Jangan pernah menggagalkan dev/build hanya karena daftar gambar
    console.warn('[art-manifest] gagal:', err?.message || err);
  }
}
