import test from 'node:test';
import assert from 'node:assert/strict';
import { toastTone, dedupeKey } from './frameLogic.js';

test('toastTone mengenali nada pesan mesin', () => {
  assert.equal(toastTone('✅ Tugas selesai'), 'ok');
  assert.equal(toastTone('💾 Progres tersimpan'), 'ok');
  assert.equal(toastTone('❌ Saldo tidak cukup'), 'bad');
  assert.equal(toastTone('Gagal — coba lagi besok'), 'bad');
  assert.equal(toastTone('⚠️ Tenggat besok'), 'warn');
  assert.equal(toastTone('Reputasi pribadi: membuat klien datang'), '');
});

test('dedupeKey menyamakan spasi dan huruf besar', () => {
  assert.equal(dedupeKey('  Halo   Dunia '), dedupeKey('halo dunia'));
});
