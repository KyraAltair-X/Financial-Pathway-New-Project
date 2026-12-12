import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildSceneEnvironment } from './environments.js';
import { Actors3DManager } from './actors3d.js';
import { makeAsphaltTexture, makeContactShadowTexture, makeMarblePlazaTexture } from '../world3d/textures.js';
import { buildDistrictSceneObjects, DISTRICT_LANDMARKS } from '../world3d/landmarks.js';
import './stage3d.css';

const SCENE_CAMERAS = {
  home_interior: { pos: [0, 3.25, 8.6], look: [0, 1.7, -1.6] },
  home_exterior: { pos: [0.6, 3.1, 9.4], look: [0.3, 1.6, -1.2] },
  office: { pos: [0, 3.1, 7.8], look: [0, 1.75, -1.0] },
  nego: { pos: [0, 3.35, 8.2], look: [0, 1.65, -0.8] },
  court: { pos: [0, 3.7, 8.6], look: [0, 2.2, -2.8] },
  school: { pos: [0, 3.4, 8.8], look: [0, 2.2, -2.5] },
  cafe: { pos: [0, 2.8, 7.4], look: [0, 1.6, -1.4] },
};

const PHASE_LIGHTING = {
  pagi: {
    sky: 0x1a2644,
    fog: 0.015,
    sunCol: 0xffd29b,
    sunInt: 2.35,
    sunPos: [16, 18, 12],
    hemiSky: 0x99c4ff,
    hemiGnd: 0x261d19,
    hemiInt: 0.72,
  },
  kerja: {
    sky: 0x1a2d4e,
    fog: 0.011,
    sunCol: 0xfff3dc,
    sunInt: 2.6,
    sunPos: [12, 24, 16],
    hemiSky: 0xbce0ff,
    hemiGnd: 0x1e2538,
    hemiInt: 0.78,
  },
  malam: {
    sky: 0x060a14,
    fog: 0.016,
    sunCol: 0x8cb8ff,
    sunInt: 1.55,
    sunPos: [-16, 18, -12],
    hemiSky: 0x4566a6,
    hemiGnd: 0x0a0d17,
    hemiInt: 0.55,
  },
};

function detectSoftwareGl() {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '') : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|Software|Mesa/i.test(rendererStr);
  } catch {
    return false;
  }
}

function createDrawPacer(renderer, softwareGl) {
  const gl = softwareGl ? renderer.getContext() : null;
  const hasFence = Boolean(gl && typeof gl.fenceSync === 'function');
  return function afterDraw(fn) {
    if (!softwareGl) {
      return requestAnimationFrame(fn);
    }
    if (hasFence) {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const started = performance.now();
      const poll = () => {
        const res = gl.clientWaitSync(sync, 0, 0);
        if (res === gl.ALREADY_SIGNALED || res === gl.CONDITION_SATISFIED || performance.now() - started >= 80) {
          gl.deleteSync(sync);
          requestAnimationFrame(fn);
        } else {
          setTimeout(poll, 8);
        }
      };
      setTimeout(poll, 10);
      return 0;
    }
    return setTimeout(() => requestAnimationFrame(fn), 40);
  };
}

