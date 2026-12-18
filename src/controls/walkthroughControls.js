import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const EYE_HEIGHT = 1.65;
const PLAYER_RADIUS = 0.35;
const PLAYER_HEIGHT = 1.75;
const WALK_SPEED = 4.6;
const SPRINT_MULTIPLIER = 1.85;
const LOOK_SENSITIVITY_DRAG = 0.0032;
const LOOK_SENSITIVITY_LOCK = 0.0022;
const PITCH_LIMIT = Math.PI * 0.46;

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * First-person walkthrough + OrbitControls + smooth teleport controller
 * with AABB wall sliding and walkable stair elevation updates.
 */
export class WalkthroughController {
  constructor({
    camera,
    domElement,
    rooms = [],
    floorLevels = [],
    colliders = [],
    stairs = [],
    initialMode = 'orbit',
    onModeChange = null
  }) {
    this.camera = camera;
    this.domElement = domElement;
    this.rooms = rooms;
    this.floorLevels = floorLevels;
    this.colliders = colliders;
    this.stairs = stairs;
    this.onModeChange = onModeChange;

    this.mode = initialMode; // 'walk' | 'orbit'
    this.yaw = 0;
    this.pitch = 0;
    this.playerPos = new THREE.Vector3(0, EYE_HEIGHT, 13.4);
    this.footY = 0;
    this.floorIndex = 0;
    this.inputPaused = false;

    this.keys = new Set();
    this.virtualMove = { forward: 0, strafe: 0 };
    this.isDragging = false;
    this.lastPointer = { x: 0, y: 0 };
    this.transition = null;

    this.orbitControls = new OrbitControls(camera, domElement);
    this.orbitControls.enableDamping = true;
    this.orbitControls.dampingFactor = 0.08;
    this.orbitControls.maxPolarAngle = Math.PI * 0.495;
    this.orbitControls.minDistance = 2.0;
    this.orbitControls.maxDistance = 120.0;
    this.orbitControls.target.set(0, 6.8, 0);
    this.orbitControls.enabled = initialMode === 'orbit';

    this._bindEvents();
  }

  setColliders(colliders) {
    this.colliders = Array.isArray(colliders) ? colliders : [];
  }

  setStairs(stairs) {
    this.stairs = Array.isArray(stairs) ? stairs : [];
  }

  setInputPaused(paused) {
    this.inputPaused = Boolean(paused);
    if (this.inputPaused) {
      this.keys.clear();
      this.virtualMove.forward = 0;
      this.virtualMove.strafe = 0;
      this.isDragging = false;
    }
  }

  setVirtualMove(forward, strafe) {
    this.virtualMove.forward = Math.max(-1, Math.min(1, forward));
    this.virtualMove.strafe = Math.max(-1, Math.min(1, strafe));
  }

  requestPointerLock() {
    if (this.mode !== 'walk') {
      this.setMode('walk');
    }
    if (this.domElement.requestPointerLock) {
      try {
        this.domElement.requestPointerLock();
      } catch {
        // Pointer lock may be rejected in headless/sandboxed environments
      }
    }
  }

  exitPointerLock() {
    if (document.pointerLockElement === this.domElement && document.exitPointerLock) {
      document.exitPointerLock();
    }
  }

  setMode(newMode) {
    if (newMode !== 'walk' && newMode !== 'orbit') return;
    if (this.mode === newMode) return;

    this.transition = null;
    this.mode = newMode;

    if (newMode === 'orbit') {
      this.exitPointerLock();
      this.orbitControls.enabled = true;
      const forward = new THREE.Vector3(
        -Math.sin(this.yaw) * Math.cos(this.pitch),
        Math.sin(this.pitch),
        -Math.cos(this.yaw) * Math.cos(this.pitch)
      );
      const target = this.camera.position.clone().addScaledVector(forward, 10);
      target.y = Math.max(0, target.y);
      this.orbitControls.target.copy(target);
      this.orbitControls.update();
    } else {
      this.orbitControls.enabled = false;
      const curPos = this.camera.position;
      const outsideBuilding =
        Math.abs(curPos.x) > 22.9 || Math.abs(curPos.z) > 9.9 || curPos.y > 15.0;

      if (outsideBuilding) {
        this.floorIndex = 0;
        this.footY = 0;
        this.playerPos.set(0, EYE_HEIGHT, 13.4);
        this._setLookAt(this.playerPos, new THREE.Vector3(0, EYE_HEIGHT, 0));
      } else {
        this.playerPos.copy(curPos);
        const nearestFloor = this._nearestFloorIndex(this.playerPos.y - EYE_HEIGHT);
        this.floorIndex = nearestFloor;
        this.footY = this._getFloorY(nearestFloor);
        this.playerPos.y = this.footY + EYE_HEIGHT;
        this._syncYawPitchFromCamera();
      }
      this._applyWalkCamera();
    }

    if (this.onModeChange) {
      this.onModeChange(this.mode);
    }
  }

