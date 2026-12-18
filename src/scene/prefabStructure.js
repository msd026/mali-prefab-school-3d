import * as THREE from 'three';
import { BUILDING, FLOOR_LEVELS, RAW_BUILDING } from '../config/buildingSpec.js';

function getMat(materials, key, fallbackOpts) {
  if (materials && materials[key]) return materials[key];
  const m = new THREE.MeshStandardMaterial(fallbackOpts);
  m.userData.prefabKey = key;
  m.userData.origOpacity = m.opacity;
  m.userData.origTransparent = m.transparent;
  return m;
}

/** Build an H-beam steel column with flange/web profile, baseplate, and top splice plate */
function createHColumn(height, mat, size = 0.28, withBaseplate = false) {
  const g = new THREE.Group();
  const flangeT = 0.024;
  const webT = 0.018;

  const web = new THREE.Mesh(new THREE.BoxGeometry(webT, height, size - flangeT * 2), mat);
  web.position.y = height * 0.5;
  web.castShadow = true;
  web.receiveShadow = true;
  g.add(web);

  for (const sz of [-1, 1]) {
    const flange = new THREE.Mesh(new THREE.BoxGeometry(size, height, flangeT), mat);
    flange.position.set(0, height * 0.5, sz * (size * 0.5 - flangeT * 0.5));
    flange.castShadow = true;
    flange.receiveShadow = true;
    g.add(flange);
  }

  if (withBaseplate) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(size + 0.18, 0.04, size + 0.18), mat);
    base.position.y = 0.02;
    base.receiveShadow = true;
    g.add(base);

    // 4 anchor bolt caps
    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.06, 6), mat);
        bolt.position.set(bx * (size * 0.45 + 0.04), 0.05, bz * (size * 0.45 + 0.04));
        g.add(bolt);
      }
    }
  }

  // Bolted top splice plate
  const cap = new THREE.Mesh(new THREE.BoxGeometry(size + 0.06, 0.028, size + 0.06), mat);
  cap.position.y = height - 0.014;
  g.add(cap);

  return g;
}

/** Build a horizontal steel beam between (x1, z1) and (x2, z2) at given center Y */
function createBeam(x1, z1, x2, z2, yCenter, mat, width = 0.22, depth = 0.28) {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  const beam = new THREE.Mesh(new THREE.BoxGeometry(len, depth, width), mat);
  beam.position.set((x1 + x2) * 0.5, yCenter, (z1 + z2) * 0.5);
  beam.rotation.y = -Math.atan2(dz, dx);
  beam.castShadow = true;
  beam.receiveShadow = true;
  return beam;
}

/** Build a 20m-span 1.0m-deep Steel Warren Transfer Truss from x1 to x2 at given z */
function createWarrenTruss(x1, x2, z, yMin, yMax, mat) {
  const g = new THREE.Group();
  const span = x2 - x1;
  const height = yMax - yMin;
  const chordH = 0.18;
  const chordW = 0.28;
  const midX = (x1 + x2) * 0.5;

  // Bottom and top chords
  const botChord = new THREE.Mesh(new THREE.BoxGeometry(span, chordH, chordW), mat);
  botChord.position.set(midX, yMin + chordH * 0.5, z);
  botChord.castShadow = true;
  g.add(botChord);

  const topChord = new THREE.Mesh(new THREE.BoxGeometry(span, chordH, chordW), mat);
  topChord.position.set(midX, yMax - chordH * 0.5, z);
  topChord.castShadow = true;
  g.add(topChord);

  // 8 Warren panels (2.5m per panel across 20m span)
  const panels = 8;
  const dx = span / panels;
  const yBot = yMin + chordH * 0.5;
  const yTop = yMax - chordH * 0.5;
  const dy = yTop - yBot;

  for (let i = 0; i <= panels; i++) {
    const px = x1 + i * dx;
    // Vertical stiffener posts at ends and center column transfer line (X=-15)
    if (i === 0 || i === panels || i === panels / 2 || i % 2 === 0) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, dy, 0.2), mat);
      post.position.set(px, (yBot + yTop) * 0.5, z);
      post.castShadow = true;
      g.add(post);
    }

    // Gusset plate at node
    const gusset = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, chordW + 0.04), mat);
    gusset.position.set(px, i % 2 === 0 ? yBot : yTop, z);
    g.add(gusset);

    if (i < panels) {
      const xStart = px;
      const xEnd = px + dx;
      const startY = i % 2 === 0 ? yBot : yTop;
      const endY = i % 2 === 0 ? yTop : yBot;
      const diagLen = Math.hypot(dx, endY - startY);
      const diag = new THREE.Mesh(new THREE.BoxGeometry(diagLen, 0.13, 0.16), mat);
      diag.position.set((xStart + xEnd) * 0.5, (startY + endY) * 0.5, z);
      diag.rotation.z = Math.atan2(endY - startY, dx);
      diag.castShadow = true;
      g.add(diag);
    }
  }

  return g;
}

