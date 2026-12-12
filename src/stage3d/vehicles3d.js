import * as THREE from 'three';

const VEH_SPECS = {
  jalan: { type: 'none' },
  sepeda: { type: 'bike', color: '#4fd1ff', accent: '#e8c272' },
  motor: { type: 'moto', color: '#a62639', accent: '#dfe7ff' },
  vespa: { type: 'moto', color: '#58b89b', accent: '#f6e7cb' },
  lcgc: { type: 'hatch', color: '#cbd5e1', accent: '#1e293b' },
  sedan: { type: 'sedan', color: '#27406b', accent: '#e8c272' },
  suv: { type: 'suv', color: '#1b2436', accent: '#cbd5e1' },
  ev: { type: 'coupe', color: '#4fd1ff', accent: '#0b1323' },
  lux: { type: 'sedan', color: '#111622', accent: '#ffe3a3' },
  sport: { type: 'coupe', color: '#c82337', accent: '#ffd573' },
  heli: { type: 'coupe', color: '#e8c272', accent: '#0f172a' },
};

export function buildVehicle3D(vehKey = 'sedan') {
  const spec = VEH_SPECS[vehKey] || VEH_SPECS.sedan;
  const g = new THREE.Group();
  if (spec.type === 'none') return g;

  const bodyMat = new THREE.MeshStandardMaterial({
    color: spec.color,
    roughness: 0.22,
    metalness: 0.78,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: spec.accent,
    roughness: 0.3,
    metalness: 0.85,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#101b30',
    roughness: 0.12,
    metalness: 0.85,
  });
  const tireMat = new THREE.MeshStandardMaterial({
    color: '#12141a',
    roughness: 0.88,
    metalness: 0.08,
  });
  const headMat = new THREE.MeshStandardMaterial({
    color: '#fff6d4',
    emissive: new THREE.Color('#ffdf8a'),
    emissiveIntensity: 1.5,
  });
  const tailMat = new THREE.MeshStandardMaterial({
    color: '#ff4d6d',
    emissive: new THREE.Color('#ff2e4d'),
    emissiveIntensity: 1.2,
  });

  if (spec.type === 'bike' || spec.type === 'moto') {
    const wheelGeo = new THREE.TorusGeometry(0.32, 0.08, 8, 18);
    [-0.68, 0.68].forEach((wx) => {
      const w = new THREE.Mesh(wheelGeo, tireMat);
      w.position.set(wx, 0.4, 0);
      w.castShadow = true;
      g.add(w);
    });
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.34, 0.32), bodyMat);
    frame.position.set(0, 0.68, 0);
    frame.castShadow = true;
    g.add(frame);

    const shield = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.65, 0.34), trimMat);
    shield.position.set(0.55, 0.88, 0);
    shield.rotation.z = -0.25;
    g.add(shield);

    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), headMat);
    lamp.position.set(0.72, 1.04, 0);
    g.add(lamp);
    return g;
  }

  const isSuv = spec.type === 'suv';
  const isCoupe = spec.type === 'coupe';
  const length = isCoupe ? 3.5 : isSuv ? 3.4 : 3.25;
  const bodyH = isSuv ? 0.68 : isCoupe ? 0.46 : 0.56;
  const cabinH = isSuv ? 0.6 : isCoupe ? 0.42 : 0.48;

  // Lower chassis
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(length, bodyH, 1.48), bodyMat);
  chassis.position.set(0, 0.34 + bodyH / 2, 0);
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  g.add(chassis);

  // Cabin greenhouse
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(length * 0.54, cabinH, 1.26), glassMat);
  cabin.position.set(-0.14, 0.34 + bodyH + cabinH / 2 - 0.04, 0);
  cabin.castShadow = true;
  g.add(cabin);

  // Roof cap
  const roof = new THREE.Mesh(new THREE.BoxGeometry(length * 0.46, 0.08, 1.22), bodyMat);
  roof.position.set(-0.16, 0.34 + bodyH + cabinH - 0.02, 0);
  g.add(roof);

  // Front & rear trim bumpers
  const frontGrille = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 1.1), trimMat);
  frontGrille.position.set(length / 2 + 0.02, 0.46, 0);
  g.add(frontGrille);

  // Headlights + Taillights
  [-0.5, 0.5].forEach((lz) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.28), headMat);
    hl.position.set(length / 2 + 0.02, 0.58, lz);
    g.add(hl);

    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.32), tailMat);
    tl.position.set(-length / 2 - 0.02, 0.6, lz);
    g.add(tl);
  });

  // 4 composite wheels + alloy rims
  const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.24, 16);
  const rimGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.26, 12);
  [
    [length * 0.32, 0.74],
    [length * 0.32, -0.74],
    [-length * 0.32, 0.74],
    [-length * 0.32, -0.74],
  ].forEach(([wx, wz]) => {
    const tire = new THREE.Mesh(wheelGeo, tireMat);
    tire.rotation.x = Math.PI / 2;
    tire.position.set(wx, 0.32, wz);
    tire.castShadow = true;
    g.add(tire);

    const rim = new THREE.Mesh(rimGeo, trimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(wx, 0.32, wz);
    g.add(rim);
  });

  return g;
}