  stepFloor(delta) {
    if (!this.floorLevels.length) return;
    const nextIdx = Math.max(0, Math.min(this.floorLevels.length - 1, this.floorIndex + delta));
    if (nextIdx === this.floorIndex) return;
    this.floorIndex = nextIdx;
    this.footY = this._getFloorY(nextIdx);
    this.playerPos.y = this.footY + EYE_HEIGHT;

    // Ensure if stepping onto R1 over the double-height gym void, move onto balcony edge
    if (nextIdx === 1 && this.playerPos.x < -4.5 && Math.abs(this.playerPos.z) <= 9.5) {
      this.playerPos.x = -3.6;
      this.playerPos.z = Math.max(-1.65, Math.min(1.65, this.playerPos.z));
    }

    if (this.mode === 'walk') {
      this._applyWalkCamera();
    }
  }

  teleportTo(preset, instant = false) {
    if (!preset || !preset.pos) return;
    const destMode = preset.mode === 'walk' ? 'walk' : 'orbit';
    const destPos = new THREE.Vector3(preset.pos[0], preset.pos[1], preset.pos[2]);
    const destTarget = preset.target
      ? new THREE.Vector3(preset.target[0], preset.target[1], preset.target[2])
      : new THREE.Vector3(0, destPos.y, 0);

    const destFloorIdx =
      typeof preset.floorIndex === 'number' && preset.floorIndex >= 0
        ? preset.floorIndex
        : this._nearestFloorIndex(destPos.y - EYE_HEIGHT);

    if (instant) {
      this.transition = null;
      this.mode = destMode;
      this.orbitControls.enabled = destMode === 'orbit';
      this.camera.position.copy(destPos);
      if (destMode === 'orbit') {
        this.orbitControls.target.copy(destTarget);
        this.orbitControls.update();
      } else {
        this.playerPos.copy(destPos);
        this.floorIndex = destFloorIdx;
        this.footY = this._getFloorY(destFloorIdx);
        this.playerPos.y = this.footY + EYE_HEIGHT;
        this._setLookAt(destPos, destTarget);
        this._applyWalkCamera();
      }
      if (this.onModeChange) this.onModeChange(this.mode);
      return;
    }

    if (destMode === 'orbit') {
      this.exitPointerLock();
    }

    const startPos = this.camera.position.clone();
    const startTarget =
      this.mode === 'orbit'
        ? this.orbitControls.target.clone()
        : this.camera.position
            .clone()
            .add(
              new THREE.Vector3(
                -Math.sin(this.yaw) * Math.cos(this.pitch),
                Math.sin(this.pitch),
                -Math.cos(this.yaw) * Math.cos(this.pitch)
              ).multiplyScalar(10)
            );

    this.orbitControls.enabled = false;
    this.transition = {
      elapsed: 0,
      duration: 0.65,
      startPos,
      startTarget,
      destPos,
      destTarget,
      destMode,
      destFloorIdx
    };
  }

