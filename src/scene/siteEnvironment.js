import * as THREE from 'three';
import { SITE } from '../config/buildingSpec.js';

function getMat(materials, key, fallbackOpts) {
  if (materials && materials[key]) return materials[key];
  const m = new THREE.MeshStandardMaterial(fallbackOpts);
  m.userData.prefabKey = key;
  m.userData.origOpacity = m.opacity;
  m.userData.origTransparent = m.transparent;
  return m;
}

function makeSignTexture(text, subtext = '', {
  bg = '#16212e',
  border = '#d97706',
  fg = '#f8fafc',
  subFg = '#fbbf24',
  width = 1024,
  height = 256,
  fontSize = 54
} = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = border;
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, width - 16, height - 16);

  ctx.fillStyle = fg;
  ctx.font = `700 ${fontSize}px Inter, system-ui, -apple-system, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, subtext ? height * 0.40 : height * 0.50);

  if (subtext) {
    ctx.fillStyle = subFg;
    ctx.font = `600 ${Math.round(fontSize * 0.56)}px Inter, system-ui, -apple-system, sans-serif`;
    ctx.fillText(subtext, width / 2, height * 0.74);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createRoadArrowMesh(directionSign = 1, mat) {
  const shape = new THREE.Shape();
  // Arrow pointing along +X (scaled by directionSign)
  shape.moveTo(-1.3, -0.14);
  shape.lineTo(0.45, -0.14);
  shape.lineTo(0.45, -0.42);
  shape.lineTo(1.35, 0);
  shape.lineTo(0.45, 0.42);
  shape.lineTo(0.45, 0.14);
  shape.lineTo(-1.3, 0.14);
  shape.closePath();

  const geo = new THREE.ShapeGeometry(shape);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  if (directionSign < 0) mesh.rotation.y = Math.PI;
  return mesh;
}

function createSahelTree(trunkMat, foliageMat, scale = 1.0) {
  const tree = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14 * scale, 0.24 * scale, 2.5 * scale, 8),
    trunkMat
  );
  trunk.position.y = 1.25 * scale;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  tree.add(trunk);

  // Acacia/Neem multi-tiered umbrella canopy
  const canopyOffsets = [
    [0, 3.0, 0, 1.85, 0.95],
    [-0.95, 2.7, 0.55, 1.25, 0.72],
    [1.0, 2.75, -0.45, 1.3, 0.72],
    [0.1, 3.35, 0.2, 1.15, 0.65]
  ];
  for (const [cx, cy, cz, r, sy] of canopyOffsets) {
    const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r * scale, 1), foliageMat);
    puff.position.set(cx * scale, cy * scale, cz * scale);
    puff.scale.set(1.25, sy, 1.25);
    puff.castShadow = true;
    puff.receiveShadow = true;
    tree.add(puff);
  }
  return tree;
}

function createStreetLamp(poleMat, bulbMat) {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 5.2, 8), poleMat);
  pole.position.y = 2.6;
  pole.castShadow = true;
  g.add(pole);

  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 1.15), poleMat);
  arm.position.set(0, 5.15, -0.5);
  g.add(arm);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.55), poleMat);
  head.position.set(0, 5.12, -1.0);
  g.add(head);

  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 0.42), bulbMat);
  lamp.position.set(0, 5.07, -1.0);
  g.add(lamp);

  // Small solar panel on streetlamp top (Sahel standard)
  const pv = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.04, 0.7),
    new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.25, metalness: 0.6 })
  );
  pv.position.set(0, 5.38, -0.15);
  pv.rotation.x = 0.28;
  g.add(pv);
  return g;
}

function createNeighborCompound(xStart, xEnd, zMin, zMax, masonryMat, roofMat, glassMat, labelText) {
  const group = new THREE.Group();
  const cx = (xStart + xEnd) * 0.5;
  const cz = (zMin + zMax) * 0.5;
  const w = Math.abs(xEnd - xStart);
  const d = Math.abs(zMax - zMin);

  // Main neighbor massing (stylized 2-story Bamako masonry villa/immeuble)
  const bodyH = 6.4;
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, bodyH, d), masonryMat);
  body.position.set(cx, bodyH * 0.5, cz);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Parapet roof cap
  const parapet = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.3, 0.5, d + 0.3),
    roofMat
  );
  parapet.position.set(cx, bodyH + 0.25, cz);
  parapet.castShadow = true;
  group.add(parapet);

  // Stylized windows on front/rear/side
  for (let row = 0; row < 2; row++) {
    const wy = 1.7 + row * 3.0;
    for (let i = -1; i <= 1; i++) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.3, 0.15), glassMat);
      win.position.set(cx + i * (w * 0.28), wy, zMax + 0.02);
      group.add(win);
    }
  }

  // Rooftop water tank (classic Bamako polytank)
  const tankMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.45 });
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.5, 14), tankMat);
  tank.position.set(cx - w * 0.2, bodyH + 1.25, cz);
  group.add(tank);

  // VOISIN sign plate visible from aerial & street
  const signTex = makeSignTexture(labelText, 'PARCELLE MITOYENNE', {
    bg: '#27272a',
    border: '#f59e0b',
    fg: '#fef3c7',
    subFg: '#cbd5e1',
    width: 768,
    height: 192,
    fontSize: 52
  });
  const signMat = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6 });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.4), signMat);
  sign.position.set(cx, bodyH + 0.55, cz);
  sign.rotation.x = -Math.PI / 2;
  group.add(sign);

  return group;
}

export function buildSiteEnvironment(materials = {}) {
  const group = new THREE.Group();
  group.name = 'SiteEnvironment';

  const asphaltMat = getMat(materials, 'asphaltRoad', { color: 0x2b2f36, roughness: 0.88 });
  const sidewalkMat = getMat(materials, 'sidewalkTile', { color: 0xcbb89d, roughness: 0.82 });
  const neighborMat = getMat(materials, 'neighborMasonry', { color: 0xd9a77e, roughness: 0.88 });
  const foliageMat = getMat(materials, 'foliage', { color: 0x4d7c38, roughness: 0.82 });
  const steelMat = getMat(materials, 'steelFrame', { color: 0x2e4057, roughness: 0.42, metalness: 0.65 });
  const concreteMat = getMat(materials, 'concreteSlab', { color: 0xb8b2a6, roughness: 0.85 });
  const glassMat = getMat(materials, 'glassCurtain', { color: 0x7ec8e3, roughness: 0.15, metalness: 0.25, transparent: true, opacity: 0.55 });

  const lateriteMat = new THREE.MeshStandardMaterial({ color: 0xc27c4e, roughness: 0.95 });
  const roadLineMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 });
  const curbMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.78 });
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.92 });
  const bulbMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfde047, emissiveIntensity: 0.6 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.7 });

  // 1. Surrounding Sahelian Bamako ground plane
  const terrain = new THREE.Mesh(new THREE.PlaneGeometry(210, 150), lateriteMat);
  terrain.rotation.x = -Math.PI / 2;
  terrain.position.y = -0.14;
  terrain.receiveShadow = true;
  group.add(terrain);

  // 2. Exact Rectangular 51 m × 25 m (1,275 m²) Plot Surface (X: -25.5..+25.5, Z: -12.5..+12.5)
  const plotMesh = new THREE.Mesh(
    new THREE.BoxGeometry(SITE.lengthX, 0.12, SITE.widthZ),
    sidewalkMat
  );
  plotMesh.position.set(0, -0.075, 0);
  plotMesh.receiveShadow = true;
  group.add(plotMesh);

  // Front paved sidewalk apron bridging plot front (Z = +12.5) to RUE PRINCIPALE (Z = +14.2)
  const apronW = SITE.rue1.roadZMin - SITE.zMaxWest;
  const apronFront = new THREE.Mesh(
    new THREE.BoxGeometry(SITE.lengthX, 0.09, apronW),
    sidewalkMat
  );
  apronFront.position.set(0, -0.07, (SITE.zMaxWest + SITE.rue1.roadZMin) * 0.5);
  apronFront.receiveShadow = true;
  group.add(apronFront);

  // 3. Single Front Road — RUE PRINCIPALE (51 m · ONO–ESE)
  const roadLength = 140;
  const buildRoad = (rue, dirArrowLaneA, dirArrowLaneB, roadName) => {
    const roadCenterZ = (rue.roadZMin + rue.roadZMax) * 0.5;
    const roadWidth = Math.abs(rue.roadZMax - rue.roadZMin);

    // Asphalt strip
    const roadMesh = new THREE.Mesh(new THREE.BoxGeometry(roadLength, 0.1, roadWidth), asphaltMat);
    roadMesh.position.set(0, -0.09, roadCenterZ);
    roadMesh.receiveShadow = true;
    group.add(roadMesh);

    // Curbs & Outer sidewalk
    const innerEdgeZ = rue.roadZMin > 0 ? rue.roadZMin : rue.roadZMax;
    const outerEdgeZ = rue.roadZMin > 0 ? rue.roadZMax : rue.roadZMin;
    const curbInner = new THREE.Mesh(new THREE.BoxGeometry(roadLength, 0.14, 0.22), curbMat);
    curbInner.position.set(0, -0.04, innerEdgeZ);
    group.add(curbInner);

    const outerSidewalkW = Math.abs(rue.sidewalkOuterZ - outerEdgeZ);
    const outerSidewalkZ = (outerEdgeZ + rue.sidewalkOuterZ) * 0.5;
    const outerSW = new THREE.Mesh(new THREE.BoxGeometry(roadLength, 0.12, outerSidewalkW), sidewalkMat);
    outerSW.position.set(0, -0.04, outerSidewalkZ);
    outerSW.receiveShadow = true;
    group.add(outerSW);

    // Dashed centerline & solid edge lines
    for (let x = -60; x <= 60; x += 5) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.14), roadLineMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(x, -0.032, roadCenterZ);
      group.add(dash);
    }
    for (const ez of [rue.roadZMin + 0.35, rue.roadZMax - 0.35]) {
      const edgeLine = new THREE.Mesh(new THREE.PlaneGeometry(roadLength, 0.12), roadLineMat);
      edgeLine.rotation.x = -Math.PI / 2;
      edgeLine.position.set(0, -0.032, ez);
      group.add(edgeLine);
    }

    // Directional traffic arrows
    for (let x = -40; x <= 40; x += 16) {
      const arrow1 = createRoadArrowMesh(dirArrowLaneA, roadLineMat);
      arrow1.position.set(x, -0.03, roadCenterZ - roadWidth * 0.24);
      group.add(arrow1);

      const arrow2 = createRoadArrowMesh(dirArrowLaneB, roadLineMat);
      arrow2.position.set(x + 6, -0.03, roadCenterZ + roadWidth * 0.24);
      group.add(arrow2);
    }

    // Road name pavement stencil
    const roadTex = makeSignTexture(roadName, '', {
      bg: '#2b2f36',
      border: '#2b2f36',
      fg: '#f8fafc',
      width: 1024,
      height: 160,
      fontSize: 58
    });
    const roadLblMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.8 });
    for (const lx of [-20, 20]) {
      const lbl = new THREE.Mesh(new THREE.PlaneGeometry(11.5, 1.7), roadLblMat);
      lbl.rotation.x = -Math.PI / 2;
      lbl.position.set(lx, -0.028, roadCenterZ);
      group.add(lbl);
    }
  };

  buildRoad(SITE.rue1, 1, -1, 'RUE PRINCIPALE — 51 m (ONO–ESE)');

  // Pedestrian Zebra Crosswalk at Entrée Principale (X=-2..+2 on front street)
  const addCrosswalk = (cx, rue) => {
    const roadCenterZ = (rue.roadZMin + rue.roadZMax) * 0.5;
    const roadWidth = Math.abs(rue.roadZMax - rue.roadZMin) - 1.0;
    for (let dx = -1.8; dx <= 1.8; dx += 0.72) {
      const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.36, roadWidth), roadLineMat);
      stripe.rotation.x = -Math.PI / 2;
      stripe.position.set(cx + dx, -0.031, roadCenterZ);
      group.add(stripe);
    }
  };
  addCrosswalk(0, SITE.rue1);

  // Drop-off layby apron highlight in front of Entrée Principale
  const dropOffBay = new THREE.Mesh(
    new THREE.BoxGeometry(16, 0.04, 1.6),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 })
  );
  dropOffBay.position.set(-2, -0.04, 13.35);
  dropOffBay.receiveShadow = true;
  group.add(dropOffBay);

  // Ground dimension & orientation plaque on front courtyard
  const dimTex = makeSignTexture('51 m × 25 m (1 275 m²)', 'AXE ONO → ESE · BÂTI 45×19 m', {
    bg: '#1e293b',
    border: '#38bdf8',
    fg: '#f8fafc',
    subFg: '#38bdf8',
    width: 768,
    height: 192,
    fontSize: 52
  });
  const dimPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(6.8, 1.7),
    new THREE.MeshStandardMaterial({ map: dimTex, roughness: 0.55 })
  );
  dimPlaque.position.set(-13.5, -0.008, 11.1);
  dimPlaque.rotation.x = -Math.PI / 2;
  group.add(dimPlaque);

  // 4. Enclosed 3 Sides (ONO, ESE & NORD): VOISIN party walls + neighboring compounds
  const addPartyWall = (xPos, zMin, zMax, sideLabel) => {
    const len = zMax - zMin;
    const cz = (zMin + zMax) * 0.5;
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, SITE.partyWallHeight, len),
      neighborMat
    );
    wall.position.set(xPos, SITE.partyWallHeight * 0.5, cz);
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);

    // Concrete coping & pilasters every ~5m
    const coping = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.14, len + 0.1),
      concreteMat
    );
    coping.position.set(xPos, SITE.partyWallHeight + 0.07, cz);
    group.add(coping);

    for (let z = zMin; z <= zMax + 0.01; z += len / 5) {
      const pilaster = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, SITE.partyWallHeight + 0.15, 0.42),
        concreteMat
      );
      pilaster.position.set(xPos, (SITE.partyWallHeight + 0.15) * 0.5, z);
      pilaster.castShadow = true;
      group.add(pilaster);
    }

    // VOISIN sign mounted on party wall facing inside
    const tex = makeSignTexture(sideLabel, 'MUR MITOYEN 2.8m', {
      bg: '#1e293b',
      border: '#f59e0b',
      fg: '#ffffff',
      width: 512,
      height: 160,
      fontSize: 40
    });
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 1.05),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 })
    );
    sign.position.set(xPos + (xPos < 0 ? 0.22 : -0.22), 2.1, cz);
    sign.rotation.y = xPos < 0 ? Math.PI / 2 : -Math.PI / 2;
    group.add(sign);
  };

  const addRearPartyWall = (zPos, xMin, xMax, sideLabel) => {
    const len = xMax - xMin;
    const cx = (xMin + xMax) * 0.5;
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(len, SITE.partyWallHeight, 0.32),
      neighborMat
    );
    wall.position.set(cx, SITE.partyWallHeight * 0.5, zPos);
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);

    const coping = new THREE.Mesh(
      new THREE.BoxGeometry(len + 0.1, 0.14, 0.42),
      concreteMat
    );
    coping.position.set(cx, SITE.partyWallHeight + 0.07, zPos);
    group.add(coping);

    for (let x = xMin; x <= xMax + 0.01; x += len / 10) {
      const pilaster = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, SITE.partyWallHeight + 0.15, 0.46),
        concreteMat
      );
      pilaster.position.set(x, (SITE.partyWallHeight + 0.15) * 0.5, zPos);
      pilaster.castShadow = true;
      group.add(pilaster);
    }

    const tex = makeSignTexture(sideLabel, 'CLÔTURE MITOYENNE 2.8m', {
      bg: '#1e293b',
      border: '#f59e0b',
      fg: '#ffffff',
      width: 640,
      height: 160,
      fontSize: 40
    });
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 1.05),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 })
    );
    sign.position.set(cx, 2.1, zPos + 0.22);
    group.add(sign);
  };

  addPartyWall(SITE.xMin, SITE.zMinWest, SITE.zMaxWest, 'VOISIN ONO · 25 m');
  addPartyWall(SITE.xMax, SITE.zMinEast, SITE.zMaxEast, 'VOISIN ESE · 25 m');
  addRearPartyWall(SITE.zMinWest, SITE.xMin, SITE.xMax, 'VOISIN NORD · 51 m');

  // Neighboring stylized Bamako compounds outside ONO (-X), ESE (+X), and North (-Z) walls
  group.add(createNeighborCompound(-40, -27.5, -10.5, 10.5, neighborMat, concreteMat, glassMat, 'VOISIN ONO'));
  group.add(createNeighborCompound(27.5, 42, -10.5, 10.5, neighborMat, concreteMat, glassMat, 'VOISIN ESE'));
  group.add(createNeighborCompound(-22, -3, -25.5, -14.5, neighborMat, concreteMat, glassMat, 'VOISIN NORD'));
  group.add(createNeighborCompound(3, 22, -25.5, -14.5, neighborMat, concreteMat, glassMat, 'VOISIN NORD'));

  // 5. Front Perimeter Fence (Z = +12.5) + Entrance Gate & Signage
  const buildFenceSegment = (x1, x2, z1, z2, height = 1.6) => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const angle = Math.atan2(dz, dx);
    const cx = (x1 + x2) * 0.5;
    const cz = (z1 + z2) * 0.5;

    const seg = new THREE.Group();
    seg.position.set(cx, 0, cz);
    seg.rotation.y = -angle;

    const base = new THREE.Mesh(new THREE.BoxGeometry(len, 0.75, 0.22), neighborMat);
    base.position.y = 0.375;
    base.castShadow = true;
    base.receiveShadow = true;
    seg.add(base);

    const railTop = new THREE.Mesh(new THREE.BoxGeometry(len, 0.06, 0.08), darkMetalMat);
    railTop.position.y = height;
    seg.add(railTop);

    const count = Math.max(2, Math.floor(len / 0.35));
    for (let i = 0; i <= count; i++) {
      const px = -len * 0.5 + (i / count) * len;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.03, height - 0.75, 0.03), darkMetalMat);
      bar.position.set(px, 0.75 + (height - 0.75) * 0.5, 0);
      seg.add(bar);
    }
    group.add(seg);
  };

  // Front perimeter fence (RUE PRINCIPALE): closed along gym front (-25.5..-4.0), OPEN at Entrée (-4.0..+4.0) & Parking (+4.2..+22.4), closed post at +22.4..+25.5
  buildFenceSegment(-25.5, -4.0, SITE.zMaxWest, SITE.zMaxWest, 1.65);
  buildFenceSegment(22.4, 25.5, SITE.zMaxEast, SITE.zMaxEast, 1.65);

  // Grand School Entrance Gate & Sign Portal on RUE PRINCIPALE boundary (X = -4.0..+4.0, Z = 12.5)
  const gateZ = SITE.zMaxWest;
  for (const gx of [-4.0, 4.0]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.55, 3.8, 0.55), steelMat);
    pillar.position.set(gx, 1.9, gateZ);
    pillar.castShadow = true;
    group.add(pillar);
  }
  const archBeam = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.95, 0.45), steelMat);
  archBeam.position.set(0, 3.65, gateZ);
  archBeam.castShadow = true;
  group.add(archBeam);

  const portalTex = makeSignTexture('ÉCOLE POLYVALENTE R+3 — MALI', 'PARCELLE 51×25 m (1 275 m²) • ONO–ESE', {
    bg: '#0f172a',
    border: '#f59e0b',
    fg: '#ffffff',
    subFg: '#fbbf24',
    width: 1280,
    height: 220,
    fontSize: 48
  });
  const portalSignFront = new THREE.Mesh(
    new THREE.PlaneGeometry(8.0, 0.85),
    new THREE.MeshStandardMaterial({ map: portalTex, roughness: 0.4 })
  );
  portalSignFront.position.set(0, 3.65, gateZ + 0.24);
  group.add(portalSignFront);

  const portalSignBack = portalSignFront.clone();
  portalSignBack.position.set(0, 3.65, gateZ - 0.24);
  portalSignBack.rotation.y = Math.PI;
  group.add(portalSignBack);

  // 6. Streetlamps along RUE PRINCIPALE
  for (const lx of [-22, -8, 6, 20]) {
    const lamp1 = createStreetLamp(darkMetalMat, bulbMat);
    lamp1.position.set(lx, 0, SITE.rue1.roadZMin - 0.5);
    lamp1.rotation.y = Math.PI;
    group.add(lamp1);
  }

  // 7. Sahelian Courtyard & Sidewalk Trees (kept clear of 45×19 m building & 51×25 m VOISIN walls)
  const treeCoords = [
    [-19.5, 11.1, 0.72],
    [-8.0, 11.1, 0.72],
    [-22.0, 23.6, 1.0],
    [0.0, 23.6, 0.95],
    [16.0, 23.6, 1.0],
    [-29.0, 14.5, 1.02],
    [29.0, 14.5, 1.02]
  ];
  for (const [tx, tz, sc] of treeCoords) {
    const tree = createSahelTree(trunkMat, foliageMat, sc);
    tree.position.set(tx, 0, tz);
    group.add(tree);
  }

  return { group };
}
