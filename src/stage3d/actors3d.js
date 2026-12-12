import * as THREE from 'three';

const texCache = new Map();
const texPending = new Map();

function makeRadialShadowTex() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  g.addColorStop(0, 'rgba(3, 6, 14, 0.65)');
  g.addColorStop(0.6, 'rgba(3, 6, 14, 0.25)');
  g.addColorStop(1, 'rgba(3, 6, 14, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

let sharedShadowTex = null;

function rasterizeSvgToTexture(svgStr, cacheKey) {
  if (texCache.has(cacheKey)) return Promise.resolve(texCache.get(cacheKey));
  if (texPending.has(cacheKey)) return texPending.get(cacheKey);

  const job = new Promise((resolve) => {
    try {
      const cleanSvg = svgStr
        .replace(/class="[^"]*"/g, '')
        .replace(/<svg\b/, '<svg width="512" height="680"');
      const blob = new Blob([cleanSvg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 680;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, 512, 680);
        const ratio = Math.min(480 / Math.max(1, img.width), 640 / Math.max(1, img.height));
        const dw = img.width * ratio;
        const dh = img.height * ratio;
        ctx.drawImage(img, (512 - dw) / 2, 660 - dh, dw, dh);
        URL.revokeObjectURL(url);

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.needsUpdate = true;
        texCache.set(cacheKey, tex);
        resolve(tex);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    } catch {
      resolve(null);
    }
  });

  texPending.set(cacheKey, job);
  return job;
}

async function loadImageUrlToTexture(url, cacheKey) {
  if (texCache.has(cacheKey)) return texCache.get(cacheKey);
  if (texPending.has(cacheKey)) return texPending.get(cacheKey);

  const job = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 680;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, 512, 680);
      const ratio = Math.min(490 / Math.max(1, img.naturalWidth), 650 / Math.max(1, img.naturalHeight));
      const dw = img.naturalWidth * ratio;
      const dh = img.naturalHeight * ratio;
      ctx.drawImage(img, (512 - dw) / 2, 668 - dh, dw, dh);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      texCache.set(cacheKey, tex);
      resolve(tex);
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });

  texPending.set(cacheKey, job);
  return job;
}

function buildRelicMesh(kind = 'prism', colorHex = '#e8c272') {
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: new THREE.Color(colorHex),
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.85,
  });
  if (kind === 'book') return new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, 0.08), mat);
  if (kind === 'medal') return new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.04, 8, 18), mat);
  return new THREE.Mesh(new THREE.OctahedronGeometry(0.15, 0), mat);
}

function getHeroEqVisual(who) {
  try {
    return (0, eval)(`
      (function(){
        const w = ${JSON.stringify(who || '')};
        const isMe = w === 'me' || w === (window.LLHero && window.LLHero.current && window.LLHero.current());
        if (isMe && typeof eqVisual === 'function' && typeof S !== 'undefined' && S) {
          return eqVisual();
        }
        return null;
      })()
    `);
  } catch {
    return null;
  }
}

async function resolveActorTexture(spec) {
  const w = spec.w || '';
  const ex = spec.ex || 'neutral';
  const heroId = window.LLHero?.current?.() || null;

  // 1. If protagonist with chibiHero() generator available, render live equipped chibi SVG to texture
  if (w === 'me' && heroId && typeof window.chibiHero === 'function') {
    const eqv = getHeroEqVisual('me') || {};
    const myth = Boolean(eqv.rc && eqv.rc === '#ff7ad9');
    const svg = window.chibiHero(heroId === 'aruna-hijab' ? 'aruna' : heroId, eqv, { ex, myth });
    if (svg) {
      const sig = `chibi:${heroId}:${ex}:${JSON.stringify(eqv).slice(0, 120)}`;
      return rasterizeSvgToTexture(svg, sig);
    }
  }

  // 2. If explicit portrait PNG exists in LLHero assets (e.g. aruna or arky)
  if ((w === 'aruna' || w === 'arky' || w === 'satya') && window.LLHero?.assets) {
    const assets = window.LLHero.assets(w);
    const url = assets?.portraits?.[ex] || assets?.portraits?.neutral || assets?.key;
    if (url) {
      const keyed = (await window.LLHero?.keyedUrl?.(url, { maxWidth: 640, maxHeight: 860 })) || url;
      const tex = await loadImageUrlToTexture(keyed, `img:${w}:${ex}:${keyed}`);
      if (tex) return tex;
    }
  }

  // 3. Engine vector portrait(look, ex) for all NPCs (ratna, hartono, hakim, raka, nadia, etc.)
  try {
    const svg = (0, eval)(`
      (function(){
        const spec = ${JSON.stringify({ w: spec.w || '', ex, look: spec.look || null })};
        const lk = spec.look || (typeof lookOf === 'function' ? lookOf(spec.w) : null);
        if (lk && typeof portrait === 'function') {
          return portrait(lk, spec.ex || 'neutral');
        }
        if (typeof chibi === 'function' && lk) {
          return chibi(lk, spec.ex || 'neutral');
        }
        return '';
      })()
    `);
    if (svg) {
      const sig = `npc:${w}:${ex}:${spec.look ? JSON.stringify(spec.look).slice(0, 80) : ''}`;
      return rasterizeSvgToTexture(svg, sig);
    }
  } catch {
    // Fallback below
  }

  return null;
}

export class Actors3DManager {
  constructor(parentGroup) {
    this.root = new THREE.Group();
    parentGroup.add(this.root);
    this.actors = [];
    this.token = 0;
    if (!sharedShadowTex) sharedShadowTex = makeRadialShadowTex();
  }

