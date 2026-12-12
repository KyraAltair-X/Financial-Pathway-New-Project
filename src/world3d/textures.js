import * as THREE from 'three';

function createCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function makeAsphaltTexture(maxAnisotropy = 4) {
  const c = createCanvas(512, 512);
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#181c26';
  ctx.fillRect(0, 0, 512, 512);

  // Fine mineral grain
  for (let i = 0; i < 4800; i += 1) {
    const x = (i * 197) % 512;
    const y = (i * 353) % 512;
    const shade = 20 + ((i * 29) % 24);
    ctx.fillStyle = `rgb(${shade},${shade + 3},${shade + 9})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Subtle tire wear lanes
  ctx.fillStyle = 'rgba(8, 10, 16, 0.25)';
  ctx.fillRect(110, 0, 88, 512);
  ctx.fillRect(314, 0, 88, 512);

  // Side curb markings
  ctx.fillStyle = '#333b4f';
  ctx.fillRect(0, 0, 18, 512);
  ctx.fillRect(494, 0, 18, 512);

  // Amber dashed center line
  ctx.fillStyle = '#d9a441';
  for (let y = 16; y < 512; y += 64) {
    ctx.fillRect(251, y, 10, 34);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 6);
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

export function makeMarblePlazaTexture(maxAnisotropy = 4) {
  const c = createCanvas(512, 512);
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#1a2338';
  ctx.fillRect(0, 0, 512, 512);

  const step = 64;
  for (let gx = 0; gx < 512; gx += step) {
    for (let gy = 0; gy < 512; gy += step) {
      const alt = ((gx / step + gy / step) % 2) === 0;
      ctx.fillStyle = alt ? '#1d2840' : '#161f33';
      ctx.fillRect(gx + 2, gy + 2, step - 4, step - 4);
    }
  }

  // Subtle brass inlay grid
  ctx.strokeStyle = 'rgba(232, 194, 114, 0.28)';
  ctx.lineWidth = 2;
  for (let g = 0; g <= 512; g += 128) {
    ctx.beginPath();
    ctx.moveTo(g, 0);
    ctx.lineTo(g, 512);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, g);
    ctx.lineTo(512, g);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

export function makeWindowFacadeTexture({
  baseColor = '#142038',
  litColor = '#ffd88a',
  coolColor = '#6fb6ff',
  litRatio = 0.56,
  seed = 17,
  maxAnisotropy = 4,
} = {}) {
  const albedo = createCanvas(512, 512);
  const aCtx = albedo.getContext('2d');

  const emissive = createCanvas(512, 512);
  const eCtx = emissive.getContext('2d');

  aCtx.fillStyle = baseColor;
  aCtx.fillRect(0, 0, 512, 512);

  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, 512, 512);

  const cols = 8;
  const rows = 16;
  const cellW = 512 / cols;
  const cellH = 512 / rows;

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const h = ((r * 37 + c * 73 + seed * 19) % 100) / 100;
      const x = c * cellW + 6;
      const y = r * cellH + 5;
      const w = cellW - 12;
      const hh = cellH - 10;

      if (h < litRatio) {
        const useCool = ((r + c * 3 + seed) % 5) === 0;
        const winCol = useCool ? coolColor : litColor;
        aCtx.fillStyle = winCol;
        aCtx.fillRect(x, y, w, hh);

        eCtx.fillStyle = winCol;
        eCtx.fillRect(x, y, w, hh);
      } else {
        aCtx.fillStyle = '#0b1222';
        aCtx.fillRect(x, y, w, hh);
      }

      // Mullion highlight
      aCtx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      aCtx.fillRect(x, y, w, 2);
    }
  }

  // Horizontal floor bands
  aCtx.fillStyle = 'rgba(8, 12, 22, 0.72)';
  for (let r = 0; r < rows; r += 1) {
    aCtx.fillRect(0, r * cellH, 512, 3);
  }

  const map = new THREE.CanvasTexture(albedo);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = Math.min(8, maxAnisotropy);
  map.needsUpdate = true;

  const emissiveMap = new THREE.CanvasTexture(emissive);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.wrapS = THREE.RepeatWrapping;
  emissiveMap.wrapT = THREE.RepeatWrapping;
  emissiveMap.anisotropy = Math.min(8, maxAnisotropy);
  emissiveMap.needsUpdate = true;

  return { map, emissiveMap };
}

export function makeContactShadowTexture() {
  const c = createCanvas(128, 128);
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
  grad.addColorStop(0, 'rgba(2, 4, 10, 0.58)');
  grad.addColorStop(0.55, 'rgba(2, 4, 10, 0.24)');
  grad.addColorStop(1, 'rgba(2, 4, 10, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}
