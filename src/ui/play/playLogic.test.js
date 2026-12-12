import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseClock, gradeOf, parseScoreVerdict, numberTokens, renderTokens, parseTaskMeta, cutinTone, rewardKind, splitReward } from './playLogic.js';

test('parseClock', () => {
  assert.equal(parseClock('⏱ 3:59'), 239);
  assert.equal(parseClock('0:05'), 5);
  assert.equal(parseClock('—'), null);
});

test('gradeOf & parseScoreVerdict', () => {
  assert.deepEqual(gradeOf(95), { g: 'S', stars: 3 });
  assert.deepEqual(gradeOf(72), { g: 'B', stars: 2 });
  assert.deepEqual(gradeOf(25), { g: 'D', stars: 0 });
  assert.deepEqual(parseScoreVerdict('85 · LULUS'), { pct: 85, pass: true });
  assert.deepEqual(parseScoreVerdict('25 · TIDAK LULUS'), { pct: 25, pass: false });
  assert.deepEqual(parseScoreVerdict('7/10 tepat · +40 XP'), { pct: 70, pass: null });
  assert.equal(parseScoreVerdict('SANGAT BAIK'), null);
});

test('numberTokens menjaga format angka', () => {
  const tk = numberTokens('Rp12,5 jt');
  assert.equal(renderTokens(tk, 1), 'Rp12,5 jt');
  assert.equal(renderTokens(tk, 0), 'Rp0,0 jt');
  assert.equal(renderTokens(numberTokens('Rp1.250.000'), 1), 'Rp1.250.000');
  assert.equal(renderTokens(numberTokens('Rp1.250.000'), 0.5), 'Rp625.000');
  assert.equal(renderTokens(numberTokens('KPI +6'), 0.5), 'KPI +3');
});

test('parseTaskMeta', () => {
  const m = parseTaskMeta('PT Maju Jaya · Konsultasi · 2 jam · tenggat 3 hari · fee ~Rp4,5 jt');
  assert.equal(m.client, 'PT Maju Jaya');
  assert.equal(m.type, 'konsultasi');
  assert.equal(m.hours, '2 jam');
  assert.equal(m.dueDays, 3);
  assert.equal(m.urgent, false);
  assert.equal(m.reward, 'fee ~Rp4,5 jt');
  const u = parseTaskMeta('CV Laris · Sengketa · 4 jam · tenggat hari ini · bonus ~Rp1 jt');
  assert.equal(u.type, 'sengketa');
  assert.equal(u.urgent, true);
  assert.equal(parseTaskMeta('satu · dua'), null);
});

test('cutinTone, rewardKind, splitReward', () => {
  assert.equal(cutinTone('INTERUPSI!'), 'stop');
  assert.equal(cutinTone('KEBERATAN DITERIMA!'), 'win');
  assert.equal(cutinTone('PROMOSI!'), 'gold');
  assert.equal(cutinTone('BATTLE!'), 'vs');
  assert.equal(rewardKind('Fee: Rp12,5 jt'), 'money');
  assert.equal(rewardKind('XP +180 · LEVEL UP!'), 'xp');
  assert.equal(rewardKind('PPh Badan 42 (+1.5)'), 'skill');
  assert.deepEqual(splitReward('XP +180 · LEVEL UP!'), { label: 'XP', value: '+180', up: true });
  assert.deepEqual(splitReward('Bonus: Rp2 jt'), { label: 'Bonus', value: 'Rp2 jt', up: false });
  assert.deepEqual(splitReward('PPh Badan 42 (+1.5)'), { label: 'PPh Badan', value: '42 (+1.5)', up: false });
});
