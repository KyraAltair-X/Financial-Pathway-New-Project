import * as THREE from 'three';
import { makeWindowFacadeTexture } from './textures.js';

export const DISTRICT_LANDMARKS = [
  {
    id: 'kantor',
    title: 'Menara Neraca',
    subtitle: 'Kantor Utama & Proyek Firma',
    description:
      'Pusat operasional kerja harian, konsultasi klien strategis, dan proyek audit bernilai tinggi.',
    menuTarget: 'work',
    menuLabel: 'Mulai Kerja / Proyek',
    accent: '#e8c272',
    position: [-14, 0, -13],
    cameraOffset: [16, 13, 18],
    lookAtOffset: [0, 6.5, 0],
  },
  {
    id: 'sidang',
    title: 'Pengadilan Pajak Agung',
    subtitle: 'Simulasi Sidang & Kitab Aturan',
    description:
      'Ruang uji argumen sengketa pajak, bukti pembukuan, dan referensi pasal UU perpajakan.',
    menuTarget: 'kodeks',
    menuLabel: 'Buka Kitab & Simulasi',
    accent: '#ff7a8a',
    position: [14, 0, -13],
    cameraOffset: [-15, 11, 17],
    lookAtOffset: [0, 4.5, 0],
  },
  {
    id: 'bursa',
    title: 'Bursa & Bank Sentral',
    subtitle: 'Investasi, Saham, & Holding',
    description:
      'Pantau pergerakan pasar modal, obligasi negara, dan ekspansi portofolio holding perusahaan.',
    menuTarget: 'inv',
    menuLabel: 'Buka Bursa Investasi',
    accent: '#4fd18b',
    position: [15, 0, 13],
    cameraOffset: [-16, 13, -16],
    lookAtOffset: [0, 6.0, 0],
  },
  {
    id: 'akademi',
    title: 'Akademi Profesi',
    subtitle: 'Pendidikan, Brevet & Sertifikasi',
    description:
      'Ikuti program studi, ujian kompetensi Brevet A/B/C, CPA, Kuasa Hukum, dan lisensi resmi.',
    menuTarget: 'edu',
    menuLabel: 'Masuk Akademi',
    accent: '#6fb6ff',
    position: [-15, 0, 13],
    cameraOffset: [15, 11, -17],
    lookAtOffset: [0, 4.2, 0],
  },
  {
    id: 'pabean',
    title: 'Terminal Bea Cukai',
    subtitle: 'Kepabeanan, Ekspor & Quest',
    description:
      'Gerbang logistik kepabeanan internasional, pemeriksaan manifest HS Code, dan misi khusus.',
    menuTarget: 'quest',
    menuLabel: 'Buka Misi & Quest',
    accent: '#ff9f43',
    position: [26, 0, 0],
    cameraOffset: [-18, 12, 13],
    lookAtOffset: [0, 4.0, 0],
  },
  {
    id: 'hunian',
    title: 'Hunian Eksekutif',
    subtitle: 'Aset Pribadi & Istirahat',
    description:
      'Kelola properti, kendaraan karier, serta pulihkan stamina untuk menghadapi jadwal esok hari.',
    menuTarget: 'asset',
    menuLabel: 'Kelola Aset & Properti',
    accent: '#c084fc',
    position: [-26, 0, 0],
    cameraOffset: [18, 11, 13],
    lookAtOffset: [0, 4.0, 0],
  },
];

function addContactShadow(group, shadowTex, width, depth) {
  const mat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), mat);
  plane.rotation.x = -Math.PI / 2;
  plane.position.y = 0.02;
  group.add(plane);
}

function addHitbox(group, id, w, h, d) {
  const hitbox = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitbox.position.y = h / 2;
  hitbox.userData.landmarkId = id;
  group.add(hitbox);
  return hitbox;
}

