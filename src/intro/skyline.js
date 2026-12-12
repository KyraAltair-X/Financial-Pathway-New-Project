import * as THREE from 'three';
import { adaptParticleCount } from './logic.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let cachedOptionalBgPromise = null;

async function probeMediaAsset(url, expectedMimePrefix, attempt = 0) {
  const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
  const tid = ctrl ? setTimeout(() => ctrl.abort(), 2000) : null;
  try {
    const res = await fetch(url, {
      method: 'HEAD',
      cache: 'no-cache',
      signal: ctrl ? ctrl.signal : undefined,
    });
    if ((res.status === 429 || res.status === 503) && attempt < 2) {
      await new Promise((ok) => setTimeout(ok, 250 * 2 ** attempt));
      return probeMediaAsset(url, expectedMimePrefix, attempt + 1);
    }
    if (!res.ok) return false;
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    return ct.startsWith(expectedMimePrefix);
  } catch {
    return false;
  } finally {
    if (tid) clearTimeout(tid);
  }
}

function resolveOptionalBackground() {
  if (!cachedOptionalBgPromise) {
    cachedOptionalBgPromise = (async () => {
      const candidates = [
        { type: 'video', url: 'video/start-loop.mp4', prefix: 'video/' },
        { type: 'image', url: 'art/bg/start.webp', prefix: 'image/' },
        { type: 'image', url: 'art/bg/start.png', prefix: 'image/' },
        { type: 'image', url: 'art/bg/start.jpg', prefix: 'image/' },
      ];
      const hits = await Promise.all(
        candidates.map((c) => probeMediaAsset(c.url, c.prefix))
      );
      const idx = hits.indexOf(true);
      return idx >= 0 ? { type: candidates[idx].type, url: candidates[idx].url } : null;
    })();
  }
  return cachedOptionalBgPromise;
}

function buildLayerSvg(contentHtml) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '-240 0 1760 720');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  svg.innerHTML = contentHtml;
  return svg;
}

function buildSkylineBuildings() {
  const rng = mulberry32(20261127);

  // Layer 0: Far purple silhouettes
  let far = '';
  for (let x = -240; x < 1520; ) {
    const w = 32 + Math.floor(rng() * 34);
    const y = 392 + Math.floor(rng() * 92);
    far += `<rect x="${x}" y="${y}" width="${w}" height="${570 - y}" fill="#3a2c55"/>`;
    if (rng() > 0.72) {
      const sx = x + Math.floor(w * 0.35);
      far += `<rect x="${sx}" y="${y - 22}" width="5" height="24" fill="#3a2c55"/>`;
    }
    x += w + 2 + Math.floor(rng() * 6);
  }

  // Layer 1: Monas silhouette with golden flame tip
  const monas = `
    <g fill="#1a1f3d">
      <rect x="725" y="470" width="70" height="160"/>
      <rect x="745" y="456" width="30" height="16"/>
      <polygon points="753,456 767,456 763,330 757,330"/>
      <path d="M754 330 Q760 300 766 330 Z" fill="#e9b85a"/>
    </g>
  `;

  // Layer 2: Mid indigo skyline + iconic tall tower at right-center
  let mid = '';
  const winEls = [];
  for (let x = -240; x < 1520; ) {
    if (x >= 720 && x <= 795) {
      x = 800;
      continue;
    }
    if (x >= 978 && x <= 1042) {
      x = 1046;
      continue;
    }
    const w = 48 + Math.floor(rng() * 44);
    const y = 415 + Math.floor(rng() * 105);
    const h = 620 - y;
    mid += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1c1a38"/>`;
    if (rng() > 0.75) {
      mid += `<rect x="${x + Math.floor(w * 0.4)}" y="${y - 18}" width="7" height="20" fill="#1c1a38"/>`;
    }
    for (let wy = y + 9; wy < 596; wy += 11) {
      for (let wx = x + 6; wx < x + w - 8; wx += 9) {
        if (rng() > 0.78) {
          const op = (0.35 + rng() * 0.55).toFixed(2);
          const tw = rng() > 0.78 ? ' class="ll-win-tw"' : '';
          winEls.push(`<rect${tw} x="${wx}" y="${wy}" width="4" height="5" fill="#ffd58a" opacity="${op}"/>`);
        }
      }
    }
    x += w + 3 + Math.floor(rng() * 7);
  }
  mid += `
    <rect x="1008" y="198" width="6" height="62" fill="#1c1a38"/>
    <polygon points="985,296 1011,248 1037,296" fill="#1c1a38"/>
    <rect x="985" y="296" width="52" height="324" fill="#1c1a38"/>
  `;
  for (let wy = 308; wy < 596; wy += 12) {
    for (let wx = 992; wx <= 1028; wx += 9) {
      if (rng() > 0.68) {
        const op = (0.4 + rng() * 0.5).toFixed(2);
        const tw = rng() > 0.72 ? ' class="ll-win-tw"' : '';
        winEls.push(`<rect${tw} x="${wx}" y="${wy}" width="4" height="5" fill="#ffd58a" opacity="${op}"/>`);
      }
    }
  }
  mid += winEls.join('');
  mid += `<rect x="-240" y="596" width="1760" height="264" fill="#131128"/>`;

  // Layer 3: Near darkest foreground buildings
  let near = '';
  for (let x = -240; x < 1520; ) {
    const w = 56 + Math.floor(rng() * 52);
    const y = 572 + Math.floor(rng() * 106);
    near += `<rect x="${x}" y="${y}" width="${w}" height="${860 - y}" fill="#0d0c20"/>`;
    if (rng() > 0.65) {
      near += `<rect x="${x + Math.floor(w * 0.34)}" y="${y - 16}" width="9" height="24" fill="#0d0c20"/>`;
    }
    for (let wy = y + 8; wy < 735; wy += 11) {
      for (let wx = x + 6; wx < x + w - 8; wx += 9) {
        if (rng() > 0.76) {
          const op = (0.36 + rng() * 0.54).toFixed(2);
          const tw = rng() > 0.74 ? ' class="ll-win-tw"' : '';
          near += `<rect${tw} x="${wx}" y="${wy}" width="4" height="5" fill="#ffd58a" opacity="${op}"/>`;
        }
      }
    }
    x += w + 2 + Math.floor(rng() * 6);
  }

  return { far, monas, mid, near };
}