  update(dt) {
    const safeDt = Math.min(dt, 0.08);

    if (this.transition) {
      this.transition.elapsed += safeDt;
      const t = Math.min(1, this.transition.elapsed / this.transition.duration);
      const e = easeInOutCubic(t);

      const curPos = new THREE.Vector3().lerpVectors(
        this.transition.startPos,
        this.transition.destPos,
        e
      );
      const curTarget = new THREE.Vector3().lerpVectors(
        this.transition.startTarget,
        this.transition.destTarget,
        e
      );

      this.camera.position.copy(curPos);
      this.camera.lookAt(curTarget);

      if (t >= 1) {
        const done = this.transition;
        this.transition = null;
        this.mode = done.destMode;
        if (done.destMode === 'orbit') {
          this.orbitControls.enabled = true;
          this.orbitControls.target.copy(done.destTarget);
          this.orbitControls.update();
        } else {
          this.orbitControls.enabled = false;
          this.playerPos.copy(done.destPos);
          this.floorIndex = done.destFloorIdx;
          this.footY = this._getFloorY(done.destFloorIdx);
          this.playerPos.y = this.footY + EYE_HEIGHT;
          this._setLookAt(done.destPos, done.destTarget);
          this._applyWalkCamera();
        }
        if (this.onModeChange) this.onModeChange(this.mode);
      }
      return;
    }

    if (this.mode === 'orbit') {
      this.orbitControls.update();
      return;
    }

    this._updateWalkMovement(safeDt);
    this._applyWalkCamera();
  }

  getPlayerState() {
    const pos = this.mode === 'walk' ? this.playerPos : this.camera.position;
    const footY = this.mode === 'walk' ? this.footY : Math.max(0, pos.y - EYE_HEIGHT);
    const floorIdx =
      this.mode === 'walk' ? this.floorIndex : this._nearestFloorIndex(footY);
    const floorObj = this.floorLevels[floorIdx] || { id: 'REZ', label: 'REZ' };
    const currentRoom = this._findRoomAt(pos.x, pos.z, floorObj.id);

    let activeYaw = this.yaw;
    if (this.mode === 'orbit') {
      const dir = new THREE.Vector3();
      this.camera.getWorldDirection(dir);
      activeYaw = Math.atan2(-dir.x, -dir.z);
    }

    return {
      x: pos.x,
      y: pos.y,
      z: pos.z,
      footY,
      yaw: activeYaw,
      pitch: this.pitch,
      mode: this.mode,
      floorId: floorObj.id,
      floorLabel: floorObj.label,
      floorIndex: floorIdx,
      currentRoom,
      isPointerLocked: document.pointerLockElement === this.domElement
    };
  }

  dispose() {
    this._unbindEvents();
    this.orbitControls.dispose();
  }

