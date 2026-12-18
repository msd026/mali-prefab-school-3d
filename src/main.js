import * as THREE from 'three';
import './ui/styles.css';

import { BUILDING_SCALE, FLOOR_LEVELS, ROOMS, TELEPORTS } from './config/buildingSpec.js';
import {
  PREFAB_MATERIAL_SPECS,
  MALI_CONCRETE_MATERIAL_SPECS,
  createPrefabMaterials,
  setXRayMode,
  setBuildSystem
} from './scene/prefabMaterials.js';
import { buildSiteEnvironment } from './scene/siteEnvironment.js';
import { buildPrefabStructure } from './scene/prefabStructure.js';
import { buildPrefabEnvelope } from './scene/prefabEnvelope.js';
import { buildInteriors } from './scene/interiors.js';
import { COST_DATA } from './data/costEstimate.js';
import { WalkthroughController } from './controls/walkthroughControls.js';
import { createHUD } from './ui/hud.js';

function init() {
  const appContainer = document.getElementById('app') || document.body;

  // Renderer
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.className = 'three-canvas';
  appContainer.appendChild(renderer.domElement);

  // Scene & Sahelian Daylight Atmosphere
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xd7e4ef);
  scene.fog = new THREE.Fog(0xd7e4ef, 115, 270);

  // Camera
  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    450
  );

  // Lighting: Sahel Sun + Sky/Laterite Hemisphere + Soft Fill + Interior Alley/Gym Lights
  const hemiLight = new THREE.HemisphereLight(0xebf4ff, 0xc78954, 0.85);
  hemiLight.position.set(0, 35, 0);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff4dd, 2.2);
  sunLight.position.set(42, 58, 46);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 175;
  sunLight.shadow.camera.left = -45;
  sunLight.shadow.camera.right = 45;
  sunLight.shadow.camera.top = 38;
  sunLight.shadow.camera.bottom = -38;
  sunLight.shadow.bias = -0.0005;
  sunLight.shadow.normalBias = 0.02;
  scene.add(sunLight);

  const rearFillLight = new THREE.DirectionalLight(0xc9dcf5, 0.6);
  rearFillLight.position.set(-34, 26, -38);
  scene.add(rearFillLight);

  // Subtle interior ambient lift for covered rooms & central alley
  const interiorLightGroup = new THREE.Group();
  const gymLight = new THREE.PointLight(0xfff5e4, 1.4, 34, 1.2);
  gymLight.position.set(-15 * BUILDING_SCALE.x, 6.4, 0);
  interiorLightGroup.add(gymLight);

  for (const x of [-15, 0, 15]) {
    for (const y of [2.9, 6.5, 10.1, 13.7]) {
      const alleyFill = new THREE.PointLight(0xfff8ed, 0.45, 22, 1.4);
      alleyFill.position.set(x * BUILDING_SCALE.x, y, 0);
      interiorLightGroup.add(alleyFill);
    }
  }
  scene.add(interiorLightGroup);

  // Materials & Scene Builders (Default to Mali Local/Hybrid Build with 1-click switch to China Prefab)
  let activeBuildSystem = 'mali';
  const materials = createPrefabMaterials();
  setBuildSystem(materials, activeBuildSystem);

  const siteResult = buildSiteEnvironment(materials) || {};
  const structureResult = buildPrefabStructure(materials) || {};
  const envelopeResult = buildPrefabEnvelope(materials) || {};
  const interiorsResult = buildInteriors(materials) || {};

  // Rescale the 50×20 m modular building cleanly to 45×19 m inside the 51×25 m rectangular plot
  [structureResult.group, envelopeResult.group, interiorsResult.group].forEach((g) => {
    if (g) g.scale.set(BUILDING_SCALE.x, 1, BUILDING_SCALE.z);
  });

  const scaledColliders = (envelopeResult.colliders || []).map((c) => ({
    ...c,
    xMin: c.xMin * BUILDING_SCALE.x,
    xMax: c.xMax * BUILDING_SCALE.x,
    zMin: c.zMin * BUILDING_SCALE.z,
    zMax: c.zMax * BUILDING_SCALE.z
  }));

  const scaledStairs = (structureResult.stairs || []).map((s) => ({
    ...s,
    xMin: s.xMin * BUILDING_SCALE.x,
    xMax: s.xMax * BUILDING_SCALE.x,
    zMin: s.zMin * BUILDING_SCALE.z,
    zMax: s.zMax * BUILDING_SCALE.z
  }));

  const inspectableRoots = [];
  [siteResult.group, structureResult.group, envelopeResult.group, interiorsResult.group].forEach(
    (g) => {
      if (g) {
        scene.add(g);
        inspectableRoots.push(g);
      }
    }
  );

  // Controls
  const controller = new WalkthroughController({
    camera,
    domElement: renderer.domElement,
    rooms: ROOMS,
    floorLevels: FLOOR_LEVELS,
    colliders: scaledColliders,
    stairs: scaledStairs,
    initialMode: 'orbit'
  });

  // Floor cutaway handler
  const floorOrder = ['REZ', 'R1', 'R2', 'R3', 'ROOF'];
  function applyFloorCutaway(floorKey) {
    const maxIdx =
      floorKey === 'ALL' || !floorKey
        ? floorOrder.length - 1
        : Math.max(0, floorOrder.indexOf(floorKey));

    const groupsList = [
      structureResult.floorGroups,
      envelopeResult.floorGroups,
      interiorsResult.floorGroups
    ];

    groupsList.forEach((fg) => {
      if (!fg) return;
      floorOrder.forEach((key, idx) => {
        if (fg[key]) {
          fg[key].visible = idx <= maxIdx;
        }
      });
    });
  }

  // HUD
  const hud = createHUD({
    controller,
    costData: COST_DATA,
    materialSpecs: PREFAB_MATERIAL_SPECS,
    maliMaterialSpecs: MALI_CONCRETE_MATERIAL_SPECS,
    initialBuildSystem: activeBuildSystem,
    rooms: ROOMS,
    teleports: TELEPORTS,
    floorLevels: FLOOR_LEVELS,
    onFloorCutaway: applyFloorCutaway,
    onBuildSystemChange: (system) => {
      activeBuildSystem = system === 'prefab' ? 'prefab' : 'mali';
      setBuildSystem(materials, activeBuildSystem);
    },
    onXRayToggle: (enabled) => {
      if (typeof materials.setXRayMode === 'function') {
        materials.setXRayMode(enabled);
      } else {
        setXRayMode(materials, enabled);
      }
    },
    onTeleport: (preset) => {
      controller.teleportTo(preset);
    }
  });

  // Start immediately on RUE 1 Facade View matching the user's sketch
  if (TELEPORTS.length > 0) {
    controller.teleportTo(TELEPORTS[0], true);
  }

  // Raycast click-to-inspect prefab materials (short click only, never on drag)
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  let downPos = null;
  let downTime = 0;

  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    downPos = { x: e.clientX, y: e.clientY };
    downTime = performance.now();
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    if (e.button !== 0 || !downPos) return;
    const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
    const elapsed = performance.now() - downTime;
    downPos = null;

    if (dist > 5 || elapsed > 450) return;
    if (document.pointerLockElement === renderer.domElement) return;

    const rect = renderer.domElement.getBoundingClientRect();
    pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(inspectableRoots, true);

    for (let i = 0; i < hits.length; i++) {
      const obj = hits[i].object;
      if (!obj.visible) continue;
      // Check visibility of ancestors
      let hiddenAncestor = false;
      let p = obj.parent;
      while (p) {
        if (!p.visible) {
          hiddenAncestor = true;
          break;
        }
        p = p.parent;
      }
      if (hiddenAncestor) continue;

      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      const tagged = mats.find((m) => m && m.userData && m.userData.prefabKey);
      if (tagged) {
        hud.showMaterialInspector(tagged.userData.prefabKey);
        return;
      }
    }
  });

  // Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Animation Loop
  let lastTime = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = (now - lastTime) * 0.001;
    lastTime = now;

    controller.update(dt);
    hud.update(controller.getPlayerState());
    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
}

init();