function buildMenaraNeraca(shadowTex, maxAniso) {
  const g = new THREE.Group();
  const win = makeWindowFacadeTexture({
    baseColor: '#111b33',
    litColor: '#ffd98a',
    coolColor: '#76bdff',
    litRatio: 0.62,
    seed: 11,
    maxAnisotropy: maxAniso,
  });

  const stoneMat = new THREE.MeshStandardMaterial({ color: '#1b2640', roughness: 0.78, metalness: 0.12 });
  const glassMat = new THREE.MeshStandardMaterial({
    map: win.map,
    emissiveMap: win.emissiveMap,
    emissive: new THREE.Color('#ffd07a'),
    emissiveIntensity: 0.55,
    roughness: 0.24,
    metalness: 0.72,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: '#e8c272',
    roughness: 0.28,
    metalness: 0.88,
    emissive: new THREE.Color('#4a330a'),
    emissiveIntensity: 0.25,
  });

  addContactShadow(g, shadowTex, 13, 13);

  // Stepped podium
  const podium = new THREE.Mesh(new THREE.BoxGeometry(8.6, 1.4, 8.6), stoneMat);
  podium.position.y = 0.7;
  podium.castShadow = true;
  podium.receiveShadow = true;
  g.add(podium);

  // Portico awning
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.28, 2.0), brassMat);
  canopy.position.set(0, 1.55, 4.9);
  canopy.castShadow = true;
  g.add(canopy);

  // Main tower shaft
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(6.0, 9.6, 6.0), glassMat);
  shaft.position.y = 1.4 + 4.8;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  g.add(shaft);

  // Four corner structural fins
  const finGeo = new THREE.BoxGeometry(0.45, 11.2, 0.45);
  [
    [-3.05, -3.05],
    [3.05, -3.05],
    [-3.05, 3.05],
    [3.05, 3.05],
  ].forEach(([fx, fz]) => {
    const fin = new THREE.Mesh(finGeo, brassMat);
    fin.position.set(fx, 1.4 + 5.6, fz);
    fin.castShadow = true;
    g.add(fin);
  });

  // Upper crown tier
  const crown = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.2, 4.2), glassMat);
  crown.position.y = 11.0 + 1.6;
  crown.castShadow = true;
  g.add(crown);

  // Spire collar & needle
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 2.2, 0.7, 8), brassMat);
  collar.position.y = 14.55;
  collar.castShadow = true;
  g.add(collar);

  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.36, 4.2, 8), brassMat);
  spire.position.y = 16.9;
  spire.castShadow = true;
  g.add(spire);

  const beaconMat = new THREE.MeshStandardMaterial({
    color: '#ffe3a3',
    emissive: new THREE.Color('#ffcb57'),
    emissiveIntensity: 1.4,
    roughness: 0.2,
    metalness: 0.5,
  });
  const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.48, 0), beaconMat);
  beacon.position.y = 19.2;
  beacon.userData.spin = true;
  g.add(beacon);

  const hitbox = addHitbox(g, 'kantor', 9.2, 19.5, 9.2);
  return { group: g, hitbox, animated: [beacon] };
}

function buildPengadilanPajak(shadowTex) {
  const g = new THREE.Group();
  const marbleMat = new THREE.MeshStandardMaterial({ color: '#cfd6e6', roughness: 0.68, metalness: 0.08 });
  const slateMat = new THREE.MeshStandardMaterial({ color: '#1b243b', roughness: 0.78, metalness: 0.14 });
  const crimsonMat = new THREE.MeshStandardMaterial({
    color: '#a62639',
    roughness: 0.45,
    metalness: 0.25,
    emissive: new THREE.Color('#2c070e'),
    emissiveIntensity: 0.35,
  });
  const goldMat = new THREE.MeshStandardMaterial({ color: '#e8c272', roughness: 0.26, metalness: 0.88 });

  addContactShadow(g, shadowTex, 14, 12);

  // Stepped marble plinth
  const step1 = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.6, 8.8), slateMat);
  step1.position.y = 0.3;
  step1.receiveShadow = true;
  g.add(step1);

  const step2 = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.6, 7.8), marbleMat);
  step2.position.y = 0.9;
  step2.castShadow = true;
  step2.receiveShadow = true;
  g.add(step2);

  // Hall body
  const hall = new THREE.Mesh(new THREE.BoxGeometry(8.2, 4.4, 5.4), marbleMat);
  hall.position.set(0, 3.4, -0.5);
  hall.castShadow = true;
  hall.receiveShadow = true;
  g.add(hall);

  // Crimson courtroom portal recess
  const portal = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 0.4), crimsonMat);
  portal.position.set(0, 2.8, 2.25);
  g.add(portal);

  // 6 fluted-look colonnade pillars
  const colGeo = new THREE.CylinderGeometry(0.28, 0.34, 4.4, 12);
  [-3.4, -2.04, -0.68, 0.68, 2.04, 3.4].forEach((cx) => {
    const col = new THREE.Mesh(colGeo, marbleMat);
    col.position.set(cx, 3.4, 3.05);
    col.castShadow = true;
    g.add(col);
  });

  // Entablature & stepped dome base
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.75, 7.4), slateMat);
  cornice.position.set(0, 5.95, 0.15);
  cornice.castShadow = true;
  g.add(cornice);

  const pediment = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 4.2, 1.5, 4), slateMat);
  pediment.rotation.y = Math.PI / 4;
  pediment.position.set(0, 7.05, 0.2);
  pediment.castShadow = true;
  g.add(pediment);

  // Golden Justice Scales Emblem on crest
  const emblemRing = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.1, 10, 24), goldMat);
  emblemRing.position.set(0, 8.3, 0.2);
  emblemRing.userData.spinSlow = true;
  g.add(emblemRing);

  const hitbox = addHitbox(g, 'sidang', 10.8, 9.2, 9.0);
  return { group: g, hitbox, animated: [emblemRing] };
}

