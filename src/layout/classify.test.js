import test from 'node:test';
import assert from 'node:assert/strict';
import {
  unwrapIconMarkup,
  isPortraitRestricted,
  extractPageTitle,
  shouldUseTwoColOpts,
  shouldUseQuizGrid,
  classifyPanelMode,
  splitTopChips,
  DialogHistoryBuffer,
} from './classify.js';

test('isPortraitRestricted only triggers on non-desktop portrait viewports', () => {
  assert.equal(
    isPortraitRestricted({ width: 390, height: 844, coarsePointer: true, maxTouchPoints: 5 }),
    true
  );
  assert.equal(
    isPortraitRestricted({ width: 844, height: 390, coarsePointer: true, maxTouchPoints: 5 }),
    false
  );
  // Desktop narrow portrait window with fine pointer and no touch should NOT show guard
  assert.equal(
    isPortraitRestricted({ width: 820, height: 1080, coarsePointer: false, maxTouchPoints: 0 }),
    false
  );
  // Very narrow touch-less split view below 768 triggers guard
  assert.equal(
    isPortraitRestricted({ width: 420, height: 900, coarsePointer: false, maxTouchPoints: 0 }),
    true
  );
});

test('extractPageTitle separates main title and right mut subtitle', () => {
  const res = extractPageTitle(
    '<div class="box"><h3><span>🛍️ Pasar Profesi</span><span class="mut">👛 Rp10 jt</span></h3></div>'
  );
  assert.equal(res.title, '🛍️ Pasar Profesi');
  assert.equal(res.subtitle, '👛 Rp10 jt');

  const simple = extractPageTitle('<div class="box"><h3>Buat karaktermu</h3></div>');
  assert.equal(simple.title, 'Buat karaktermu');
  assert.equal(simple.subtitle, '');
});

test('shouldUseTwoColOpts applies 2-column grid only for >=4 short single-line options', () => {
  assert.equal(shouldUseTwoColOpts(['Ya', 'Tidak']), false);
  assert.equal(shouldUseTwoColOpts(['Opsi A', 'Opsi B', 'Opsi C', 'Opsi D']), true);
  assert.equal(
    shouldUseTwoColOpts([
      'Opsi pendek',
      'Opsi ini terlalu panjang untuk satu baris sempit di lembar bawah layar ponsel modern',
      'Opsi 3',
      'Opsi 4',
    ]),
    false
  );
});

test('shouldUseQuizGrid activates 2x2 grid for 2-6 concise quiz answers and falls back for long paragraphs', () => {
  assert.equal(
    shouldUseQuizGrid(['Pasal 21 KUP', 'Pasal 23 PPh', 'Pasal 4 ayat (2)', 'Pasal 26 PPh']),
    true
  );
  assert.equal(
    shouldUseQuizGrid([
      'Jawaban sangat panjang yang menjelaskan seluruh kronologi sengketa perpajakan mulai dari SP2DK hingga Banding dan Peninjauan Kembali di Mahkamah Agung secara rinci.',
      'Singkat B',
      'Singkat C',
      'Singkat D',
    ]),
    false
  );
});

test('classifyPanelMode distinguishes quiz, wide, sheet, and page accurately', () => {
  assert.equal(classifyPanelMode({ context: 'quiz', renderedHeight: 280, viewportHeight: 720 }), 'quiz');
  assert.equal(
    classifyPanelMode({
      renderedHeight: 480,
      viewportHeight: 720,
      metrics: { hasTaskQuizUi: true, optCount: 4 },
    }),
    'quiz'
  );
  assert.equal(
    classifyPanelMode({ html: '<div class="bt"><div class="bt-field"></div></div>' }),
    'wide'
  );
  assert.equal(classifyPanelMode({ menuName: 'shop', renderedHeight: 500 }), 'wide');
  assert.equal(classifyPanelMode({ menuName: 'kodeks', renderedHeight: 500 }), 'wide');
  assert.equal(classifyPanelMode({ menuName: 'car', renderedHeight: 280, viewportHeight: 720 }), 'page');
  assert.equal(
    classifyPanelMode({
      renderedHeight: 240,
      viewportHeight: 720,
      metrics: { boxCount: 1, optCount: 3 },
    }),
    'sheet'
  );
  assert.equal(
    classifyPanelMode({
      renderedHeight: 520,
      viewportHeight: 720,
      metrics: { boxCount: 2, optCount: 4 },
    }),
    'page'
  );
});

test('splitTopChips keeps top priority chips on narrow widths and moves rest to overflow', () => {
  const chips = [
    { id: 'day', label: 'Tanggal', value: 'Th1 Bl1', priority: 8 },
    { id: 'time', label: 'Kerja', value: '8 jam', priority: 9 },
    { id: 'money', label: 'Saldo', value: 'Rp5 jt', priority: 10 },
    { id: 'rep', label: 'Reputasi', value: '★ 12', priority: 6 },
    { id: 'kpi', label: 'KPI', value: '80', priority: 5 },
  ];

  const wide = splitTopChips(chips, 1280);
  assert.equal(wide.primary.length, 5);
  assert.equal(wide.overflow.length, 0);

  const narrow = splitTopChips(chips, 640);
  assert.deepEqual(
    narrow.primary.map((c) => c.id),
    ['time', 'money']
  );
  assert.deepEqual(
    narrow.overflow.map((c) => c.id),
    ['day', 'rep', 'kpi']
  );
});

test('DialogHistoryBuffer deduplicates consecutive identical entries and caps max size', () => {
  const buf = new DialogHistoryBuffer(10);
  buf.push('Ratna', 'Selamat datang!');
  buf.push('Ratna', 'Selamat datang!');
  buf.push('', '   ');
  buf.push('Satya', 'Siap, Bu!');
  assert.equal(buf.list().length, 2);
  assert.equal(buf.list()[0].speaker, 'Ratna');
  assert.equal(buf.list()[1].text, 'Siap, Bu!');

  for (let i = 0; i < 15; i += 1) {
    buf.push('NPC', `Baris ${i}`);
  }
  assert.equal(buf.list().length, 10);
  assert.equal(buf.list()[9].text, 'Baris 14');
});

test('AIS-U0 extractPageTitle tetap benar walau emoji sudah diganti ikon', () => {
  const iconized =
    '<h3><span><u-t><i class="u-ei u-t-ok" data-e="📈"><svg class="u-svg" viewBox="0 0 24 24"><path d="M1 1"/></svg><span class="u-ei-t">📈</span></i> Investasi</u-t></span><span class="mut">Portofolio Rp1 jt</span></h3>';
  assert.deepEqual(extractPageTitle(iconized), { title: '📈 Investasi', subtitle: 'Portofolio Rp1 jt' });
  assert.equal(unwrapIconMarkup('<u-t>A <i class="u-ic" aria-hidden="true"><svg><path d="x"/></svg></i> B</u-t>'), 'A  B');
});
