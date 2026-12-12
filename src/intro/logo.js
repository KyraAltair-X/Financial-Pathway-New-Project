import { INTRO_CONFIG } from './config.js';
import { selectLogoAssetPlan } from './logic.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

let cachedAssetPromise = null;
let logoUidCounter = 0;

async function fetchWithRetry(url, init, attempt = 0) {
  const res = await fetch(url, init);
  if ((res.status === 429 || res.status === 503) && attempt < 3) {
    const ra = parseInt(res.headers.get('Retry-After') || '', 10);
    const delay = (!Number.isNaN(ra) && ra > 0 ? ra * 1000 : 280 * 2 ** attempt) + Math.random() * 100;
    await new Promise((ok) => setTimeout(ok, delay));
    return fetchWithRetry(url, init, attempt + 1);
  }
  return res;
}

async function probeMediaAsset(url, expectedPrefix) {
  const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
  const tid = ctrl ? setTimeout(() => ctrl.abort(), 2500) : null;
  try {
    const res = await fetchWithRetry(url, {
      method: 'HEAD',
      cache: 'no-cache',
      signal: ctrl ? ctrl.signal : undefined,
    });
    if (!res.ok) return false;
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    return ct.startsWith(expectedPrefix);
  } catch {
    return false;
  } finally {
    if (tid) clearTimeout(tid);
  }
}

async function fetchSvgWordmark(url) {
  try {
    const res = await fetchWithRetry(url, { cache: 'force-cache' });
    if (!res.ok) return null;
    const text = await res.text();
    if (!text.includes('<svg')) return null;
    return text;
  } catch {
    return null;
  }
}

