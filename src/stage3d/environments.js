import * as THREE from 'three';
import { buildVehicle3D } from './vehicles3d.js';

function makeWoodTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#33241c';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) {
    ctx.fillStyle = y % 64 === 0 ? '#3b2920' : '#2d1f18';
    ctx.fillRect(0, y, 256, 30);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, y + 30, 256, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

function makeTileTexture(colA = '#1a243b', colB = '#141c2f', line = 'rgba(232,194,114,0.2)') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const s = 64;
  for (let x = 0; x < 256; x += s) {
    for (let y = 0; y < 256; y += s) {
      ctx.fillStyle = ((x / s + y / s) % 2 === 0) ? colA : colB;
      ctx.fillRect(x, y, s, s);
      ctx.strokeStyle = line;
      ctx.strokeRect(x, y, s, s);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  return tex;
}

let woodTex = null;
let marbleTex = null;

function ensureTextures() {
  if (!woodTex) woodTex = makeWoodTexture();
  if (!marbleTex) marbleTex = makeTileTexture();
}

function addSkylineBackdrop(group, { distance = -24, count = 20 } = {}) {
  const towerMat = new THREE.MeshStandardMaterial({ color: '#10182b', roughness: 0.6, metalness: 0.3 });
  const winMat = new THREE.MeshStandardMaterial({
    color: '#ffe3a3',
    emissive: new THREE.Color('#ffcb6b'),
    emissiveIntensity: 0.9,
  });

  for (let i = 0; i < count; i += 1) {
    const x = -28 + i * 2.9 + ((i % 3) - 1) * 0.5;
    const z = distance - (i % 4) * 3.5;
    const h = 7 + ((i * 11) % 15);
    const w = 1.9 + (i % 3) * 0.65;
    const tower = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), towerMat);
    tower.position.set(x, h / 2 - 2, z);
    group.add(tower);

    // Lit rooftop crown strips
    const strip = new THREE.Mesh(new THREE.BoxGeometry(w * 0.85, 0.16, 0.12), winMat);
    strip.position.set(x, h - 2.3, z + w / 2 + 0.05);
    group.add(strip);
  }
}