function buildBursaSentral(shadowTex, maxAniso) {
  const g = new THREE.Group();
  const win = makeWindowFacadeTexture({
    baseColor: '#0e2538',
    litColor: '#7df5b6',
    coolColor: '#56ccff',
    litRatio: 0.66,
    seed: 29,
    maxAnisotropy: maxAniso,
  });

  const graniteMat = new THREE.MeshStandardMaterial({ color: '#1b273d', roughness: 0.76, metalness: 0.16 });
  const glassMat = new THREE.MeshStandardMaterial({
    map: win.map,
    emissiveMap: win.emissiveMap,
    emissive: new THREE.Color('#5ef0b5'),
    emissiveIntensity: 0.45,
    roughness: 0.22,
    metalness: 0.76,
  });
  const tickerMat = new THREE.MeshStandardMaterial({
    color: '#4fd18b',
    emissive: new THREE.Color('#4fd18b'),
    emissiveIntensity: 1.0,
    roughness: 0.25,
    metalness: 0.6,
  });

  addContactShadow(g, shadowTex, 14, 11);

  const podium = new THREE.Mesh(new THREE.BoxGeometry(10.4, 1.3, 7.2), graniteMat);
  podium.position.y = 0.65;
  podium.castShadow = true;
  podium.receiveShadow = true;
  g.add(podium);

  // Twin cylindrical glass vaults
  const cylGeo = new THREE.CylinderGeometry(2.15, 2.3, 9.2, 20);
  const leftTower = new THREE.Mesh(cylGeo, glassMat);
  leftTower.position.set(-2.5, 1.3 + 4.6, 0);
  leftTower.castShadow = true;
  g.add(leftTower);

  const rightTower = new THREE.Mesh(cylGeo, glassMat);
  rightTower.position.set(2.5, 1.3 + 5.2, 0);
  rightTower.scale.y = 1.13;
  rightTower.castShadow = true;
  g.add(rightTower);

  // Suspended skybridge connecting both towers
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.2, 1.7), graniteMat);
  bridge.position.set(0, 6.8, 0);
  bridge.castShadow = true;
  g.add(bridge);

  // Glowing emerald ticker ring at crown
  const tickerRing = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.16, 10, 32), tickerMat);
  tickerRing.rotation.x = Math.PI / 2;
  tickerRing.position.set(2.5, 11.4, 0);
  g.add(tickerRing);

  const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 2.1, 0.6, 20), graniteMat);
  cap.position.set(-2.5, 10.8, 0);
  g.add(cap);

  const hitbox = addHitbox(g, 'bursa', 10.6, 12.2, 7.6);
  return { group: g, hitbox, animated: [] };
}

