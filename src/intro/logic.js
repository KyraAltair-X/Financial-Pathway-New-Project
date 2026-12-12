export function parseIntroQuery(search = '', hash = '') {
  const s = String(search || '');
  const h = String(hash || '');
  const params = new URLSearchParams(s.startsWith('?') ? s : `?${s}`);
  const introMode = params.get('intro');
  return {
    resetIntro: introMode === 'reset',
    autostart: params.get('autostart') === '1',
    isParity: /[?&]parity\b/.test(s) || /parity/.test(h),
  };
}

// AIS-A0d: versi prefs. Prefs tanpa versi menyimpan alwaysWarn:false karena bawaan lama,
// bukan pilihan pemain, jadi dianggap menyala. Pilihan sesudah v2 dihormati.
export const INTRO_PREFS_VERSION = 2;

export function normalizeIntroPrefs(parsed) {
  const p = parsed && typeof parsed === 'object' ? parsed : {};
  const current = p.v === INTRO_PREFS_VERSION;
  return {
    v: INTRO_PREFS_VERSION,
    skipIntro: !!p.skipIntro,
    alwaysWarn: current ? p.alwaysWarn !== false : true,
    reduceMotion: !!p.reduceMotion,
  };
}

export function buildSequencePlan({ seen = false, prefs = {}, reducedMotion = false } = {}) {
  const skipIntro = !!prefs.skipIntro;
  // AIS-A0d: peringatan tampil setiap kali kecuali pemain mematikannya.
  const alwaysWarn = prefs.alwaysWarn !== false;

  if (skipIntro) {
    return {
      studioDurationMs: reducedMotion ? 600 : 800,
      showWarning: false,
      showLogoScreen: false,
      logoDurationMs: 0,
      quick: true,
    };
  }

  if (!seen) {
    return {
      studioDurationMs: 3200,
      showWarning: true,
      showLogoScreen: true,
      logoDurationMs: 3500,
      quick: false,
    };
  }

  return {
    studioDurationMs: 1600,
    showWarning: alwaysWarn,
    showLogoScreen: true,
    logoDurationMs: 1800,
    quick: true,
  };
}

export function selectLogoAssetPlan({
  hasEmblem = false,
  hasText = false,
  hasTitlePng = false,
  hasTitleWebp = false,
  hasWordmarkSvg = false,
  hasVideo = false,
} = {}) {
  let visual;
  if (hasEmblem && hasText) {
    visual = {
      mode: 'layered',
      emblemUrl: 'art/brand/logo-emblem.png',
      textUrl: 'art/brand/logo-text.png',
    };
  } else if (hasTitlePng) {
    visual = {
      mode: 'raster',
      url: 'art/brand/logo-title.png',
    };
  } else if (hasTitleWebp) {
    visual = {
      mode: 'raster',
      url: 'art/brand/logo-title.webp',
    };
  } else if (hasWordmarkSvg) {
    visual = {
      mode: 'svg',
      url: 'art/brand/logo-wordmark.svg',
    };
  } else {
    visual = { mode: 'html' };
  }

  return {
    ...visual,
    videoUrl: hasVideo ? 'video/brand/logo-muncul.mp4' : null,
  };
}

export function buildLogoRevealPlan({
  sessionSeen = false,
  reducedMotion = false,
  videoDurationMs = 0,
} = {}) {
  if (reducedMotion) {
    return {
      variant: 'reduced',
      fadeMs: 400,
      totalMs: 1400,
    };
  }

  if (sessionSeen) {
    return {
      variant: 'short',
      lineStartMs: 0,
      lineDurMs: 360,
      logoStartMs: 340,
      logoDurMs: 420,
      impactAtMs: 760,
      dawnAtMs: 820,
      dawnDurMs: 380,
      idleAtMs: 1200,
      totalMs: 1450,
    };
  }

  const logoDurMs = videoDurationMs > 0 ? Math.round(videoDurationMs) : 1400;
  const impactAtMs = 1000 + logoDurMs;
  return {
    variant: 'full',
    boomAtMs: 0,
    lineStartMs: 400,
    lineDurMs: 600,
    logoStartMs: 1000,
    logoDurMs,
    impactAtMs,
    sheenAtMs: impactAtMs + 200,
    dustAtMs: impactAtMs + 200,
    dawnAtMs: impactAtMs + 1000,
    dawnDurMs: 800,
    idleAtMs: impactAtMs + 1800,
    totalMs: impactAtMs + 2600,
  };
}