export function buildSceneEnvironment(sceneKey, { homeTier = 0, vehKey = 'sedan' } = {}) {
  ensureTextures();
  const group = new THREE.Group();

  const brassMat = new THREE.MeshStandardMaterial({ color: '#e8c272', roughness: 0.25, metalness: 0.88 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.65, metalness: 0.08 });
  const marbleFloorMat = new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.38, metalness: 0.22 });
  const navyWallMat = new THREE.MeshStandardMaterial({ color: '#131d36', roughness: 0.78, metalness: 0.1 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#4f7fc4',
    roughness: 0.12,
    metalness: 0.75,
    transparent: true,
    opacity: 0.28,
  });
  const screenMat = new THREE.MeshStandardMaterial({
    color: '#6fb6ff',
    emissive: new THREE.Color('#3b88e6'),
    emissiveIntensity: 1.0,
    roughness: 0.2,
  });

  if (sceneKey === 'court') {
    // Grand Mahogany Tax Courtroom
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(26, 22), darkWoodMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    group.add(floor);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(24, 10, 0.5), navyWallMat);
    backWall.position.set(0, 5, -7.2);
    backWall.receiveShadow = true;
    group.add(backWall);

    // Judge's elevated dais & bench
    const dais = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.85, 3.2), darkWoodMat);
    dais.position.set(0, 0.42, -4.6);
    dais.castShadow = true;
    dais.receiveShadow = true;
    group.add(dais);

    const judgeBench = new THREE.Mesh(new THREE.BoxGeometry(7.6, 1.35, 1.0), darkWoodMat);
    judgeBench.position.set(0, 1.5, -3.5);
    judgeBench.castShadow = true;
    group.add(judgeBench);

    const trim = new THREE.Mesh(new THREE.BoxGeometry(7.7, 0.1, 1.04), brassMat);
    trim.position.set(0, 2.18, -3.5);
    group.add(trim);

    // Golden Scales Emblem on Courtroom Back Wall
    const emblemRing = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.1, 10, 32), brassMat);
    emblemRing.position.set(0, 5.1, -6.85);
    group.add(emblemRing);

    const scaleBar = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.1, 0.1), brassMat);
    scaleBar.position.set(0, 5.2, -6.85);
    group.add(scaleBar);

    // Appellant & Respondent counsel podiums left & right
    [-3.1, 3.1].forEach((px) => {
      const pod = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.25, 0.9), darkWoodMat);
      pod.position.set(px, 0.62, 1.6);
      pod.castShadow = true;
      group.add(pod);
    });

    // Wall pilasters
    [-6.5, -3.5, 3.5, 6.5].forEach((cx) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 9.2, 12), brassMat);
      col.position.set(cx, 4.6, -6.75);
      group.add(col);
    });
    return group;
  }

  if (sceneKey === 'office' || sceneKey === 'nego') {
    const isNego = sceneKey === 'nego';
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(28, 22), marbleFloorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    group.add(floor);

    addSkylineBackdrop(group, { distance: -18, count: 16 });

    // Panoramic window mullions behind desk
    const mullionMat = new THREE.MeshStandardMaterial({ color: '#1b2640', roughness: 0.4, metalness: 0.7 });
    [-6, -3, 0, 3, 6].forEach((mx) => {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 9, 0.22), mullionMat);
      bar.position.set(mx, 4.5, -6.5);
      group.add(bar);
    });
    const winPane = new THREE.Mesh(new THREE.PlaneGeometry(18, 8.5), glassMat);
    winPane.position.set(0, 4.4, -6.55);
    group.add(winPane);

    // Executive conference/office table
    const tableW = isNego ? 6.4 : 4.2;
    const tableTop = new THREE.Mesh(
      new THREE.BoxGeometry(tableW, 0.14, 1.8),
      isNego ? marbleFloorMat : darkWoodMat
    );
    tableTop.position.set(0, 1.05, 0.1);
    tableTop.castShadow = true;
    group.add(tableTop);

    [-tableW * 0.36, tableW * 0.36].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.0, 1.2), brassMat);
      leg.position.set(lx, 0.5, 0.1);
      group.add(leg);
    });

    // Dual glowing monitors or holographic briefing screen
    const mon = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.85, 0.08), screenMat);
    mon.position.set(0, 1.65, -0.3);
    group.add(mon);

    if (isNego) {
      const arenaRing = new THREE.Mesh(
        new THREE.TorusGeometry(4.2, 0.06, 8, 48),
        new THREE.MeshStandardMaterial({
          color: '#ff5d6c',
          emissive: new THREE.Color('#d63548'),
          emissiveIntensity: 0.8,
        })
      );
      arenaRing.rotation.x = Math.PI / 2;
      arenaRing.position.y = 0.03;
      group.add(arenaRing);
    }

    return group;
  }

  if (sceneKey === 'school') {
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(26, 22), darkWoodMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    group.add(floor);

    const wall = new THREE.Mesh(new THREE.BoxGeometry(24, 10, 0.5), navyWallMat);
    wall.position.set(0, 5, -6.8);
    group.add(wall);

    // Wide illuminated lecture screen
    const board = new THREE.Mesh(new THREE.BoxGeometry(8.8, 3.8, 0.16), screenMat);
    board.position.set(0, 4.3, -6.4);
    group.add(board);

    const lectern = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.35, 0.8), darkWoodMat);
    lectern.position.set(0, 0.68, -2.5);
    lectern.castShadow = true;
    group.add(lectern);

    // Tiered student desks
    [-3.2, 0, 3.2].forEach((dx) => {
      const desk = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.82, 0.9), darkWoodMat);
      desk.position.set(dx, 0.41, 2.5);
      desk.castShadow = true;
      group.add(desk);
    });
    return group;
  }

  if (sceneKey === 'cafe') {
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(26, 22), darkWoodMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    group.add(floor);

    addSkylineBackdrop(group, { distance: -19, count: 16 });

    // Espresso bar counter in back
    const bar = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.25, 1.3), darkWoodMat);
    bar.position.set(0, 0.62, -4.4);
    bar.castShadow = true;
    group.add(bar);

    const warmBulbMat = new THREE.MeshStandardMaterial({
      color: '#ffdfa0',
      emissive: new THREE.Color('#ffaa44'),
      emissiveIntensity: 1.5,
    });
    [-2.4, 0, 2.4].forEach((bx) => {
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), warmBulbMat);
      lamp.position.set(bx, 4.4, -2.0);
      group.add(lamp);
    });

    // Bistro round table
    const bistroTop = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.08, 24), marbleFloorMat);
    bistroTop.position.set(0, 0.92, 0.8);
    bistroTop.castShadow = true;
    group.add(bistroTop);

    const bistroLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.25, 0.9, 12), brassMat);
    bistroLeg.position.set(0, 0.45, 0.8);
    group.add(bistroLeg);
    return group;
  }

  if (sceneKey === 'home_exterior') {
    // Street plaza + Hero residence + 3D Vehicle!
    const roadMat = new THREE.MeshStandardMaterial({ color: '#171d2c', roughness: 0.85, metalness: 0.08 });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 32), roadMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    group.add(ground);

    addSkylineBackdrop(group, { distance: -22, count: 20 });

    // Residence tower podium behind curb
    const facade = new THREE.Mesh(new THREE.BoxGeometry(10.5, 8.5, 4.2), navyWallMat);
    facade.position.set(-2.5, 4.25, -6.5);
    facade.castShadow = true;
    group.add(facade);

    const canopy = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.22, 1.8), brassMat);
    canopy.position.set(-2.5, 2.4, -3.7);
    group.add(canopy);

    // Curbing & player's 3D Vehicle
    const veh = buildVehicle3D(vehKey);
    veh.position.set(2.4, 0, 1.2);
    veh.rotation.y = -0.35;
    group.add(veh);
    return group;
  }

  // Default: home_interior (Executive Residence Lobby scaled by homeTier)
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(28, 22), homeTier >= 2 ? marbleFloorMat : darkWoodMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);

  addSkylineBackdrop(group, { distance: -18, count: 18 });

  // Panoramic skyline window frames
  const mullionMat = new THREE.MeshStandardMaterial({ color: '#1b2640', roughness: 0.4, metalness: 0.75 });
  [-7, -3.5, 0, 3.5, 7].forEach((mx) => {
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.18, 9.5, 0.25), mullionMat);
    mullion.position.set(mx, 4.75, -6.8);
    group.add(mullion);
  });

  // Left lounge sofa
  const sofaMat = new THREE.MeshStandardMaterial({ color: '#1e2c4a', roughness: 0.62, metalness: 0.1 });
  const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.55, 1.3), sofaMat);
  sofaBase.position.set(-3.6, 0.35, -1.8);
  sofaBase.castShadow = true;
  group.add(sofaBase);

  const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.9, 0.32), sofaMat);
  sofaBack.position.set(-3.6, 0.85, -2.35);
  sofaBack.castShadow = true;
  group.add(sofaBack);

  // Executive desk on right/center-back with glowing dual monitors & brass lamp
  const desk = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 1.35), darkWoodMat);
  desk.position.set(2.9, 0.95, -2.6);
  desk.castShadow = true;
  group.add(desk);

  const deskBase = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.9, 1.0), navyWallMat);
  deskBase.position.set(2.9, 0.45, -2.6);
  group.add(deskBase);

  const monLeft = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.62, 0.06), screenMat);
  monLeft.position.set(2.4, 1.38, -2.85);
  monLeft.rotation.y = 0.2;
  group.add(monLeft);

  const monRight = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.62, 0.06), screenMat);
  monRight.position.set(3.4, 1.38, -2.85);
  monRight.rotation.y = -0.2;
  group.add(monRight);

  // Rug & glowing floor meridian border
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 0.04, 4.6),
    new THREE.MeshStandardMaterial({ color: '#182138', roughness: 0.92, metalness: 0.04 })
  );
  rug.position.set(0, 0.02, 0.4);
  rug.receiveShadow = true;
  group.add(rug);

  const rugTrim = new THREE.Mesh(
    new THREE.BoxGeometry(7.3, 0.025, 4.7),
    brassMat
  );
  rugTrim.position.set(0, 0.01, 0.4);
  group.add(rugTrim);

  return group;
}