function buildAkademiProfesi(shadowTex, maxAniso) {
  const g = new THREE.Group();
  const win = makeWindowFacadeTexture({
    baseColor: '#1a2744',
    litColor: '#98ccff',
    coolColor: '#ffe09b',
    litRatio: 0.58,
    seed: 43,
    maxAnisotropy: maxAniso,
  });

  const brickMat = new THREE.MeshStandardMaterial({ color: '#273659', roughness: 0.72, metalness: 0.12 });
  const glassMat = new THREE.MeshStandardMaterial({
    map: win.map,
    emissiveMap: win.emissiveMap,
    emissive: new THREE.Color('#6fb6ff'),
    emissiveIntensity: 0.48,
    roughness: 0.22,
    metalness: 0.68,
  });
  const domeMat = new THREE.MeshStandardMaterial({
    color: '#6fb6ff',
    emissive: new THREE.Color('#1f559e'),
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.75,
  });
  const goldMat = new THREE.MeshStandardMaterial({ color: '#e8c272', roughness: 0.3, metalness: 0.85 });

  addContactShadow(g, shadowTex, 13, 11);

  // Base terrace
  const terrace = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.8, 7.6), brickMat);
  terrace.position.y = 0.4;
  terrace.receiveShadow = true;
  g.add(terrace);

  // Main campus atrium
  const atrium = new THREE.Mesh(new THREE.BoxGeometry(7.6, 4.2, 5.8), glassMat);
  atrium.position.y = 2.9;
  atrium.castShadow = true;
  g.add(atrium);

  // Cantilevered library wing
  const wing = new THREE.Mesh(new THREE.BoxGeometry(9.2, 2.2, 4.2), brickMat);
  wing.position.set(0.6, 5.8, 0.3);
  wing.castShadow = true;
  g.add(wing);

  // Skylight observatory dome
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(2.1, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2),
    domeMat
  );
  dome.position.set(-0.4, 6.9, 0.1);
  dome.castShadow = true;
  g.add(dome);

  // Brass collar around dome
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.12, 8, 28), goldMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.set(-0.4, 6.95, 0.1);
  g.add(ring);

  const hitbox = addHitbox(g, 'akademi', 10.2, 9.5, 8.0);
  return { group: g, hitbox, animated: [] };
}

function buildTerminalPabean(shadowTex) {
  const g = new THREE.Group();
  const concreteMat = new THREE.MeshStandardMaterial({ color: '#242e42', roughness: 0.84, metalness: 0.08 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#d97b29', roughness: 0.38, metalness: 0.72 });
  const blueContainer = new THREE.MeshStandardMaterial({ color: '#255c99', roughness: 0.52, metalness: 0.35 });
  const redContainer = new THREE.MeshStandardMaterial({ color: '#a63345', roughness: 0.52, metalness: 0.35 });
  const beaconMat = new THREE.MeshStandardMaterial({
    color: '#ffb04f',
    emissive: new THREE.Color('#ff8c1a'),
    emissiveIntensity: 1.2,
    roughness: 0.3,
    metalness: 0.4,
  });

  addContactShadow(g, shadowTex, 13, 12);

  // Wharf deck
  const deck = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.8, 8.8), concreteMat);
  deck.position.y = 0.4;
  deck.receiveShadow = true;
  g.add(deck);

  // Operations control building
  const ctrl = new THREE.Mesh(new THREE.BoxGeometry(4.4, 4.8, 4.2), concreteMat);
  ctrl.position.set(-2.0, 3.2, -1.2);
  ctrl.castShadow = true;
  g.add(ctrl);

  // Stacked cargo containers
  const c1 = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.5, 1.8), blueContainer);
  c1.position.set(2.2, 1.55, 1.6);
  c1.castShadow = true;
  g.add(c1);

  const c2 = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.5, 1.8), redContainer);
  c2.position.set(2.2, 3.05, 1.6);
  c2.castShadow = true;
  g.add(c2);

  // Orange steel gantry crane legs + boom
  const legGeo = new THREE.BoxGeometry(0.42, 7.2, 0.42);
  [
    [0.6, -2.5],
    [4.0, -2.5],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeo, steelMat);
    leg.position.set(lx, 4.4, lz);
    leg.castShadow = true;
    g.add(leg);
  });

  const boom = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.48, 0.8), steelMat);
  boom.position.set(2.3, 8.0, -2.5);
  boom.castShadow = true;
  g.add(boom);

  const radar = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.25, 1.6, 8), beaconMat);
  radar.position.set(-2.0, 6.4, -1.2);
  g.add(radar);

  const hitbox = addHitbox(g, 'pabean', 10.4, 8.8, 9.2);
  return { group: g, hitbox, animated: [] };
}