function makeGlowParticleTex() {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 32;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.4, 'rgba(255,220,140,0.8)');
  g.addColorStop(1, 'rgba(255,200,100,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 32, 32);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

class UnifiedStage3DEngine {
  constructor() {
    this.stageEl = null;
    this.hostEl = null;
    this.badgeEl = null;
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.controls = null;
    this.hemiLight = null;
    this.sunLight = null;
    this.pmrem = null;
    this.envTex = null;
    this.softwareGl = false;
    this.afterDraw = null;

    this.sceneRoomGroup = null;
    this.actorsMgr = null;
    this.districtGroup = null;
    this.districtWorld = null;

    this.mode = 'scene'; // 'scene' | 'district'
    this.currentSceneKey = 'home_interior';
    this.currentRoomSig = '';
    this.currentPhase = 'malam';
    this.phoneZoom = false;
    this.speakerFocus = ''; // 'left' | 'right' | 'center' | ''
    this.shakeAmp = 0;

    this.pointerParallax = { x: 0, y: 0 };
    this.desiredCamPos = new THREE.Vector3(0, 3.25, 8.6);
    this.desiredTarget = new THREE.Vector3(0, 1.7, -1.6);
    this.isGliding = false;
    this.pressedKeys = new Set();

    // Pooled 3D particle burst system
    this.burstCount = 72;
    this.burstPos = new Float32Array(this.burstCount * 3);
    this.burstVel = new Float32Array(this.burstCount * 3);
    this.burstLife = 0;
    this.burstPoints = null;

    this.running = false;
    this.loopScheduled = false;
    this.lastTime = performance.now();
    this.startTime = performance.now();

    this.raycaster = new THREE.Raycaster();
    this.pointerNdc = new THREE.Vector2();
    this.panForward = new THREE.Vector3();
    this.panRight = new THREE.Vector3();
    this.worldUp = new THREE.Vector3(0, 1, 0);
    this.onDistrictPick = null;
    this.onDistrictHover = null;
  }

  ensureInitialized() {
    if (this.renderer) return true;
    this.stageEl = document.getElementById('stage');
    if (!this.stageEl) return false;

    this.hostEl = document.getElementById('ll-stage3d');
    if (!this.hostEl) {
      this.hostEl = document.createElement('div');
      this.hostEl.id = 'll-stage3d';
      this.stageEl.insertBefore(this.hostEl, this.stageEl.firstChild);
    }

    if (!this.badgeEl) {
      this.badgeEl = document.createElement('div');
      this.badgeEl.className = 'll-s3d-badge';
      this.badgeEl.textContent = '3D Stage · Real-Time';
      document.body.appendChild(this.badgeEl);
    }

    this.softwareGl = detectSoftwareGl();
    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.softwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = !this.softwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.softwareGl ? 1 : 2));
    this.renderer.setSize(
      this.hostEl.clientWidth || window.innerWidth,
      this.hostEl.clientHeight || window.innerHeight
    );
    this.hostEl.appendChild(this.renderer.domElement);
    this.afterDraw = createDrawPacer(this.renderer, this.softwareGl);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(PHASE_LIGHTING.malam.sky);
    this.scene.fog = new THREE.FogExp2(PHASE_LIGHTING.malam.sky, PHASE_LIGHTING.malam.fog);

    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envTex = this.pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = this.envTex;

    this.camera = new THREE.PerspectiveCamera(
      46,
      (this.hostEl.clientWidth || window.innerWidth) / Math.max(1, this.hostEl.clientHeight || window.innerHeight),
      0.3,
      200
    );
    this.camera.position.copy(this.desiredCamPos);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.maxPolarAngle = Math.PI * 0.44;
    this.controls.minDistance = 8;
    this.controls.maxDistance = 64;
    this.controls.enabled = false;

    this.controls.addEventListener('start', () => {
      this.isGliding = false;
    });

    this.hemiLight = new THREE.HemisphereLight(0x4566a6, 0x0a0d17, 0.55);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0x8cb8ff, 1.65);
    this.sunLight.position.set(-16, 18, -12);
    this.sunLight.castShadow = !this.softwareGl;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.left = -36;
    this.sunLight.shadow.camera.right = 36;
    this.sunLight.shadow.camera.top = 36;
    this.sunLight.shadow.camera.bottom = -36;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);

    this.sceneRoomGroup = new THREE.Group();
    this.scene.add(this.sceneRoomGroup);
    this.actorsMgr = new Actors3DManager(this.sceneRoomGroup);

    this.districtGroup = new THREE.Group();
    this.districtGroup.visible = false;
    this.scene.add(this.districtGroup);

    // Pooled 3D particle bursts
    const burstGeo = new THREE.BufferGeometry();
    burstGeo.setAttribute('position', new THREE.BufferAttribute(this.burstPos, 3));
    const burstMat = new THREE.PointsMaterial({
      color: 0xffe3a3,
      size: 0.36,
      map: makeGlowParticleTex(),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.burstPoints = new THREE.Points(burstGeo, burstMat);
    this.burstPoints.visible = false;
    this.scene.add(this.burstPoints);

    // Parallax mouse move in scene mode
    window.addEventListener(
      'pointermove',
      (e) => {
        if (this.mode !== 'scene') return;
        const w = window.innerWidth || 1280;
        const h = window.innerHeight || 720;
        this.pointerParallax.x = ((e.clientX / w) - 0.5) * 2;
        this.pointerParallax.y = ((e.clientY / h) - 0.5) * 2;
      },
      { passive: true }
    );

    const onResize = () => this.resize();
    window.addEventListener('resize', onResize);
    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(onResize).observe(this.hostEl);
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && this.running) {
        this.lastTime = performance.now();
        this.scheduleTick();
      }
    });

    document.body.classList.add('ll-3d-active');
    this.setScene('home_interior');
    this.startLoop();
    return true;
  }

  ensureDistrictBuilt() {
    if (this.districtWorld) return;
    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    const shadowTexture = makeContactShadowTexture();
    const marbleTexture = makeMarblePlazaTexture(maxAniso);
    const asphaltTexture = makeAsphaltTexture(maxAniso);

    this.districtWorld = buildDistrictSceneObjects({
      scene: this.districtGroup,
      maxAnisotropy: maxAniso,
      shadowTexture,
      marbleTexture,
      asphaltTexture,
    });
  }

  resize(customContainer = null) {
    if (!this.renderer || !this.camera) return;
    const target = customContainer || this.renderer.domElement.parentElement || this.hostEl;
    if (!target) return;
    const w = target.clientWidth || window.innerWidth;
    const h = Math.max(1, target.clientHeight || window.innerHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  applyLighting(phaseKey = 'malam') {
    if (!this.scene) return;
    const key = PHASE_LIGHTING[phaseKey] ? phaseKey : 'malam';
    this.currentPhase = key;
    const p = PHASE_LIGHTING[key];
    this.scene.background.setHex(p.sky);
    this.scene.fog.color.setHex(p.sky);
    this.scene.fog.density = this.mode === 'district' ? p.fog * 0.68 : p.fog;
    this.sunLight.color.setHex(p.sunCol);
    this.sunLight.intensity = p.sunInt;
    this.sunLight.position.set(p.sunPos[0], p.sunPos[1], p.sunPos[2]);
    this.hemiLight.color.setHex(p.hemiSky);
    this.hemiLight.groundColor.setHex(p.hemiGnd);
    this.hemiLight.intensity = p.hemiInt;
  }

  setScene(sceneKey = 'home_interior', { homeTier = 0, vehKey = 'sedan', phase = null } = {}) {
    if (!this.ensureInitialized()) return;
    this.currentSceneKey = sceneKey;
    if (phase) this.applyLighting(phase);

    const sig = `${sceneKey}:${homeTier}:${vehKey}`;
    if (sig !== this.currentRoomSig) {
      this.currentRoomSig = sig;
      // Remove previous room meshes while keeping actors root intact
      const toRemove = this.sceneRoomGroup.children.filter((c) => c !== this.actorsMgr.root);
      toRemove.forEach((c) => this.sceneRoomGroup.remove(c));

      const built = buildSceneEnvironment(sceneKey, { homeTier, vehKey });
      this.sceneRoomGroup.add(built);
    }

    if (this.mode === 'scene') {
      const cam = SCENE_CAMERAS[sceneKey] || SCENE_CAMERAS.home_interior;
      this.desiredCamPos.set(cam.pos[0], cam.pos[1], cam.pos[2]);
      this.desiredTarget.set(cam.look[0], cam.look[1], cam.look[2]);
    }
  }

  syncActors(specs, { activeSpeaker = '' } = {}) {
    if (!this.ensureInitialized()) return;
    this.actorsMgr.syncActors(specs, { activeSpeaker, sceneMode: this.currentSceneKey });
  }

  setPhoneZoom(open) {
    this.phoneZoom = Boolean(open);
  }

  setSpeakerFocus(pos = '') {
    this.speakerFocus = pos;
  }

  triggerShake(amp = 0.28) {
    this.shakeAmp = Math.max(this.shakeAmp, amp);
  }

  spawnBurst(colorHex = '#ffe3a3') {
    if (!this.ensureInitialized() || !this.burstPoints) return;
    this.burstPoints.material.color.set(colorHex);
    this.burstLife = 1.0;
    this.burstPoints.visible = true;
    for (let i = 0; i < this.burstCount; i += 1) {
      const ang = (i / this.burstCount) * Math.PI * 2 + Math.random() * 0.4;
      const spd = 2.0 + Math.random() * 4.5;
      this.burstPos[i * 3] = (Math.random() - 0.5) * 1.4;
      this.burstPos[i * 3 + 1] = 0.8 + Math.random() * 1.4;
      this.burstPos[i * 3 + 2] = (Math.random() - 0.5) * 1.2;
      this.burstVel[i * 3] = Math.cos(ang) * spd;
      this.burstVel[i * 3 + 1] = 2.5 + Math.random() * 4.2;
      this.burstVel[i * 3 + 2] = Math.sin(ang) * spd;
    }
    this.burstPoints.geometry.attributes.position.needsUpdate = true;
  }

  enterDistrictMode(wrapContainer, { focusId = null, phase = null } = {}) {
    if (!this.ensureInitialized()) return;
    this.ensureDistrictBuilt();
    this.mode = 'district';
    this.sceneRoomGroup.visible = false;
    this.districtGroup.visible = true;
    this.controls.enabled = true;

    if (wrapContainer && this.renderer.domElement.parentElement !== wrapContainer) {
      wrapContainer.appendChild(this.renderer.domElement);
      this.resize(wrapContainer);
    }

    this.applyLighting(phase || this.currentPhase);
    if (focusId) {
      this.focusDistrictLandmark(focusId);
    } else {
      this.resetDistrictCamera();
    }
  }

  exitDistrictMode() {
    if (!this.renderer || !this.hostEl) return;
    this.mode = 'scene';
    this.controls.enabled = false;
    this.isGliding = false;
    this.pressedKeys.clear();
    this.districtGroup.visible = false;
    this.sceneRoomGroup.visible = true;

    if (this.renderer.domElement.parentElement !== this.hostEl) {
      this.hostEl.appendChild(this.renderer.domElement);
      this.resize(this.hostEl);
    }
    this.applyLighting(this.currentPhase);
    const cam = SCENE_CAMERAS[this.currentSceneKey] || SCENE_CAMERAS.home_interior;
    this.camera.position.set(cam.pos[0], cam.pos[1], cam.pos[2]);
    this.camera.lookAt(cam.look[0], cam.look[1], cam.look[2]);
  }

  focusDistrictLandmark(id) {
    const lm = DISTRICT_LANDMARKS.find((item) => item.id === id);
    if (!lm) return;
    this.desiredTarget.set(
      lm.position[0] + lm.lookAtOffset[0],
      lm.position[1] + lm.lookAtOffset[1],
      lm.position[2] + lm.lookAtOffset[2]
    );
    this.desiredCamPos.set(
      lm.position[0] + lm.cameraOffset[0],
      lm.position[1] + lm.cameraOffset[1],
      lm.position[2] + lm.cameraOffset[2]
    );
    this.isGliding = true;
  }

  resetDistrictCamera() {
    this.desiredCamPos.set(0, 26, 40);
    this.desiredTarget.set(0, 2, 0);
    this.isGliding = true;
  }

  pickDistrictLandmark(clientX, clientY) {
    if (this.mode !== 'district' || !this.districtWorld) return null;
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.districtWorld.interactiveHitboxes, false);
    return hits.length > 0 ? hits[0].object.userData.landmarkId : null;
  }

  startLoop() {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.scheduleTick();
  }

  scheduleTick() {
    if (!this.running || document.hidden || this.loopScheduled) return;
    this.loopScheduled = true;
    this.afterDraw((now) => this.tick(now));
  }

  tick(now) {
    this.loopScheduled = false;
    if (!this.running || document.hidden) return;

    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;
    const elapsedSec = (now - this.startTime) / 1000;

    if (this.mode === 'district') {
      if (this.isGliding) {
        this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, this.desiredCamPos.x, 4.5, dt);
        this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, this.desiredCamPos.y, 4.5, dt);
        this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, this.desiredCamPos.z, 4.5, dt);
        this.controls.target.x = THREE.MathUtils.damp(this.controls.target.x, this.desiredTarget.x, 5.2, dt);
        this.controls.target.y = THREE.MathUtils.damp(this.controls.target.y, this.desiredTarget.y, 5.2, dt);
        this.controls.target.z = THREE.MathUtils.damp(this.controls.target.z, this.desiredTarget.z, 5.2, dt);
        if (this.camera.position.distanceTo(this.desiredCamPos) < 0.12) {
          this.isGliding = false;
        }
      }

      if (this.pressedKeys.size > 0) {
        this.isGliding = false;
        const spd = 18 * dt;
        this.camera.getWorldDirection(this.panForward);
        this.panForward.y = 0;
        if (this.panForward.lengthSq() > 0.0001) this.panForward.normalize();
        this.panRight.crossVectors(this.panForward, this.worldUp).normalize();
        let fwd = 0;
        let side = 0;
        if (this.pressedKeys.has('w') || this.pressedKeys.has('arrowup')) fwd += 1;
        if (this.pressedKeys.has('s') || this.pressedKeys.has('arrowdown')) fwd -= 1;
        if (this.pressedKeys.has('d') || this.pressedKeys.has('arrowright')) side += 1;
        if (this.pressedKeys.has('a') || this.pressedKeys.has('arrowleft')) side -= 1;
        if (fwd !== 0) {
          this.camera.position.addScaledVector(this.panForward, fwd * spd);
          this.controls.target.addScaledVector(this.panForward, fwd * spd);
        }
        if (side !== 0) {
          this.camera.position.addScaledVector(this.panRight, side * spd);
          this.controls.target.addScaledVector(this.panRight, side * spd);
        }
      }

      if (this.districtWorld) {
        for (let i = 0; i < this.districtWorld.animatedNodes.length; i += 1) {
          const n = this.districtWorld.animatedNodes[i];
          if (n.userData.spin) n.rotation.y += dt * 1.1;
          if (n.userData.spinSlow) n.rotation.y -= dt * 0.65;
        }
        for (let i = 0; i < this.districtWorld.vehicles.length; i += 1) {
          const v = this.districtWorld.vehicles[i];
          if (v.axis === 'x') {
            v.node.position.x += v.speed * dt;
            if (v.node.position.x > 42) v.node.position.x = -42;
            if (v.node.position.x < -42) v.node.position.x = 42;
          } else {
            v.node.position.z += v.speed * dt;
            if (v.node.position.z > 42) v.node.position.z = -42;
            if (v.node.position.z < -42) v.node.position.z = 42;
          }
        }
      }

      this.controls.update();
    } else {
      // Scene choreography with gentle mouse parallax + speaker framing + phone zoom + impact shake
      const base = SCENE_CAMERAS[this.currentSceneKey] || SCENE_CAMERAS.home_interior;
      let tx = base.pos[0] + this.pointerParallax.x * 0.42;
      let ty = base.pos[1] - this.pointerParallax.y * 0.18 + Math.sin(elapsedSec * 0.7) * 0.05;
      let tz = base.pos[2];

      let lx = base.look[0];
      const ly = base.look[1];
      const lz = base.look[2];

      if (this.phoneZoom) {
        tx += 0.65;
        ty -= 0.25;
        tz -= 1.35;
      }
      if (this.speakerFocus === 'left') {
        tx -= 0.75;
        lx -= 0.9;
      } else if (this.speakerFocus === 'right') {
        tx += 0.75;
        lx += 0.9;
      }

      if (this.shakeAmp > 0.002) {
        tx += (Math.random() - 0.5) * this.shakeAmp;
        ty += (Math.random() - 0.5) * this.shakeAmp;
        this.shakeAmp *= Math.exp(-9 * dt);
      } else {
        this.shakeAmp = 0;
      }

      this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, tx, 4.2, dt);
      this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, ty, 4.2, dt);
      this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, tz, 4.2, dt);
      this.desiredTarget.x = THREE.MathUtils.damp(this.desiredTarget.x, lx, 5.0, dt);
      this.desiredTarget.y = THREE.MathUtils.damp(this.desiredTarget.y, ly, 5.0, dt);
      this.desiredTarget.z = THREE.MathUtils.damp(this.desiredTarget.z, lz, 5.0, dt);
      this.camera.lookAt(this.desiredTarget);

      this.actorsMgr.update(dt, elapsedSec, this.camera.position);
    }

    // Update burst particles
    if (this.burstLife > 0 && this.burstPoints) {
      this.burstLife = Math.max(0, this.burstLife - dt * 1.15);
      for (let i = 0; i < this.burstCount; i += 1) {
        this.burstVel[i * 3 + 1] -= 7.5 * dt;
        this.burstPos[i * 3] += this.burstVel[i * 3] * dt;
        this.burstPos[i * 3 + 1] += this.burstVel[i * 3 + 1] * dt;
        this.burstPos[i * 3 + 2] += this.burstVel[i * 3 + 2] * dt;
      }
      this.burstPoints.geometry.attributes.position.needsUpdate = true;
      this.burstPoints.material.opacity = this.burstLife;
      if (this.burstLife <= 0) this.burstPoints.visible = false;
    }

    this.renderer.render(this.scene, this.camera);
    this.scheduleTick();
  }
}

export const stage3dEngine = new UnifiedStage3DEngine();
