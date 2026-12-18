import * as THREE from 'three';
import { BUILDING, FLOOR_LEVELS, RAW_ROOMS } from '../config/buildingSpec.js';

function getMat(materials, key, fallbackOpts) {
  if (materials && materials[key]) return materials[key];
  const m = new THREE.MeshStandardMaterial(fallbackOpts);
  m.userData.prefabKey = key;
  m.userData.origOpacity = m.opacity;
  m.userData.origTransparent = m.transparent;
  return m;
}

const signTextureCache = new Map();
function getSignMaterial(label, accent = '#f59e0b', bg = '#0f172a') {
  const cacheKey = `${label}|${accent}|${bg}`;
  if (!signTextureCache.has(cacheKey)) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 160;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, canvas.width - 12, canvas.height - 12);

    ctx.fillStyle = '#f8fafc';
    const fontSize = label.length > 16 ? 34 : label.length > 10 ? 44 : 58;
    ctx.font = `700 ${fontSize}px Inter, system-ui, -apple-system, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, canvas.width / 2, canvas.height / 2);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    signTextureCache.set(cacheKey, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 }));
  }
  return signTextureCache.get(cacheKey);
}

function addPlaque(targetGroup, label, x, y, z, rotY = 0, w = 1.15, h = 0.36, accent = '#f59e0b') {
  const mat = getSignMaterial(label, accent);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.y = rotY;
  targetGroup.add(mesh);
}

/**
 * Builds a straight wall along X (`axis === 'z'`, fixed Z) or along Z (`axis === 'x'`, fixed X)
 * with clean rectangular openings for doors and windows.
 *
 * IMPORTANT COLLIDER RULE:
 * - Solid wall segments and window bays add AABB entries to `colliders` so the player cannot walk through walls/windows.
 * - Doorway openings (`op.type === 'door'`) ONLY render lintels above `op.yTop` and side frames — NO collider is pushed
 *   across the doorway span so both 2D and 3D collision solvers let the player walk smoothly through every door!
 */
function addSegmentedWall({
  fg,
  colliders,
  floor,
  axis, // 'z' means wall lies along X at fixed Z; 'x' means wall lies along Z at fixed X
  fixedCoord,
  minCoord,
  maxCoord,
  yMin,
  yMax,
  thickness,
  wallMat,
  glassMat,
  frameMat,
  openings = []
}) {
  const sorted = [...openings].sort((a, b) => a.min - b.min);
  const wallH = yMax - yMin;

  const emitBox = (c1, c2, byMin, byMax, mat, addCollider = false) => {
    const span = c2 - c1;
    const h = byMax - byMin;
    if (span <= 0.02 || h <= 0.02) return;
    const cMid = (c1 + c2) * 0.5;
    const yMid = (byMin + byMax) * 0.5;

    const geo = axis === 'z'
      ? new THREE.BoxGeometry(span, h, thickness)
      : new THREE.BoxGeometry(thickness, h, span);
    const mesh = new THREE.Mesh(geo, mat);
    if (axis === 'z') {
      mesh.position.set(cMid, yMid, fixedCoord);
    } else {
      mesh.position.set(fixedCoord, yMid, cMid);
    }
    mesh.castShadow = mat !== glassMat;
    mesh.receiveShadow = true;
    fg.add(mesh);

    if (addCollider && colliders) {
      const halfT = thickness * 0.5;
      if (axis === 'z') {
        colliders.push({
          floor,
          xMin: c1,
          xMax: c2,
          yMin: byMin,
          yMax: byMax,
          zMin: fixedCoord - halfT,
          zMax: fixedCoord + halfT
        });
      } else {
        colliders.push({
          floor,
          xMin: fixedCoord - halfT,
          xMax: fixedCoord + halfT,
          yMin: byMin,
          yMax: byMax,
          zMin: c1,
          zMax: c2
        });
      }
    }
  };

  let cursor = minCoord;
  for (const op of sorted) {
    const opMin = Math.max(minCoord, op.min);
    const opMax = Math.min(maxCoord, op.max);
    if (opMin > cursor + 0.01) {
      emitBox(cursor, opMin, yMin, yMax, wallMat, true);
    }

    if (op.type === 'window') {
      // Sill below window (solid + collider)
      if (op.yBottom > yMin + 0.02) {
        emitBox(opMin, opMax, yMin, op.yBottom, wallMat, true);
      } else {
        // Full-height window still blocks walking
        const halfT = thickness * 0.5;
        colliders.push(axis === 'z'
          ? { floor, xMin: opMin, xMax: opMax, yMin, yMax, zMin: fixedCoord - halfT, zMax: fixedCoord + halfT }
          : { floor, xMin: fixedCoord - halfT, xMax: fixedCoord + halfT, yMin, yMax, zMin: opMin, zMax: opMax });
      }
      // Header above window
      if (op.yTop < yMax - 0.02) {
        emitBox(opMin, opMax, op.yTop, yMax, wallMat, false);
      }
      // Glazing pane + slim aluminum perimeter frame
      const glassThick = 0.04;
      const gMid = (opMin + opMax) * 0.5;
      const gY = (op.yBottom + op.yTop) * 0.5;
      const gSpan = opMax - opMin;
      const gH = op.yTop - op.yBottom;
      const glassGeo = axis === 'z'
        ? new THREE.BoxGeometry(gSpan - 0.06, gH - 0.06, glassThick)
        : new THREE.BoxGeometry(glassThick, gH - 0.06, gSpan - 0.06);
      const glass = new THREE.Mesh(glassGeo, glassMat);
      glass.position.set(axis === 'z' ? gMid : fixedCoord, gY, axis === 'z' ? fixedCoord : gMid);
      fg.add(glass);

      // Mullion + frame border
      if (frameMat) {
        const mullionCount = Math.max(1, Math.floor(gSpan / 1.4));
        for (let m = 0; m <= mullionCount; m++) {
          const mc = opMin + (m / mullionCount) * gSpan;
          const mGeo = axis === 'z'
            ? new THREE.BoxGeometry(0.05, gH, thickness * 0.7)
            : new THREE.BoxGeometry(thickness * 0.7, gH, 0.05);
          const mul = new THREE.Mesh(mGeo, frameMat);
          mul.position.set(axis === 'z' ? mc : fixedCoord, gY, axis === 'z' ? fixedCoord : mc);
          fg.add(mul);
        }
      }
    } else if (op.type === 'door') {
      // Lintel above doorway (NO collider across doorway!)
      if (op.yTop < yMax - 0.02) {
        emitBox(opMin, opMax, op.yTop, yMax, wallMat, false);
      }
      // Slim door jambs visually framing the open doorway
      if (frameMat) {
        const jH = Math.min(wallH, op.yTop - yMin);
        for (const jc of [opMin + 0.03, opMax - 0.03]) {
          const jGeo = axis === 'z'
            ? new THREE.BoxGeometry(0.06, jH, thickness + 0.03)
            : new THREE.BoxGeometry(thickness + 0.03, jH, 0.06);
          const jamb = new THREE.Mesh(jGeo, frameMat);
          jamb.position.set(axis === 'z' ? jc : fixedCoord, yMin + jH * 0.5, axis === 'z' ? fixedCoord : jc);
          fg.add(jamb);
        }
        const lintelBarGeo = axis === 'z'
          ? new THREE.BoxGeometry(opMax - opMin, 0.06, thickness + 0.03)
          : new THREE.BoxGeometry(thickness + 0.03, 0.06, opMax - opMin);
        const lintelBar = new THREE.Mesh(lintelBarGeo, frameMat);
        lintelBar.position.set(
          axis === 'z' ? (opMin + opMax) * 0.5 : fixedCoord,
          op.yTop - 0.03,
          axis === 'z' ? fixedCoord : (opMin + opMax) * 0.5
        );
        fg.add(lintelBar);
      }
    } else if (op.type === 'open') {
      // Completely open bay (e.g. parking front bay); header beam only if specified
      if (op.yTop < yMax - 0.02) {
        emitBox(opMin, opMax, op.yTop, yMax, wallMat, false);
      }
    }

    cursor = Math.max(cursor, opMax);
  }

  if (cursor < maxCoord - 0.01) {
    emitBox(cursor, maxCoord, yMin, yMax, wallMat, true);
  }
}

/** Vertical aluminum brise-soleil shading fins along RUE 1 (+Z) and RUE 2 (-Z) window bays */
function addBriseSoleilBay(fg, xMin, xMax, zFace, outwardDir, yBottom, yTop, louverMat) {
  const h = yTop - yBottom;
  const yMid = (yBottom + yTop) * 0.5;
  const step = 0.45;
  for (let x = xMin + 0.25; x <= xMax - 0.2; x += step) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.04, h, 0.36), louverMat);
    fin.position.set(x, yMid, zFace + outwardDir * 0.24);
    fin.rotation.y = outwardDir > 0 ? 0.28 : -0.28;
    fin.castShadow = true;
    fg.add(fin);
  }
  // Top & bottom aluminum tie rails
  for (const ry of [yBottom + 0.04, yTop - 0.04]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(xMax - xMin, 0.05, 0.38), louverMat);
    rail.position.set((xMin + xMax) * 0.5, ry, zFace + outwardDir * 0.24);
    fg.add(rail);
  }
}

export function buildPrefabEnvelope(materials = {}) {
  const group = new THREE.Group();
  group.name = 'PrefabEnvelope';

  const extWallMat = getMat(materials, 'sandwichWallExt', { color: 0xe8edf2, roughness: 0.55, metalness: 0.18 });
  const intWallMat = getMat(materials, 'sandwichWallInt', { color: 0xf4f1ea, roughness: 0.7 });
  const louverMat = getMat(materials, 'briseSoleil', { color: 0xd97706, roughness: 0.35, metalness: 0.72 });
  const glassMat = getMat(materials, 'glassCurtain', { color: 0x7ec8e3, roughness: 0.12, metalness: 0.25, transparent: true, opacity: 0.46 });
  const frameMat = getMat(materials, 'steelFrame', { color: 0x2a3b4c, roughness: 0.42, metalness: 0.72 });

  const floorGroups = {
    REZ: new THREE.Group(),
    R1: new THREE.Group(),
    R2: new THREE.Group(),
    R3: new THREE.Group(),
    ROOF: new THREE.Group()
  };
  for (const [k, fg] of Object.entries(floorGroups)) {
    fg.name = `Envelope_${k}`;
    group.add(fg);
  }

  const colliders = [];
  const extT = BUILDING.extWallThickness;
  const intT = BUILDING.wallThickness;

  const makeClassroomWindowOps = (bayXMin, bayXMax, yMin) => [
    { type: 'window', min: bayXMin + 1.0, max: bayXMin + 4.4, yBottom: yMin + 1.0, yTop: yMin + 2.55 },
    { type: 'window', min: bayXMax - 4.4, max: bayXMax - 1.0, yBottom: yMin + 1.0, yTop: yMin + 2.55 }
  ];

  // ================= 1. EXTERIOR FRONT FACADE (Z = +10.0, RUE 1) =================
  // --- REZ ---
  // Bays 1-2 (Gym lower half): solid sandwich panel + secondary fire door at X=-15
  addSegmentedWall({
    fg: floorGroups.REZ, colliders, floor: 'REZ', axis: 'z', fixedCoord: 10.0,
    minCoord: -25, maxCoord: -5, yMin: 0, yMax: 3.6, thickness: extT,
    wallMat: extWallMat, glassMat, frameMat,
    openings: [{ type: 'door', min: -16.1, max: -13.9, yBottom: 0, yTop: 2.5 }]
  });
  // Bay 3 (Entrée Principale): glazed wings + 3.6m wide open entrance portal
  addSegmentedWall({
    fg: floorGroups.REZ, colliders, floor: 'REZ', axis: 'z', fixedCoord: 10.0,
    minCoord: -5, maxCoord: 5, yMin: 0, yMax: 3.6, thickness: extT,
    wallMat: extWallMat, glassMat, frameMat,
    openings: [
      { type: 'window', min: -4.4, max: -2.0, yBottom: 0.3, yTop: 2.8 },
      { type: 'door', min: -1.8, max: 1.8, yBottom: 0, yTop: 2.85 },
      { type: 'window', min: 2.0, max: 4.4, yBottom: 0.3, yTop: 2.8 }
    ]
  });
  addPlaque(floorGroups.REZ, 'ENTRÉE PRINCIPALE', 0, 3.15, 10.12, 0, 3.2, 0.48, '#f59e0b');
  addPlaque(floorGroups.REZ, 'PARKING COUVERT', 15, 3.18, 10.12, 0, 3.4, 0.46, '#38bdf8');
  addPlaque(floorGroups.REZ, 'SALLE DE SPORT', -15, 3.15, 10.12, 0, 3.4, 0.48, '#22c55e');

  // Bays 4-5 Front (X=+5..+25, Z=+10): OPEN covered parking bays (only top fascia beam 3.2..3.6)
  addSegmentedWall({
    fg: floorGroups.REZ, colliders, floor: 'REZ', axis: 'z', fixedCoord: 10.0,
    minCoord: 5, maxCoord: 25, yMin: 0, yMax: 3.6, thickness: extT,
    wallMat: extWallMat, glassMat, frameMat,
    openings: [{ type: 'open', min: 5.2, max: 24.8, yBottom: 0, yTop: 3.15 }]
  });

  // --- R1 Front (Z = +10.0) ---
  // Bays 1-2 (Gym upper clerestory windows + brise-soleil)
  addSegmentedWall({
    fg: floorGroups.R1, colliders, floor: 'R1', axis: 'z', fixedCoord: 10.0,
    minCoord: -25, maxCoord: -5, yMin: 3.6, yMax: 7.2, thickness: extT,
    wallMat: extWallMat, glassMat, frameMat,
    openings: [
      { type: 'window', min: -23.5, max: -16.5, yBottom: 4.7, yTop: 6.5 },
      { type: 'window', min: -13.5, max: -6.5, yBottom: 4.7, yTop: 6.5 }
    ]
  });
  addBriseSoleilBay(floorGroups.R1, -23.5, -16.5, 10.0, 1, 4.7, 6.5, louverMat);
  addBriseSoleilBay(floorGroups.R1, -13.5, -6.5, 10.0, 1, 4.7, 6.5, louverMat);

  // Bays 3-5 Front R1: S3 (-5..5), S2 (5..15), Salle 1 (15..25)
  const r1FrontLabels = [[-5, 5, 'S3'], [5, 15, 'S2'], [15, 25, 'SALLE 1']];
  for (const [bx1, bx2, lbl] of r1FrontLabels) {
    const ops = makeClassroomWindowOps(bx1, bx2, 3.6);
    addSegmentedWall({
      fg: floorGroups.R1, colliders, floor: 'R1', axis: 'z', fixedCoord: 10.0,
      minCoord: bx1, maxCoord: bx2, yMin: 3.6, yMax: 7.2, thickness: extT,
      wallMat: extWallMat, glassMat, frameMat, openings: ops
    });
    for (const op of ops) addBriseSoleilBay(floorGroups.R1, op.min, op.max, 10.0, 1, op.yBottom, op.yTop, louverMat);
    addPlaque(floorGroups.R1, lbl, (bx1 + bx2) * 0.5, 4.12, 10.12, 0, 1.5, 0.42);
  }

  // --- R2 & R3 Front (Z = +10.0): S4..S8 and S9..S13 ---
  const upperFront = [
    ['R2', 7.2, 10.8, ['S4', 'S5', 'S6', 'S7', 'S8']],
    ['R3', 10.8, 14.4, ['S9', 'S10', 'S11', 'S12', 'S13']]
  ];
  for (const [flId, yMin, yMax, labels] of upperFront) {
    const fg = floorGroups[flId];
    labels.forEach((lbl, idx) => {
      const bx1 = -25 + idx * 10;
      const bx2 = bx1 + 10;
      const ops = makeClassroomWindowOps(bx1, bx2, yMin);
      addSegmentedWall({
        fg, colliders, floor: flId, axis: 'z', fixedCoord: 10.0,
        minCoord: bx1, maxCoord: bx2, yMin, yMax, thickness: extT,
        wallMat: extWallMat, glassMat, frameMat, openings: ops
      });
      for (const op of ops) addBriseSoleilBay(fg, op.min, op.max, 10.0, 1, op.yBottom, op.yTop, louverMat);
      addPlaque(fg, lbl, (bx1 + bx2) * 0.5, yMin + 0.52, 10.12, 0, 1.4, 0.4);
    });
  }

  // ================= 2. EXTERIOR REAR FACADE (Z = -10.0, RUE 2) =================
  // REZ Rear
  addSegmentedWall({
    fg: floorGroups.REZ, colliders, floor: 'REZ', axis: 'z', fixedCoord: -10.0,
    minCoord: -25, maxCoord: 25, yMin: 0, yMax: 3.6, thickness: extT,
    wallMat: extWallMat, glassMat, frameMat,
    openings: [
      { type: 'window', min: -4.0, max: -0.5, yBottom: 1.0, yTop: 2.55 },
      { type: 'window', min: 0.5, max: 4.0, yBottom: 1.0, yTop: 2.55 },
      { type: 'window', min: 5.5, max: 8.0, yBottom: 0.4, yTop: 3.1 }, // Stair A curtain
      { type: 'window', min: 9.5, max: 14.0, yBottom: 1.7, yTop: 2.6 }, // Toilettes high window
      { type: 'door', min: 16.95, max: 19.55, yBottom: 0, yTop: 2.6 }, // Rear Access Lobby open door!
      { type: 'window', min: 22.0, max: 24.5, yBottom: 0.4, yTop: 3.1 } // Stair B curtain
    ]
  });
  addPlaque(floorGroups.REZ, 'COUR NORD / SECOURS', 18.25, 3.05, -10.12, Math.PI, 2.5, 0.44);

  // R1 Rear
  addSegmentedWall({
    fg: floorGroups.R1, colliders, floor: 'R1', axis: 'z', fixedCoord: -10.0,
    minCoord: -25, maxCoord: 25, yMin: 3.6, yMax: 7.2, thickness: extT,
    wallMat: extWallMat, glassMat, frameMat,
    openings: [
      { type: 'window', min: -23.5, max: -16.5, yBottom: 4.7, yTop: 6.5 },
      { type: 'window', min: -13.5, max: -6.5, yBottom: 4.7, yTop: 6.5 },
      { type: 'window', min: -4.2, max: 0.8, yBottom: 4.6, yTop: 6.15 }, // Profs R1
      { type: 'window', min: 2.0, max: 4.5, yBottom: 5.3, yTop: 6.2 }, // WC R1
      { type: 'window', min: 5.5, max: 8.0, yBottom: 4.0, yTop: 6.8 }, // Stair A
      { type: 'window', min: 9.3, max: 14.2, yBottom: 4.6, yTop: 6.15 }, // S14
      { type: 'window', min: 15.8, max: 20.7, yBottom: 4.6, yTop: 6.15 }, // S15
      { type: 'window', min: 22.0, max: 24.5, yBottom: 4.0, yTop: 6.8 } // Stair B
    ]
  });
  addBriseSoleilBay(floorGroups.R1, 9.3, 14.2, -10.0, -1, 4.6, 6.15, louverMat);
  addBriseSoleilBay(floorGroups.R1, 15.8, 20.7, -10.0, -1, 4.6, 6.15, louverMat);

  // R2 & R3 Rear
  for (const [flId, yMin, yMax] of [['R2', 7.2, 10.8], ['R3', 10.8, 14.4]]) {
    const fg = floorGroups[flId];
    const rearOps = [
      { type: 'window', min: -24.4, max: -22.1, yBottom: yMin + 0.8, yTop: yMin + 2.5 },
      { type: 'window', min: -20.8, max: -15.8, yBottom: yMin + 1.0, yTop: yMin + 2.55 },
      { type: 'window', min: -14.0, max: -6.0, yBottom: yMin + 1.0, yTop: yMin + 2.55 },
      { type: 'window', min: -4.2, max: 0.8, yBottom: yMin + 1.0, yTop: yMin + 2.55 },
      { type: 'window', min: 2.0, max: 4.5, yBottom: yMin + 1.7, yTop: yMin + 2.6 },
      { type: 'window', min: 5.5, max: 8.0, yBottom: yMin + 0.4, yTop: yMin + 3.1 },
      { type: 'window', min: 9.3, max: 14.2, yBottom: yMin + 1.0, yTop: yMin + 2.55 },
      { type: 'window', min: 15.8, max: 20.7, yBottom: yMin + 1.0, yTop: yMin + 2.55 },
      { type: 'window', min: 22.0, max: 24.5, yBottom: yMin + 0.4, yTop: yMin + 3.1 }
    ];
    addSegmentedWall({
      fg, colliders, floor: flId, axis: 'z', fixedCoord: -10.0,
      minCoord: -25, maxCoord: 25, yMin, yMax, thickness: extT,
      wallMat: extWallMat, glassMat, frameMat, openings: rearOps
    });
    for (const bx of [[-20.8, -15.8], [-14.0, -6.0], [9.3, 14.2], [15.8, 20.7]]) {
      addBriseSoleilBay(fg, bx[0], bx[1], -10.0, -1, yMin + 1.0, yMin + 2.55, louverMat);
    }
  }

  // ================= 3. END FACADES (X = -25.0 WEST & X = +25.0 EAST) =================
  for (const fl of FLOOR_LEVELS) {
    const fg = floorGroups[fl.id];
    const isGymLvl = fl.index <= 1;

    // West End (X = -25.0)
    const westOps = [];
    if (fl.index === 1) {
      westOps.push({ type: 'window', min: -7.0, max: 7.0, yBottom: 4.7, yTop: 6.5 }); // Gym West Clerestory
    } else if (fl.index >= 2) {
      westOps.push({ type: 'door', min: -7.0, max: -5.0, yBottom: fl.yMin, yTop: fl.yMin + 2.4 }); // Escape stair exit
      westOps.push({ type: 'window', min: -1.6, max: 1.6, yBottom: fl.yMin + 0.5, yTop: fl.yMin + 2.8 }); // End of alley glass
    }
    addSegmentedWall({
      fg, colliders, floor: fl.id, axis: 'x', fixedCoord: -25.0,
      minCoord: -10, maxCoord: 10, yMin: fl.yMin, yMax: fl.yMax, thickness: extT,
      wallMat: extWallMat, glassMat, frameMat, openings: westOps
    });

    // East End (X = +25.0)
    const eastOps = [{ type: 'window', min: -1.6, max: 1.6, yBottom: fl.yMin + 0.5, yTop: fl.yMin + 2.8 }];
    if (fl.index === 0) {
      // Open East side of Parking Bays (Z = +2..+10) for air/light
      eastOps.push({ type: 'open', min: 2.2, max: 9.8, yBottom: 0, yTop: 3.15 });
    }
    addSegmentedWall({
      fg, colliders, floor: fl.id, axis: 'x', fixedCoord: 25.0,
      minCoord: -10, maxCoord: 10, yMin: fl.yMin, yMax: fl.yMax, thickness: extT,
      wallMat: extWallMat, glassMat, frameMat, openings: eastOps
    });

    if (isGymLvl) {
      // No interior corridor walls across gym at REZ/R1
    }
  }

  // ================= 4. INTERIOR CORRIDOR WALLS (Z = +2.0 & Z = -2.0) WITH OPEN DOORWAYS =================
  // Helper to get door openings along a Z-line for a given floor & wing from ROOMS
  const getAlleyOpenings = (floorId, zCoord) => {
    const ops = [];
    for (const r of RAW_ROOMS) {
      if (r.floor !== floorId) continue;
      for (const d of r.doors) {
        if (d.axis === 'z' && Math.abs(d.coord - zCoord) < 0.05) {
          ops.push({ type: 'door', min: d.min, max: d.max, yBottom: r.yMin, yTop: r.yMin + d.height, label: d.label });
        }
      }
    }
    return ops;
  };

  for (const fl of FLOOR_LEVELS) {
    const fg = floorGroups[fl.id];
    const startX = fl.index <= 1 ? -5.0 : -25.0;

    // South Corridor Wall (Z = +2.0)
    const frontOps = getAlleyOpenings(fl.id, 2.0);
    if (fl.id === 'REZ') {
      // Add glass viewing window beside Admin desk on Z=+2.0
      frontOps.push({ type: 'window', min: 2.1, max: 4.5, yBottom: 1.0, yTop: 2.45 });
    }
    addSegmentedWall({
      fg, colliders, floor: fl.id, axis: 'z', fixedCoord: 2.0,
      minCoord: startX, maxCoord: 25, yMin: fl.yMin, yMax: fl.yMax, thickness: intT,
      wallMat: intWallMat, glassMat, frameMat, openings: frontOps
    });
    for (const op of frontOps) {
      if (op.type === 'door' && op.label) {
        addPlaque(fg, op.label, (op.min + op.max) * 0.5, fl.yMin + 2.68, 2.0 - intT * 0.5 - 0.02, Math.PI);
      }
    }

    // North Corridor Wall (Z = -2.0)
    const rearOps = getAlleyOpenings(fl.id, -2.0);
    addSegmentedWall({
      fg, colliders, floor: fl.id, axis: 'z', fixedCoord: -2.0,
      minCoord: startX, maxCoord: 25, yMin: fl.yMin, yMax: fl.yMax, thickness: intT,
      wallMat: intWallMat, glassMat, frameMat, openings: rearOps
    });
    for (const op of rearOps) {
      if (op.type === 'door' && op.label) {
        addPlaque(fg, op.label, (op.min + op.max) * 0.5, fl.yMin + 2.68, -2.0 + intT * 0.5 + 0.02, 0);
      }
    }
  }

  // ================= 5. CROSS-WALL AT X = -5.0 (GYM SEPARATION) =================
  // REZ (X=-5): Solid at wings, WIDE OPEN 3.0m double entrance at Z=-1.5..+1.5
  addSegmentedWall({
    fg: floorGroups.REZ, colliders, floor: 'REZ', axis: 'x', fixedCoord: -5.0,
    minCoord: -10, maxCoord: 10, yMin: 0, yMax: 3.6, thickness: intT,
    wallMat: intWallMat, glassMat, frameMat,
    openings: [{ type: 'door', min: -1.5, max: 1.5, yBottom: 0, yTop: 2.8 }]
  });
  addPlaque(floorGroups.REZ, 'SALLE DE SPORT', -5.0 + intT * 0.5 + 0.02, 3.05, 0, Math.PI / 2, 1.8, 0.42, '#22c55e');

  // R1 (X=-5): Solid at wings, WIDE OPEN 2.8m balcony entrance at Z=-1.4..+1.4
  addSegmentedWall({
    fg: floorGroups.R1, colliders, floor: 'R1', axis: 'x', fixedCoord: -5.0,
    minCoord: -10, maxCoord: 10, yMin: 3.6, yMax: 7.2, thickness: intT,
    wallMat: intWallMat, glassMat, frameMat,
    openings: [
      { type: 'window', min: -8.0, max: -2.4, yBottom: 4.5, yTop: 6.2 },
      { type: 'door', min: -1.4, max: 1.4, yBottom: 3.6, yTop: 6.2 },
      { type: 'window', min: 2.4, max: 8.0, yBottom: 4.5, yTop: 6.2 }
    ]
  });
  addPlaque(floorGroups.R1, 'BALCON GYMNASE', -5.0 + intT * 0.5 + 0.02, 6.48, 0, Math.PI / 2, 1.8, 0.4, '#22c55e');

  // R1 Gym Balcony Guardrail Colliders (X=-7, Z=-4..+4; Z=±4, X=-7..-5)
  colliders.push(
    { floor: 'R1', xMin: -7.08, xMax: -6.92, yMin: 3.6, yMax: 4.8, zMin: -4.0, zMax: 4.0 },
    { floor: 'R1', xMin: -7.0, xMax: -5.0, yMin: 3.6, yMax: 4.8, zMin: -4.08, zMax: -3.92 },
    { floor: 'R1', xMin: -7.0, xMax: -5.0, yMin: 3.6, yMax: 4.8, zMin: 3.92, zMax: 4.08 }
  );

  // ================= 6. ROOM-TO-ROOM PARTITION WALLS (PARALLEL TO Z) =================
  const addPartition = (floorId, yMin, yMax, xPos, zMin, zMax, openings = []) => {
    addSegmentedWall({
      fg: floorGroups[floorId],
      colliders,
      floor: floorId,
      axis: 'x',
      fixedCoord: xPos,
      minCoord: zMin,
      maxCoord: zMax,
      yMin,
      yMax,
      thickness: intT,
      wallMat: intWallMat,
      glassMat,
      frameMat,
      openings
    });
  };

  // REZ Partitions
  addPartition('REZ', 0, 3.6, 5.0, 2, 10); // Entree/Admin vs Parking
  addPartition('REZ', 0, 3.6, 5.0, -10, -2); // Biblio vs Stair A
  addPartition('REZ', 0, 3.6, 8.5, -10, -2); // Stair A vs WC RDC
  addPartition('REZ', 0, 3.6, 15.0, -10, -2); // WC RDC vs Rear Lobby
  addPartition('REZ', 0, 3.6, 21.5, -10, -2); // Rear Lobby vs Stair B

  // R1 Partitions
  for (const px of [5.0, 15.0]) addPartition('R1', 3.6, 7.2, px, 2, 10);
  for (const px of [1.5, 5.0, 8.5, 15.0, 21.5]) addPartition('R1', 3.6, 7.2, px, -10, -2);

  // R2 & R3 Partitions (Central Alley Z=-2..+2 stays 100% open!)
  for (const [flId, yMin, yMax] of [['R2', 7.2, 10.8], ['R3', 10.8, 14.4]]) {
    for (const px of [-15.0, -5.0, 5.0, 15.0]) addPartition(flId, yMin, yMax, px, 2, 10);
    for (const px of [-21.5, -15.0, -5.0, 1.5, 5.0, 8.5, 15.0, 21.5]) addPartition(flId, yMin, yMax, px, -10, -2);
  }

  return { group, floorGroups, colliders };
}