function createFastWordmarkUrl(svgText) {
  if (!svgText || typeof URL === 'undefined' || typeof Blob === 'undefined') {
    return null;
  }
  try {
    // Replace slow CPU feMorphology filters (#ol / #ol2) with GPU-free paint-order stroke outlines
    // and crisp violet/dark offset layer while keeping public/art/brand/logo-wordmark.svg untouched.
    let fastSvg = svgText.replace(
      /\sfilter\s*=\s*(?:"url\(#ol\)"|'url\(#ol\)')/,
      ' stroke="#1f1650" stroke-width="6.5" stroke-linejoin="round" paint-order="stroke"'
    );
    fastSvg = fastSvg.replace(
      /\sfilter\s*=\s*(?:"url\(#ol2\)"|'url\(#ol2\)')/,
      ' stroke="#1f1650" stroke-width="3.2" stroke-linejoin="round" paint-order="stroke"'
    );
    const blob = new Blob([fastSvg], { type: 'image/svg+xml;charset=utf-8' });
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

export function resetLogoAssetCache() {
  cachedAssetPromise = null;
}

export async function loadResolvedLogoAsset() {
  if (!cachedAssetPromise) {
    cachedAssetPromise = (async () => {
      const [hasEmblem, hasText, hasTitlePng, hasTitleWebp, wordmarkSvgText, hasVideo] = await Promise.all([
        probeMediaAsset('art/brand/logo-emblem.png', 'image/'),
        probeMediaAsset('art/brand/logo-text.png', 'image/'),
        probeMediaAsset('art/brand/logo-title.png', 'image/'),
        probeMediaAsset('art/brand/logo-title.webp', 'image/'),
        fetchSvgWordmark('art/brand/logo-wordmark.svg'),
        probeMediaAsset('video/brand/logo-muncul.mp4', 'video/'),
      ]);

      const plan = selectLogoAssetPlan({
        hasEmblem,
        hasText,
        hasTitlePng,
        hasTitleWebp,
        hasWordmarkSvg: !!wordmarkSvgText,
        hasVideo,
      });

      const rasterizedUrl =
        plan.mode === 'svg' && wordmarkSvgText
          ? createFastWordmarkUrl(wordmarkSvgText)
          : null;

      return {
        ...plan,
        svgText: plan.mode === 'svg' ? wordmarkSvgText : null,
        rasterizedUrl,
      };
    })();
  }
  return cachedAssetPromise;
}

function createInkMaskDefs(doc, uid) {
  const defs = doc.createElementNS(SVG_NS, 'defs');

  const mask = doc.createElementNS(SVG_NS, 'mask');
  mask.setAttribute('id', `${uid}-ink-mask`);
  mask.setAttribute('maskUnits', 'userSpaceOnUse');
  mask.setAttribute('x', '0');
  mask.setAttribute('y', '0');
  mask.setAttribute('width', '1920');
  mask.setAttribute('height', '1080');

  const bg = doc.createElementNS(SVG_NS, 'rect');
  bg.setAttribute('width', '1920');
  bg.setAttribute('height', '1080');
  bg.setAttribute('fill', '#000');
  mask.appendChild(bg);

  const group = doc.createElementNS(SVG_NS, 'g');
  group.setAttribute('fill', '#fff');

  const core = doc.createElementNS(SVG_NS, 'ellipse');
  core.setAttribute('cx', '960');
  core.setAttribute('cy', '540');
  core.setAttribute('rx', '0');
  core.setAttribute('ry', '0');

  const band = doc.createElementNS(SVG_NS, 'rect');
  band.setAttribute('x', '960');
  band.setAttribute('y', '540');
  band.setAttribute('width', '0');
  band.setAttribute('height', '0');
  band.setAttribute('rx', '28');

  // Calligraphic ink-bloom lobes staggered along the pathway for organic brushstroke edges
  const blotSpecs = [
    { cx: 960, cy: 480, delay: 0.0, sx: 460, sy: 340, rot: -6 },
    { cx: 960, cy: 600, delay: 0.02, sx: 480, sy: 320, rot: 5 },
    { cx: 740, cy: 500, delay: 0.05, sx: 360, sy: 290, rot: -14 },
    { cx: 1180, cy: 510, delay: 0.06, sx: 380, sy: 300, rot: 12 },
    { cx: 700, cy: 590, delay: 0.09, sx: 340, sy: 260, rot: 16 },
    { cx: 1210, cy: 585, delay: 0.1, sx: 360, sy: 270, rot: -11 },
    { cx: 510, cy: 520, delay: 0.14, sx: 320, sy: 240, rot: -18 },
    { cx: 1410, cy: 525, delay: 0.15, sx: 330, sy: 250, rot: 15 },
    { cx: 430, cy: 565, delay: 0.18, sx: 290, sy: 210, rot: 10 },
    { cx: 1490, cy: 560, delay: 0.19, sx: 300, sy: 220, rot: -12 },
    { cx: 840, cy: 420, delay: 0.12, sx: 260, sy: 220, rot: -8 },
    { cx: 1090, cy: 415, delay: 0.13, sx: 270, sy: 230, rot: 9 },
    { cx: 610, cy: 455, delay: 0.2, sx: 250, sy: 210, rot: -20 },
    { cx: 1310, cy: 450, delay: 0.21, sx: 260, sy: 210, rot: 18 },
  ];

  // Irregular brushstroke polygon path centered at (0,0) with ~1.0 unit radius
  const brushPathD =
    'M -1.02,-0.18 C -0.88,-0.62 -0.45,-0.98 0.04,-0.94 ' +
    'C 0.42,-1.04 0.86,-0.74 1.01,-0.28 ' +
    'C 1.09,0.12 0.88,0.68 0.44,0.92 ' +
    'C 0.08,1.06 -0.48,0.96 -0.86,0.58 ' +
    'C -1.08,0.32 -1.12,0.06 -1.02,-0.18 Z';

  const blots = blotSpecs.map((spec) => {
    const p = doc.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', brushPathD);
    p.setAttribute('transform', `translate(${spec.cx} ${spec.cy}) rotate(${spec.rot}) scale(0)`);
    group.appendChild(p);
    return { el: p, ...spec };
  });

  group.appendChild(core);
  group.appendChild(band);
  mask.appendChild(group);
  defs.appendChild(mask);

  const update = (progress) => {
    const t = Math.max(0, Math.min(1, progress));
    if (t <= 0) {
      core.setAttribute('rx', '0');
      core.setAttribute('ry', '0');
      band.setAttribute('width', '0');
      band.setAttribute('height', '0');
      blots.forEach((b) => {
        b.el.setAttribute('transform', `translate(${b.cx} ${b.cy}) rotate(${b.rot}) scale(0)`);
      });
      return;
    }
    const e = 1 - Math.pow(1 - t, 2.1);
    core.setAttribute('rx', (70 + e * 1240).toFixed(1));
    core.setAttribute('ry', (8 + Math.pow(e, 1.3) * 760).toFixed(1));

    const bw = 160 + e * 2120;
    const bh = 6 + Math.pow(e, 1.6) * 1240;
    band.setAttribute('x', (960 - bw / 2).toFixed(1));
    band.setAttribute('y', (540 - bh / 2).toFixed(1));
    band.setAttribute('width', bw.toFixed(1));
    band.setAttribute('height', bh.toFixed(1));

    for (let i = 0; i < blots.length; i++) {
      const b = blots[i];
      const local = Math.max(0, Math.min(1, (e - b.delay) / Math.max(0.2, 1 - b.delay)));
      const s = Math.pow(local, 0.85);
      const sx = (s * b.sx * 1.45).toFixed(1);
      const sy = (s * b.sy * 1.45).toFixed(1);
      b.el.setAttribute('transform', `translate(${b.cx} ${b.cy}) rotate(${b.rot}) scale(${sx} ${sy})`);
    }
  };

  return { defs, maskId: `${uid}-ink-mask`, update };
}

function buildSheenOverlay(maskUrls) {
  const sheen = document.createElement('div');
  sheen.className = 'll-logo-sheen';
  if (Array.isArray(maskUrls) && maskUrls.length > 0) {
    const value = maskUrls.map((u) => `url("${u}")`).join(', ');
    sheen.style.webkitMaskImage = value;
    sheen.style.maskImage = value;
    sheen.style.webkitMaskSize = maskUrls.map(() => 'contain').join(', ');
    sheen.style.maskSize = maskUrls.map(() => 'contain').join(', ');
    sheen.style.webkitMaskPosition = maskUrls.map(() => 'center').join(', ');
    sheen.style.maskPosition = maskUrls.map(() => 'center').join(', ');
  }
  sheen.addEventListener('animationend', () => {
    sheen.classList.remove('is-sweep');
  });
  return sheen;
}

export function mountTitleLogo(slotEl, asset, {
  mode = 'hero',
  reducedMotion = false,
} = {}) {
  slotEl.innerHTML = '';
  const uid = `lllogo${++logoUidCounter}`;
  const cleanups = [];
  const timerIds = new Set();
  let disposed = false;
  let idleInterval = null;

  const box = document.createElement('div');
  box.className = `ll-logo-box ${mode === 'corner' ? 'is-corner' : 'is-hero'} ll-logo-mode-${asset?.mode || 'html'}`;

  let primaryLayerEl = null;
  let textLayerEl = null;
  let inkTargetEl = null;
  let inkMaskApi = null;
  let sheenEl = null;
  let videoEl = null;
  let htmlFallbackEl = null;

  const clearInkMask = () => {
    if (inkTargetEl) {
      inkTargetEl.removeAttribute('mask');
    }
  };

  const setTimer = (fn, ms) => {
    const id = setTimeout(() => {
      timerIds.delete(id);
      if (!disposed) fn();
    }, ms);
    timerIds.add(id);
    return id;
  };

  if (asset?.mode === 'layered' && asset.emblemUrl && asset.textUrl) {
    if (mode === 'hero' && !reducedMotion) {
      const svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('class', 'll-logo-svg-layer');
      svg.setAttribute('viewBox', '0 0 1920 1080');
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      svg.setAttribute('aria-hidden', 'true');

      inkMaskApi = createInkMaskDefs(document, uid);
      svg.appendChild(inkMaskApi.defs);

      const img = document.createElementNS(SVG_NS, 'image');
      img.setAttribute('href', asset.emblemUrl);
      img.setAttribute('width', '1920');
      img.setAttribute('height', '1080');
      img.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      img.setAttribute('mask', `url(#${inkMaskApi.maskId})`);
      svg.appendChild(img);

      inkTargetEl = img;
      primaryLayerEl = svg;
      box.appendChild(svg);
    } else {
      const emblemImg = document.createElement('img');
      emblemImg.className = 'll-logo-img ll-logo-emblem-layer';
      emblemImg.src = asset.emblemUrl;
      emblemImg.alt = '';
      primaryLayerEl = emblemImg;
      box.appendChild(emblemImg);
    }

    const textImg = document.createElement('img');
    textImg.className = 'll-logo-img ll-logo-text-layer';
    textImg.src = asset.textUrl;
    textImg.alt = INTRO_CONFIG.title;
    if (mode === 'hero' && !reducedMotion) {
      textImg.style.opacity = '0';
    }
    textLayerEl = textImg;
    box.appendChild(textImg);

    sheenEl = buildSheenOverlay([asset.emblemUrl, asset.textUrl]);
    box.appendChild(sheenEl);
  } else if (asset?.mode === 'raster' && asset.url) {
    if (mode === 'hero' && !reducedMotion) {
      const svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('class', 'll-logo-svg-layer');
      svg.setAttribute('viewBox', '0 0 1920 1080');
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', INTRO_CONFIG.title);

      inkMaskApi = createInkMaskDefs(document, uid);
      svg.appendChild(inkMaskApi.defs);

      const img = document.createElementNS(SVG_NS, 'image');
      img.setAttribute('href', asset.url);
      img.setAttribute('width', '1920');
      img.setAttribute('height', '1080');
      img.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      img.setAttribute('mask', `url(#${inkMaskApi.maskId})`);
      svg.appendChild(img);

      inkTargetEl = img;
      primaryLayerEl = svg;
      box.appendChild(svg);
    } else {
      const img = document.createElement('img');
      img.className = 'll-logo-img';
      img.src = asset.url;
      img.alt = INTRO_CONFIG.title;
      primaryLayerEl = img;
      box.appendChild(img);
    }

    sheenEl = buildSheenOverlay([asset.url]);
    box.appendChild(sheenEl);
  } else if (asset?.mode === 'svg' && (asset.url || asset.svgText)) {
    const svgUrl = asset.rasterizedUrl || asset.url || 'art/brand/logo-wordmark.svg';
    if (mode === 'hero' && !reducedMotion) {
      const svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('class', 'll-logo-svg-layer');
      svg.setAttribute('viewBox', '0 0 1920 1080');
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', INTRO_CONFIG.title);

      inkMaskApi = createInkMaskDefs(document, uid);
      svg.appendChild(inkMaskApi.defs);

      const img = document.createElementNS(SVG_NS, 'image');
      img.setAttribute('href', svgUrl);
      img.setAttribute('width', '1920');
      img.setAttribute('height', '1080');
      img.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      img.setAttribute('mask', `url(#${inkMaskApi.maskId})`);
      svg.appendChild(img);

      inkTargetEl = img;
      primaryLayerEl = svg;
      box.appendChild(svg);
    } else {
      const img = document.createElement('img');
      img.className = 'll-logo-img';
      img.src = svgUrl;
      img.alt = INTRO_CONFIG.title;
      primaryLayerEl = img;
      box.appendChild(img);
    }

    sheenEl = buildSheenOverlay([svgUrl]);
    box.appendChild(sheenEl);
  }

  if (!primaryLayerEl) {
    const fb = document.createElement('div');
    fb.className = `ll-logo-html-fallback ${mode === 'corner' ? 'is-corner' : ''}`;
    fb.setAttribute('role', 'img');
    fb.setAttribute('aria-label', INTRO_CONFIG.title);
    fb.innerHTML = `
      <div class="ll-logo-fb-main">
        <span class="ll-logo-kanji-fb">${INTRO_CONFIG.titleJp}</span>
        <span class="ll-logo-en-fb">${INTRO_CONFIG.titleEn.toUpperCase()}</span>
      </div>
      <div class="ll-logo-sub-fb">${INTRO_CONFIG.titleSub.toUpperCase()}</div>
    `;
    htmlFallbackEl = fb;
    box.appendChild(fb);
  }

  if (mode === 'hero' && !reducedMotion && asset?.videoUrl) {
    const vid = document.createElement('video');
    vid.className = 'll-logo-video';
    vid.muted = true;
    vid.playsInline = true;
    vid.preload = 'auto';
    vid.setAttribute('playsinline', '');
    vid.setAttribute('muted', '');
    vid.src = asset.videoUrl;
    vid.style.opacity = '0';
    vid.load();
    videoEl = vid;
    box.appendChild(vid);
  }

  if (mode === 'hero' && !reducedMotion) {
    if (primaryLayerEl) primaryLayerEl.style.opacity = '0';
    if (htmlFallbackEl) htmlFallbackEl.style.opacity = '0';
  }

  slotEl.appendChild(box);

  function setInkProgress(progress) {
    const p = Math.max(0, Math.min(1, progress));
    if (primaryLayerEl) {
      primaryLayerEl.style.opacity = p > 0 ? '1' : '0';
    }
    if (inkMaskApi) {
      inkMaskApi.update(p);
      if (p >= 1) {
        clearInkMask();
      }
    } else if (htmlFallbackEl) {
      htmlFallbackEl.style.opacity = String(p);
    }
  }

  function prepareForVideoCrossfade() {
    clearInkMask();
    if (primaryLayerEl) {
      primaryLayerEl.style.transition = 'opacity 0.3s ease';
      primaryLayerEl.style.opacity = '0';
    }
    if (textLayerEl) {
      textLayerEl.style.transition = 'opacity 0.3s ease';
      textLayerEl.style.opacity = '0';
    }
    if (htmlFallbackEl) {
      htmlFallbackEl.style.transition = 'opacity 0.3s ease';
      htmlFallbackEl.style.opacity = '0';
    }
  }

  function revealCrossfadeTarget() {
    clearInkMask();
    if (primaryLayerEl) {
      primaryLayerEl.style.transition = 'opacity 0.3s ease';
      primaryLayerEl.style.opacity = '1';
    }
    if (textLayerEl) {
      textLayerEl.style.transition = 'opacity 0.3s ease';
      textLayerEl.style.opacity = '1';
    }
    if (htmlFallbackEl) {
      htmlFallbackEl.style.transition = 'opacity 0.3s ease';
      htmlFallbackEl.style.opacity = '1';
    }
    if (videoEl) {
      videoEl.style.transition = 'opacity 0.3s ease';
      videoEl.style.opacity = '0';
    }
  }

  function triggerImpact() {
    clearInkMask();
    if (primaryLayerEl) {
      primaryLayerEl.style.transition = '';
      primaryLayerEl.style.opacity = '1';
    }
    if (htmlFallbackEl) {
      htmlFallbackEl.style.transition = '';
      htmlFallbackEl.style.opacity = '1';
    }
    if (videoEl) {
      videoEl.pause();
      videoEl.style.opacity = '0';
    }
    box.classList.remove('is-impact');
    void box.offsetWidth;
    box.classList.add('is-impact');

    if (textLayerEl) {
      textLayerEl.style.transition = '';
      textLayerEl.style.opacity = '1';
      textLayerEl.classList.remove('is-text-slam');
      void textLayerEl.offsetWidth;
      textLayerEl.classList.add('is-text-slam');
    }
  }

  function triggerSheen() {
    if (!sheenEl || reducedMotion) return;
    sheenEl.classList.remove('is-sweep');
    void sheenEl.offsetWidth;
    sheenEl.classList.add('is-sweep');
  }

  function startIdle() {
    if (reducedMotion) return;
    box.classList.add('is-idle');
    if (idleInterval) clearInterval(idleInterval);
    idleInterval = setInterval(() => {
      if (disposed || document.hidden) return;
      triggerSheen();
    }, 7000);
    cleanups.push(() => {
      if (idleInterval) {
        clearInterval(idleInterval);
        idleInterval = null;
      }
    });
  }

  function showFinalInstant() {
    clearInkMask();
    box.classList.remove('is-impact');
    if (primaryLayerEl) {
      primaryLayerEl.style.transition = '';
      primaryLayerEl.style.opacity = '1';
    }
    if (textLayerEl) {
      textLayerEl.classList.remove('is-text-slam');
      textLayerEl.style.transition = '';
      textLayerEl.style.opacity = '1';
      textLayerEl.style.transform = '';
      textLayerEl.style.filter = '';
    }
    if (htmlFallbackEl) {
      htmlFallbackEl.style.transition = '';
      htmlFallbackEl.style.opacity = '1';
    }
    if (videoEl) {
      try {
        videoEl.pause();
      } catch {
        // Ignore
      }
      videoEl.style.opacity = '0';
    }
    startIdle();
  }

  function startVideo({ onDuration, onCrossfade, onComplete, onError } = {}) {
    if (!videoEl) {
      onError?.();
      return;
    }
    prepareForVideoCrossfade();
    let crossfadeFired = false;
    let completed = false;
    let durationReported = false;
    let watchdogId = null;

    const cleanupListeners = () => {
      videoEl.removeEventListener('loadedmetadata', handleMeta);
      videoEl.removeEventListener('timeupdate', handleTime);
      videoEl.removeEventListener('ended', handleEnd);
      videoEl.removeEventListener('error', handleErr);
      if (watchdogId) {
        clearTimeout(watchdogId);
        watchdogId = null;
      }
    };

    const finish = () => {
      if (completed || disposed) return;
      completed = true;
      cleanupListeners();
      if (!crossfadeFired) {
        crossfadeFired = true;
        revealCrossfadeTarget();
        onCrossfade?.();
      }
      onComplete?.();
    };

    const handleMeta = () => {
      if (disposed || durationReported) return;
      if (Number.isFinite(videoEl.duration) && videoEl.duration > 0.2) {
        durationReported = true;
        const durMs = Math.round(videoEl.duration * 1000);
        onDuration?.(durMs);
        if (watchdogId) clearTimeout(watchdogId);
        watchdogId = setTimer(finish, durMs + 600);
      }
    };

    const handleTime = () => {
      if (disposed || completed) return;
      const d = videoEl.duration;
      if (!Number.isFinite(d) || d <= 0) return;
      if (!durationReported) handleMeta();
      const remaining = d - videoEl.currentTime;
      if (!crossfadeFired && remaining <= 0.32) {
        crossfadeFired = true;
        revealCrossfadeTarget();
        onCrossfade?.();
      }
    };

    const handleEnd = () => finish();
    const handleErr = () => {
      if (completed || disposed) return;
      completed = true;
      cleanupListeners();
      onError?.();
    };

    videoEl.addEventListener('loadedmetadata', handleMeta);
    videoEl.addEventListener('timeupdate', handleTime);
    videoEl.addEventListener('ended', handleEnd);
    videoEl.addEventListener('error', handleErr);
    cleanups.push(cleanupListeners);

    if (videoEl.readyState >= 1) handleMeta();
    watchdogId = setTimer(() => {
      if (!completed && !disposed) {
        if (videoEl.paused || videoEl.readyState < 2) {
          handleErr();
        } else {
          finish();
        }
      }
    }, 6500);

    videoEl.currentTime = 0;
    videoEl.style.opacity = '1';
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        handleErr();
      });
    }
  }

  if (mode === 'corner' && !reducedMotion) {
    startIdle();
  } else if (reducedMotion) {
    showFinalInstant();
  }

  return {
    mode: asset?.mode || 'html',
    hasVideo: !!(videoEl && mode === 'hero' && !reducedMotion),
    isLayered: asset?.mode === 'layered',
    setInkProgress,
    triggerImpact,
    triggerSheen,
    startIdle,
    showFinalInstant,
    startVideo,
    dispose() {
      disposed = true;
      for (const id of timerIds) clearTimeout(id);
      timerIds.clear();
      if (idleInterval) {
        clearInterval(idleInterval);
        idleInterval = null;
      }
      if (videoEl) {
        try {
          videoEl.pause();
          videoEl.removeAttribute('src');
          videoEl.load();
        } catch {
          // Ignore
        }
      }
      cleanups.forEach((fn) => fn());
    },
  };
}
