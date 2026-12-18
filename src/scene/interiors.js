import * as THREE from 'three';
import { FLOOR_LEVELS, RAW_ROOMS } from '../config/buildingSpec.js';

/**
 * Helper to create accent materials tagged with a valid `prefabKey`
 * so click-to-inspect in the 3D view always resolves to a material spec card.
 */
function createAccentMaterials() {
  const tag = (mat, key) => {
    mat.userData.prefabKey = key;
    mat.userData.origOpacity = mat.opacity;
    mat.userData.origTransparent = mat.transparent;
    return mat;
  };

  // Digital scoreboard CanvasTexture
  const sbCanvas = document.createElement('canvas');
  sbCanvas.width = 512;
  sbCanvas.height = 256;
  const sCtx = sbCanvas.getContext('2d');
  sCtx.fillStyle = '#0f172a';
  sCtx.fillRect(0, 0, 512, 256);
  sCtx.strokeStyle = '#f59e0b';
  sCtx.lineWidth = 6;
  sCtx.strokeRect(8, 8, 496, 240);
  sCtx.fillStyle = '#f8fafc';
  sCtx.font = 'bold 26px sans-serif';
  sCtx.textAlign = 'center';
  sCtx.fillText('ÉCOLE MODULAIRE MALI — GYMNASE', 256, 48);
  sCtx.fillStyle = '#38bdf8';
  sCtx.font = 'bold 22px sans-serif';
  sCtx.fillText('DOMICILE', 130, 96);
  sCtx.fillStyle = '#fb7185';
  sCtx.fillText('VISITEURS', 382, 96);
  sCtx.fillStyle = '#f59e0b';
  sCtx.font = 'bold 74px monospace';
  sCtx.fillText('64', 130, 178);
  sCtx.fillText('58', 382, 178);
  sCtx.fillStyle = '#34d399';
  sCtx.font = 'bold 34px monospace';
  sCtx.fillText('Q4  02:14', 256, 224);
  const sbTex = new THREE.CanvasTexture(sbCanvas);
  sbTex.colorSpace = THREE.SRGBColorSpace;

  // Green chalkboard CanvasTexture with geometry sketch
  const cbCanvas = document.createElement('canvas');
  cbCanvas.width = 512;
  cbCanvas.height = 256;
  const cCtx = cbCanvas.getContext('2d');
  cCtx.fillStyle = '#1b4732';
  cCtx.fillRect(0, 0, 512, 256);
  cCtx.strokeStyle = 'rgba(245, 245, 240, 0.72)';
  cCtx.lineWidth = 3;
  cCtx.beginPath();
  cCtx.moveTo(48, 190);
  cCtx.lineTo(190, 190);
  cCtx.lineTo(190, 72);
  cCtx.closePath();
  cCtx.stroke();
  cCtx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  cCtx.font = '20px sans-serif';
  cCtx.fillText('a² + b² = c²', 235, 105);
  cCtx.fillText('E = mc²   |   Bamako R+3', 235, 148);
  cCtx.strokeStyle = '#926239';
  cCtx.lineWidth = 10;
  cCtx.strokeRect(0, 0, 512, 256);
  const cbTex = new THREE.CanvasTexture(cbCanvas);
  cbTex.colorSpace = THREE.SRGBColorSpace;

  return {
    darkSteel: tag(new THREE.MeshStandardMaterial({ color: 0x26323f, metalness: 0.65, roughness: 0.4 }), 'steelFrame'),
    whitePlastic: tag(new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.08, roughness: 0.42 }), 'sandwichWallInt'),
    porcelain: tag(new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.05, roughness: 0.16 }), 'sandwichWallInt'),
    chrome: tag(new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.88, roughness: 0.18 }), 'briseSoleil'),
    chairFabric: tag(new THREE.MeshStandardMaterial({ color: 0x1e4d7b, metalness: 0.04, roughness: 0.78 }), 'woodDesk'),
    terracottaPad: tag(new THREE.MeshStandardMaterial({ color: 0xb44b2a, metalness: 0.05, roughness: 0.7 }), 'sandwichRoof'),
    navyPad: tag(new THREE.MeshStandardMaterial({ color: 0x1d3557, metalness: 0.05, roughness: 0.7 }), 'metalLocker'),
    rimOrange: tag(new THREE.MeshStandardMaterial({ color: 0xea580c, metalness: 0.35, roughness: 0.4 }), 'briseSoleil'),
    ledEmissive: tag(new THREE.MeshStandardMaterial({ color: 0xfffbeb, emissive: 0xfef3c7, emissiveIntensity: 0.85, roughness: 0.2 }), 'solarPV'),
    fireRed: tag(new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.35, roughness: 0.35 }), 'metalLocker'),
    chalkboard: tag(new THREE.MeshStandardMaterial({ map: cbTex, roughness: 0.75 }), 'woodDesk'),
    scoreboard: tag(new THREE.MeshStandardMaterial({ map: sbTex, emissive: 0x111827, emissiveMap: sbTex, emissiveIntensity: 0.5, roughness: 0.3 }), 'solarPV'),
    paintWhite: tag(new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 }), 'parkingConcrete'),
    paintYellow: tag(new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.48 }), 'parkingConcrete'),
    carSilver: tag(new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.65, roughness: 0.24 }), 'briseSoleil'),
    carBlue: tag(new THREE.MeshStandardMaterial({ color: 0x1e40af, metalness: 0.62, roughness: 0.25 }), 'metalLocker'),
    busYellow: tag(new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.25, roughness: 0.36 }), 'briseSoleil'),
    tireRubber: tag(new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.9 }), 'asphaltRoad'),
    monitorScreen: tag(new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x1d4ed8, emissiveIntensity: 0.45, roughness: 0.2 }), 'solarPV'),
    greenPlant: tag(new THREE.MeshStandardMaterial({ color: 0x2f7a3e, roughness: 0.78 }), 'foliage'),
    bookColors: [
      tag(new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.7 }), 'woodDesk'),
      tag(new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.7 }), 'woodDesk'),
      tag(new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.7 }), 'woodDesk'),
      tag(new THREE.MeshStandardMaterial({ color: 0x047857, roughness: 0.7 }), 'woodDesk')
    ]
  };
}

