import test from 'node:test';
import assert from 'node:assert/strict';
import { scheduleLine, studyLine, tasksLine, rivalLine } from './todayLogic.js';

test('scheduleLine per fase', () => {
  assert.equal(scheduleLine({ phase: 'pagi', workplace: 'Nusantara Tax Advisory' }), 'Pagi · berangkat ke Nusantara Tax Advisory');
  assert.equal(scheduleLine({ phase: 'kerja', hoursTxt: '6,0 jam' }), 'Jam kerja · 6,0 jam tersisa');
  assert.equal(scheduleLine({ phase: 'malam', eve: 2 }), 'Malam · 2 slot kegiatan');
});

test('studyLine & tasksLine', () => {
  assert.equal(studyLine({ n: 'Brevet A', i: 2, tot: 6 }), 'Kelas Brevet A · pertemuan 2/6');
  assert.equal(studyLine({ n: 'Brevet A', exam: true }), 'Ujian Brevet A menunggu');
  assert.equal(studyLine(null), '');
  assert.equal(tasksLine({ tasks: 0 }), 'Tidak ada tugas terbuka');
  assert.equal(tasksLine({ tasks: 3, due: 12, day: 10 }), '3 tugas terbuka · tenggat terdekat 2 hari');
  assert.equal(tasksLine({ tasks: 1, due: 10, day: 10 }), '1 tugas terbuka · tenggat hari ini');
});

test('rivalLine memotong pesan panjang', () => {
  assert.equal(rivalLine({ name: 'Aruna', msg: 'Sampai jumpa di duel Jumat!' }), 'Aruna: “Sampai jumpa di duel Jumat!”');
  assert.ok(rivalLine({ name: 'Aruna', msg: 'x'.repeat(100) }).endsWith('…”'));
  assert.equal(rivalLine({ name: 'Aruna', next: 'Duel Mingguan mulai Minggu ke-2' }), 'Aruna · Duel Mingguan mulai Minggu ke-2');
});