export function computeStageLayout(viewportW, viewportH, designW = 1280, designH = 720) {
  const vw = Math.max(1, Number(viewportW) || designW);
  const vh = Math.max(1, Number(viewportH) || designH);
  const scale = Math.min(vw / designW, vh / designH);
  const portrait = vh > vw;
  return {
    scale,
    portrait,
    width: designW,
    height: designH,
  };
}

export function adaptParticleCount(currentCount, avgFps, minCount = 24) {
  if (avgFps < 45 && currentCount > minCount) {
    return Math.max(minCount, Math.floor(currentCount * 0.6));
  }
  return currentCount;
}

export function formatSaveSummary(save, engineBridge = null) {
  if (!save || typeof save !== 'object') {
    return 'Belum ada data · Mulai baru';
  }
  const name = String(save.name || 'Pemain').trim() || 'Pemain';
  const fallbackLevel = Number(save.level) || 1;

  if (engineBridge && typeof engineBridge.getHudSummary === 'function') {
    try {
      const hudInfo = engineBridge.getHudSummary(save);
      if (hudInfo && hudInfo.role && hudInfo.date) {
        return `${name} · ${hudInfo.role} · ${hudInfo.date}`;
      }
    } catch {
      // Fall through to level fallback
    }
  }

  return `${name} · Level ${fallbackLevel}`;
}

/**
 * Automatically prefixes ALL id="..." attributes and ALL internal fragment references
 * (url(#...), href="#...", xlink:href="#...") across attributes and inline <style> text.
 */
export function prefixSvgIds(svgText, prefix) {
  const source = String(svgText || '');
  const pfx = String(prefix || 'svg');
  const idMap = {};

  // 1. Collect all declared IDs without any fixed/hardcoded list
  const idAttrRe = /\bid\s*=\s*(?:"([^"]+)"|'([^']+)')/g;
  let match;
  while ((match = idAttrRe.exec(source)) !== null) {
    const rawId = match[1] ?? match[2];
    if (rawId && !Object.prototype.hasOwnProperty.call(idMap, rawId)) {
      idMap[rawId] = `${pfx}-${rawId}`;
    }
  }

  const mapId = (rawId) =>
    Object.prototype.hasOwnProperty.call(idMap, rawId) ? idMap[rawId] : `${pfx}-${rawId}`;

  // 2. Replace id declarations
  let out = source.replace(
    /\bid(\s*=\s*)(?:"([^"]+)"|'([^']+)')/g,
    (_, eq, dq, sq) => {
      const quote = dq !== undefined ? '"' : "'";
      const val = dq !== undefined ? dq : sq;
      return `id${eq}${quote}${mapId(val)}${quote}`;
    }
  );

  // 3. Replace url(#...) references in attributes, style attributes, and <style> blocks
  out = out.replace(/url\(\s*(["']?)#([^)"'\s]+)\1\s*\)/g, (_, quote, rawId) => {
    return `url(${quote}#${mapId(rawId)}${quote})`;
  });

  // 4. Replace href="#..." and xlink:href="#..."
  out = out.replace(
    /(\b(?:xlink:)?href\s*=\s*)(?:"(#[^"]+)"|'(#[^']+)')/g,
    (_, attrStart, dq, sq) => {
      const quote = dq !== undefined ? '"' : "'";
      const rawId = (dq !== undefined ? dq : sq).slice(1);
      return `${attrStart}${quote}#${mapId(rawId)}${quote}`;
    }
  );

  return { svgText: out, idMap };
}

export {
  computeCornerAverage,
  detectKeyHue,
  chromaKeyRows,
  computeAlphaCropBounds,
  chromaKeyRgbaBuffer,
} from '../art/chroma.js';