function createGlowTexture() {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 32;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  const g = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, 'rgba(255, 246, 210, 1)');
  g.addColorStop(0.35, 'rgba(255, 214, 130, 0.85)');
  g.addColorStop(1, 'rgba(255, 200, 100, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 32, 32);
  return c;
}

function makeSkylineWindowTex() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#151833';
  ctx.fillRect(0, 0, 256, 512);
  const rng = mulberry32(99173);
  for (let y = 16; y < 492; y += 18) {
    for (let x = 14; x < 242; x += 24) {
      const r = rng();
      if (r > 0.62) {
        ctx.fillStyle = r > 0.88 ? '#ffe59c' : r > 0.74 ? '#f2ba66' : '#5f87cc';
      } else {
        ctx.fillStyle = '#0c0f22';
      }
      ctx.fillRect(x, y, 14, 10);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function build3DSkylineScene(scene) {
  const disposables = { geometries: [], materials: [], textures: [] };
  const trackG = (g) => { disposables.geometries.push(g); return g; };
  const trackM = (m) => { disposables.materials.push(m); return m; };
  const trackT = (t) => { disposables.textures.push(t); return t; };

  scene.fog = new THREE.FogExp2(0x1b173a, 0.019);

  // Dusk lighting matching the golden sunset glow
  scene.add(new THREE.HemisphereLight(0x8899dd, 0x161224, 0.85));
  const sunLight = new THREE.DirectionalLight(0xffb86b, 2.2);
  sunLight.position.set(16, 12, -26);
  scene.add(sunLight);
  const rimLight = new THREE.DirectionalLight(0x6c89ff, 0.95);
  rimLight.position.set(-18, 10, 12);
  scene.add(rimLight);

  // Dark dusk reflective base plaza
  const groundMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0x0b0b1d,
      roughness: 0.35,
      metalness: 0.55,
    })
  );
  const ground = new THREE.Mesh(trackG(new THREE.PlaneGeometry(140, 80)), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, -4.6, -18);
  scene.add(ground);

  const winTex = trackT(makeSkylineWindowTex());
  const winEmissiveMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0x1a1c3b,
      map: winTex,
      emissive: new THREE.Color(0xffca7a),
      emissiveMap: winTex,
      emissiveIntensity: 0.48,
      roughness: 0.42,
      metalness: 0.45,
    })
  );
  const farMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0x2e2348,
      roughness: 0.82,
      metalness: 0.15,
    })
  );
  const darkForeMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0x0f0e23,
      map: winTex,
      emissive: new THREE.Color(0xffcc7c),
      emissiveMap: winTex,
      emissiveIntensity: 0.34,
      roughness: 0.55,
      metalness: 0.35,
    })
  );

  const rng = mulberry32(20261127);
  const unitBox = trackG(new THREE.BoxGeometry(1, 1, 1));

  // Far purple instanced towers (depth z = -34..-42)
  const farCount = 34;
  const farInst = new THREE.InstancedMesh(unitBox, farMat, farCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < farCount; i += 1) {
    const x = -34 + (i / farCount) * 68 + (rng() - 0.5) * 1.1;
    const w = 1.6 + rng() * 1.9;
    const h = 4.2 + rng() * 6.4;
    const d = 1.8 + rng() * 1.8;
    const z = -32 - rng() * 10;
    dummy.position.set(x, -4.6 + h / 2, z);
    dummy.scale.set(w, h, d);
    dummy.updateMatrix();
    farInst.setMatrixAt(i, dummy.matrix);
  }
  farInst.instanceMatrix.needsUpdate = true;
  scene.add(farInst);

  // Mid lit skyscrapers (depth z = -18..-27, framing clear lane for Monas & Holding spire)
  const midCoords = [];
  for (let i = 0; i < 32; i += 1) {
    const x = -28 + (i / 32) * 56 + (rng() - 0.5) * 0.8;
    if ((x > 1.2 && x < 3.8) || (x > 6.6 && x < 10.6)) continue;
    midCoords.push({
      x,
      z: -17 - rng() * 9,
      w: 1.4 + rng() * 1.6,
      h: 3.4 + rng() * 6.8,
      d: 1.5 + rng() * 1.5,
    });
  }
  const midInst = new THREE.InstancedMesh(unitBox, winEmissiveMat, midCoords.length);
  midCoords.forEach((b, idx) => {
    dummy.position.set(b.x, -4.6 + b.h / 2, b.z);
    dummy.scale.set(b.w, b.h, b.d);
    dummy.updateMatrix();
    midInst.setMatrixAt(idx, dummy.matrix);
  });
  midInst.instanceMatrix.needsUpdate = true;
  scene.add(midInst);

  // Near low dark foreground silhouette blocks (z = -9..-13)
  const nearCoords = [];
  for (let i = 0; i < 20; i += 1) {
    const x = -22 + (i / 20) * 44;
    if (x > 1.0 && x < 10.2) continue;
    nearCoords.push({
      x,
      z: -9.5 - rng() * 3.5,
      w: 1.8 + rng() * 1.5,
      h: 1.3 + rng() * 2.1,
      d: 1.6 + rng() * 1.2,
    });
  }
  const nearInst = new THREE.InstancedMesh(unitBox, darkForeMat, nearCoords.length);
  nearCoords.forEach((b, idx) => {
    dummy.position.set(b.x, -4.6 + b.h / 2, b.z);
    dummy.scale.set(b.w, b.h, b.d);
    dummy.updateMatrix();
    nearInst.setMatrixAt(idx, dummy.matrix);
  });
  nearInst.instanceMatrix.needsUpdate = true;
  scene.add(nearInst);

  // 3D Monas Monument (center-right at x=2.6, z=-18)
  const monasGrp = new THREE.Group();
  monasGrp.position.set(2.6, -4.6, -18);
  const monasStone = trackM(
    new THREE.MeshStandardMaterial({ color: 0x222645, roughness: 0.5, metalness: 0.3 })
  );
  const monasBase = new THREE.Mesh(trackG(new THREE.BoxGeometry(2.6, 1.4, 2.6)), monasStone);
  monasBase.position.y = 0.7;
  const monasCup = new THREE.Mesh(trackG(new THREE.CylinderGeometry(0.95, 0.5, 0.6, 4)), monasStone);
  monasCup.rotation.y = Math.PI / 4;
  monasCup.position.y = 1.7;
  const monasShaft = new THREE.Mesh(trackG(new THREE.CylinderGeometry(0.24, 0.42, 4.8, 4)), monasStone);
  monasShaft.rotation.y = Math.PI / 4;
  monasShaft.position.y = 4.4;
  const flameMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0xf4c45c,
      emissive: new THREE.Color(0xffbe42),
      emissiveIntensity: 1.3,
      roughness: 0.2,
      metalness: 0.8,
    })
  );
  const flame = new THREE.Mesh(trackG(new THREE.ConeGeometry(0.3, 0.9, 12)), flameMat);
  flame.position.y = 7.25;
  monasGrp.add(monasBase, monasCup, monasShaft, flame);
  scene.add(monasGrp);

  // 3D Holding Spire Tower (right-center at x=8.6, z=-16)
  const holdingGrp = new THREE.Group();
  holdingGrp.position.set(8.6, -4.6, -16);
  const holdingBody = new THREE.Mesh(trackG(new THREE.BoxGeometry(2.2, 8.8, 2.2)), winEmissiveMat);
  holdingBody.position.y = 4.4;
  const holdingCrown = new THREE.Mesh(trackG(new THREE.ConeGeometry(1.55, 2.0, 4)), farMat);
  holdingCrown.rotation.y = Math.PI / 4;
  holdingCrown.position.y = 9.8;
  const holdingSpire = new THREE.Mesh(trackG(new THREE.CylinderGeometry(0.06, 0.14, 2.4, 8)), flameMat);
  holdingSpire.position.y = 11.7;
  const beacon = new THREE.Mesh(trackG(new THREE.SphereGeometry(0.18, 12, 12)), flameMat);
  beacon.position.y = 12.95;
  holdingGrp.add(holdingBody, holdingCrown, holdingSpire, beacon);
  scene.add(holdingGrp);

  return {
    beacon,
    flame,
    dispose() {
      disposables.geometries.forEach((g) => g.dispose());
      disposables.materials.forEach((m) => m.dispose());
      disposables.textures.forEach((t) => t.dispose());
    },
  };
}