/** Add a floor slab rectangle (corrugated deck underside + concrete topping) */
function addCompositeDeckRect(targetGroup, xMin, xMax, zMin, zMax, topY, deckMat, slabMat, floorFinishMat = null) {
  const w = xMax - xMin;
  const d = zMax - zMin;
  const cx = (xMin + xMax) * 0.5;
  const cz = (zMin + zMax) * 0.5;
  if (w <= 0.05 || d <= 0.05) return;

  // Corrugated galvanized steel deck soffit (visible from floor below & in X-Ray)
  const deck = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), deckMat);
  deck.position.set(cx, topY - 0.135, cz);
  deck.receiveShadow = true;
  targetGroup.add(deck);

  // Structural concrete topping
  const slab = new THREE.Mesh(new THREE.BoxGeometry(w, 0.11, d), slabMat);
  slab.position.set(cx, topY - 0.055, cz);
  slab.receiveShadow = true;
  slab.castShadow = true;
  targetGroup.add(slab);

  if (floorFinishMat) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(w, 0.012, d), floorFinishMat);
    fin.position.set(cx, topY + 0.006, cz);
    fin.receiveShadow = true;
    targetGroup.add(fin);
  }
}

/** Build a switchback steel staircase inside a 3.5m x 8.0m bay (Z = -10..-2) */
function buildSwitchbackStair(targetGroup, stairId, floorFrom, floorTo, xMin, xMax, floorY, steelMat, deckMat) {
  const stairZones = [];
  const xMid = (xMin + xMax) * 0.5;
  const flightW = (xMax - xMin) * 0.45;
  const xEast = xMax - flightW * 0.5 - 0.1;
  const xWest = xMin + flightW * 0.5 + 0.1;

  const zLobbyEdge = -3.2;
  const zMidEdge = -8.0;
  const zBackWall = -9.85;
  const midY = floorY + 1.8;
  const topY = floorY + 3.6;

  // Helper to build a single flight of steel treads + stringers + handrails
  const buildFlight = (xCenter, zStart, zEnd, yStart, yEnd) => {
    const steps = 11;
    const dz = (zEnd - zStart) / steps;
    const dy = (yEnd - yStart) / steps;
    const run = Math.abs(zEnd - zStart);
    const rise = yEnd - yStart;
    const slopeLen = Math.hypot(run, rise);
    const angle = Math.atan2(rise, run);
    const zSign = zEnd > zStart ? 1 : -1;

    // 2 steel channel stringers
    for (const sx of [-flightW * 0.48, flightW * 0.48]) {
      const stringer = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, slopeLen), steelMat);
      stringer.position.set(xCenter + sx, (yStart + yEnd) * 0.5 - 0.04, (zStart + zEnd) * 0.5);
      stringer.rotation.x = zSign > 0 ? -angle : angle;
      stringer.castShadow = true;
      targetGroup.add(stringer);

      // Tubular handrail
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, slopeLen), steelMat);
      rail.position.set(xCenter + sx, (yStart + yEnd) * 0.5 + 0.92, (zStart + zEnd) * 0.5);
      rail.rotation.x = zSign > 0 ? -angle : angle;
      targetGroup.add(rail);

      for (const postFrac of [0.15, 0.5, 0.85]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.95, 0.04), steelMat);
        post.position.set(
          xCenter + sx,
          yStart + rise * postFrac + 0.47,
          zStart + (zEnd - zStart) * postFrac
        );
        targetGroup.add(post);
      }
    }

    // Steel treads
    for (let i = 0; i < steps; i++) {
      const tread = new THREE.Mesh(
        new THREE.BoxGeometry(flightW - 0.06, 0.05, Math.abs(dz) * 1.02),
        deckMat
      );
      tread.position.set(
        xCenter,
        yStart + (i + 0.5) * dy,
        zStart + (i + 0.5) * dz
      );
      tread.castShadow = true;
      tread.receiveShadow = true;
      targetGroup.add(tread);
    }
  };

  // Flight 1 (East side): Z = -3.2 -> -8.0, Y = floorY -> midY
  buildFlight(xEast, zLobbyEdge, zMidEdge, floorY, midY);
  stairZones.push({
    id: `${stairId}-f1`,
    floorFrom,
    floorTo,
    xMin: xMid,
    xMax: xMax - 0.05,
    zMin: zMidEdge,
    zMax: zLobbyEdge,
    yStart: floorY,
    yEnd: midY,
    axis: 'z',
    dir: -1
  });

  // Mid-landing: X = xMin..xMax, Z = -9.85..-8.0, Y = midY
  const midLanding = new THREE.Mesh(
    new THREE.BoxGeometry(xMax - xMin - 0.1, 0.14, Math.abs(zMidEdge - zBackWall)),
    deckMat
  );
  midLanding.position.set(xMid, midY - 0.07, (zMidEdge + zBackWall) * 0.5);
  midLanding.receiveShadow = true;
  targetGroup.add(midLanding);
  stairZones.push({
    id: `${stairId}-mid`,
    floorFrom,
    floorTo,
    xMin: xMin + 0.05,
    xMax: xMax - 0.05,
    zMin: zBackWall,
    zMax: zMidEdge,
    yStart: midY,
    yEnd: midY,
    axis: 'z',
    dir: 0
  });

  // Flight 2 (West side): Z = -8.0 -> -3.2, Y = midY -> topY
  buildFlight(xWest, zMidEdge, zLobbyEdge, midY, topY);
  stairZones.push({
    id: `${stairId}-f2`,
    floorFrom,
    floorTo,
    xMin: xMin + 0.05,
    xMax: xMid,
    zMin: zMidEdge,
    zMax: zLobbyEdge,
    yStart: midY,
    yEnd: topY,
    axis: 'z',
    dir: 1
  });

  // Center guardrail dividing flights
  const centerRail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.9, 1.8), steelMat);
  centerRail.position.set(xMid, midY + 0.45, -8.9);
  targetGroup.add(centerRail);

  return stairZones;
}