/**
 * Lightweight collector that turns repeated box/cylinder transforms on a floor
 * into a single InstancedMesh per (geometryKey, material) pair.
 */
class FloorInstanceBatch {
  constructor() {
    this.buckets = new Map();
  }

  add(geomKey, geometryFactory, material, matrix, castShadow = false, receiveShadow = false) {
    const key = `${geomKey}::${material.uuid}`;
    let bucket = this.buckets.get(key);
    if (!bucket) {
      bucket = {
        geometry: geometryFactory(),
        material,
        matrices: [],
        castShadow,
        receiveShadow
      };
      this.buckets.set(key, bucket);
    }
    bucket.matrices.push(matrix);
  }

  addBox(geomKey, w, h, d, material, x, y, z, rotY = 0, castShadow = false, receiveShadow = false) {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
    m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(1, 1, 1));
    this.add(geomKey, () => new THREE.BoxGeometry(w, h, d), material, m, castShadow, receiveShadow);
  }

  flushInto(targetGroup) {
    for (const bucket of this.buckets.values()) {
      const count = bucket.matrices.length;
      if (count === 0) continue;
      const im = new THREE.InstancedMesh(bucket.geometry, bucket.material, count);
      im.castShadow = bucket.castShadow;
      im.receiveShadow = bucket.receiveShadow;
      for (let i = 0; i < count; i++) {
        im.setMatrixAt(i, bucket.matrices[i]);
      }
      im.instanceMatrix.needsUpdate = true;
      targetGroup.add(im);
    }
  }
}

function addMesh(parent, geo, mat, x, y, z, rotX = 0, rotY = 0, rotZ = 0, castShadow = true, receiveShadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  if (rotX || rotY || rotZ) m.rotation.set(rotX, rotY, rotZ);
  m.castShadow = castShadow;
  m.receiveShadow = receiveShadow;
  parent.add(m);
  return m;
}

/**
 * Salle de sport (REZ Bays 1-2, X=-25..-5, Z=-10..+10, Y=0..7.2)
 */
