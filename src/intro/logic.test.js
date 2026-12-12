import test from 'node:test';
import assert from 'node:assert/strict';
import { INTRO_CONFIG } from './config.js';
import {
  parseIntroQuery,
  buildSequencePlan,
  normalizeIntroPrefs,
  INTRO_PREFS_VERSION,
  selectLogoAssetPlan,
  buildLogoRevealPlan,
  computeStageLayout,
  adaptParticleCount,
  formatSaveSummary,
  prefixSvgIds,
  chromaKeyRgbaBuffer,
} from './logic.js';

test('parseIntroQuery detects intro=reset, autostart=1, and parity', () => {
  assert.deepEqual(parseIntroQuery('?intro=reset', ''), {
    resetIntro: true,
    autostart: false,
    isParity: false,
  });
  assert.deepEqual(parseIntroQuery('?parity=1&autostart=1', ''), {
    resetIntro: false,
    autostart: true,
    isParity: true,
  });
  assert.deepEqual(parseIntroQuery('', '#parity'), {
    resetIntro: false,
    autostart: false,
    isParity: true,
  });
});

test('buildSequencePlan handles first visit, repeat visit, alwaysWarn, and skipIntro', () => {
  const first = buildSequencePlan({ seen: false, prefs: {} });
  assert.equal(first.studioDurationMs, 3200);
  assert.equal(first.showWarning, true);
  assert.equal(first.showLogoScreen, true);
  assert.equal(first.logoDurationMs, 3500);

  // AIS-A0d: peringatan bawaan menyala di setiap kunjungan
  const second = buildSequencePlan({ seen: true, prefs: {} });
  assert.equal(second.studioDurationMs, 1600);
  assert.equal(second.showWarning, true);
  assert.equal(second.showLogoScreen, true);
  assert.equal(second.logoDurationMs, 1800);

  const warnEveryTime = buildSequencePlan({ seen: true, prefs: { alwaysWarn: true } });
  assert.equal(warnEveryTime.showWarning, true);

  const warnOff = buildSequencePlan({ seen: true, prefs: { alwaysWarn: false } });
  assert.equal(warnOff.showWarning, false);

  const skipped = buildSequencePlan({ seen: true, prefs: { skipIntro: true } });
  assert.equal(skipped.studioDurationMs, 800);
  assert.equal(skipped.showWarning, false);
  assert.equal(skipped.showLogoScreen, false);
});

test('computeStageLayout scales 1280x720 to fit inside any viewport and flags portrait', () => {
  const hd = computeStageLayout(1280, 720);
  assert.equal(hd.scale, 1);
  assert.equal(hd.portrait, false);

  const fhd = computeStageLayout(1920, 1080);
  assert.equal(fhd.scale, 1.5);
  assert.equal(fhd.portrait, false);

  const mobileLand = computeStageLayout(844, 390);
  assert.ok(Math.abs(mobileLand.scale - 390 / 720) < 1e-6);
  assert.equal(mobileLand.portrait, false);

  const portrait = computeStageLayout(390, 844);
  assert.ok(Math.abs(portrait.scale - 390 / 1280) < 1e-6);
  assert.equal(portrait.portrait, true);
});

test('adaptParticleCount drops particles when fps < 45 down to minCount', () => {
  assert.equal(adaptParticleCount(100, 60, 24), 100);
  assert.equal(adaptParticleCount(100, 35, 24), 60);
  assert.equal(adaptParticleCount(30, 30, 24), 24);
});

test('formatSaveSummary formats empty, HUD-backed, and fallback saves', () => {
  assert.equal(formatSaveSummary(null), 'Belum ada data · Mulai baru');
  assert.equal(formatSaveSummary({ name: 'Arky', level: 4 }), 'Arky · Level 4');
  const full = formatSaveSummary(
    { name: 'Arky', level: 2 },
    { getHudSummary: () => ({ role: 'Magang · Nusantara Tax Advisory', date: 'Thn 1 · Jan Mg1 · Sen' }) }
  );
  assert.equal(full, 'Arky · Magang · Nusantara Tax Advisory · Thn 1 · Jan Mg1 · Sen');
});