  _updateWalkMovement(dt) {
    if (this.inputPaused) return;

    let forwardInput = this.virtualMove.forward;
    let strafeInput = this.virtualMove.strafe;

    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) forwardInput += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) forwardInput -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) strafeInput += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) strafeInput -= 1;

    if (Math.abs(forwardInput) < 0.001 && Math.abs(strafeInput) < 0.001) {
      return;
    }

    const forwardVec = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const rightVec = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));

    const moveDir = new THREE.Vector3()
      .addScaledVector(forwardVec, forwardInput)
      .addScaledVector(rightVec, strafeInput);

    if (moveDir.lengthSq() > 1e-6) {
      moveDir.normalize();
    }

    const sprint =
      this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') ? SPRINT_MULTIPLIER : 1.0;
    const step = WALK_SPEED * sprint * dt;

    const nextX = THREE.MathUtils.clamp(this.playerPos.x + moveDir.x * step, -42, 42);
    const nextZ = THREE.MathUtils.clamp(this.playerPos.z + moveDir.z * step, -36, 36);

    const activeColliders = this._getActiveColliders(this.footY);

    // Slide along X first, then Z
    let resolvedX = this.playerPos.x;
    if (!this._collidesAt(nextX, this.playerPos.z, activeColliders)) {
      resolvedX = nextX;
    }

    let resolvedZ = this.playerPos.z;
    if (!this._collidesAt(resolvedX, nextZ, activeColliders)) {
      resolvedZ = nextZ;
    }

    // Prevent stepping off the R1 balcony/alley into the double-height gym void
    if (this.floorIndex === 1 && resolvedX < -4.5 && Math.abs(resolvedZ) < 9.5) {
      const onBalconyZ = Math.abs(resolvedZ) <= 3.45;
      if (onBalconyZ) {
        resolvedX = Math.max(resolvedX, -6.0);
      } else {
        resolvedX = Math.max(resolvedX, -4.35);
      }
    }

    this.playerPos.x = resolvedX;
    this.playerPos.z = resolvedZ;

    // Update walkable stair / floor elevation
    const stairY = this._evaluateStairElevation(resolvedX, resolvedZ, this.footY);
    if (stairY !== null) {
      this.footY = stairY;
      this.floorIndex = this._nearestFloorIndex(this.footY);
    } else {
      // Snap cleanly to floor if leaving a stair near a landing
      const nearestIdx = this._nearestFloorIndex(this.footY);
      const targetFloorY = this._getFloorY(nearestIdx);
      if (Math.abs(this.footY - targetFloorY) < 0.75) {
        this.footY = targetFloorY;
        this.floorIndex = nearestIdx;
      }
      // Outside building footprint: ground level
      if (
        Math.abs(resolvedX) > 22.9 ||
        Math.abs(resolvedZ) > 9.9
      ) {
        this.footY = 0;
        this.floorIndex = 0;
      }
    }

    this.playerPos.y = this.footY + EYE_HEIGHT;
  }

  _getActiveColliders(footY) {
    const low = footY + 0.25;
    const high = footY + PLAYER_HEIGHT - 0.15;
    const result = [];
    for (let i = 0; i < this.colliders.length; i++) {
      const c = this.colliders[i];
      if (c.yMax > low && c.yMin < high) {
        result.push(c);
      }
    }
    return result;
  }

  _collidesAt(x, z, colliders) {
    const r = PLAYER_RADIUS;
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      if (
        x + r > c.xMin &&
        x - r < c.xMax &&
        z + r > c.zMin &&
        z - r < c.zMax
      ) {
        return true;
      }
    }
    return false;
  }

  _evaluateStairElevation(x, z, currentFootY) {
    let bestY = null;
    let bestDiff = Infinity;

    for (let i = 0; i < this.stairs.length; i++) {
      const s = this.stairs[i];
      const pad = 0.15;
      if (
        x < s.xMin - pad ||
        x > s.xMax + pad ||
        z < s.zMin - pad ||
        z > s.zMax + pad
      ) {
        continue;
      }

      const yMin = s.yMin ?? Math.min(s.yStart ?? 0, s.yEnd ?? 0);
      const yMax = s.yMax ?? Math.max(s.yStart ?? 0, s.yEnd ?? 3.6);
      if (currentFootY < yMin - 0.9 || currentFootY > yMax + 0.9) {
        continue;
      }

      let candidateY = null;
      if (typeof s.evalY === 'function') {
        candidateY = s.evalY(x, z);
      } else if (s.dir === 0) {
        candidateY = s.yStart ?? yMin;
      } else if (s.axis === 'x') {
        const span = Math.max(0.01, s.xMax - s.xMin);
        const rawT = THREE.MathUtils.clamp((x - s.xMin) / span, 0, 1);
        const t = s.dir === -1 ? 1 - rawT : rawT;
        const y0 = s.yStart ?? yMin;
        const y1 = s.yEnd ?? yMax;
        candidateY = y0 + t * (y1 - y0);
      } else if (s.axis === 'z') {
        const span = Math.max(0.01, s.zMax - s.zMin);
        const rawT = THREE.MathUtils.clamp((z - s.zMin) / span, 0, 1);
        const t = s.dir === -1 ? 1 - rawT : rawT;
        const y0 = s.yStart ?? yMin;
        const y1 = s.yEnd ?? yMax;
        candidateY = y0 + t * (y1 - y0);
      } else {
        candidateY = yMin;
      }

      if (candidateY !== null) {
        const diff = Math.abs(candidateY - currentFootY);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestY = candidateY;
        }
      }
    }

    return bestDiff <= 1.15 ? bestY : null;
  }

  _getFloorY(index) {
    const lvl = this.floorLevels[index];
    return lvl ? lvl.floorY : index * 3.6;
  }

  _nearestFloorIndex(footY) {
    if (!this.floorLevels.length) return 0;
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < this.floorLevels.length; i++) {
      const d = Math.abs(footY - this.floorLevels[i].floorY);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    return bestIdx;
  }

  _findRoomAt(x, z, floorId) {
    // Check inside building bounds first
    let fallback = null;
    for (let i = 0; i < this.rooms.length; i++) {
      const r = this.rooms[i];
      if (r.floor !== floorId && !(r.id === 'salle-de-sport' && floorId === 'R1')) {
        continue;
      }
      if (x >= r.xMin && x <= r.xMax && z >= r.zMin && z <= r.zMax) {
        if (r.category !== 'circulation') {
          return r;
        }
        fallback = r;
      }
    }
    if (fallback) return fallback;

    if (Math.abs(x) <= 25.5 && Math.abs(z) <= 12.5) {
      return { id: 'courtyard', name: 'Parvis & Cour (51×25 m)', label: 'Parvis École' };
    }
    if (z > 12.5) {
      return { id: 'rue-1', name: 'RUE PRINCIPALE (51 m · ONO–ESE)', label: 'RUE PRINCIPALE' };
    }
    if (z < -12.5) {
      return { id: 'voisin-nord', name: 'VOISIN NORD (Limite Mitoyenne)', label: 'VOISIN NORD' };
    }
    return { id: 'site', name: 'Site École 1 275 m² (51×25 m)', label: 'Site 1 275 m²' };
  }

  _setLookAt(pos, target) {
    const dx = target.x - pos.x;
    const dy = target.y - pos.y;
    const dz = target.z - pos.z;
    this.yaw = Math.atan2(-dx, -dz);
    const horiz = Math.max(0.001, Math.hypot(dx, dz));
    this.pitch = THREE.MathUtils.clamp(Math.atan2(dy, horiz), -PITCH_LIMIT, PITCH_LIMIT);
  }

  _syncYawPitchFromCamera() {
    const dir = new THREE.Vector3();
    this.camera.getWorldDirection(dir);
    this.yaw = Math.atan2(-dir.x, -dir.z);
    const horiz = Math.max(0.001, Math.hypot(dir.x, dir.z));
    this.pitch = THREE.MathUtils.clamp(Math.atan2(dir.y, horiz), -PITCH_LIMIT, PITCH_LIMIT);
  }

  _applyWalkCamera() {
    this.camera.position.copy(this.playerPos);
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y = this.yaw;
    this.camera.rotation.x = this.pitch;
    this.camera.rotation.z = 0;
  }

  _bindEvents() {
    this._onKeyDown = (e) => {
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') {
        return;
      }
      if (this.inputPaused) return;

      this.keys.add(e.code);

      if (this.mode === 'walk') {
        if (e.code === 'KeyE' || e.code === 'PageUp') {
          this.stepFloor(1);
        } else if (e.code === 'KeyQ' || e.code === 'PageDown') {
          this.stepFloor(-1);
        } else if (e.code === 'KeyL') {
          if (document.pointerLockElement === this.domElement) {
            this.exitPointerLock();
          } else {
            this.requestPointerLock();
          }
        }
      }
    };

    this._onKeyUp = (e) => {
      this.keys.delete(e.code);
    };

    this._onBlur = () => {
      this.keys.clear();
      this.isDragging = false;
    };

    this._onPointerDown = (e) => {
      if (this.mode !== 'walk' || this.inputPaused) return;
      if (e.button !== 0) return;
      this.isDragging = true;
      this.lastPointer.x = e.clientX;
      this.lastPointer.y = e.clientY;
    };

    this._onPointerMove = (e) => {
      if (this.mode !== 'walk' || this.inputPaused) return;

      if (document.pointerLockElement === this.domElement) {
        this.yaw -= e.movementX * LOOK_SENSITIVITY_LOCK;
        this.pitch = THREE.MathUtils.clamp(
          this.pitch - e.movementY * LOOK_SENSITIVITY_LOCK,
          -PITCH_LIMIT,
          PITCH_LIMIT
        );
        return;
      }

      if (!this.isDragging) return;
      const dx = e.clientX - this.lastPointer.x;
      const dy = e.clientY - this.lastPointer.y;
      this.lastPointer.x = e.clientX;
      this.lastPointer.y = e.clientY;

      this.yaw -= dx * LOOK_SENSITIVITY_DRAG;
      this.pitch = THREE.MathUtils.clamp(
        this.pitch - dy * LOOK_SENSITIVITY_DRAG,
        -PITCH_LIMIT,
        PITCH_LIMIT
      );
    };

    this._onPointerUp = () => {
      this.isDragging = false;
    };

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);
    this.domElement.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
  }

  _unbindEvents() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('blur', this._onBlur);
    this.domElement.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
  }
}