function buildHunianEksekutif(shadowTex, maxAniso) {
  const g = new THREE.Group();
  const win = makeWindowFacadeTexture({
    baseColor: '#23203b',
    litColor: '#ffd089',
    coolColor: '#d9a7ff',
    litRatio: 0.72,
    seed: 61,
    maxAnisotropy: maxAniso,
  });

  const stoneMat = new THREE.MeshStandardMaterial({ color: '#2b2845', roughness: 0.72, metalness: 0.14 });
  const warmGlass = new THREE.MeshStandardMaterial({
    map: win.map,
    emissiveMap: win.emissiveMap,
    emissive: new THREE.Color('#ffbe6b'),
    emissiveIntensity: 0.62,
    roughness: 0.24,
    metalness: 0.6,
  });
  const poolMat = new THREE.MeshStandardMaterial({
    color: '#4fd1ff',
    emissive: new THREE.Color('#1a6f9c'),
    emissiveIntensity: 0.6,
    roughness: 0.12,
    metalness: 0.35,
  });
  const goldMat = new THREE.MeshStandardMaterial({ color: '#e8c272', roughness: 0.32, metalness: 0.84 });

  addContactShadow(g, shadowTex, 12, 11);

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.9, 7.6), stoneMat);
  plinth.position.y = 0.45;
  plinth.receiveShadow = true;
  g.add(plinth);

  const lower = new THREE.Mesh(new THREE.BoxGeometry(7.2, 3.6, 5.4), warmGlass);
  lower.position.set(-0.6, 2.7, -0.4);
  lower.castShadow = true;
  g.add(lower);

  const upper = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.6, 4.2), warmGlass);
  upper.position.set(0.4, 5.8, -0.3);
  upper.castShadow = true;
  g.add(upper);

  // Terrace pool & pergola roof
  const pool = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.2, 2.2), poolMat);
  pool.position.set(-2.4, 4.55, 1.4);
  g.add(pool);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.24, 4.8), goldMat);
  roof.position.set(0.4, 7.25, -0.3);
  roof.castShadow = true;
  g.add(roof);

  const hitbox = addHitbox(g, 'hunian', 9.8, 7.8, 8.0);
  return { group: g, hitbox, animated: [] };
}

