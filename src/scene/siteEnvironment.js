import * as THREE from 'three';
import { SITE, BUILDING } from '../config/buildingSpec.js';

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

  // 2. Exact Trapezoidal 1,500 m2 Plot Surface (-27.5..+27.5, West ±12.5 to East ±14.75)
  const plotShape = new THREE.Shape();
  plotShape.moveTo(SITE.xMin, SITE.zMinWest);
  plotShape.lineTo(SITE.xMax, SITE.zMinEast);
  plotShape.lineTo(SITE.xMax, SITE.zMaxEast);
  plotShape.lineTo(SITE.xMin, SITE.zMaxWest);
  plotShape.closePath();

  const plotGeo = new THREE.ExtrudeGeometry(plotShape, { depth: 0.12, bevelEnabled: false });
  plotGeo.rotateX(Math.PI / 2);
  // After rotateX(+PI/2), shape (x, y) maps to (x, -z_extrude, y) -> wait:
  // Let's verify: rotateX(+PI/2) maps (x, y, z) -> (x, -z, y). Wait: (0, y, 0) -> (0, 0, y) and (0, 0, +depth) -> (0, -depth, 0).
  // So top surface sits at Y = 0 and extrudes down to Y = -0.12! Let's offset to Y = -0.02 so ground slab at Y=0 sits cleanly proud.
  const plotMesh = new THREE.Mesh(plotGeo, sidewalkMat);
  plotMesh.position.y = -0.015;
  plotMesh.receiveShadow = true;
  group.add(plotMesh);

  // Paved connector aprons bridging trapezoidal front/rear boundaries out to parallel sidewalks (Z=±14.75)
  const apronShapeFront = new THREE.Shape();
  apronShapeFront.moveTo(SITE.xMin, SITE.zMaxWest);
  apronShapeFront.lineTo(SITE.xMax, SITE.zMaxEast);
  apronShapeFront.lineTo(SITE.xMax, SITE.rue1.roadZMin);
  apronShapeFront.lineTo(SITE.xMin, SITE.rue1.roadZMin);
  apronShapeFront.closePath();
  const apronFrontGeo = new THREE.ExtrudeGeometry(apronShapeFront, { depth: 0.09, bevelEnabled: false });
  apronFrontGeo.rotateX(Math.PI / 2);
  const apronFront = new THREE.Mesh(apronFrontGeo, sidewalkMat);
  apronFront.position.y = -0.025;
  apronFront.receiveShadow = true;
  group.add(apronFront);

  const apronShapeRear = new THREE.Shape();
  apronShapeRear.moveTo(SITE.xMin, SITE.zMinWest);
  apronShapeRear.lineTo(SITE.xMin, SITE.rue2.roadZMax);
  apronShapeRear.lineTo(SITE.xMax, SITE.rue2.roadZMax);
  apronShapeRear.lineTo(SITE.xMax, SITE.zMinEast);
  apronShapeRear.closePath();
  const apronRearGeo = new THREE.ExtrudeGeometry(apronShapeRear, { depth: 0.09, bevelEnabled: false });
  apronRearGeo.rotateX(Math.PI / 2);
  const apronRear = new THREE.Mesh(apronRearGeo, sidewalkMat);
  apronRear.position.y = -0.025;
  apronRear.receiveShadow = true;
  group.add(apronRear);

  // 3. RUE 1 (Front / +Z) and RUE 2 (Rear / -Z)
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

    // Directional traffic arrows (matching two-road circulation)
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
      fontSize: 64
    });
    const roadLblMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.8 });
    for (const lx of [-20, 20]) {
      const lbl = new THREE.Mesh(new THREE.PlaneGeometry(11.0, 1.7), roadLblMat);
      lbl.rotation.x = -Math.PI / 2;
      if (roadCenterZ < 0) lbl.rotation.z = Math.PI;
      lbl.position.set(lx, -0.028, roadCenterZ);
      group.add(lbl);
    }
  };

  buildRoad(SITE.rue1, 1, -1, 'RUE 1 — FAÇADE PRINCIPALE');
  buildRoad(SITE.rue2, -1, 1, 'RUE 2 — ACCÈS ARRIÈRE');

  // Pedestrian Zebra Crosswalks (Entrée Principale X=-2..+2 on RUE 1, Rear Lobby X=16.5..20 on RUE 2)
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
  addCrosswalk(18.25, SITE.rue2);

  // Drop-off layby apron highlight on RUE 1 in front of Entrée Principale
  const dropOffBay = new THREE.Mesh(
    new THREE.BoxGeometry(16, 0.04, 2.0),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 })
  );
  dropOffBay.position.set(-2, -0.04, 15.7);
  dropOffBay.receiveShadow = true;
  group.add(dropOffBay);

  // 4. Short ends (X = -27.5 & X = +27.5): VOISIN party walls + neighboring buildings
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

    // VOISIN sign mounted on party wall facing inside + RUE 1
    const tex = makeSignTexture(sideLabel, 'MUR MITOYEN 2.8m', {
      bg: '#1e293b',
      border: '#f59e0b',
      fg: '#ffffff',
      width: 512,
      height: 160,
      fontSize: 44
    });
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 1.05),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 })
    );
    sign.position.set(xPos + (xPos < 0 ? 0.22 : -0.22), 2.1, cz);
    sign.rotation.y = xPos < 0 ? Math.PI / 2 : -Math.PI / 2;
    group.add(sign);
  };

  addPartyWall(SITE.xMin, SITE.zMinWest, SITE.zMaxWest, 'VOISIN OUEST');
  addPartyWall(SITE.xMax, SITE.zMinEast, SITE.zMaxEast, 'VOISIN EST');

  // Neighboring stylized Bamako compounds outside West and East walls
  group.add(createNeighborCompound(-43, -29.5, -10.5, 10.5, neighborMat, concreteMat, glassMat, 'VOISIN OUEST'));
  group.add(createNeighborCompound(29.5, 44, -12, 11.5, neighborMat, concreteMat, glassMat, 'VOISIN EST'));

  // 5. Front & Rear Perimeter Fence + Entrance Gate & Signage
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

  // Front perimeter fence (RUE 1): closed along gym front (-27.5..-4.5), OPEN at Entrée (-4.5..+4.5) and Parking (+5.5..+24.8), short post at +24.8..+27.5
  buildFenceSegment(-27.5, -4.5, SITE.halfWidthAtX(-27.5), SITE.halfWidthAtX(-4.5), 1.65);
  buildFenceSegment(24.8, 27.5, SITE.halfWidthAtX(24.8), SITE.halfWidthAtX(27.5), 1.65);

  // Rear perimeter fence (RUE 2): closed except Rear Lobby vehicle/service gate (+15.5..+21.0)
  buildFenceSegment(-27.5, 15.5, -SITE.halfWidthAtX(-27.5), -SITE.halfWidthAtX(15.5), 2.1);
  buildFenceSegment(21.0, 27.5, -SITE.halfWidthAtX(21.0), -SITE.halfWidthAtX(27.5), 2.1);

  // Grand School Entrance Gate & Sign Portal on RUE 1 boundary (X = -4.2..+4.2, Z ≈ 13.6)
  const gateZ = SITE.halfWidthAtX(0);
  for (const gx of [-4.2, 4.2]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.55, 3.8, 0.55), steelMat);
    pillar.position.set(gx, 1.9, gateZ);
    pillar.castShadow = true;
    group.add(pillar);
  }
  const archBeam = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.95, 0.45), steelMat);
  archBeam.position.set(0, 3.65, gateZ);
  archBeam.castShadow = true;
  group.add(archBeam);

  const portalTex = makeSignTexture('ÉCOLE POLYVALENTE R+3 — MALI', 'CONSTRUCTION MODULAIRE ACIER • BAMAKO', {
    bg: '#0f172a',
    border: '#f59e0b',
    fg: '#ffffff',
    subFg: '#fbbf24',
    width: 1280,
    height: 220,
    fontSize: 48
  });
  const portalSignFront = new THREE.Mesh(
    new THREE.PlaneGeometry(8.4, 0.85),
    new THREE.MeshStandardMaterial({ map: portalTex, roughness: 0.4 })
  );
  portalSignFront.position.set(0, 3.65, gateZ + 0.24);
  group.add(portalSignFront);

  const portalSignBack = portalSignFront.clone();
  portalSignBack.position.set(0, 3.65, gateZ - 0.24);
  portalSignBack.rotation.y = Math.PI;
  group.add(portalSignBack);

  // 6. Streetlamps along RUE 1 & RUE 2
  for (const lx of [-24, -10, 4, 18]) {
    const lamp1 = createStreetLamp(darkMetalMat, bulbMat);
    lamp1.position.set(lx, 0, SITE.rue1.roadZMin - 0.5);
    lamp1.rotation.y = Math.PI;
    group.add(lamp1);

    const lamp2 = createStreetLamp(darkMetalMat, bulbMat);
    lamp2.position.set(lx + 4, 0, SITE.rue2.roadZMax + 0.5);
    group.add(lamp2);
  }

  // 7. Sahelian Courtyard & Sidewalk Trees (kept clear of building envelope & VOISIN walls)
  const treeCoords = [
    [-21.0, 13.6, 0.78],
    [-12.5, 13.6, 0.78],
    [-20.0, -15.6, 0.92],
    [-6.0, -15.6, 0.90],
    [8.0, -15.6, 0.92],
    [-24.0, 25.4, 1.0],
    [14.0, 25.4, 1.0],
    [-16.0, -25.4, 1.0],
    [18.0, -25.4, 1.0],
    [-32.0, 15.6, 1.05],
    [32.0, 15.6, 1.05]
  ];
  for (const [tx, tz, sc] of treeCoords) {
    const tree = createSahelTree(trunkMat, foliageMat, sc);
    tree.position.set(tx, 0, tz);
    group.add(tree);
  }

  return { group };
}