function buildGymInteriors(floorGroup, materials, acc) {
  const gymGroup = new THREE.Group();
  gymGroup.name = 'interiors-gym';

  // Surrounding maple border over REZ slab
  addMesh(
    gymGroup,
    new THREE.BoxGeometry(19.6, 0.02, 19.6),
    materials.woodDesk,
    -15.0, 0.012, 0.0,
    0, 0, 0, false, true
  );

  // Regulation basketball court hardwood surface (16.4m x 13.4m), shifted West of R1 balcony (X=-7.0) and South of North bleachers
  const courtCenterX = -16.0;
  const courtCenterZ = 0.6;
  addMesh(
    gymGroup,
    new THREE.BoxGeometry(16.4, 0.02, 13.4),
    materials.hardwoodGym,
    courtCenterX, 0.022, courtCenterZ,
    0, 0, 0, false, true
  );

  // Helper to build basketball backboard + rim + net
  function createBackboardAssembly(x, y, z, facingDirX, ceilingMounted) {
    const hoop = new THREE.Group();
    hoop.position.set(x, 0, z);

    // Tempered glass backboard (1.8m wide along Z, 1.05m tall)
    addMesh(hoop, new THREE.BoxGeometry(0.05, 1.05, 1.8), materials.glassCurtain, 0, y + 0.42, 0, 0, 0, 0, true, false);
    // White frame border around backboard
    addMesh(hoop, new THREE.BoxGeometry(0.06, 0.05, 1.82), acc.paintWhite, 0, y - 0.1, 0);
    addMesh(hoop, new THREE.BoxGeometry(0.06, 0.05, 1.82), acc.paintWhite, 0, y + 0.94, 0);
    addMesh(hoop, new THREE.BoxGeometry(0.06, 1.05, 0.05), acc.paintWhite, 0, y + 0.42, -0.89);
    addMesh(hoop, new THREE.BoxGeometry(0.06, 1.05, 0.05), acc.paintWhite, 0, y + 0.42, 0.89);
    // Shooter's square
    addMesh(hoop, new THREE.BoxGeometry(0.065, 0.45, 0.59), acc.paintWhite, facingDirX * 0.01, y + 0.25, 0);

    // Orange rim at Y = 3.05m
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.02, 10, 24), acc.rimOrange);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(facingDirX * 0.36, y, 0);
    rim.castShadow = true;
    hoop.add(rim);

    // White nylon net cone
    const netGeo = new THREE.CylinderGeometry(0.21, 0.13, 0.42, 12, 1, true);
    const netMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, wireframe: true, roughness: 0.7 });
    netMat.userData.prefabKey = 'sandwichWallInt';
    addMesh(hoop, netGeo, netMat, facingDirX * 0.36, y - 0.22, 0, 0, 0, 0, false, false);

    if (ceilingMounted) {
      // Twin steel drop masts from Y=6.9 down to backboard (keeps floor below 100% open for gym entrance!)
      const mastHeight = 6.9 - (y + 0.42);
      addMesh(hoop, new THREE.CylinderGeometry(0.045, 0.045, mastHeight, 10), acc.darkSteel, -facingDirX * 0.15, y + 0.42 + mastHeight / 2, -0.45);
      addMesh(hoop, new THREE.CylinderGeometry(0.045, 0.045, mastHeight, 10), acc.darkSteel, -facingDirX * 0.15, y + 0.42 + mastHeight / 2, 0.45);
      addMesh(hoop, new THREE.BoxGeometry(0.25, 0.08, 1.1), acc.darkSteel, -facingDirX * 0.15, y + 0.42, 0);
    } else {
      // Freestanding padded gooseneck stanchion on West end
      addMesh(hoop, new THREE.BoxGeometry(0.85, 1.6, 0.65), acc.navyPad, -facingDirX * 0.78, 0.8, 0);
      addMesh(hoop, new THREE.BoxGeometry(0.18, 2.2, 0.18), acc.darkSteel, -facingDirX * 0.75, 2.5, 0);
      addMesh(hoop, new THREE.BoxGeometry(0.85, 0.16, 0.16), acc.darkSteel, -facingDirX * 0.36, y + 0.42, 0);
    }

    gymGroup.add(hoop);
  }

  // West hoop (stanchion) & East hoop (ceiling-suspended at X=-8.6, clear of R1 balcony at X=-7.0 and entrance X=-5)
  createBackboardAssembly(-23.4, 3.05, courtCenterZ, 1, false);
  createBackboardAssembly(-8.6, 3.05, courtCenterZ, -1, true);

  // 3-tier retractable bleachers along North wall (Z=-9.45..-6.85, X=-23..-7, clear of (-15,-10) column)
  for (let tier = 0; tier < 3; tier++) {
    const zPos = -9.30 + tier * 0.72;
    const seatY = 1.28 - tier * 0.40;
    addMesh(gymGroup, new THREE.BoxGeometry(15.6, 0.08, 0.62), materials.woodDesk, -15.0, seatY, zPos);
    addMesh(gymGroup, new THREE.BoxGeometry(15.4, seatY - 0.06, 0.08), acc.darkSteel, -15.0, (seatY - 0.06) / 2, zPos + 0.25);
  }
  // Bleacher side safety rails
  for (const bx of [-22.8, -7.2]) {
    addMesh(gymGroup, new THREE.BoxGeometry(0.06, 1.0, 2.2), acc.darkSteel, bx, 1.15, -8.55);
  }

  // Digital scoreboard mounted high on West wall (centered on Z=0.6 between Z=±2 columns)
  addMesh(gymGroup, new THREE.BoxGeometry(0.16, 1.45, 2.8), acc.darkSteel, -24.78, 4.75, 0.0);
  addMesh(gymGroup, new THREE.PlaneGeometry(2.65, 1.32), acc.scoreboard, -24.69, 4.75, 0.0, 0, Math.PI / 2, 0, false, false);

  // Protective padded wall mats on West wall behind hoop (between Z=±2 columns)
  for (const pz of [-0.95, 0.95]) {
    addMesh(gymGroup, new THREE.BoxGeometry(0.08, 1.85, 1.75), pz < 0 ? acc.terracottaPad : acc.navyPad, -24.82, 0.95, pz);
  }

  // Basketballs on a side ball rack near the North-East corner (clear of doors)
  const ballGeo = new THREE.SphereGeometry(0.125, 16, 12);
  addMesh(gymGroup, new THREE.BoxGeometry(1.1, 0.85, 0.42), acc.darkSteel, -6.4, 0.43, -8.5);
  for (let b = 0; b < 4; b++) {
    addMesh(gymGroup, ballGeo, acc.rimOrange, -6.78 + b * 0.26, 0.95, -8.5);
  }

  // High-bay LED fixtures at Y=6.85 between the 20m Warren transfer trusses (Z=-6 and Z=+6)
  for (const lx of [-21, -15, -9]) {
    for (const lz of [-6.0, 6.0]) {
      addMesh(gymGroup, new THREE.BoxGeometry(1.4, 0.1, 0.42), acc.darkSteel, lx, 6.95, lz);
      addMesh(gymGroup, new THREE.BoxGeometry(1.3, 0.04, 0.34), acc.ledEmissive, lx, 6.88, lz, 0, 0, 0, false, false);
    }
  }

  floorGroup.add(gymGroup);
}

/**
 * Entrée Principale & Administration (Bay 3 Front REZ: X=-5..+5, Z=2..10, Y=0)
 * Central corridor spine X=-2.2..+2.2 stays completely clear!
 */