test('prefixSvgIds prefixes all ids (including duplicates) and all url/href references automatically', () => {
  const sampleSvg = `
    <svg viewBox="0 0 100 100">
      <defs>
        <linearGradient id="gold"><stop offset="0" stop-color="#fff"/></linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="2"/></filter>
      </defs>
      <g id="kanji" filter="url(#glow)">
        <path id="dup" d="M0 0 L10 10" style="fill: url(#gold); stroke: url('#gold')"/>
      </g>
      <use id="dup" href="#kanji" xlink:href="#gold"/>
    </svg>
  `;

  const { svgText, idMap } = prefixSvgIds(sampleSvg, 'p1');
  assert.equal(idMap.gold, 'p1-gold');
  assert.equal(idMap.glow, 'p1-glow');
  assert.equal(idMap.kanji, 'p1-kanji');
  assert.equal(idMap.dup, 'p1-dup');

  assert.equal((svgText.match(/id="p1-dup"/g) || []).length, 2);
  assert.ok(svgText.includes('filter="url(#p1-glow)"'));
  assert.ok(svgText.includes('fill: url(#p1-gold)'));
  assert.ok(svgText.includes("stroke: url('#p1-gold')"));
  assert.ok(svgText.includes('href="#p1-kanji"'));
  assert.ok(svgText.includes('xlink:href="#p1-gold"'));
  assert.equal(svgText.includes('url(#gold)'), false);
  assert.equal(svgText.includes('href="#kanji"'), false);
});

test('chromaKeyRgbaBuffer removes green and magenta backgrounds and suppresses color spill', () => {
  // 10x10 green background with golden foreground center & green-tinted edge
  const w = 10;
  const h = 10;
  const greenBuf = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    greenBuf[i * 4] = 0;
    greenBuf[i * 4 + 1] = 255;
    greenBuf[i * 4 + 2] = 0;
    greenBuf[i * 4 + 3] = 255;
  }
  // Center foreground pixel (gold #f0c040)
  const fgIdx = (5 * w + 5) * 4;
  greenBuf[fgIdx] = 240;
  greenBuf[fgIdx + 1] = 192;
  greenBuf[fgIdx + 2] = 64;
  greenBuf[fgIdx + 3] = 255;
  // Spill pixel with excess green next to foreground
  const spillIdx = (5 * w + 4) * 4;
  greenBuf[spillIdx] = 180;
  greenBuf[spillIdx + 1] = 230;
  greenBuf[spillIdx + 2] = 90;
  greenBuf[spillIdx + 3] = 255;

  const resGreen = chromaKeyRgbaBuffer(greenBuf, w, h);
  assert.equal(resGreen.skipped, false);
  assert.equal(resGreen.keyHue, 'green');
  assert.equal(greenBuf[3], 0); // corner became transparent
  assert.equal(greenBuf[fgIdx + 3], 255); // foreground remains opaque
  assert.ok(greenBuf[spillIdx + 1] <= Math.max(greenBuf[spillIdx], greenBuf[spillIdx + 2])); // green spill suppressed

  // 10x10 magenta background (#ff00ff)
  const magBuf = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    magBuf[i * 4] = 255;
    magBuf[i * 4 + 1] = 0;
    magBuf[i * 4 + 2] = 255;
    magBuf[i * 4 + 3] = 255;
  }
  // Opaque gold center
  magBuf[fgIdx] = 232;
  magBuf[fgIdx + 1] = 194;
  magBuf[fgIdx + 2] = 114;
  magBuf[fgIdx + 3] = 255;
  // Edge pixel with magenta spill (high R & B, medium G)
  magBuf[spillIdx] = 210;
  magBuf[spillIdx + 1] = 140;
  magBuf[spillIdx + 2] = 200;
  magBuf[spillIdx + 3] = 255;

  const resMag = chromaKeyRgbaBuffer(magBuf, w, h);
  assert.equal(resMag.skipped, false);
  assert.equal(resMag.keyHue, 'magenta');
  assert.equal(magBuf[3], 0);
  assert.equal(magBuf[fgIdx + 3], 255);
  assert.ok(Math.min(magBuf[spillIdx], magBuf[spillIdx + 2]) <= magBuf[spillIdx + 1]); // magenta spill suppressed
});

