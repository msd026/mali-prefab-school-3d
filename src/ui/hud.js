function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtUSD(n) {
  return '$' + Math.round(Number(n) || 0).toLocaleString('en-US');
}

function fmtXOF(n) {
  const millions = (Number(n) || 0) / 1_000_000;
  return `${millions.toFixed(1)} M FCFA`;
}

const ROOM_CATEGORY_COLORS = {
  gym: 'rgba(230, 126, 53, 0.34)',
  circulation: 'rgba(148, 163, 184, 0.22)',
  classroom: 'rgba(56, 189, 248, 0.25)',
  admin: 'rgba(245, 158, 11, 0.28)',
  library: 'rgba(168, 85, 247, 0.28)',
  parking: 'rgba(100, 116, 139, 0.34)',
  stair: 'rgba(45, 212, 191, 0.30)',
  restroom: 'rgba(99, 102, 241, 0.25)',
  staff: 'rgba(236, 72, 153, 0.24)',
  balcony: 'rgba(251, 191, 36, 0.28)'
};

export function createHUD({
  controller,
  costData,
  materialSpecs,
  rooms = [],
  teleports = [],
  floorLevels = [],
  onFloorCutaway,
  onXRayToggle,
  onTeleport
}) {
  const root = document.createElement('div');
  root.className = 'hud-root';

  let activeFloorCutaway = 'ALL'; // 'ALL' | 'R3' | 'R2' | 'R1' | 'REZ'
  let isXRay = false;
  let isCutawayMode = false;
  let activeTeleportId = teleports[0]?.id || null;
  let selectedTierId = costData?.scenarios?.[1]?.id || costData?.scenarios?.[0]?.id || 'standard';
  let minimapClickedRoom = null;
  let lastBadgeKey = '';

  // ---- TOP BAR ----
  const topbar = document.createElement('header');
  topbar.className = 'hud-panel hud-topbar';
  topbar.innerHTML = `
    <div class="brand-block">
      <div class="brand-badge"></div>
      <div>
        <div class="brand-title">École Modulaire R+3 — Mali (1,500 m²)</div>
        <div class="brand-subtitle">Acier Préfabriqué Q355B · 23 Classes · Gymnase 400 m² · Solaire PV</div>
      </div>
    </div>
    <div class="topbar-controls">
      <div class="seg-group" data-group="mode">
        <button class="hud-btn" data-mode="walk">Walk Inside</button>
        <button class="hud-btn active" data-mode="orbit">Orbit</button>
        <button class="hud-btn" data-mode="cutaway">Cutaway</button>
      </div>
      <div class="seg-group" data-group="floor">
        <button class="hud-btn active" data-floor="ALL">All</button>
        <button class="hud-btn" data-floor="R3">R3</button>
        <button class="hud-btn" data-floor="R2">R2</button>
        <button class="hud-btn" data-floor="R1">R1</button>
        <button class="hud-btn" data-floor="REZ">REZ</button>
      </div>
      <button class="hud-btn pill" data-action="xray">X-Ray Prefab</button>
      <button class="hud-btn pill" data-action="lock-mouse" title="Verrouiller la souris en mode Walk (touche L)">Lock Mouse</button>
      <button class="hud-btn cta" data-action="cost-modal">Cost &amp; Feasibility</button>
    </div>
  `;
  root.appendChild(topbar);

  // ---- BOTTOM BAR GRID ----
  const bottom = document.createElement('div');
  bottom.className = 'hud-bottom';

  // Bottom Left
  const bottomLeft = document.createElement('div');
  bottomLeft.className = 'hud-bottom-left';

  const inspectorCard = document.createElement('div');
  inspectorCard.className = 'hud-panel inspector-card hidden';
  inspectorCard.innerHTML = `
    <div class="inspector-header">
      <div>
        <div class="inspector-kicker">Inspecteur Matériau Préfab</div>
        <div class="inspector-title" data-el="insp-name"></div>
      </div>
      <button class="inspector-close" type="button" title="Fermer">&times;</button>
    </div>
    <div class="inspector-row"><strong>Spéc. Chine :</strong> <span data-el="insp-spec"></span></div>
    <div class="inspector-row"><strong>Dimensions :</strong> <span data-el="insp-dim"></span></div>
    <div class="inspector-row"><strong>Thermique / Acoustique :</strong> <span data-el="insp-ta"></span></div>
    <div class="inspector-row"><strong>Usage :</strong> <span data-el="insp-usage"></span></div>
    <div class="inspector-cost" data-el="insp-cost"></div>
  `;
  bottomLeft.appendChild(inspectorCard);

  const locationCard = document.createElement('div');
  locationCard.className = 'hud-panel location-card';
  locationCard.innerHTML = `
    <div class="location-row">
      <span class="floor-tag" data-el="floor-tag">REZ</span>
      <span class="room-name" data-el="room-name">Façade RUE 1</span>
    </div>
    <div class="control-hint" data-el="control-hint">
      Orbit : Glisser pour pivoter · Molette pour zoomer · Clic court sur un mur/poutre pour inspecter
    </div>
  `;
  bottomLeft.appendChild(locationCard);

  const walkpadCard = document.createElement('div');
  walkpadCard.className = 'hud-panel walkpad-card';
  walkpadCard.innerHTML = `
    <div class="walkpad-grid">
      <div></div>
      <button class="pad-btn" data-move="fwd" title="Avancer (W / ↑)">▲</button>
      <div></div>
      <button class="pad-btn" data-move="left" title="Gauche (A / ←)">◀</button>
      <button class="pad-btn" data-move="back" title="Reculer (S / ↓)">▼</button>
      <button class="pad-btn" data-move="right" title="Droite (D / →)">▶</button>
    </div>
    <div class="walkpad-floors">
      <button class="hud-btn" data-step="1" title="Monter d'un étage (E)">Étage + (E)</button>
      <button class="hud-btn" data-step="-1" title="Descendre d'un étage (Q)">Étage − (Q)</button>
    </div>
  `;
  bottomLeft.appendChild(walkpadCard);
  bottom.appendChild(bottomLeft);

  // Bottom Center: Teleport Bar
  const teleportBar = document.createElement('nav');
  teleportBar.className = 'hud-panel teleport-bar';
  teleportBar.setAttribute('aria-label', 'Points de vue rapides');
  teleports.forEach((tp) => {
    const btn = document.createElement('button');
    btn.className = 'teleport-btn' + (tp.id === activeTeleportId ? ' active' : '');
    btn.dataset.teleportId = tp.id;
    btn.title = tp.description || tp.label;
    btn.textContent = tp.label;
    teleportBar.appendChild(btn);
  });
  bottom.appendChild(teleportBar);

  // Bottom Right: 2D Minimap
  const minimapCard = document.createElement('div');
  minimapCard.className = 'hud-panel minimap-card';
  minimapCard.innerHTML = `
    <div class="minimap-header">
      <span>Plan 2D Temps Réel</span>
      <span class="minimap-floor" data-el="mini-floor">REZ (RDC)</span>
    </div>
    <canvas class="minimap-canvas" width="266" height="126"></canvas>
    <div class="minimap-caption">
      <span>RUE 2 (haut) · RUE 1 (bas)</span>
      <span class="minimap-selected" data-el="mini-selected">Clic pièce pour info</span>
    </div>
  `;
  bottom.appendChild(minimapCard);

  root.appendChild(bottom);

  // ---- COST & FEASIBILITY MODAL ----
  const modalBackdrop = document.createElement('div');
  modalBackdrop.className = 'modal-backdrop hidden';
  modalBackdrop.innerHTML = `
    <div class="modal-dialog" role="dialog" aria-modal="true" aria-label="Étude de Coût & Faisabilité Mali">
      <div class="modal-header">
        <div>
          <div class="modal-title">Étude de Coût &amp; Faisabilité — École Modulaire R+3 Mali</div>
          <div class="modal-subtitle" data-el="modal-rate-note"></div>
        </div>
        <button class="hud-btn pill" data-action="close-modal">Fermer ✕</button>
      </div>
      <div class="modal-body" data-el="modal-body"></div>
    </div>
  `;
  root.appendChild(modalBackdrop);
  document.body.appendChild(root);

  // Cache DOM refs
  const modeButtons = topbar.querySelectorAll('[data-mode]');
  const floorButtons = topbar.querySelectorAll('[data-floor]');
  const xrayBtn = topbar.querySelector('[data-action="xray"]');
  const lockMouseBtn = topbar.querySelector('[data-action="lock-mouse"]');
  const costModalBtn = topbar.querySelector('[data-action="cost-modal"]');

  const floorTagEl = locationCard.querySelector('[data-el="floor-tag"]');
  const roomNameEl = locationCard.querySelector('[data-el="room-name"]');
  const controlHintEl = locationCard.querySelector('[data-el="control-hint"]');

  const inspNameEl = inspectorCard.querySelector('[data-el="insp-name"]');
  const inspSpecEl = inspectorCard.querySelector('[data-el="insp-spec"]');
  const inspDimEl = inspectorCard.querySelector('[data-el="insp-dim"]');
  const inspTaEl = inspectorCard.querySelector('[data-el="insp-ta"]');
  const inspUsageEl = inspectorCard.querySelector('[data-el="insp-usage"]');
  const inspCostEl = inspectorCard.querySelector('[data-el="insp-cost"]');
  const inspCloseBtn = inspectorCard.querySelector('.inspector-close');

  const miniCanvas = minimapCard.querySelector('.minimap-canvas');
  const miniCtx = miniCanvas.getContext('2d');
  const miniFloorEl = minimapCard.querySelector('[data-el="mini-floor"]');
  const miniSelectedEl = minimapCard.querySelector('[data-el="mini-selected"]');

  const modalBodyEl = modalBackdrop.querySelector('[data-el="modal-body"]');
  const modalRateNoteEl = modalBackdrop.querySelector('[data-el="modal-rate-note"]');
  const closeModalBtn = modalBackdrop.querySelector('[data-action="close-modal"]');

  // ---- SYNC HELPERS ----
  function syncModeButtons(mode) {
    modeButtons.forEach((btn) => {
      const m = btn.dataset.mode;
      if (m === 'cutaway') {
        btn.classList.toggle('active', isCutawayMode);
      } else if (m === 'orbit') {
        btn.classList.toggle('active', mode === 'orbit' && !isCutawayMode);
      } else {
        btn.classList.toggle('active', mode === m);
      }
    });
  }

  function setFloorCutawayState(floorKey) {
    activeFloorCutaway = floorKey;
    isCutawayMode = floorKey !== 'ALL';
    floorButtons.forEach((b) => {
      b.classList.toggle('active', b.dataset.floor === floorKey);
    });
    if (onFloorCutaway) onFloorCutaway(floorKey);
    syncModeButtons(controller.mode);
  }

  function renderCostModal() {
    if (!costData) return;
    modalRateNoteEl.textContent = costData.currencyRates?.rateDateNote || '';

    const metrics = costData.projectMetrics || {};
    const scenarios = costData.scenarios || [];
    const activeScenario = scenarios.find((s) => s.id === selectedTierId) || scenarios[0];
    const logistics = costData.containerLogistics || {};
    const comp = costData.comparisonConcreteVsPrefab || {};
    const advisories = costData.engineeringAdvisories || [];

    modalBodyEl.innerHTML = `
      <div class="kpi-strip">
        <div class="kpi-box"><div class="kpi-label">Parcelle Totale</div><div class="kpi-value">${(metrics.plotAreaM2 || 1500).toLocaleString('fr-FR')} m²</div></div>
        <div class="kpi-box"><div class="kpi-label">Emprise RDC</div><div class="kpi-value">${(metrics.footprintM2 || 1000).toLocaleString('fr-FR')} m²</div></div>
        <div class="kpi-box"><div class="kpi-label">Surface Brute (SHOB R+3)</div><div class="kpi-value">${(metrics.grossFloorAreaM2 || 4000).toLocaleString('fr-FR')} m²</div></div>
        <div class="kpi-box"><div class="kpi-label">Salles de Classe</div><div class="kpi-value">${metrics.classroomsCount || 23} (+ Gymnase)</div></div>
        <div class="kpi-box"><div class="kpi-label">Capacité Estimée</div><div class="kpi-value">${metrics.estimatedStudentCapacity || 920} élèves</div></div>
      </div>

      <div>
        <div class="modal-section-title">1. Choix du Scénario Budgétaire (3 Niveaux)</div>
        <div class="tier-tabs">
          ${scenarios
            .map(
              (sc) => `
            <button type="button" class="tier-card ${sc.id === activeScenario?.id ? 'active' : ''}" data-tier-id="${esc(sc.id)}">
              <div class="tier-top">
                <span class="tier-name">${esc(sc.name)}</span>
                <span class="tier-badge">${esc(sc.badge)}</span>
              </div>
              <div class="tier-price">${fmtUSD(sc.totalUSD)} <span style="font-size:12px;font-weight:500;color:#94a3b8;">(${esc(sc.costPerM2USD)} $/m²)</span></div>
              <div class="tier-xof">${fmtXOF(sc.totalXOF)}</div>
              <div class="tier-desc">${esc(sc.description)}</div>
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      <div>
        <div class="modal-section-title">2. Décomposition des Coûts — ${esc(activeScenario?.name)}</div>
        <div class="breakdown-list">
          ${(activeScenario?.breakdown || [])
            .map(
              (item) => `
            <div class="breakdown-item">
              <div class="breakdown-head">
                <span>${esc(item.label)} (${esc(item.pct)}%)</span>
                <span class="breakdown-amounts">${fmtUSD(item.usd)} · ${fmtXOF(item.xof)}</span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, Number(item.pct) || 0)}%"></div></div>
              <div class="breakdown-note">${esc(item.notes)}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="two-col-grid">
        <div class="info-card">
          <div class="modal-section-title">3. Logistique Conteneurs Chine → Bamako</div>
          <ul class="info-list">
            <li><strong>Volume expédié :</strong> ${esc(logistics.containers40HQ)} × conteneurs 40'HQ (~${esc(logistics.estimatedSteelTons)} t acier/bac, ${esc(logistics.estimatedPanelM2)} m² panneaux)</li>
            <li><strong>Corridor :</strong> ${esc(logistics.route)}</li>
            <li><strong>Fret maritime (Chine → Port) :</strong> ${fmtUSD(logistics.oceanFreightPerContainerUSD)} / 40'HQ</li>
            <li><strong>Transit &amp; Camionnage (Port → Bamako) :</strong> ${fmtUSD(logistics.overlandTruckingPerContainerUSD)} / 40'HQ</li>
            <li><strong>Total Logistique (Standard) :</strong> ${fmtUSD(logistics.totalLogisticsUSD)} · Délai transit : ~${esc(logistics.leadTimeWeeks)} semaines</li>
          </ul>
        </div>

        <div class="info-card">
          <div class="modal-section-title">4. Comparatif Préfab Acier vs. Béton Local</div>
          <table class="compare-table">
            <thead>
              <tr><th>Critère</th><th>Préfab Acier Q355B</th><th>Béton Armé Local</th></tr>
            </thead>
            <tbody>
              <tr><td>Délai global</td><td><strong>~${esc(comp.prefabMonths)} mois</strong></td><td>~${esc(comp.concreteMonths)} mois</td></tr>
              <tr><td>Budget estimé (4 000 m²)</td><td><strong>${fmtUSD(comp.prefabCostUSD)}</strong></td><td>${fmtUSD(comp.concreteCostUSD)}</td></tr>
              <tr><td>Portée Gymnase 20 m</td><td>Treillis Warren CNC</td><td>Précontraint complexe</td></tr>
              <tr><td>Chantier 1 500 m²</td><td>Sec, propre, grue</td><td>Coffrage lourd &amp; bruit</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <div class="modal-section-title">5. Recommandations Techniques Critiques (Climat &amp; Structure Mali)</div>
        <div class="advisory-list">
          ${advisories
            .map((adv) => {
              const sevClass =
                adv.severity === 'critical'
                  ? 'sev-critical'
                  : adv.severity === 'high'
                    ? 'sev-high'
                    : 'sev-medium';
              return `
              <div class="advisory-card">
                <div class="advisory-head">
                  <span class="sev-pill ${sevClass}">${esc(adv.severity)}</span>
                  <span class="advisory-title">${esc(adv.title)}</span>
                </div>
                <div class="advisory-detail">${esc(adv.detail)}</div>
              </div>
            `;
            })
            .join('')}
        </div>
      </div>
    `;

    modalBodyEl.querySelectorAll('[data-tier-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedTierId = btn.dataset.tierId;
        renderCostModal();
      });
    });
  }

  function openCostModal() {
    renderCostModal();
    modalBackdrop.classList.remove('hidden');
    controller.exitPointerLock();
    controller.setInputPaused(true);
  }

  function closeCostModal() {
    modalBackdrop.classList.add('hidden');
    controller.setInputPaused(false);
  }

  // ---- TOPBAR & TELEPORT EVENTS ----
  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.mode;
      if (target === 'walk') {
        isCutawayMode = false;
        if (activeFloorCutaway !== 'ALL') {
          setFloorCutawayState('ALL');
        }
        controller.setMode('walk');
        syncModeButtons('walk');
      } else if (target === 'orbit') {
        isCutawayMode = false;
        if (activeFloorCutaway !== 'ALL') {
          setFloorCutawayState('ALL');
        }
        controller.setMode('orbit');
        syncModeButtons('orbit');
      } else if (target === 'cutaway') {
        isCutawayMode = true;
        controller.setMode('orbit');
        const nextCut = activeFloorCutaway === 'ALL' ? 'R1' : activeFloorCutaway;
        setFloorCutawayState(nextCut);
        if (onTeleport) {
          onTeleport({
            id: 'cutaway-view',
            mode: 'orbit',
            pos: [26, 26, 28],
            target: [0, 3.0, 0]
          });
        }
      }
    });
  });

  floorButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setFloorCutawayState(btn.dataset.floor);
    });
  });

  xrayBtn.addEventListener('click', () => {
    isXRay = !isXRay;
    xrayBtn.classList.toggle('active', isXRay);
    if (onXRayToggle) onXRayToggle(isXRay);
  });

  lockMouseBtn.addEventListener('click', () => {
    if (document.pointerLockElement) {
      controller.exitPointerLock();
    } else {
      controller.requestPointerLock();
      syncModeButtons('walk');
    }
  });

  costModalBtn.addEventListener('click', openCostModal);
  closeModalBtn.addEventListener('click', closeCostModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeCostModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && !modalBackdrop.classList.contains('hidden')) {
      closeCostModal();
    }
  });

  inspCloseBtn.addEventListener('click', () => {
    inspectorCard.classList.add('hidden');
  });

  teleportBar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-teleport-id]');
    if (!btn) return;
    const tp = teleports.find((t) => t.id === btn.dataset.teleportId);
    if (!tp) return;
    activeTeleportId = tp.id;
    teleportBar.querySelectorAll('.teleport-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.teleportId === activeTeleportId);
    });
    if (tp.mode === 'walk' && activeFloorCutaway !== 'ALL') {
      setFloorCutawayState('ALL');
    }
    if (onTeleport) {
      onTeleport(tp);
    } else {
      controller.teleportTo(tp);
    }
  });

  // ---- ON-SCREEN WALK PAD ----
  const moveMap = {
    fwd: [1, 0],
    back: [-1, 0],
    left: [0, -1],
    right: [0, 1]
  };

  walkpadCard.querySelectorAll('[data-move]').forEach((btn) => {
    const vec = moveMap[btn.dataset.move];
    const startMove = (e) => {
      e.preventDefault();
      if (controller.mode !== 'walk') {
        controller.setMode('walk');
        syncModeButtons('walk');
      }
      controller.setVirtualMove(vec[0], vec[1]);
    };
    const stopMove = () => controller.setVirtualMove(0, 0);
    btn.addEventListener('pointerdown', startMove);
    btn.addEventListener('pointerup', stopMove);
    btn.addEventListener('pointerleave', stopMove);
    btn.addEventListener('pointercancel', stopMove);
  });

  walkpadCard.querySelectorAll('[data-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (controller.mode !== 'walk') {
        controller.setMode('walk');
        syncModeButtons('walk');
      }
      controller.stepFloor(Number(btn.dataset.step));
    });
  });

  // ---- MINIMAP CLICK ----
  const MINI_W = miniCanvas.width;
  const MINI_H = miniCanvas.height;
  const PAD_X = 14;
  const PAD_Y = 14;
  const MAP_X_MIN = -25;
  const MAP_X_MAX = 25;
  const MAP_Z_MIN = -10;
  const MAP_Z_MAX = 10;

  function worldToMini(x, z) {
    const nx = (x - MAP_X_MIN) / (MAP_X_MAX - MAP_X_MIN);
    const nz = (z - MAP_Z_MIN) / (MAP_Z_MAX - MAP_Z_MIN);
    return {
      cx: PAD_X + nx * (MINI_W - PAD_X * 2),
      cy: PAD_Y + nz * (MINI_H - PAD_Y * 2)
    };
  }

  function miniToWorld(cx, cy) {
    const nx = (cx - PAD_X) / (MINI_W - PAD_X * 2);
    const nz = (cy - PAD_Y) / (MINI_H - PAD_Y * 2);
    return {
      x: MAP_X_MIN + nx * (MAP_X_MAX - MAP_X_MIN),
      z: MAP_Z_MIN + nz * (MAP_Z_MAX - MAP_Z_MIN)
    };
  }

  miniCanvas.addEventListener('click', (e) => {
    const rect = miniCanvas.getBoundingClientRect();
    const scaleX = MINI_W / rect.width;
    const scaleY = MINI_H / rect.height;
    const cx = (e.clientX - rect.left) * scaleX;
    const cy = (e.clientY - rect.top) * scaleY;
    const { x, z } = miniToWorld(cx, cy);
    const state = controller.getPlayerState();
    const activeFloor = state.floorId || 'REZ';

    const hit = rooms.find(
      (r) =>
        (r.floor === activeFloor || (r.id === 'salle-de-sport' && activeFloor === 'R1')) &&
        x >= r.xMin &&
        x <= r.xMax &&
        z >= r.zMin &&
        z <= r.zMax &&
        r.category !== 'circulation'
    );
    if (hit) {
      minimapClickedRoom = hit;
      miniSelectedEl.textContent = `${hit.floor} · ${hit.name}`;
    } else {
      minimapClickedRoom = null;
      miniSelectedEl.textContent = `X:${x.toFixed(1)}m Z:${z.toFixed(1)}m`;
    }
  });

  function drawMinimap(state) {
    const activeFloor = state.floorId || 'REZ';
    miniCtx.clearRect(0, 0, MINI_W, MINI_H);

    // Subtle site background
    miniCtx.fillStyle = '#091018';
    miniCtx.fillRect(0, 0, MINI_W, MINI_H);

    // RUE 2 / RUE 1 indicators
    miniCtx.fillStyle = 'rgba(148, 163, 184, 0.35)';
    miniCtx.font = '600 8px Inter, sans-serif';
    miniCtx.textAlign = 'center';
    miniCtx.fillText('▲ RUE 2 (ARRIÈRE)', MINI_W * 0.5, 9);
    miniCtx.fillText('▼ RUE 1 (FAÇADE)', MINI_W * 0.5, MINI_H - 4);

    // Building footprint frame
    const topLeft = worldToMini(-25, -10);
    const botRight = worldToMini(25, 10);
    miniCtx.strokeStyle = 'rgba(255,255,255,0.22)';
    miniCtx.lineWidth = 1;
    miniCtx.strokeRect(
      topLeft.cx,
      topLeft.cy,
      botRight.cx - topLeft.cx,
      botRight.cy - topLeft.cy
    );

    // Rooms on active floor
    const floorRooms = rooms.filter(
      (r) => r.floor === activeFloor || (r.id === 'salle-de-sport' && activeFloor === 'R1')
    );

    floorRooms.forEach((r) => {
      const p0 = worldToMini(r.xMin, r.zMin);
      const p1 = worldToMini(r.xMax, r.zMax);
      const w = p1.cx - p0.cx;
      const h = p1.cy - p0.cy;

      const isCurrent = state.currentRoom && state.currentRoom.id === r.id;
      const isSelected = minimapClickedRoom && minimapClickedRoom.id === r.id;

      miniCtx.fillStyle = isCurrent
        ? 'rgba(245, 158, 11, 0.36)'
        : ROOM_CATEGORY_COLORS[r.category] || 'rgba(255,255,255,0.12)';
      miniCtx.fillRect(p0.cx, p0.cy, w, h);

      miniCtx.strokeStyle = isSelected
        ? '#2dd4bf'
        : isCurrent
          ? '#fbbf24'
          : 'rgba(255,255,255,0.24)';
      miniCtx.lineWidth = isSelected || isCurrent ? 1.4 : 0.7;
      miniCtx.strokeRect(p0.cx, p0.cy, w, h);

      // Door gaps
      if (Array.isArray(r.doors)) {
        miniCtx.strokeStyle = '#fbbf24';
        miniCtx.lineWidth = 1.6;
        r.doors.forEach((d) => {
          if (d.axis === 'z') {
            const a = worldToMini(d.min, d.coord);
            const b = worldToMini(d.max, d.coord);
            miniCtx.beginPath();
            miniCtx.moveTo(a.cx, a.cy);
            miniCtx.lineTo(b.cx, b.cy);
            miniCtx.stroke();
          } else if (d.axis === 'x') {
            const a = worldToMini(d.coord, d.min);
            const b = worldToMini(d.coord, d.max);
            miniCtx.beginPath();
            miniCtx.moveTo(a.cx, a.cy);
            miniCtx.lineTo(b.cx, b.cy);
            miniCtx.stroke();
          }
        });
      }

      // Label
      if (w > 18 && h > 12 && r.category !== 'circulation') {
        miniCtx.fillStyle = '#e2e8f0';
        miniCtx.font = '600 8px Inter, sans-serif';
        miniCtx.textAlign = 'center';
        miniCtx.textBaseline = 'middle';
        const shortLabel = (r.label || r.name || '')
          .replace('Salle de sport (20×20m)', 'GYM')
          .replace('PARKING (Couvert)', 'PARKING')
          .replace('Entrée & Admin', 'ADMIN')
          .replace('Bibliothèque / Réunion', 'BIBLIO')
          .replace('Escalier ', 'Esc.');
        miniCtx.fillText(shortLabel, p0.cx + w * 0.5, p0.cy + h * 0.5, w - 3);
      }
    });

    // Player cone + dot
    const p = worldToMini(state.x, state.z);
    const fx = -Math.sin(state.yaw);
    const fz = -Math.cos(state.yaw);
    const angle = Math.atan2(fz, fx);

    miniCtx.save();
    miniCtx.translate(p.cx, p.cy);

    // Viewing cone
    miniCtx.beginPath();
    miniCtx.moveTo(0, 0);
    miniCtx.arc(0, 0, 22, angle - 0.45, angle + 0.45);
    miniCtx.closePath();
    const grad = miniCtx.createRadialGradient(0, 0, 2, 0, 0, 22);
    grad.addColorStop(0, 'rgba(45, 212, 191, 0.55)');
    grad.addColorStop(1, 'rgba(45, 212, 191, 0.02)');
    miniCtx.fillStyle = grad;
    miniCtx.fill();

    // Player dot
    miniCtx.beginPath();
    miniCtx.arc(0, 0, 4, 0, Math.PI * 2);
    miniCtx.fillStyle = '#2dd4bf';
    miniCtx.fill();
    miniCtx.lineWidth = 1.5;
    miniCtx.strokeStyle = '#0b1117';
    miniCtx.stroke();
    miniCtx.restore();
  }

  // ---- PUBLIC API ----
  function showMaterialInspector(materialKey) {
    const spec = materialSpecs?.[materialKey];
    if (!spec) return;
    inspNameEl.textContent = spec.name || materialKey;
    inspSpecEl.textContent = spec.chineseSpec || '—';
    inspDimEl.textContent = spec.dimensions || '—';
    inspTaEl.textContent = spec.thermalAcoustic || '—';
    inspUsageEl.textContent = spec.usage || '—';
    inspCostEl.textContent = `Coût indicatif : ${spec.unitCostHint || 'Sur devis'}`;
    inspectorCard.classList.remove('hidden');
  }

  function hideMaterialInspector() {
    inspectorCard.classList.add('hidden');
  }

  function update(playerState) {
    const state = playerState || controller.getPlayerState();
    const badgeKey = `${state.floorId}|${state.currentRoom?.name}|${state.mode}|${state.isPointerLocked}|${isCutawayMode}`;

    if (badgeKey !== lastBadgeKey) {
      lastBadgeKey = badgeKey;
      floorTagEl.textContent = state.floorId || 'REZ';
      roomNameEl.textContent = state.currentRoom?.name || 'Site 1 500 m²';
      miniFloorEl.textContent = state.floorLabel || state.floorId || 'REZ';

      lockMouseBtn.classList.toggle('active', Boolean(state.isPointerLocked));
      lockMouseBtn.textContent = state.isPointerLocked ? 'Mouse Locked (Esc)' : 'Lock Mouse';

      if (state.mode === 'walk') {
        controlHintEl.textContent = state.isPointerLocked
          ? 'Souris verrouillée : bouger pour regarder · WASD/Flèches avancer · Shift courir · Q/E étage'
          : 'Walk : WASD/Flèches · Glisser souris pour regarder (ou Lock Mouse) · Q/E étage · Clic court = inspecter';
      } else {
        controlHintEl.textContent =
          'Orbit : Glisser pour pivoter · Molette zoom · Clic droit déplacer · Clic court sur surface = inspecter';
      }

      syncModeButtons(state.mode);
    }

    drawMinimap(state);
  }

  return {
    root,
    update,
    showMaterialInspector,
    hideMaterialInspector,
    openCostModal,
    closeCostModal,
    setFloorCutawayState
  };
}