function buildAdminLobby(floorGroup, materials, acc) {
  const lobby = new THREE.Group();
  lobby.name = 'interiors-admin-lobby';

  // Left side: Reception & Administration counter (X=-4.6..-2.3, Z=3.2..8.8)
  addMesh(lobby, new THREE.BoxGeometry(0.75, 1.05, 3.2), materials.woodDesk, -2.75, 0.525, 5.8);
  addMesh(lobby, new THREE.BoxGeometry(0.85, 0.06, 3.3), acc.whitePlastic, -2.75, 1.08, 5.8);
  // Glass reception screen above counter
  addMesh(lobby, new THREE.BoxGeometry(0.04, 0.75, 2.8), materials.glassCurtain, -2.42, 1.48, 5.8, 0, 0, 0, false, false);
  // Receptionist desk & monitor inside counter
  addMesh(lobby, new THREE.BoxGeometry(0.65, 0.74, 1.5), materials.woodDesk, -3.75, 0.37, 5.6);
  addMesh(lobby, new THREE.BoxGeometry(0.05, 0.36, 0.58), acc.monitorScreen, -3.62, 0.96, 5.6);
  addMesh(lobby, new THREE.BoxGeometry(0.46, 0.85, 0.46), acc.chairFabric, -4.35, 0.43, 5.6);

  // Admin director desk (rear left of lobby)
  addMesh(lobby, new THREE.BoxGeometry(1.5, 0.05, 0.8), materials.woodDesk, -3.7, 0.75, 8.2);
  addMesh(lobby, new THREE.BoxGeometry(0.06, 0.74, 0.72), acc.darkSteel, -4.4, 0.37, 8.2);
  addMesh(lobby, new THREE.BoxGeometry(0.06, 0.74, 0.72), acc.darkSteel, -3.0, 0.37, 8.2);
  addMesh(lobby, new THREE.BoxGeometry(0.48, 0.9, 0.48), acc.chairFabric, -3.7, 0.45, 8.85);
  // Filing cabinet
  addMesh(lobby, new THREE.BoxGeometry(0.55, 1.4, 0.9), materials.metalLocker, -4.5, 0.7, 3.6);

  // Right side: Waiting benches & potted Sahelian plants (X=+2.5..+4.6)
  for (const bz of [4.6, 7.2]) {
    addMesh(lobby, new THREE.BoxGeometry(0.62, 0.08, 1.8), materials.woodDesk, 3.3, 0.45, bz);
    addMesh(lobby, new THREE.BoxGeometry(0.08, 0.45, 1.65), acc.darkSteel, 3.3, 0.225, bz);
  }
  // Secretary workstation
  addMesh(lobby, new THREE.BoxGeometry(0.75, 0.74, 1.6), materials.woodDesk, 4.3, 0.37, 5.8);
  addMesh(lobby, new THREE.BoxGeometry(0.05, 0.36, 0.56), acc.monitorScreen, 4.15, 0.96, 5.8);
  addMesh(lobby, new THREE.BoxGeometry(0.45, 0.85, 0.45), acc.chairFabric, 3.6, 0.43, 5.8);

  // Decorative planters flanking entrance path (outside X=-2.2..+2.2)
  for (const px of [-2.4, 2.4]) {
    addMesh(lobby, new THREE.CylinderGeometry(0.28, 0.22, 0.55, 12), acc.terracottaPad, px, 0.275, 9.1);
    addMesh(lobby, new THREE.DodecahedronGeometry(0.42, 1), acc.greenPlant, px, 0.92, 9.1);
  }

  // Lobby recessed ceiling LED panels
  for (const lz of [4.0, 7.6]) {
    addMesh(lobby, new THREE.BoxGeometry(2.4, 0.05, 0.45), acc.ledEmissive, 0, 3.38, lz, 0, 0, 0, false, false);
  }

  floorGroup.add(lobby);
}

/**
 * Bibliothèque & Salle de Réunion (Bay 3 Rear REZ: X=-5..+5, Z=-10..-2, Y=0)
 * Doors at Z=-2, X=-2.5 (Bibliothèque) and X=+2.5 (Salle de Réunion)
 */
function buildLibraryAndMeeting(floorGroup, materials, acc) {
  const grp = new THREE.Group();
  grp.name = 'interiors-library-meeting';

  // --- Bibliothèque (X=-4.8..-0.2, Z=-9.7..-3.5) ---
  function addBookshelf(x, z, rotY = 0) {
    const shelf = new THREE.Group();
    shelf.position.set(x, 0, z);
    shelf.rotation.y = rotY;
    addMesh(shelf, new THREE.BoxGeometry(0.38, 2.1, 2.2), materials.woodDesk, 0, 1.05, 0);
    // Colorful rows of books on 4 tiers
    for (let tier = 0; tier < 4; tier++) {
      const y = 0.38 + tier * 0.45;
      for (let b = 0; b < 6; b++) {
        const bz = -0.85 + b * 0.34;
        addMesh(shelf, new THREE.BoxGeometry(0.26, 0.28, 0.28), acc.bookColors[(tier + b) % acc.bookColors.length], 0.04, y, bz);
      }
    }
    grp.add(shelf);
  }

  addBookshelf(-4.65, -7.8, 0);
  addBookshelf(-4.65, -5.2, 0);
  addBookshelf(-0.55, -7.2, Math.PI);

  // Reading table & 4 chairs centered at X=-2.5, Z=-6.8 (leaving Z=-3.5..-2.0 completely clear)
  addMesh(grp, new THREE.BoxGeometry(1.2, 0.05, 2.2), materials.woodDesk, -2.55, 0.75, -6.8);
  addMesh(grp, new THREE.BoxGeometry(0.08, 0.74, 1.9), acc.darkSteel, -2.55, 0.37, -6.8);
  for (const cz of [-7.35, -6.25]) {
    addMesh(grp, new THREE.BoxGeometry(0.42, 0.82, 0.42), acc.chairFabric, -3.35, 0.41, cz);
    addMesh(grp, new THREE.BoxGeometry(0.42, 0.82, 0.42), acc.chairFabric, -1.75, 0.41, cz);
  }

  // --- Salle de Réunion (X=+0.2..+4.8, Z=-9.7..-3.5) ---
  // Long conference table
  addMesh(grp, new THREE.BoxGeometry(1.4, 0.06, 4.0), materials.woodDesk, 2.5, 0.76, -6.6);
  addMesh(grp, new THREE.BoxGeometry(0.7, 0.74, 0.12), acc.darkSteel, 2.5, 0.37, -5.2);
  addMesh(grp, new THREE.BoxGeometry(0.7, 0.74, 0.12), acc.darkSteel, 2.5, 0.37, -8.0);

  // 8 Conference chairs around table
  for (const cz of [-7.9, -7.0, -6.1, -5.2]) {
    addMesh(grp, new THREE.BoxGeometry(0.44, 0.86, 0.44), acc.chairFabric, 1.5, 0.43, cz);
    addMesh(grp, new THREE.BoxGeometry(0.44, 0.86, 0.44), acc.chairFabric, 3.5, 0.43, cz);
  }
  // Wall presentation display on North wall (Z=-9.82)
  addMesh(grp, new THREE.BoxGeometry(2.4, 1.35, 0.06), acc.darkSteel, 2.5, 1.75, -9.82);
  addMesh(grp, new THREE.BoxGeometry(2.28, 1.22, 0.02), acc.monitorScreen, 2.5, 1.75, -9.78);

  floorGroup.add(grp);
}

