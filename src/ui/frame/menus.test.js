import test from 'node:test';
import assert from 'node:assert/strict';
import { resolvePageHeader, plainTitle, MENU_META } from './menus.js';

test('plainTitle membuang emoji', () => {
  assert.equal(plainTitle('📈 Investasi'), 'Investasi');
  assert.equal(plainTitle('⚔️  Rival'), 'Rival');
});

test('resolvePageHeader: menu dengan h3 judul menu memakai keterangan mesin', () => {
  const r = resolvePageHeader('inv', { title: '📈 Investasi', subtitle: 'Portofolio Rp1 jt' });
  assert.deepEqual(r, { title: 'Investasi', sub: 'Portofolio Rp1 jt', icon: 'chart', proxyH3: true });
});

test('resolvePageHeader: h3 pertama berupa judul bagian tetap tampil', () => {
  const r = resolvePageHeader('rel', { title: '🔒 Belum dikenal (16)', subtitle: '' });
  assert.equal(r.title, 'Relasi');
  assert.equal(r.proxyH3, false);
  assert.equal(r.sub, MENU_META.rel.sub);
});

test('resolvePageHeader: menu tanpa h3 dan konteks tanpa menu', () => {
  assert.equal(resolvePageHeader('gear', { title: '', subtitle: '' }).title, 'Perlengkapan');
  assert.deepEqual(resolvePageHeader(null, { title: 'Malam', subtitle: '3 slot' }), { title: 'Malam', sub: '3 slot', icon: '', proxyH3: true });
});
