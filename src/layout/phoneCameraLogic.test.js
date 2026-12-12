import test from 'node:test';
import assert from 'node:assert/strict';
import {
  VP9_ALPHA_CODEC,
  canAcceptPhoneToggle,
  canPlayWebmAlpha,
  computeStageHeroBox,
  selectPhoneCameraMode,
  shouldSlidePhoneInForVideoProgress,
} from './phoneCameraLogic.js';

test('canPlayWebmAlpha checks VP9 alpha codec capability cleanly', () => {
  assert.equal(canPlayWebmAlpha(null), false);
  assert.equal(canPlayWebmAlpha({ canPlayType: () => '' }), false);
  assert.equal(canPlayWebmAlpha({ canPlayType: (c) => (c === VP9_ALPHA_CODEC ? 'maybe' : '') }), true);
  assert.equal(canPlayWebmAlpha({ canPlayType: (c) => (c === VP9_ALPHA_CODEC ? 'probably' : '') }), true);
});

test('selectPhoneCameraMode selects video, photo, zoom, and reduced-motion fallbacks properly', () => {
  assert.equal(
    selectPhoneCameraMode({ hasOpenVideo: true, hasPhoneImage: true, webmAlphaSupported: true, reducedMotion: true }),
    'reduced'
  );
  assert.equal(
    selectPhoneCameraMode({ hasOpenVideo: true, hasPhoneImage: true, webmAlphaSupported: true }),
    'video'
  );
  assert.equal(
    selectPhoneCameraMode({ hasOpenVideo: true, hasPhoneImage: true, webmAlphaSupported: false }),
    'photo'
  );
  assert.equal(
    selectPhoneCameraMode({ hasOpenVideo: false, hasPhoneImage: true, webmAlphaSupported: true }),
    'photo'
  );
  assert.equal(
    selectPhoneCameraMode({ hasOpenVideo: false, hasPhoneImage: false, webmAlphaSupported: true }),
    'zoom'
  );
  assert.equal(
    selectPhoneCameraMode({ hasOpenVideo: true, hasCloseVideo: false, hasPhoneImage: true, webmAlphaSupported: true, closing: true }),
    'photo'
  );
  assert.equal(
    selectPhoneCameraMode({ hasOpenVideo: true, hasCloseVideo: true, hasPhoneImage: true, webmAlphaSupported: true, closing: true }),
    'video'
  );
});

test('computeStageHeroBox preserves 16:9 aspect ratio anchored to stage height', () => {
  const hd = computeStageHeroBox(1280, 720);
  assert.equal(Math.round(hd.width), 1280);
  assert.equal(hd.height, 720);
  assert.equal(hd.clipsHorizontal, false);

  const mobile = computeStageHeroBox(844, 390);
  assert.ok(Math.abs(mobile.width - 693.3333) < 0.01);
  assert.equal(mobile.height, 390);
  assert.equal(mobile.clipsHorizontal, false);

  const tallish = computeStageHeroBox(600, 400);
  assert.ok(Math.abs(tallish.width - 711.1111) < 0.01);
  assert.equal(tallish.clipsHorizontal, true);
});

test('canAcceptPhoneToggle blocks rapid taps during animations and invalid screens', () => {
  assert.equal(canAcceptPhoneToggle({ isTransitioning: true, isLobby: true, targetOpen: true, isOpen: false }), false);
  assert.equal(canAcceptPhoneToggle({ isTransitioning: true, isLobby: true, targetOpen: false, isOpen: true }), false);
  assert.equal(canAcceptPhoneToggle({ isTransitioning: false, isLobby: true, targetOpen: true, isOpen: false }), true);
  assert.equal(canAcceptPhoneToggle({ isTransitioning: false, isLobby: true, isDialog: true, targetOpen: true, isOpen: false }), false);
  assert.equal(canAcceptPhoneToggle({ isTransitioning: false, isLobby: true, hasSubPage: true, targetOpen: true, isOpen: false }), false);
  assert.equal(canAcceptPhoneToggle({ isTransitioning: true, targetOpen: false, isOpen: true, force: true }), true);
});

test('shouldSlidePhoneInForVideoProgress triggers cleanly at 85% video duration', () => {
  assert.equal(shouldSlidePhoneInForVideoProgress(0.5, 1.0), false);
  assert.equal(shouldSlidePhoneInForVideoProgress(0.84, 1.0), false);
  assert.equal(shouldSlidePhoneInForVideoProgress(0.85, 1.0), true);
  assert.equal(shouldSlidePhoneInForVideoProgress(0.9, 0), false);
});