/**
 * Stylized 3D vehicle builder (sedan, SUV, or school minibus)
 */
function buildVehicle(type, bodyMat, acc, materials) {
  const v = new THREE.Group();
  const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.24, 14);
  const rimGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.25, 10);

  if (type === 'minibus') {
    // Yellow school minibus (5.4m x 2.05m x 2.4m)
    addMesh(v, new THREE.BoxGeometry(2.02, 1.05, 5.3), bodyMat, 0, 0.82, 0);
    addMesh(v, new THREE.BoxGeometry(1.94, 0.92, 4.35), bodyMat, 0, 1.78, -0.32);
    // Windshield & side windows
    addMesh(v, new THREE.BoxGeometry(1.86, 0.72, 0.06), materials.glassCurtain, 0, 1.76, 1.86);
    addMesh(v, new THREE.BoxGeometry(1.98, 0.56, 3.55), materials.glassCurtain, 0, 1.80, -0.5);
    // Black bumper & stripe
    addMesh(v, new THREE.BoxGeometry(2.06, 0.18, 5.42), acc.darkSteel, 0, 0.36, 0);
    addMesh(v, new THREE.BoxGeometry(2.04, 0.10, 5.32), acc.darkSteel, 0, 1.24, 0);
    // Headlights
    addMesh(v, new THREE.BoxGeometry(0.32, 0.18, 0.06), acc.ledEmissive, -0.68, 0.72, 2.66);
    addMesh(v, new THREE.BoxGeometry(0.32, 0.18, 0.06), acc.ledEmissive, 0.68, 0.72, 2.66);

    for (const wx of [-0.94, 0.94]) {
      for (const wz of [-1.65, 1.65]) {
        addMesh(v, wheelGeo, acc.tireRubber, wx, 0.34, wz, 0, 0, Math.PI / 2);
        addMesh(v, rimGeo, acc.chrome, wx, 0.34, wz, 0, 0, Math.PI / 2);
      }
    }
  } else {
    const isSUV = type === 'suv';
    const bodyH = isSUV ? 0.72 : 0.56;
    const cabinH = isSUV ? 0.62 : 0.50;
    const len = isSUV ? 4.45 : 4.3;

    addMesh(v, new THREE.BoxGeometry(1.82, bodyH, len), bodyMat, 0, 0.32 + bodyH / 2, 0);
    addMesh(v, new THREE.BoxGeometry(1.58, cabinH, isSUV ? 2.55 : 2.05), bodyMat, 0, 0.32 + bodyH + cabinH / 2 - 0.04, -0.2);
    addMesh(v, new THREE.BoxGeometry(1.62, cabinH * 0.74, isSUV ? 2.25 : 1.78), materials.glassCurtain, 0, 0.32 + bodyH + cabinH / 2 - 0.04, -0.2);
    // Headlights & grille
    addMesh(v, new THREE.BoxGeometry(0.34, 0.14, 0.05), acc.ledEmissive, -0.62, 0.62, len / 2 + 0.01);
    addMesh(v, new THREE.BoxGeometry(0.34, 0.14, 0.05), acc.ledEmissive, 0.62, 0.62, len / 2 + 0.01);

    for (const wx of [-0.84, 0.84]) {
      for (const wz of [-1.32, 1.32]) {
        addMesh(v, wheelGeo, acc.tireRubber, wx, 0.34, wz, 0, 0, Math.PI / 2);
        addMesh(v, rimGeo, acc.chrome, wx, 0.34, wz, 0, 0, Math.PI / 2);
      }
    }
  }
  return v;
}

/**
 * Covered Parking Bays 4-5 Front REZ (X=+5..+25, Z=+2..+10, Y=0)
 * Keeps pedestrian door at (X=10, Z=2) unobstructed!
 */