export function buildPrefabStructure(materials = {}) {
  const group = new THREE.Group();
  group.name = 'PrefabStructure';

  const steelMat = getMat(materials, 'steelFrame', { color: 0x2a3b4c, roughness: 0.42, metalness: 0.72 });
  const trussMat = getMat(materials, 'transferTruss', { color: 0xb91c1c, roughness: 0.38, metalness: 0.65 });
  const deckMat = getMat(materials, 'corrugatedDeck', { color: 0x8b95a5, roughness: 0.48, metalness: 0.75 });
  const slabMat = getMat(materials, 'concreteSlab', { color: 0xbcb6aa, roughness: 0.88 });
  const terrazzoMat = getMat(materials, 'terrazzoAlley', { color: 0xe6dfd3, roughness: 0.55 });
  const parkingMat = getMat(materials, 'parkingConcrete', { color: 0x737982, roughness: 0.85 });
  const roofMat = getMat(materials, 'sandwichRoof', { color: 0xdbe2ea, roughness: 0.52, metalness: 0.28 });
  const solarMat = getMat(materials, 'solarPV', { color: 0x172554, roughness: 0.22, metalness: 0.75 });
  const glassMat = getMat(materials, 'glassCurtain', { color: 0x7ec8e3, roughness: 0.15, metalness: 0.25, transparent: true, opacity: 0.5 });

  const floorGroups = {
    REZ: new THREE.Group(),
    R1: new THREE.Group(),
    R2: new THREE.Group(),
    R3: new THREE.Group(),
    ROOF: new THREE.Group()
  };
  for (const [k, fg] of Object.entries(floorGroups)) {
    fg.name = `Structure_${k}`;
    group.add(fg);
  }

  const stairs = [];

  // ================= 1. GROUND SLABS (REZ) =================
  // Salle de sport base slab (-25..-5, -10..+10)
  const gymBase = new THREE.Mesh(new THREE.BoxGeometry(20, 0.24, 20), slabMat);
  gymBase.position.set(-15, -0.12, 0);
  gymBase.receiveShadow = true;
  floorGroups.REZ.add(gymBase);

  // Entree + Admin (-5..+5, +2..+10)
  const entreeSlab = new THREE.Mesh(new THREE.BoxGeometry(10, 0.24, 8), slabMat);
  entreeSlab.position.set(0, -0.12, 6);
  entreeSlab.receiveShadow = true;
  floorGroups.REZ.add(entreeSlab);
  const entreeFinish = new THREE.Mesh(new THREE.BoxGeometry(10, 0.012, 8), terrazzoMat);
  entreeFinish.position.set(0, 0.006, 6);
  entreeFinish.receiveShadow = true;
  floorGroups.REZ.add(entreeFinish);

  // Parking slab (+5..+25, +2..+10)
  const parkingSlab = new THREE.Mesh(new THREE.BoxGeometry(20, 0.24, 8), parkingMat);
  parkingSlab.position.set(15, -0.12, 6);
  parkingSlab.receiveShadow = true;
  floorGroups.REZ.add(parkingSlab);

  // REZ Central Alley (-5..+25, -2..+2)
  const rezAlleySlab = new THREE.Mesh(new THREE.BoxGeometry(30, 0.24, 4), slabMat);
  rezAlleySlab.position.set(10, -0.12, 0);
  rezAlleySlab.receiveShadow = true;
  floorGroups.REZ.add(rezAlleySlab);
  const rezAlleyTop = new THREE.Mesh(new THREE.BoxGeometry(30, 0.012, 4), terrazzoMat);
  rezAlleyTop.position.set(10, 0.006, 0);
  rezAlleyTop.receiveShadow = true;
  floorGroups.REZ.add(rezAlleyTop);

  // REZ Rear Wing (-5..+25, -10..-2)
  const rezRearSlab = new THREE.Mesh(new THREE.BoxGeometry(30, 0.24, 8), slabMat);
  rezRearSlab.position.set(10, -0.12, -6);
  rezRearSlab.receiveShadow = true;
  floorGroups.REZ.add(rezRearSlab);
  const rezRearTop = new THREE.Mesh(new THREE.BoxGeometry(30, 0.012, 8), terrazzoMat);
  rezRearTop.position.set(10, 0.006, -6);
  rezRearTop.receiveShadow = true;
  floorGroups.REZ.add(rezRearTop);

  // ================= 2. STEEL COLUMNS & BEAMS BY FLOOR =================
  const isGymInteriorCol = (x, z) => x === -15 && (z === -2 || z === 2);

  for (const fl of FLOOR_LEVELS) {
    const fg = floorGroups[fl.id];
    const h = BUILDING.floorHeight;
    const isBottom = fl.index === 0;
    const isGymLevel = fl.index <= 1; // REZ and R1 span double-height gym

    // Columns
    for (const cx of RAW_BUILDING.columnLinesX) {
      for (const cz of RAW_BUILDING.columnLinesZ) {
        if (isGymLevel && isGymInteriorCol(cx, cz)) {
          // Omitted in REZ & R1 to keep Salle de sport 20x20m clear-span!
          continue;
        }
        const col = createHColumn(h, steelMat, 0.28, isBottom);
        col.position.set(cx, fl.floorY, cz);
        fg.add(col);
      }
    }

    // Extra intermediate mullion/stair-frame columns at X=8.5 and X=21.5 on Rear Alley line Z=-2
    for (const sx of [8.5, 21.5]) {
      const sCol = createHColumn(h, steelMat, 0.18, isBottom);
      sCol.position.set(sx, fl.floorY, -2);
      fg.add(sCol);
    }

    // Perimeter and Interior Beams at top of this floor (supporting floor above or roof)
    const beamY = fl.yMax - 0.26;

    // Longitudinal beams along X on Z = -10, -2, +2, +10
    for (const cz of RAW_BUILDING.columnLinesZ) {
      if (isGymLevel && (cz === -2 || cz === 2)) {
        // Only run from X=-5 to +25 at REZ/R1 (skipped inside gym -25..-5)
        fg.add(createBeam(-5, cz, 25, cz, beamY, steelMat));
      } else {
        fg.add(createBeam(-25, cz, 25, cz, beamY, steelMat));
      }
    }

    // Transverse beams along Z on X = -25, -15, -5, 5, 15, 25
    for (const cx of RAW_BUILDING.columnLinesX) {
      if (isGymLevel && cx === -15) {
        // No transverse beam across gym interior at Y=3.34; roof/transfer truss carries R2
        continue;
      }
      fg.add(createBeam(cx, -10, cx, 10, beamY, steelMat));
    }

    // Secondary floor joists every 3.33m along X for upper floors (skipping gym void at REZ/R1)
    const startX = isGymLevel ? -5 : -25;
    for (let jx = startX + 3.33; jx < 25; jx += 3.33) {
      if (Math.abs(jx % 10) < 0.4) continue;
      fg.add(createBeam(jx, -10, jx, -2, beamY + 0.04, steelMat, 0.12, 0.2));
      fg.add(createBeam(jx, 2, jx, 10, beamY + 0.04, steelMat, 0.12, 0.2));
    }
  }

  // Entrance Steel Canopy at Bay 3 Front (X = -4.2..+4.2, Z = 10.0..12.6, Y = 3.42 — stays inside 12.5m gate!)
  const canopyBeamL = createBeam(-4.2, 10, -4.2, 12.6, 3.42, steelMat, 0.18, 0.22);
  const canopyBeamR = createBeam(4.2, 10, 4.2, 12.6, 3.42, steelMat, 0.18, 0.22);
  const canopyFront = createBeam(-4.2, 12.6, 4.2, 12.6, 3.42, steelMat, 0.22, 0.24);
  const canopyRoof = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.08, 2.7), roofMat);
  canopyRoof.position.set(0, 3.55, 11.35);
  canopyRoof.castShadow = true;
  floorGroups.REZ.add(canopyBeamL, canopyBeamR, canopyFront, canopyRoof);

  // Canopy front steel columns at Z=12.4 (world Z = 11.78)
  for (const cx of [-4.2, 4.2]) {
    const cCol = createHColumn(3.45, steelMat, 0.2, true);
    cCol.position.set(cx, 0, 12.4);
    floorGroups.REZ.add(cCol);
  }

  // ================= 3. 18m (WORLD) STEEL WARREN TRANSFER TRUSSES (Y = 6.2..7.2 over Gym) =================
  for (const tz of RAW_BUILDING.truss.zPositions) {
    const truss = createWarrenTruss(
      RAW_BUILDING.truss.xMin,
      RAW_BUILDING.truss.xMax,
      tz,
      RAW_BUILDING.truss.yMin,
      RAW_BUILDING.truss.yMax,
      trussMat
    );
    floorGroups.R1.add(truss);
  }
  // Transverse bracing beams tying the 4 Warren trusses together at X = -20, -15, -10
  for (const bx of [-20, -15, -10]) {
    floorGroups.R1.add(createBeam(bx, -10, bx, 10, 6.75, trussMat, 0.16, 0.24));
  }

  // ================= 4. UPPER FLOOR COMPOSITE DECKS (R1, R2, R3) =================
  // --- R1 Slab (Y = 3.6): covers X = -5..+25 (excluding Staircase A & B voids!) + Gym Balcony X = -7..-5, Z = -4..+4 ---
  addCompositeDeckRect(floorGroups.R1, -5, 25, 2, 10, 3.6, deckMat, slabMat); // Front Wing (S3, S2, Salle 1)
  addCompositeDeckRect(floorGroups.R1, -5, 25, -2, 2, 3.6, deckMat, slabMat, terrazzoMat); // R1 Central Alley
  // Rear Wing split around Staircase A (5..8.5, -9.85..-3.2) and Staircase B (21.5..25, -9.85..-3.2)
  addCompositeDeckRect(floorGroups.R1, -5, 5, -10, -2, 3.6, deckMat, slabMat);
  addCompositeDeckRect(floorGroups.R1, 5, 8.5, -3.2, -2, 3.6, deckMat, slabMat, terrazzoMat); // Stair A landing
  addCompositeDeckRect(floorGroups.R1, 8.5, 21.5, -10, -2, 3.6, deckMat, slabMat);
  addCompositeDeckRect(floorGroups.R1, 21.5, 25, -3.2, -2, 3.6, deckMat, slabMat, terrazzoMat); // Stair B landing

  // Gym Viewing Balcony/Mezzanine protruding into Gym (X = -7.0..-5.0, Z = -4.0..+4.0)
  addCompositeDeckRect(floorGroups.R1, -7.0, -5.0, -4.0, 4.0, 3.6, deckMat, slabMat, terrazzoMat);
  floorGroups.R1.add(createBeam(-7.0, -4.0, -5.0, -4.0, 3.4, steelMat, 0.16, 0.22));
  floorGroups.R1.add(createBeam(-7.0, 4.0, -5.0, 4.0, 3.4, steelMat, 0.16, 0.22));
  floorGroups.R1.add(createBeam(-7.0, -4.0, -7.0, 4.0, 3.4, steelMat, 0.18, 0.26));

  // Glass + steel balustrade around the Gym Balcony
  const railHeight = 1.1;
  const addBalconyRail = (x1, z1, x2, z2) => {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const angle = Math.atan2(z2 - z1, x2 - x1);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(len, railHeight, 0.04), glassMat);
    panel.position.set((x1 + x2) * 0.5, 3.6 + railHeight * 0.5, (z1 + z2) * 0.5);
    panel.rotation.y = -angle;
    floorGroups.R1.add(panel);

    const topBar = new THREE.Mesh(new THREE.BoxGeometry(len, 0.05, 0.07), steelMat);
    topBar.position.set((x1 + x2) * 0.5, 3.6 + railHeight, (z1 + z2) * 0.5);
    topBar.rotation.y = -angle;
    floorGroups.R1.add(topBar);
  };
  addBalconyRail(-7.0, -4.0, -7.0, 4.0);
  addBalconyRail(-7.0, -4.0, -5.0, -4.0);
  addBalconyRail(-7.0, 4.0, -5.0, 4.0);

  // --- R2 Slab (Y = 7.2) & R3 Slab (Y = 10.8): full X = -25..+25 except Staircase A & B voids ---
  for (const [flId, topY] of [['R2', 7.2], ['R3', 10.8]]) {
    const fg = floorGroups[flId];
    addCompositeDeckRect(fg, -25, 25, 2, 10, topY, deckMat, slabMat); // Front Wing
    addCompositeDeckRect(fg, -25, 25, -2, 2, topY, deckMat, slabMat, terrazzoMat); // Central Alley
    // Rear Wing around Staircase A & B voids
    addCompositeDeckRect(fg, -25, 5, -10, -2, topY, deckMat, slabMat);
    addCompositeDeckRect(fg, 5, 8.5, -3.2, -2, topY, deckMat, slabMat, terrazzoMat);
    addCompositeDeckRect(fg, 8.5, 21.5, -10, -2, topY, deckMat, slabMat);
    addCompositeDeckRect(fg, 21.5, 25, -3.2, -2, topY, deckMat, slabMat, terrazzoMat);
  }

  // ================= 5. WALKABLE STEEL STAIRCASES =================
  // Staircase A (X = 5.0..8.5, Z = -10..-2) across REZ->R1, R1->R2, R2->R3
  stairs.push(...buildSwitchbackStair(floorGroups.REZ, 'stair-a-rez', 'REZ', 'R1', 5.0, 8.5, 0.0, steelMat, deckMat));
  stairs.push(...buildSwitchbackStair(floorGroups.R1, 'stair-a-r1', 'R1', 'R2', 5.0, 8.5, 3.6, steelMat, deckMat));
  stairs.push(...buildSwitchbackStair(floorGroups.R2, 'stair-a-r2', 'R2', 'R3', 5.0, 8.5, 7.2, steelMat, deckMat));

  // Staircase B (X = 21.5..25.0, Z = -10..-2) across REZ->R1, R1->R2, R2->R3
  stairs.push(...buildSwitchbackStair(floorGroups.REZ, 'stair-b-rez', 'REZ', 'R1', 21.5, 25.0, 0.0, steelMat, deckMat));
  stairs.push(...buildSwitchbackStair(floorGroups.R1, 'stair-b-r1', 'R1', 'R2', 21.5, 25.0, 3.6, steelMat, deckMat));
  stairs.push(...buildSwitchbackStair(floorGroups.R2, 'stair-b-r2', 'R2', 'R3', 21.5, 25.0, 7.2, steelMat, deckMat));

  // Exterior West Escape Steel Staircase Tower (X = -26.8..-25.0, Z = -9.5..-3.5) serving R3 -> R2 -> Ground
  for (const [flId, baseY] of [['REZ', 0.0], ['R1', 3.6], ['R2', 7.2]]) {
    const fg = floorGroups[flId];
    const extFlight = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, 5.4), deckMat);
    extFlight.position.set(-25.9, baseY + 1.8, -6.5);
    extFlight.rotation.x = Math.atan2(3.6, 5.0);
    extFlight.castShadow = true;
    fg.add(extFlight);

    const extLanding = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.14, 1.6), deckMat);
    extLanding.position.set(-25.9, baseY + 3.6 - 0.07, -3.5);
    fg.add(extLanding);

    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.0, 5.4), steelMat);
    guard.position.set(-26.65, baseY + 2.3, -6.5);
    guard.rotation.x = Math.atan2(3.6, 5.0);
    fg.add(guard);

    for (const sx of [-26.65, -25.15]) {
      for (const sz of [-9.2, -3.0]) {
        const col = createHColumn(3.6, steelMat, 0.15, flId === 'REZ');
        col.position.set(sx, baseY, sz);
        fg.add(col);
      }
    }
  }

  // ================= 6. INSULATED SANDWICH ROOF & SOLAR PV ARRAY =================
  const roofDeck = new THREE.Mesh(new THREE.BoxGeometry(50.4, 0.24, 20.4), roofMat);
  roofDeck.position.set(0, 14.52, 0);
  roofDeck.castShadow = true;
  roofDeck.receiveShadow = true;
  floorGroups.ROOF.add(roofDeck);

  // Perimeter roof parapet
  for (const pz of [-10.05, 10.05]) {
    const par = new THREE.Mesh(new THREE.BoxGeometry(50.4, 0.65, 0.22), roofMat);
    par.position.set(0, 14.92, pz);
    floorGroups.ROOF.add(par);
  }
  for (const px of [-25.05, 25.05]) {
    const par = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.65, 20.4), roofMat);
    par.position.set(px, 14.92, 0);
    floorGroups.ROOF.add(par);
  }

  // Solar PV Array (4 rows along Z, 10 strings along X, tilted 14 deg South +Z for Bamako 12.6°N)
  const rowZ = [-7.2, -2.8, 2.4, 7.0];
  for (const rz of rowZ) {
    // Longitudinal aluminum rail rack
    const rail = new THREE.Mesh(new THREE.BoxGeometry(44, 0.14, 0.14), steelMat);
    rail.position.set(0, 15.1, rz);
    floorGroups.ROOF.add(rail);

    for (let px = -21; px <= 21; px += 4.2) {
      // Stanchion legs
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.65, 0.1), steelMat);
      leg.position.set(px, 14.98, rz);
      floorGroups.ROOF.add(leg);

      // PV Module array (2x2m pair)
      const pvFrame = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.05, 2.3), steelMat);
      pvFrame.position.set(px, 15.42, rz);
      pvFrame.rotation.x = 0.24;
      pvFrame.castShadow = true;
      floorGroups.ROOF.add(pvFrame);

      const pvCells = new THREE.Mesh(new THREE.BoxGeometry(3.75, 0.02, 2.2), solarMat);
      pvCells.position.set(px, 15.445, rz);
      pvCells.rotation.x = 0.24;
      floorGroups.ROOF.add(pvCells);
    }
  }

  return { group, floorGroups, stairs };
}
