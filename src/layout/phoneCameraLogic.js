export const VP9_ALPHA_CODEC = 'video/webm; codecs="vp09.00.10.08"';

export function canPlayWebmAlpha(videoEl) {
  if (!videoEl || typeof videoEl.canPlayType !== 'function') {
    return false;
  }
  try {
    const res = String(videoEl.canPlayType(VP9_ALPHA_CODEC) || '').trim().toLowerCase();
    return res === 'probably' || res === 'maybe';
  } catch {
    return false;
  }
}

export function selectPhoneCameraMode({
  hasOpenVideo = false,
  hasCloseVideo = false,
  hasPhoneImage = false,
  webmAlphaSupported = false,
  reducedMotion = false,
  closing = false,
} = {}) {
  if (reducedMotion) {
    return 'reduced';
  }
  if (closing) {
    if (hasCloseVideo && webmAlphaSupported) {
      return 'video';
    }
    return hasPhoneImage ? 'photo' : 'zoom';
  }
  if (hasOpenVideo && webmAlphaSupported) {
    return 'video';
  }
  if (hasPhoneImage) {
    return 'photo';
  }
  return 'zoom';
}

export function computeStageHeroBox(stageWidth = 1280, stageHeight = 720) {
  const h = Math.max(0, Number(stageHeight) || 0);
  const w = Math.max(0, Number(stageWidth) || 0);
  const boxWidth = h * (16 / 9);
  return {
    width: boxWidth,
    height: h,
    clipsHorizontal: boxWidth > w + 0.5,
  };
}

export function canAcceptPhoneToggle({
  isTransitioning = false,
  isLobby = false,
  isDialog = false,
  hasModal = false,
  hasSubPage = false,
  targetOpen = true,
  isOpen = false,
  force = false,
} = {}) {
  if (force) return true;
  if (isTransitioning) return false;
  if (targetOpen) {
    if (!isLobby || isDialog || hasModal || hasSubPage || isOpen) {
      return false;
    }
    return true;
  }
  if (!isOpen) return false;
  return true;
}

export function shouldSlidePhoneInForVideoProgress(currentTime = 0, duration = 0, threshold = 0.85) {
  const dur = Number(duration);
  const cur = Number(currentTime);
  if (!Number.isFinite(dur) || dur <= 0) return false;
  if (!Number.isFinite(cur) || cur < 0) return false;
  return cur / dur >= threshold;
}