function buildParkingArea(floorGroup, materials, acc) {
  const pkg = new THREE.Group();
  pkg.name = 'interiors-parking';

  // Painted stall lines directly on prefabStructure parkingSlab (top at Y=0.0; leave X=9.0..11.2 pedestrian zone clear)
  const stallLinesX = [6.0, 8.8, 11.4, 14.2, 17.0, 20.0, 23.6];
  for (const sx of stallLinesX) {
    addMesh(pkg, new THREE.BoxGeometry(0.12, 0.008, 5.2), acc.paintWhite, sx, 0.006, 6.4, 0, 0, 0, false, false);
  }
  // Wheel stops along Z=3.6
  for (const wx of [7.4, 12.8, 15.6, 18.5, 21.8]) {
    addMesh(pkg, new THREE.BoxGeometry(1.7, 0.12, 0.16), acc.paintYellow, wx, 0.06, 3.6);
  }

  // 3 stylized vehicles: SUV at X=7.4, Sedan at X=12.8, Yellow School Minibus at X=21.8
  const suv = buildVehicle('suv', acc.carSilver, acc, materials);
  suv.position.set(7.4, 0.0, 6.1);
  pkg.add(suv);

  const sedan = buildVehicle('sedan', acc.carBlue, acc, materials);
  sedan.position.set(12.8, 0.0, 6.1);
  pkg.add(sedan);

  const bus = buildVehicle('minibus', acc.busYellow, acc, materials);
  bus.position.set(21.8, 0.0, 6.3);
  pkg.add(bus);

  // Solar/EV charging pillar between bay 4 & 5 rear wall (Z=2.45, X=16.5)
  addMesh(pkg, new THREE.BoxGeometry(0.36, 1.55, 0.24), acc.darkSteel, 16.5, 0.775, 2.45);
  addMesh(pkg, new THREE.BoxGeometry(0.24, 0.14, 0.26), acc.greenPlant, 16.5, 1.32, 2.45);

  // High ceiling LED strip lighting in parking
  for (const lx of [9.5, 15.0, 20.5]) {
    addMesh(pkg, new THREE.BoxGeometry(2.2, 0.06, 0.28), acc.ledEmissive, lx, 3.36, 6.0, 0, 0, 0, false, false);
  }

  floorGroup.add(pkg);
}

/**
 * Populate a standard classroom (Salle 1, S2..S23) into the floor's InstancedBatch + unique chalkboard
 */
function buildClassroom(room, floorGroup, batch, materials, acc) {
  const y = room.yMin;
  const isFront = room.wing === 'front';
  const widthX = room.xMax - room.xMin;
  const zSign = isFront ? 1 : -1;

  // Teaching wall on +X end (so R1 teleport into S3 looks directly at chalkboard & teacher podium!)
  const boardX = room.xMax - 0.12;
  const teachZ = isFront ? 6.4 : -6.4;

  // Green chalkboard (unique small mesh for crisp chalk illustration)
  addMesh(floorGroup, new THREE.BoxGeometry(0.05, 1.15, 2.8), acc.chalkboard, boardX, y + 1.55, teachZ, 0, 0, 0, false, true);

  // Teacher podium & desk facing -X (toward students)
  batch.addBox('podium', 1.4, 0.14, 2.6, materials.woodDesk, room.xMax - 1.25, y + 0.07, teachZ, 0, true, true);
  batch.addBox('tDeskTop', 0.75, 0.05, 1.45, materials.woodDesk, room.xMax - 1.3, y + 0.88, teachZ, 0, true, true);
  batch.addBox('tDeskBody', 0.65, 0.72, 1.35, acc.darkSteel, room.xMax - 1.3, y + 0.50, teachZ, 0, true, false);
  batch.addBox('tChair', 0.44, 0.85, 0.44, acc.chairFabric, room.xMax - 0.72, y + 0.56, teachZ, 0, true, false);

  // Student 2-seater desks & chairs arranged in rows facing +X
  // Leave Z=2.0..3.6 (front) or Z=-3.6..-2.0 (rear) clear so doorways are NEVER obstructed!
  const colsX = widthX >= 9.0
    ? [room.xMin + 1.45, room.xMin + 3.55, room.xMin + 5.65]
    : [room.xMin + 1.25, room.xMin + 3.15];
  const rowsZ = isFront ? [4.35, 6.4, 8.45] : [-4.35, -6.4, -8.45];

  for (const dx of colsX) {
    for (const dz of rowsZ) {
      // Desk tabletop (0.55m deep along X, 1.25m wide along Z)
      batch.addBox('sDeskTop', 0.55, 0.04, 1.24, materials.woodDesk, dx, y + 0.73, dz, 0, true, true);
      // Desk modesty/frame legs
      batch.addBox('sDeskLeg', 0.48, 0.71, 0.05, acc.darkSteel, dx, y + 0.355, dz - 0.54, 0, false, false);
      batch.addBox('sDeskLeg', 0.48, 0.71, 0.05, acc.darkSteel, dx, y + 0.355, dz + 0.54, 0, false, false);
      // Twin student chairs behind each desk (at dx - 0.48)
      for (const cOff of [-0.32, 0.32]) {
        batch.addBox('sSeat', 0.36, 0.04, 0.38, materials.woodDesk, dx - 0.46, y + 0.44, dz + cOff, 0, false, false);
        batch.addBox('sBack', 0.04, 0.38, 0.36, materials.woodDesk, dx - 0.63, y + 0.64, dz + cOff, 0, false, false);
        batch.addBox('sChairFrame', 0.34, 0.42, 0.34, acc.darkSteel, dx - 0.46, y + 0.21, dz + cOff, 0, false, false);
      }
    }
  }

  // Tropical Mali Cooling: 2 ceiling fans + 1 split AC unit on outer facade wall
  const midX = (room.xMin + room.xMax) * 0.5;
  const fanXs = widthX >= 9.0 ? [midX - 2.1, midX + 1.8] : [midX - 0.8, midX + 1.4];
  for (const fx of fanXs) {
    batch.addBox('fanRod', 0.06, 0.24, 0.06, acc.whitePlastic, fx, y + 3.30, teachZ, 0, false, false);
    batch.addBox('fanHub', 0.24, 0.08, 0.24, acc.whitePlastic, fx, y + 3.16, teachZ, 0, false, false);
    for (let b = 0; b < 3; b++) {
      const ang = (b * Math.PI * 2) / 3;
      batch.addBox('fanBlade', 0.58, 0.02, 0.12, acc.whitePlastic, fx + Math.cos(ang) * 0.38, y + 3.16, teachZ + Math.sin(ang) * 0.38, -ang, false, false);
    }
  }

  // Split AC unit mounted high on exterior wall (Z=±9.82)
  batch.addBox('acUnit', 1.15, 0.32, 0.24, acc.whitePlastic, midX, y + 2.88, zSign * 9.80, 0, false, false);

  // 2 linear LED ceiling lights
  for (const lx of fanXs) {
    batch.addBox('ledBar', 1.4, 0.05, 0.18, acc.ledEmissive, lx, y + 3.39, isFront ? 4.8 : -4.8, 0, false, false);
  }
}