  clear() {
    this.token += 1;
    while (this.root.children.length > 0) {
      this.root.remove(this.root.children[0]);
    }
    this.actors = [];
  }

  async syncActors(specs = [], { activeSpeaker = '', sceneMode = 'home_interior' } = {}) {
    const myToken = ++this.token;
    while (this.root.children.length > 0) {
      this.root.remove(this.root.children[0]);
    }
    this.actors = [];

    if (!Array.isArray(specs) || specs.length === 0) return;

    const slots = specs.length;
    const resolved = await Promise.all(
      specs.map(async (sp, idx) => {
        const tex = await resolveActorTexture(sp);
        return { sp, idx, tex };
      })
    );

    if (myToken !== this.token) return;

    resolved.forEach(({ sp, idx, tex }) => {
      const posKey = sp.pos || (slots === 1 ? 'center' : idx === 0 ? 'left' : 'right');
      let x = 0;
      let z = sceneMode === 'court' ? -0.8 : 0.4;
      if (posKey === 'left') {
        x = sceneMode === 'court' ? -3.1 : -2.45;
        z = sceneMode === 'court' ? 0.8 : 0.6;
      } else if (posKey === 'right') {
        x = sceneMode === 'court' ? 3.1 : 2.45;
        z = sceneMode === 'court' ? 0.8 : 0.6;
      }
      if (sceneMode === 'court' && (sp.w === 'hakim' || sp.w === 'hakim_a')) {
        x = 0;
        z = -2.8;
      }

      const eqv = sp.w === 'me' ? getHeroEqVisual('me') : null;
      const auraColor = eqv?.rc || (sp.w === 'me' ? '#e8c272' : '#6fb6ff');
      const isDim = Boolean(sp.dim);
      const isTalking = sp.ex === 'talk' || (activeSpeaker && activeSpeaker === sp.w);

      const group = new THREE.Group();
      group.position.set(x, 0, z);

      // Soft radial contact shadow
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(2.3, 2.3),
        new THREE.MeshBasicMaterial({
          map: sharedShadowTex,
          transparent: true,
          opacity: isDim ? 0.35 : 0.72,
          depthWrite: false,
        })
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.025;
      group.add(shadow);

      // Sleek 3D aura pedestal ring
      const ringMat = new THREE.MeshStandardMaterial({
        color: auraColor,
        emissive: new THREE.Color(auraColor),
        emissiveIntensity: isTalking ? 1.15 : 0.45,
        roughness: 0.25,
        metalness: 0.75,
        transparent: true,
        opacity: isDim ? 0.35 : 0.85,
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.045, 8, 32), ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.05;
      group.add(ring);

      // Character billboard plane inside 3D world
      const hScale = sp.small ? 2.15 : sp.mid ? 2.75 : 3.15;
      const wScale = hScale * (512 / 680);
      const planeMat = new THREE.MeshStandardMaterial({
        map: tex || null,
        transparent: true,
        alphaTest: 0.14,
        side: THREE.DoubleSide,
        roughness: 0.65,
        metalness: 0.05,
        color: isDim ? new THREE.Color(0x8a95ad) : new THREE.Color(0xffffff),
        emissive: isTalking ? new THREE.Color(0x2a2416) : new THREE.Color(0x000000),
        emissiveIntensity: isTalking ? 0.35 : 0,
      });
      const charMesh = new THREE.Mesh(new THREE.PlaneGeometry(wScale, hScale), planeMat);
      charMesh.position.y = hScale / 2 + 0.04;
      charMesh.castShadow = true;
      group.add(charMesh);

      // Floating 3D relic accent for equipped heroes or key characters
      let relic = null;
      if (eqv?.relic || sp.w === 'me') {
        relic = buildRelicMesh(eqv?.relic || 'prism', eqv?.relicC || auraColor);
        relic.position.set(wScale * 0.46, hScale * 0.72, 0.25);
        group.add(relic);
      }

      this.root.add(group);
      this.actors.push({
        group,
        charMesh,
        ring,
        relic,
        baseX: x,
        baseZ: z,
        phase: idx * 1.3,
        isTalking,
        isDim,
      });
    });
  }

  update(dt, elapsedSec, cameraPos) {
    for (let i = 0; i < this.actors.length; i += 1) {
      const a = this.actors[i];
      // Face camera softly around Y axis (Y-billboard)
      const dx = cameraPos.x - a.group.position.x;
      const dz = cameraPos.z - a.group.position.z;
      a.group.rotation.y = Math.atan2(dx, dz) * 0.55;

      // Breathing + talking energy
      const breathe = Math.sin(elapsedSec * 2.4 + a.phase) * 0.015;
      const talkHop = a.isTalking ? Math.abs(Math.sin(elapsedSec * 9.5 + a.phase)) * 0.08 : 0;
      a.charMesh.scale.set(1 - breathe * 0.4, 1 + breathe, 1);
      a.charMesh.position.y = (a.charMesh.geometry.parameters.height / 2 + 0.04) + talkHop;

      a.ring.rotation.z += dt * (a.isTalking ? 1.4 : 0.45);
      if (a.relic) {
        a.relic.rotation.y += dt * 1.6;
        a.relic.position.y = a.charMesh.geometry.parameters.height * 0.72 + Math.sin(elapsedSec * 2.8 + a.phase) * 0.1;
      }
    }
  }
}