test('INTRO_CONFIG uses new Phantasy branding without forbidden Latin transliteration', () => {
  assert.equal(INTRO_CONFIG.title, '本懐 Phantasy: The Financial Pathways');
  assert.equal(INTRO_CONFIG.titleMain, '本懐 Phantasy');
  assert.equal(INTRO_CONFIG.titleSub, 'The Financial Pathways');
  assert.equal(INTRO_CONFIG.titleJp, '本懐');
  assert.equal(INTRO_CONFIG.titleEn, 'Phantasy');
  assert.equal(INTRO_CONFIG.titleKana, 'ほんかい');
  const forbiddenRe = new RegExp('\\x68onkai', 'i');
  assert.equal(forbiddenRe.test(JSON.stringify(INTRO_CONFIG)), false);
});

test('selectLogoAssetPlan enforces priority layered > logo-title > logo-wordmark.svg > html and optional video', () => {
  const layered = selectLogoAssetPlan({
    hasEmblem: true,
    hasText: true,
    hasTitlePng: true,
    hasWordmarkSvg: true,
    hasVideo: true,
  });
  assert.equal(layered.mode, 'layered');
  assert.equal(layered.emblemUrl, 'art/brand/logo-emblem.png');
  assert.equal(layered.textUrl, 'art/brand/logo-text.png');
  assert.equal(layered.videoUrl, 'video/brand/logo-muncul.mp4');

  // Text without emblem falls back to logo-title or logo-wordmark.svg
  const singleTitle = selectLogoAssetPlan({
    hasEmblem: false,
    hasText: true,
    hasTitlePng: true,
    hasWordmarkSvg: true,
    hasVideo: false,
  });
  assert.equal(singleTitle.mode, 'raster');
  assert.equal(singleTitle.url, 'art/brand/logo-title.png');
  assert.equal(singleTitle.videoUrl, null);

  const svgOnly = selectLogoAssetPlan({
    hasEmblem: false,
    hasText: true,
    hasTitlePng: false,
    hasTitleWebp: false,
    hasWordmarkSvg: true,
    hasVideo: false,
  });
  assert.equal(svgOnly.mode, 'svg');
  assert.equal(svgOnly.url, 'art/brand/logo-wordmark.svg');

  const htmlFb = selectLogoAssetPlan({});
  assert.equal(htmlFb.mode, 'html');
  assert.equal(htmlFb.videoUrl, null);
});

test('buildLogoRevealPlan schedules full 5s, video duration override, 1.2s short repeat, and 0.4s reducedMotion', () => {
  const full = buildLogoRevealPlan({ sessionSeen: false, reducedMotion: false });
  assert.equal(full.variant, 'full');
  assert.equal(full.lineStartMs, 400);
  assert.equal(full.logoStartMs, 1000);
  assert.equal(full.impactAtMs, 2400);
  assert.equal(full.dawnAtMs, 3400);
  assert.equal(full.idleAtMs, 4200);
  assert.equal(full.totalMs, 5000);

  const withVideo = buildLogoRevealPlan({ sessionSeen: false, reducedMotion: false, videoDurationMs: 2200 });
  assert.equal(withVideo.logoDurMs, 2200);
  assert.equal(withVideo.impactAtMs, 3200);

  const shortPlan = buildLogoRevealPlan({ sessionSeen: true, reducedMotion: false });
  assert.equal(shortPlan.variant, 'short');
  assert.equal(shortPlan.idleAtMs, 1200);

  const rmPlan = buildLogoRevealPlan({ sessionSeen: false, reducedMotion: true });
  assert.equal(rmPlan.variant, 'reduced');
  assert.equal(rmPlan.fadeMs, 400);
});

test('AIS-A0d normalizeIntroPrefs: prefs lama tanpa versi menyalakan peringatan, pilihan v2 dihormati', () => {
  assert.equal(INTRO_PREFS_VERSION, 2);
  assert.deepEqual(normalizeIntroPrefs(null), { v: 2, skipIntro: false, alwaysWarn: true, reduceMotion: false });
  // prefs lama: alwaysWarn:false hanya bawaan lama
  assert.equal(normalizeIntroPrefs({ skipIntro: false, alwaysWarn: false, reduceMotion: true }).alwaysWarn, true);
  assert.equal(normalizeIntroPrefs({ skipIntro: true, alwaysWarn: false }).skipIntro, true);
  // pilihan pemain sesudah v2
  assert.equal(normalizeIntroPrefs({ v: 2, alwaysWarn: false }).alwaysWarn, false);
  assert.equal(normalizeIntroPrefs({ v: 2, alwaysWarn: true }).alwaysWarn, true);
  assert.equal(normalizeIntroPrefs({ v: 2 }).alwaysWarn, true);
});