/**
 * Salles des Profs / Info / Labo (R1, R2, R3)
 */
function buildStaffRoom(room, batch, materials, acc) {
  const y = room.yMin;
  const cx = (room.xMin + room.xMax) * 0.5;

  // Central work/meeting table (kept clear of door at Z=-2)
  batch.addBox('staffTable', 3.4, 0.05, 1.3, materials.woodDesk, cx, y + 0.75, -6.2, 0, true, true);
  batch.addBox('staffLeg', 3.0, 0.72, 0.14, acc.darkSteel, cx, y + 0.36, -6.2, 0, false, false);

  for (let i = -1; i <= 1; i++) {
    batch.addBox('stChair', 0.44, 0.84, 0.44, acc.chairFabric, cx + i * 1.0, y + 0.42, -5.2, 0, true, false);
    batch.addBox('stChair', 0.44, 0.84, 0.44, acc.chairFabric, cx + i * 1.0, y + 0.42, -7.2, 0, true, false);
  }

  if (room.floor === 'R2') {
    // Info lab workstations along North wall
    batch.addBox('compDesk', 5.2, 0.05, 0.75, materials.woodDesk, cx, y + 0.74, -9.4, 0, true, true);
    for (let k = -2; k <= 2; k++) {
      batch.addBox('monitor', 0.52, 0.34, 0.04, acc.monitorScreen, cx + k * 1.0, y + 0.98, -9.58, 0, false, false);
      batch.addBox('stChair', 0.42, 0.80, 0.42, acc.chairFabric, cx + k * 1.0, y + 0.40, -8.7, 0, true, false);
    }
  } else if (room.floor === 'R3') {
    // Science lab counter along North wall
    batch.addBox('labCounter', 5.2, 0.88, 0.8, acc.whitePlastic, cx, y + 0.44, -9.45, 0, true, true);
    batch.addBox('labTop', 5.25, 0.05, 0.85, acc.darkSteel, cx, y + 0.90, -9.45, 0, false, true);
  } else {
    // Staff pigeonhole locker cabinet
    batch.addBox('staffCab', 2.4, 1.9, 0.45, materials.metalLocker, cx, y + 0.95, -9.6, 0, true, true);
  }

  // Ceiling LED + AC
  batch.addBox('acUnit', 1.15, 0.32, 0.24, acc.whitePlastic, cx, y + 2.88, -9.80, 0, false, false);
  batch.addBox('ledBar', 1.8, 0.05, 0.24, acc.ledEmissive, cx, y + 3.39, -6.2, 0, false, false);
}

/**
 * Toilettes (REZ, R1, R2, R3) - Cubicles along Z=-9.8..-7.8, sinks along X=xMin+0.35
 */