export function buildDistrictSceneObjects({ scene, maxAnisotropy, shadowTexture, marbleTexture, asphaltTexture }) {
  const interactiveHitboxes = [];
  const buildingGroups = new Map();
  const animatedNodes = [];

  // Ground plane (deep obsidian stone basin)
  const groundMat = new THREE.MeshStandardMaterial({
    color: '#0e1526',
    roughness: 0.9,
    metalness: 0.05,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Central Plaza Floor
  const plazaMat = new THREE.MeshStandardMaterial({
    map: marbleTexture,
    roughness: 0.42,
    metalness: 0.25,
  });
  const plaza = new THREE.Mesh(new THREE.CylinderGeometry(11.2, 11.6, 0.22, 32), plazaMat);
  plaza.position.y = 0.11;
  plaza.receiveShadow = true;
  scene.add(plaza);

  // Central Golden Meridian Monument
  const monument = new THREE.Group();
  const plinthMat = new THREE.MeshStandardMaterial({ color: '#18233c', roughness: 0.68, metalness: 0.2 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: '#ffe3a3',
    roughness: 0.24,
    metalness: 0.9,
    emissive: new THREE.Color('#734d12'),
    emissiveIntensity: 0.45,
  });

  const mBase = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.3, 0.7, 16), plinthMat);
  mBase.position.y = 0.45;
  mBase.castShadow = true;
  mBase.receiveShadow = true;
  monument.add(mBase);

  const mCol = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.75, 2.8, 12), plinthMat);
  mCol.position.y = 2.1;
  mCol.castShadow = true;
  monument.add(mCol);

  const gyroOuter = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.11, 10, 32), goldMat);
  gyroOuter.position.y = 4.6;
  gyroOuter.userData.spin = true;
  monument.add(gyroOuter);

  const gyroInner = new THREE.Mesh(new THREE.OctahedronGeometry(0.65, 0), goldMat);
  gyroInner.position.y = 4.6;
  gyroInner.userData.spinSlow = true;
  monument.add(gyroInner);

  scene.add(monument);
  animatedNodes.push(gyroOuter, gyroInner);

  // Cross-district boulevards
  const roadMat = new THREE.MeshStandardMaterial({
    map: asphaltTexture,
    roughness: 0.78,
    metalness: 0.08,
  });
  const roadNS = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 92), roadMat);
  roadNS.rotation.x = -Math.PI / 2;
  roadNS.position.y = 0.03;
  roadNS.receiveShadow = true;
  scene.add(roadNS);

  const roadEW = new THREE.Mesh(new THREE.PlaneGeometry(92, 7.2), roadMat);
  roadEW.rotation.x = -Math.PI / 2;
  roadEW.rotation.z = Math.PI / 2;
  roadEW.position.y = 0.035;
  roadEW.receiveShadow = true;
  scene.add(roadEW);

  // Build 6 hero landmarks
  const builders = {
    kantor: () => buildMenaraNeraca(shadowTexture, maxAnisotropy),
    sidang: () => buildPengadilanPajak(shadowTexture),
    bursa: () => buildBursaSentral(shadowTexture, maxAnisotropy),
    akademi: () => buildAkademiProfesi(shadowTexture, maxAnisotropy),
    pabean: () => buildTerminalPabean(shadowTexture),
    hunian: () => buildHunianEksekutif(shadowTexture, maxAnisotropy),
  };

  DISTRICT_LANDMARKS.forEach((lm) => {
    const built = builders[lm.id]();
    built.group.position.set(lm.position[0], lm.position[1], lm.position[2]);
    // Face inward toward central plaza
    built.group.lookAt(0, 0, 0);
    scene.add(built.group);
    interactiveHitboxes.push(built.hitbox);
    buildingGroups.set(lm.id, built.group);
    animatedNodes.push(...built.animated);
  });

  // Instanced background skyline silhouettes for urban depth (28 low-cost towers)
  const bgCount = 28;
  const bgGeo = new THREE.BoxGeometry(1, 1, 1);
  const bgMat = new THREE.MeshStandardMaterial({
    color: '#111a2e',
    roughness: 0.72,
    metalness: 0.25,
  });
  const bgInst = new THREE.InstancedMesh(bgGeo, bgMat, bgCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < bgCount; i += 1) {
    const angle = (i / bgCount) * Math.PI * 2 + 0.11;
    const radius = 38 + (i % 4) * 6.5;
    const h = 8 + ((i * 13) % 19);
    const w = 4.2 + (i % 3) * 1.4;
    dummy.position.set(Math.cos(angle) * radius, h / 2, Math.sin(angle) * radius);
    dummy.scale.set(w, h, w);
    dummy.rotation.y = (i % 4) * 0.25;
    dummy.updateMatrix();
    bgInst.setMatrixAt(i, dummy.matrix);
  }
  bgInst.instanceMatrix.needsUpdate = true;
  bgInst.computeBoundingSphere();
  scene.add(bgInst);

  // Instanced district trees (32 trees around plaza & boulevards)
  const treeCoords = [];
  for (let i = 0; i < 16; i += 1) {
    const ang = (i / 16) * Math.PI * 2 + 0.2;
    if (Math.abs(Math.cos(ang)) > 0.92 || Math.abs(Math.sin(ang)) > 0.92) continue;
    treeCoords.push([Math.cos(ang) * 10.2, Math.sin(ang) * 10.2]);
  }
  [-21, -16, -9, 9, 16, 21].forEach((d) => {
    treeCoords.push([d, 4.6], [d, -4.6], [4.6, d], [-4.6, d]);
  });

  const trunkInst = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.14, 0.22, 1.4, 7),
    new THREE.MeshStandardMaterial({ color: '#4d3a2c', roughness: 0.9, metalness: 0.02 }),
    treeCoords.length
  );
  const crownInst = new THREE.InstancedMesh(
    new THREE.ConeGeometry(0.95, 2.2, 8),
    new THREE.MeshStandardMaterial({ color: '#2b6a4f', roughness: 0.8, metalness: 0.05 }),
    treeCoords.length
  );
  const cColor = new THREE.Color();
  treeCoords.forEach(([tx, tz], idx) => {
    const s = 0.85 + ((idx * 17) % 30) / 100;
    dummy.position.set(tx, 0.7 * s, tz);
    dummy.scale.set(s, s, s);
    dummy.rotation.y = idx * 0.7;
    dummy.updateMatrix();
    trunkInst.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(tx, 2.0 * s, tz);
    dummy.updateMatrix();
    crownInst.setMatrixAt(idx, dummy.matrix);

    cColor.setHSL(0.41 + ((idx % 5) - 2) * 0.015, 0.45, 0.26 + (idx % 3) * 0.03);
    crownInst.setColorAt(idx, cColor);
  });
  trunkInst.instanceMatrix.needsUpdate = true;
  crownInst.instanceMatrix.needsUpdate = true;
  if (crownInst.instanceColor) crownInst.instanceColor.needsUpdate = true;
  trunkInst.computeBoundingSphere();
  crownInst.computeBoundingSphere();
  scene.add(trunkInst, crownInst);

  // Instanced streetlamps (24 lamps)
  const lampCoords = [];
  [-20, -14, 14, 20].forEach((p) => {
    lampCoords.push([p, 4.1], [p, -4.1], [4.1, p], [-4.1, p]);
  });
  const poleInst = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.06, 0.09, 2.8, 6),
    new THREE.MeshStandardMaterial({ color: '#394666', roughness: 0.4, metalness: 0.8 }),
    lampCoords.length
  );
  const bulbInst = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.18, 8, 8),
    new THREE.MeshStandardMaterial({
      color: '#ffe5a3',
      emissive: new THREE.Color('#ffbe55'),
      emissiveIntensity: 1.4,
      roughness: 0.2,
    }),
    lampCoords.length
  );
  lampCoords.forEach(([lx, lz], idx) => {
    dummy.position.set(lx, 1.4, lz);
    dummy.scale.set(1, 1, 1);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    poleInst.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(lx, 2.88, lz);
    dummy.updateMatrix();
    bulbInst.setMatrixAt(idx, dummy.matrix);
  });
  poleInst.instanceMatrix.needsUpdate = true;
  bulbInst.instanceMatrix.needsUpdate = true;
  poleInst.computeBoundingSphere();
  bulbInst.computeBoundingSphere();
  scene.add(poleInst, bulbInst);

  // Commuter vehicles cruising NS & EW lanes
  const vehicles = [];
  const carBodyMatA = new THREE.MeshStandardMaterial({ color: '#e8c272', roughness: 0.3, metalness: 0.7 });
  const carBodyMatB = new THREE.MeshStandardMaterial({ color: '#4fd1ff', roughness: 0.3, metalness: 0.7 });
  const headlightMat = new THREE.MeshStandardMaterial({
    color: '#fff6d6',
    emissive: new THREE.Color('#ffe094'),
    emissiveIntensity: 1.3,
  });

  [
    { axis: 'x', lane: 1.6, speed: 6.5, offset: -34, mat: carBodyMatA },
    { axis: 'x', lane: -1.6, speed: -7.2, offset: 28, mat: carBodyMatB },
    { axis: 'z', lane: 1.6, speed: 6.0, offset: -22, mat: carBodyMatB },
    { axis: 'z', lane: -1.6, speed: -6.8, offset: 32, mat: carBodyMatA },
  ].forEach((spec) => {
    const car = new THREE.Group();
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.42, 1.8), spec.mat);
    chassis.position.y = 0.28;
    car.add(chassis);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.32, 0.95), plinthMat);
    cabin.position.set(0, 0.58, -0.08);
    car.add(cabin);
    const lamps = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.12, 0.08), headlightMat);
    lamps.position.set(0, 0.28, 0.92);
    car.add(lamps);

    if (spec.axis === 'x') {
      car.rotation.y = spec.speed > 0 ? Math.PI / 2 : -Math.PI / 2;
      car.position.set(spec.offset, 0.04, spec.lane);
    } else {
      car.rotation.y = spec.speed > 0 ? 0 : Math.PI;
      car.position.set(spec.lane, 0.04, spec.offset);
    }
    scene.add(car);
    vehicles.push({ node: car, ...spec });
  });

  return {
    interactiveHitboxes,
    buildingGroups,
    animatedNodes,
    vehicles,
  };
}