function createParticleBackdrop(container, reducedMotion, { hasOptionalMedia = false, onWebglSkylineReady = null } = {}) {
  const maxParticles = 96;
  let activeCount = maxParticles;
  let renderer = null;
  let scene = null;
  let camera = null;
  let geometry = null;
  let material = null;
  let texture = null;
  let positions = null;
  let velocities = null;
  let skyline3d = null;
  let useWebGL = false;

  let canvas2d = null;
  let ctx2d = null;
  const motes2d = [];

  const seeds = mulberry32(42077);
  for (let i = 0; i < maxParticles; i++) {
    motes2d.push({
      x: seeds(),
      y: seeds(),
      r: 0.9 + seeds() * 2.1,
      vy: 0.012 + seeds() * 0.026,
      vx: (seeds() - 0.5) * 0.008,
      alpha: 0.25 + seeds() * 0.6,
      phase: seeds() * Math.PI * 2,
    });
  }

  const isHeadlessBrowser =
    typeof navigator !== 'undefined' &&
    (Boolean(navigator.webdriver) || /HeadlessChrome/i.test(navigator.userAgent || ''));

  if (!reducedMotion && !isHeadlessBrowser) {
    try {
      const glCanvas = document.createElement('canvas');
      glCanvas.className = 'll-webgl-canvas';
      const glOpts = {
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
        failIfMajorPerformanceCaveat: true,
      };
      const testGl = glCanvas.getContext('webgl2', glOpts);

      if (testGl) {
        let isSoftwareGl = false;
        try {
          const dbg = testGl.getExtension('WEBGL_debug_renderer_info');
          if (dbg) {
            const rendererName = String(testGl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
            isSoftwareGl = /swiftshader|llvmpipe|software|mesa/i.test(rendererName);
          }
        } catch {
          // Ignore extension query errors
        }

        if (isSoftwareGl) {
          try {
            testGl.getExtension('WEBGL_lose_context')?.loseContext();
          } catch {
            // Ignore
          }
        } else {
          renderer = new THREE.WebGLRenderer({
            canvas: glCanvas,
            context: testGl,
            alpha: true,
            antialias: true,
            powerPreference: 'low-power',
          });
          renderer.outputColorSpace = THREE.SRGBColorSpace;
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = 1.1;
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          renderer.setPixelRatio(dpr);
          const initW = container.clientWidth || 1280;
          const initH = container.clientHeight || 720;
          renderer.setSize(initW, initH, false);

          scene = new THREE.Scene();
          camera = new THREE.PerspectiveCamera(44, initW / Math.max(1, initH), 0.5, 120);
          camera.position.set(0, 1.4, 8.2);
          camera.lookAt(0, 0.2, -16);

          if (!hasOptionalMedia) {
            skyline3d = build3DSkylineScene(scene);
          }

          positions = new Float32Array(maxParticles * 3);
          velocities = new Float32Array(maxParticles * 2);
          for (let i = 0; i < maxParticles; i++) {
            positions[i * 3] = (motes2d[i].x - 0.5) * 26;
            positions[i * 3 + 1] = (motes2d[i].y - 0.5) * 14;
            positions[i * 3 + 2] = -3 - seeds() * 14;
            velocities[i * 2] = motes2d[i].vx * 18;
            velocities[i * 2 + 1] = motes2d[i].vy * 18;
          }

          geometry = new THREE.BufferGeometry();
          geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
          geometry.setDrawRange(0, activeCount);

          const glowCanvas = createGlowTexture();
          texture = glowCanvas ? new THREE.CanvasTexture(glowCanvas) : null;
          material = new THREE.PointsMaterial({
            color: 0xffdf9a,
            size: 0.28,
            sizeAttenuation: true,
            map: texture,
            transparent: true,
            opacity: 0.78,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          });

          const points = new THREE.Points(geometry, material);
          scene.add(points);
          container.appendChild(glCanvas);
          useWebGL = true;
          if (!hasOptionalMedia && onWebglSkylineReady) {
            onWebglSkylineReady();
          }
        }
      }
    } catch {
      useWebGL = false;
      if (skyline3d) {
        skyline3d.dispose();
        skyline3d = null;
      }
      if (renderer) {
        try {
          renderer.dispose();
        } catch {
          // Ignore
        }
        renderer = null;
      }
    }
  }

  if (!useWebGL) {
    canvas2d = document.createElement('canvas');
    canvas2d.className = 'll-fallback-canvas';
    ctx2d = canvas2d.getContext('2d');
    container.appendChild(canvas2d);
    resize();
    if (reducedMotion) {
      draw2d(0, 0);
    }
  }

  function resize() {
    const w = container.clientWidth || 1280;
    const h = container.clientHeight || 720;
    if (useWebGL && renderer && camera) {
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    } else if (canvas2d) {
      const scale = Math.min(1, 960 / Math.max(1, w));
      canvas2d.width = Math.max(1, Math.floor(w * scale));
      canvas2d.height = Math.max(1, Math.floor(h * scale));
      if (reducedMotion) draw2d(0, 0);
    }
  }

  function draw2d(dt, nowSec) {
    if (!ctx2d || !canvas2d) return;
    const w = canvas2d.width;
    const h = canvas2d.height;
    ctx2d.clearRect(0, 0, w, h);
    const limit = Math.min(activeCount, 36, motes2d.length);
    for (let i = 0; i < limit; i++) {
      const m = motes2d[i];
      if (!reducedMotion && dt > 0) {
        m.y -= m.vy * dt;
        m.x += (m.vx + Math.sin(nowSec + m.phase) * 0.004) * dt;
        if (m.y < -0.04) m.y = 1.04;
        if (m.x < -0.04) m.x = 1.04;
        if (m.x > 1.04) m.x = -0.04;
      }
      const px = m.x * w;
      const py = m.y * h;
      ctx2d.globalAlpha = m.alpha;
      ctx2d.fillStyle = '#ffe2a8';
      ctx2d.beginPath();
      ctx2d.arc(px, py, m.r, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.globalAlpha = 1;
  }

  function update(dt, nowSec, px = 0, py = 0) {
    if (reducedMotion) return;
    if (useWebGL && renderer && scene && camera && positions && geometry) {
      for (let i = 0; i < activeCount; i++) {
        positions[i * 3] += (velocities[i * 2] + Math.sin(nowSec + i) * 0.08) * dt;
        positions[i * 3 + 1] += velocities[i * 2 + 1] * dt;
        if (positions[i * 3 + 1] > 7.5) positions[i * 3 + 1] = -6.5;
        if (positions[i * 3] > 14) positions[i * 3] = -14;
        if (positions[i * 3] < -14) positions[i * 3] = 14;
      }
      geometry.attributes.position.needsUpdate = true;

      if (skyline3d) {
        const pulse = 0.85 + Math.sin(nowSec * 3.0) * 0.35;
        skyline3d.beacon.material.emissiveIntensity = 1.1 * pulse;
      }

      camera.position.x = px * 0.85;
      camera.position.y = 1.4 - py * 0.35 + Math.sin(nowSec * 0.45) * 0.08;
      camera.lookAt(px * 0.2, 0.2 - py * 0.1, -16);
      renderer.render(scene, camera);
    } else {
      draw2d(dt, nowSec);
    }
  }

  function adapt(avgFps) {
    const next = adaptParticleCount(activeCount, avgFps, 24);
    if (next !== activeCount) {
      activeCount = next;
      if (geometry) geometry.setDrawRange(0, activeCount);
    }
  }

  function dispose() {
    if (skyline3d) {
      skyline3d.dispose();
      skyline3d = null;
    }
    if (geometry) geometry.dispose();
    if (material) material.dispose();
    if (texture) texture.dispose();
    if (renderer) {
      try {
        renderer.getContext()?.getExtension('WEBGL_lose_context')?.loseContext();
      } catch {
        // Ignore
      }
      renderer.dispose();
      renderer.domElement?.remove();
    }
    if (canvas2d) {
      canvas2d.remove();
    }
    renderer = null;
    scene = null;
    camera = null;
    geometry = null;
    material = null;
    texture = null;
    canvas2d = null;
    ctx2d = null;
  }

  return { resize, update, adapt, dispose };
}

const PATH_D = 'M -40 675 C 210 535, 310 475, 525 470 S 825 435, 1010 288';

const PATH_NODES = [
  { label: 'MAGANG', x: 148, y: 576, frac: 0.16 },
  { label: 'SENIOR', x: 375, y: 486, frac: 0.39 },
  { label: 'MANAJER', x: 615, y: 458, frac: 0.62 },
  { label: 'PARTNER', x: 825, y: 410, frac: 0.81 },
  { label: 'HOLDING', x: 1006, y: 294, frac: 0.99 },
];

const PAPERS = [
  { x: 180, y: 200, rot: -18, scale: 1 },
  { x: 1050, y: 150, rot: 22, scale: 0.8 },
  { x: 700, y: 110, rot: 8, scale: 0.6 },
  { x: 330, y: 330, rot: -30, scale: 0.7 },
  { x: 1082, y: 462, rot: 14, scale: 0.85 },
];

export async function mountStartBackdrop(container, stageEl, { reducedMotion = false } = {}) {
  const bgLayer = document.createElement('div');
  bgLayer.className = 'll-bg-full';
  container.insertBefore(bgLayer, container.firstChild);

  const optionalBg = await resolveOptionalBackground();
  const layers = [];
  let windowNodes = [];

  if (optionalBg?.type === 'video') {
    const video = document.createElement('video');
    video.className = 'll-media-bg';
    video.src = optionalBg.url;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.autoplay = !reducedMotion;
    bgLayer.appendChild(video);
    if (!reducedMotion) {
      video.play().catch(() => {});
    }
  } else if (optionalBg?.type === 'image') {
    const img = document.createElement('img');
    img.className = 'll-media-bg';
    img.src = optionalBg.url;
    img.alt = '';
    bgLayer.appendChild(img);
  } else {
    const sky = document.createElement('div');
    sky.className = 'll-sky';
    const sun = document.createElement('div');
    sun.className = 'll-sun';
    bgLayer.appendChild(sky);
    bgLayer.appendChild(sun);

    const art = buildSkylineBuildings();
    [
      { html: art.far, weight: 0.25 },
      { html: art.monas, weight: 0.4 },
      { html: art.mid, weight: 0.65 },
      { html: art.near, weight: 1.0 },
    ].forEach(({ html, weight }) => {
      const wrap = document.createElement('div');
      wrap.className = 'll-skyline-layer';
      wrap.appendChild(buildLayerSvg(html));
      bgLayer.appendChild(wrap);
      layers.push({ el: wrap, weight });
    });
    windowNodes = Array.from(bgLayer.querySelectorAll('.ll-win-tw'));
  }

  // 3D Skyline + golden particles (falls back cleanly to 2D SVG layers + 2D canvas if WebGL unavailable)
  const particles = createParticleBackdrop(bgLayer, reducedMotion, {
    hasOptionalMedia: Boolean(optionalBg),
    onWebglSkylineReady: () => {
      layers.forEach(({ el }) => {
        el.style.opacity = '0.28';
      });
    },
  });

  // "Jalan Para Ahli" path overlay inside stage (1280x720 coordinates)
  const pathLayer = document.createElement('div');
  pathLayer.className = 'll-path-layer';
  pathLayer.innerHTML = `
    <svg viewBox="0 0 1280 720" width="1280" height="720">
      <defs>
        <linearGradient id="ll-path-pg" x1="0" x2="1">
          <stop offset="0" stop-color="#ffcf7a" stop-opacity=".2"/>
          <stop offset=".5" stop-color="#ffe3a6"/>
          <stop offset="1" stop-color="#fff6d8"/>
        </linearGradient>
      </defs>
      <path class="ll-path-halo" d="${PATH_D}"
            fill="none" stroke="url(#ll-path-pg)" stroke-width="16" stroke-opacity="0.24" stroke-linecap="round"/>
      <path class="ll-path-glow" d="${PATH_D}"
            fill="none" stroke="url(#ll-path-pg)" stroke-width="7" stroke-opacity="0.78" stroke-linecap="round"/>
      <path class="ll-path-core" d="${PATH_D}"
            fill="none" stroke="#fff8e6" stroke-width="1.8" stroke-linecap="round"/>
      ${PATH_NODES.map(
        (n, idx) => `
        <g class="ll-path-node" data-idx="${idx}">
          <circle class="ll-node-halo" cx="${n.x}" cy="${n.y}" r="14" fill="#ffe3a6" fill-opacity="0.24"/>
          <circle class="ll-node-core" cx="${n.x}" cy="${n.y}" r="6.5" fill="#fff3cf"/>
          <text x="${n.label === 'PARTNER' ? n.x - 16 : n.x}" y="${n.label === 'PARTNER' ? n.y - 22 : n.y - 18}" text-anchor="middle" font-size="12" font-weight="600" fill="#ffe7b8"
                stroke="rgba(10, 14, 34, 0.88)" stroke-width="4" paint-order="stroke"
                font-family="Inter, sans-serif" letter-spacing="1.5">${n.label}</text>
        </g>
      `
      ).join('')}
      <g class="ll-comet-grp" opacity="0">
        <circle class="ll-comet-halo" cx="-40" cy="675" r="14" fill="#ffe3a6" fill-opacity="0.34"/>
        <circle class="ll-comet" cx="-40" cy="675" r="6" fill="#fff8dc"/>
      </g>
    </svg>
  `;
  stageEl.appendChild(pathLayer);

  const papersWrap = document.createElement('div');
  papersWrap.className = 'll-papers';
  const paperState = PAPERS.map((p, i) => {
    const el = document.createElement('div');
    el.className = 'll-paper';
    el.style.left = `${p.x}px`;
    el.style.top = `${p.y}px`;
    el.style.transform = `rotate(${p.rot}deg) scale(${p.scale})`;
    papersWrap.appendChild(el);
    return {
      el,
      base: p,
      phase: i * 1.4,
      dissolveAt: 5.0 + i * 2.8,
    };
  });
  stageEl.appendChild(papersWrap);

  const haloPath = pathLayer.querySelector('.ll-path-halo');
  const glowPath = pathLayer.querySelector('.ll-path-glow');
  const corePath = pathLayer.querySelector('.ll-path-core');
  const nodeEls = Array.from(pathLayer.querySelectorAll('.ll-path-node'));
  const cometGrp = pathLayer.querySelector('.ll-comet-grp');
  const cometHalo = pathLayer.querySelector('.ll-comet-halo');
  const cometEl = pathLayer.querySelector('.ll-comet');
  const totalLen = corePath.getTotalLength ? corePath.getTotalLength() : 1200;

  if (corePath.getPointAtLength) {
    PATH_NODES.forEach((n, idx) => {
      const pt = corePath.getPointAtLength(totalLen * n.frac);
      const circles = nodeEls[idx] ? Array.from(nodeEls[idx].querySelectorAll('circle')) : [];
      const label = nodeEls[idx]?.querySelector('text');
      circles.forEach((circle) => {
        circle.setAttribute('cx', pt.x.toFixed(1));
        circle.setAttribute('cy', pt.y.toFixed(1));
      });
      if (label) {
        const lx = n.label === 'PARTNER' ? pt.x - 18 : pt.x;
        const ly = n.label === 'PARTNER' ? pt.y - 22 : pt.y - 18;
        label.setAttribute('x', lx.toFixed(1));
        label.setAttribute('y', ly.toFixed(1));
      }
    });
  }

  if (!reducedMotion) {
    haloPath.style.strokeDasharray = `${totalLen}`;
    glowPath.style.strokeDasharray = `${totalLen}`;
    corePath.style.strokeDasharray = `${totalLen}`;
    haloPath.style.strokeDashoffset = `${totalLen}`;
    glowPath.style.strokeDashoffset = `${totalLen}`;
    corePath.style.strokeDashoffset = `${totalLen}`;
    nodeEls.forEach((n) => {
      n.style.opacity = '0.15';
      n.style.transition = 'opacity 0.4s ease, transform 0.35s ease';
    });
  } else {
    nodeEls.forEach((n) => {
      n.style.opacity = '0.92';
    });
  }

  let targetPx = 0;
  let targetPy = 0;
  let curPx = 0;
  let curPy = 0;

  const onPointerMove = (e) => {
    if (reducedMotion) return;
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 720;
    targetPx = ((e.clientX / vw) - 0.5) * 2;
    targetPy = ((e.clientY / vh) - 0.5) * 2;
  };

  const onOrientation = (e) => {
    if (reducedMotion) return;
    if (typeof e.gamma === 'number' && typeof e.beta === 'number') {
      targetPx = Math.max(-1, Math.min(1, e.gamma / 30));
      targetPy = Math.max(-1, Math.min(1, (e.beta - 35) / 30));
    }
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('deviceorientation', onOrientation, { passive: true });

  const onResize = () => particles.resize();
  window.addEventListener('resize', onResize);

  let rafId = null;
  let disposed = false;
  let startTs = performance.now();
  let lastTs = startTs;
  let fpsWindowFrames = 0;
  let fpsWindowStart = startTs;
  let nextTwinkleAt = startTs + 900;
  let fastCometPromise = null;
  let fastCometStart = 0;
  let fastCometResolve = null;

  function frame(now) {
    if (disposed) return;
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    const elapsed = (now - startTs) / 1000;

    // FPS tracking
    fpsWindowFrames++;
    if (now - fpsWindowStart >= 1200) {
      const avgFps = (fpsWindowFrames * 1000) / (now - fpsWindowStart);
      particles.adapt(avgFps);
      fpsWindowFrames = 0;
      fpsWindowStart = now;
    }

    if (!reducedMotion) {
      // Smooth parallax
      curPx += (targetPx - curPx) * 0.08;
      curPy += (targetPy - curPy) * 0.08;
      layers.forEach(({ el, weight }) => {
        const dx = (-curPx * 12 * weight).toFixed(2);
        const dy = (-curPy * 6 * weight).toFixed(2);
        el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });
    }

    particles.update(dt, elapsed, curPx, curPy);

    if (!reducedMotion) {
      // Path left-to-right draw in first 2s
      const drawProgress = Math.min(1, elapsed / 2.0);
      const offset = totalLen * (1 - drawProgress);
      haloPath.style.strokeDashoffset = `${offset}`;
      glowPath.style.strokeDashoffset = `${offset}`;
      corePath.style.strokeDashoffset = `${offset}`;
      PATH_NODES.forEach((n, idx) => {
        const lit = drawProgress >= n.frac;
        if (lit) nodeEls[idx].style.opacity = '0.92';
      });

      // Periodic comet every 6s (or fast comet triggered on Start)
      if (fastCometResolve) {
        const tFast = Math.min(1, (now - fastCometStart) / 380);
        const pt = corePath.getPointAtLength(totalLen * tFast);
        const r = 7 + Math.sin(tFast * Math.PI) * 5;
        cometEl.setAttribute('cx', pt.x.toFixed(1));
        cometEl.setAttribute('cy', pt.y.toFixed(1));
        cometEl.setAttribute('r', String(r));
        cometHalo.setAttribute('cx', pt.x.toFixed(1));
        cometHalo.setAttribute('cy', pt.y.toFixed(1));
        cometHalo.setAttribute('r', String(r * 2.1));
        cometGrp.setAttribute('opacity', '1');
        if (tFast >= 1) {
          const resolve = fastCometResolve;
          fastCometResolve = null;
          resolve();
        }
      } else if (drawProgress >= 1) {
        const cycle = (elapsed - 2.0) % 6.0;
        if (cycle < 1.6) {
          const p = cycle / 1.6;
          const pt = corePath.getPointAtLength(totalLen * p);
          cometEl.setAttribute('cx', pt.x.toFixed(1));
          cometEl.setAttribute('cy', pt.y.toFixed(1));
          cometEl.setAttribute('r', '5.5');
          cometHalo.setAttribute('cx', pt.x.toFixed(1));
          cometHalo.setAttribute('cy', pt.y.toFixed(1));
          cometHalo.setAttribute('r', '13');
          cometGrp.setAttribute('opacity', String(Math.sin(p * Math.PI)));
          PATH_NODES.forEach((n, idx) => {
            const dist = Math.abs(p - n.frac);
            nodeEls[idx].style.opacity = dist < 0.06 ? '1' : '0.88';
          });
        } else {
          cometGrp.setAttribute('opacity', '0');
        }
      }

      // Floating & softly dissolving papers
      paperState.forEach((st) => {
        const floatY = Math.sin(elapsed * 0.9 + st.phase) * 9;
        const floatRot = st.base.rot + Math.sin(elapsed * 0.55 + st.phase) * 6;
        const cycleT = (elapsed + st.dissolveAt) % 14;
        let op = 0.78;
        let sc = st.base.scale;
        if (cycleT > 11.2 && cycleT < 12.6) {
          op = 0.78 * (1 - (cycleT - 11.2) / 1.4);
          sc = st.base.scale * (1 + (cycleT - 11.2) * 0.14);
        } else if (cycleT >= 12.6 && cycleT < 13.2) {
          op = 0;
        } else if (cycleT >= 13.2) {
          op = 0.78 * ((cycleT - 13.2) / 0.8);
        }
        st.el.style.opacity = op.toFixed(2);
        st.el.style.transform = `translateY(${floatY.toFixed(1)}px) rotate(${floatRot.toFixed(1)}deg) scale(${sc.toFixed(2)})`;
      });

      // Soft random window twinkling
      if (now >= nextTwinkleAt && windowNodes.length > 0) {
        nextTwinkleAt = now + 700;
        const pickIdx = Math.floor(Math.random() * windowNodes.length);
        const wEl = windowNodes[pickIdx];
        wEl.setAttribute('opacity', (0.28 + Math.random() * 0.65).toFixed(2));
      }
    }

    rafId = requestAnimationFrame(frame);
  }

  if (!reducedMotion) {
    rafId = requestAnimationFrame(frame);
  }

  function setReducedMotion(nextReduced) {
    reducedMotion = !!nextReduced;
    if (reducedMotion) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      haloPath.style.strokeDashoffset = '0';
      glowPath.style.strokeDashoffset = '0';
      corePath.style.strokeDashoffset = '0';
      nodeEls.forEach((n) => {
        n.style.opacity = '0.92';
      });
      cometGrp.setAttribute('opacity', '0');
      layers.forEach(({ el }) => {
        el.style.transform = '';
      });
    } else if (!rafId && !disposed) {
      lastTs = performance.now();
      rafId = requestAnimationFrame(frame);
    }
  }

  function shootCometToHolding() {
    if (reducedMotion) return Promise.resolve();
    if (!fastCometPromise) {
      fastCometStart = performance.now();
      fastCometPromise = new Promise((resolve) => {
        fastCometResolve = resolve;
      });
    }
    return fastCometPromise;
  }

  function dispose() {
    disposed = true;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('deviceorientation', onOrientation);
    window.removeEventListener('resize', onResize);
    particles.dispose();
    bgLayer.remove();
    pathLayer.remove();
    papersWrap.remove();
    if (fastCometResolve) {
      fastCometResolve();
      fastCometResolve = null;
    }
  }

  return {
    shootCometToHolding,
    setReducedMotion,
    dispose,
  };
}