function buildRestroom(room, batch, materials, acc) {
  const y = room.yMin;
  const widthX = room.xMax - room.xMin;
  const cubicleCount = widthX >= 5.0 ? 3 : 2;
  const cabW = (widthX - 0.4) / cubicleCount;

  for (let i = 0; i < cubicleCount; i++) {
    const cx = room.xMin + 0.2 + cabW * (i + 0.5);
    // Partition dividers
    if (i > 0) {
      batch.addBox('wcPart', 0.05, 2.0, 1.8, acc.whitePlastic, room.xMin + 0.2 + cabW * i, y + 1.05, -8.9, 0, true, true);
    }
    // Cubicle front panel with door
    batch.addBox('wcDoor', cabW - 0.12, 1.95, 0.05, materials.metalLocker, cx, y + 1.02, -8.0, 0, true, true);
    // Porcelain WC bowl
    batch.addBox('wcBowl', 0.38, 0.42, 0.52, acc.porcelain, cx, y + 0.21, -9.45, 0, true, false);
    batch.addBox('wcTank', 0.38, 0.45, 0.18, acc.porcelain, cx, y + 0.65, -9.75, 0, false, false);
  }

  // Vanity sink counter along West wall (Z=-6.5..-4.2, keeping Z=-3.5..-2.0 doorway entry clear)
  batch.addBox('sinkCounter', 0.58, 0.82, 2.4, acc.whitePlastic, room.xMin + 0.34, y + 0.41, -5.4, 0, true, true);
  batch.addBox('mirror', 0.03, 0.95, 2.1, materials.glassCurtain, room.xMin + 0.08, y + 1.48, -5.4, 0, false, false);
  for (const sz of [-6.0, -4.8]) {
    batch.addBox('sinkBasin', 0.38, 0.08, 0.44, acc.porcelain, room.xMin + 0.36, y + 0.85, sz, 0, false, false);
  }
  batch.addBox('ledBar', 1.2, 0.05, 0.2, acc.ledEmissive, (room.xMin + room.xMax) * 0.5, y + 3.38, -6.0, 0, false, false);
}

/**
 * Central Alley wall-flush lockers, fire extinguisher cabinets, and ceiling LED strips
 * Strictly flush at Z=±1.80..1.90 outside the clear Z=-1.55..+1.55 walkway and avoiding all doors!
 */
function buildAlleyDetails(floorId, floorY, batch, materials, acc) {
  const startX = (floorId === 'REZ' || floorId === 'R1') ? -4 : -24;

  // Recessed ceiling LED strips along Z=0
  for (let lx = startX + 2; lx <= 22; lx += 5) {
    batch.addBox('alleyLed', 1.8, 0.04, 0.26, acc.ledEmissive, lx, floorY + 3.40, 0, 0, false, false);
  }

  // Fire extinguisher boxes near Staircase A (X=4.6) & Staircase B (X=21.1) on Z=-1.88
  for (const fx of [4.6, 21.1]) {
    batch.addBox('fireBox', 0.28, 0.62, 0.14, acc.fireRed, fx, floorY + 1.35, -1.88, 0, false, false);
  }

  // Flush student lockers in solid piers between doors on R1/R2/R3 (never blocking any doorway!)
  if (floorId !== 'REZ') {
    const lockerPositions = floorId === 'R1'
      ? [{ x: 4.1, z: 1.78 }, { x: 14.1, z: 1.78 }]
      : [{ x: -14.5, z: 1.78 }, { x: -4.5, z: 1.78 }, { x: 4.5, z: 1.78 }, { x: 14.5, z: 1.78 }];

    for (const lp of lockerPositions) {
      batch.addBox('lockerBank', 1.35, 1.80, 0.34, materials.metalLocker, lp.x, floorY + 0.90, lp.z, 0, true, true);
    }
  }
}

function buildRoofDetails(roofGroup, materials, acc) {
  // Solar LiFePO4 inverter & combiner technical shelter resting on roofDeck (top Y=14.64) behind solar row Z=-7.2
  addMesh(roofGroup, new THREE.BoxGeometry(2.6, 1.2, 0.9), materials.metalLocker, 6.8, 15.24, -9.2);
  addMesh(roofGroup, new THREE.BoxGeometry(1.4, 0.24, 1.4), acc.darkSteel, 6.8, 14.76, -5.0);
}

/**
 * Build all interior furniture, sports equipment, vehicles, and lighting
 * organized by floorGroups (`REZ`, `R1`, `R2`, `R3`, `ROOF`).
 */
export function buildInteriors(materials) {
  const group = new THREE.Group();
  group.name = 'interiors-root';

  const floorGroups = {
    REZ: new THREE.Group(),
    R1: new THREE.Group(),
    R2: new THREE.Group(),
    R3: new THREE.Group(),
    ROOF: new THREE.Group()
  };

  for (const [id, fg] of Object.entries(floorGroups)) {
    fg.name = `interiors-${id}`;
    group.add(fg);
  }

  const acc = createAccentMaterials();
  const batches = {
    REZ: new FloorInstanceBatch(),
    R1: new FloorInstanceBatch(),
    R2: new FloorInstanceBatch(),
    R3: new FloorInstanceBatch()
  };

  // Unique hero interior zones on REZ
  buildGymInteriors(floorGroups.REZ, materials, acc);
  buildAdminLobby(floorGroups.REZ, materials, acc);
  buildLibraryAndMeeting(floorGroups.REZ, materials, acc);
  buildParkingArea(floorGroups.REZ, materials, acc);

  // Furnish all rooms from unified buildingSpec.js
  for (const room of RAW_ROOMS) {
    const fg = floorGroups[room.floor];
    const batch = batches[room.floor];
    if (!fg || !batch) continue;

    if (room.category === 'classroom') {
      buildClassroom(room, fg, batch, materials, acc);
    } else if (room.category === 'staff') {
      buildStaffRoom(room, batch, materials, acc);
    } else if (room.category === 'restroom') {
      buildRestroom(room, batch, materials, acc);
    }
  }

  // Central Alley ceiling lighting, fire extinguishers, and wall-flush lockers
  for (const fl of FLOOR_LEVELS) {
    buildAlleyDetails(fl.id, fl.floorY, batches[fl.id], materials, acc);
    batches[fl.id].flushInto(floorGroups[fl.id]);
  }

  buildRoofDetails(floorGroups.ROOF, materials, acc);

  return { group, floorGroups };
}
