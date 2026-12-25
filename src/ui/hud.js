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
  maliMaterialSpecs,
  initialBuildSystem = 'mali',
  rooms = [],
  teleports = [],
  floorLevels = [],
  onFloorCutaway,
  onBuildSystemChange,
  onXRayToggle,
  onTeleport
}) {
  const root = document.createElement('div');
  root.className = 'hud-root';

  let activeBuildSystem = initialBuildSystem === 'prefab' ? 'prefab' : 'mali';
  let activeFloorCutaway = 'ALL'; // 'ALL' | 'R3' | 'R2' | 'R1' | 'REZ'
  let isXRay = false;
  let isCutawayMode = false;
  let activeTeleportId = teleports[0]?.id || null;
  let selectedTierId = costData?.scenarios?.[1]?.id || costData?.scenarios?.[0]?.id || 'standard';
  let selectedMaliTierId = costData?.maliScenarios?.[1]?.id || costData?.maliScenarios?.[0]?.id || 'mali-hybrid';
  let activeModalTab = activeBuildSystem === 'mali' ? 'mali' : 'prefab';
  let lastInspectedKey = null;
  let minimapClickedRoom = null;
  let lastBadgeKey = '';

  const finDefaults = costData?.financingPlan?.defaults || {
    budgetUSD: 1020000,
    downPct: 25,
    annualRatePct: 12,
    termYears: 10,
    tuitionPerStudentUSD: 660,
    netMarginPct: 35
  };
  const simState = { ...finDefaults };

  // ---- TOP BAR ----
  const topbar = document.createElement('header');
  topbar.className = 'hud-panel hud-topbar';
  topbar.innerHTML = `
    <div class="brand-block">
      <div class="brand-badge"></div>
      <div>
        <div class="brand-title">École R+3 — Mali (51×25 m · 1 275 m²)</div>
        <div class="brand-subtitle" data-el="brand-subtitle"></div>
      </div>
    </div>
    <div class="topbar-controls">
      <div class="seg-group system-group" data-group="build-system" title="Basculer entre construction locale Mali et Préfabriqué Chine">
        <button class="hud-btn ${activeBuildSystem === 'mali' ? 'active' : ''}" data-system="mali">🇲🇱 Béton Mali</button>
        <button class="hud-btn ${activeBuildSystem === 'prefab' ? 'active' : ''}" data-system="prefab">🇨🇳 Préfab Chine</button>
      </div>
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
      <button class="hud-btn pill" data-action="xray">X-Ray</button>
      <button class="hud-btn pill hide-mobile" data-action="lock-mouse" title="Verrouiller la souris en mode Walk (touche L)">Lock Mouse</button>
      <button class="hud-btn cta" data-action="cost-modal">💰 Coûts &amp; Financement</button>
      <button class="hud-btn pill" data-action="guide" title="Guide rapide d'utilisation">?</button>
    </div>
  `;
  root.appendChild(topbar);

  // ---- QUICK GUIDE POPOVER ----
  const guideCard = document.createElement('div');
  guideCard.className = 'hud-panel guide-popover hidden';
  guideCard.innerHTML = `
    <div class="guide-header">
      <div class="guide-title">Guide Rapide — Comment explorer votre projet</div>
      <button class="inspector-close" type="button" data-action="close-guide" title="Fermer">&times;</button>
    </div>
    <ol class="guide-steps">
      <li><strong>Comparer en 3D :</strong> Utilisez <em>🇲🇱 Béton Mali</em> vs <em>🇨🇳 Préfab Chine</em> en haut pour voir les deux façades et matériaux, puis cliquez sur n'importe quel mur/poutre pour voir son prix au Mali.</li>
      <li><strong>Visiter l'intérieur :</strong> Touchez un bouton rapide en bas (<em>Allée Centrale</em>, <em>Salle de sport</em>, <em>Classe S3</em>) ou passez en mode <em>Walk Inside</em> (touches/flèches ou pavé directionnel).</li>
      <li><strong>Voir les étages :</strong> Cliquez sur <em>Cutaway</em> ou <em>R3 / R2 / R1 / REZ</em> pour ouvrir le bâtiment étage par étage, et <em>X-Ray</em> pour voir la charpente et les treillis 18 m.</li>
      <li><strong>Simuler un financement :</strong> Ouvrez <em>💰 Coûts &amp; Financement</em> → onglet <em>🏦 Financement au Mali</em> pour simuler un prêt bancaire selon l'apport et comparer les options.</li>
    </ol>
  `;
  root.appendChild(guideCard);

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
        <div class="inspector-kicker" data-el="insp-kicker">Inspecteur Matériau</div>
        <div class="inspector-title" data-el="insp-name"></div>
      </div>
      <button class="inspector-close" type="button" title="Fermer">&times;</button>
    </div>
    <div class="inspector-row"><strong>Spécification :</strong> <span data-el="insp-spec"></span></div>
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
      <span class="room-name" data-el="room-name">Façade Rue (51 m)</span>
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
      <span>VOISIN NORD (haut) · RUE 51 m ONO–ESE (bas)</span>
      <span class="minimap-selected" data-el="mini-selected">Clic pièce pour info</span>
    </div>
  `;
  bottom.appendChild(minimapCard);

  root.appendChild(bottom);

  // ---- COST & FEASIBILITY MODAL ----
  const modalBackdrop = document.createElement('div');
  modalBackdrop.className = 'modal-backdrop hidden';
  modalBackdrop.innerHTML = `
    <div class="modal-dialog" role="dialog" aria-modal="true" aria-label="Coûts, Comparatif & Financement Mali">
      <div class="modal-header">
        <div>
          <div class="modal-title">Coûts, Comparatif &amp; Plan de Financement — École R+3 Mali</div>
          <div class="modal-subtitle" data-el="modal-rate-note"></div>
        </div>
        <button class="hud-btn pill" data-action="close-modal">Fermer ✕</button>
      </div>
      <div class="modal-tabs" role="tablist">
        <button type="button" class="modal-tab" data-modal-tab="mali">🇲🇱 Option Mali (Recommandée)</button>
        <button type="button" class="modal-tab" data-modal-tab="prefab">🇨🇳 Préfab Chine</button>
        <button type="button" class="modal-tab" data-modal-tab="compare">⚖️ Comparer Mali vs Chine</button>
        <button type="button" class="modal-tab" data-modal-tab="financing">🏦 Financement au Mali</button>
      </div>
      <div class="modal-body" data-el="modal-body"></div>
    </div>
  `;
  root.appendChild(modalBackdrop);
  document.body.appendChild(root);

  // Cache DOM refs
  const brandSubtitleEl = topbar.querySelector('[data-el="brand-subtitle"]');
  const systemButtons = topbar.querySelectorAll('[data-system]');
  const modeButtons = topbar.querySelectorAll('[data-mode]');
  const floorButtons = topbar.querySelectorAll('[data-floor]');
  const xrayBtn = topbar.querySelector('[data-action="xray"]');
  const lockMouseBtn = topbar.querySelector('[data-action="lock-mouse"]');
  const costModalBtn = topbar.querySelector('[data-action="cost-modal"]');
  const guideBtn = topbar.querySelector('[data-action="guide"]');
  const closeGuideBtn = guideCard.querySelector('[data-action="close-guide"]');

  const floorTagEl = locationCard.querySelector('[data-el="floor-tag"]');
  const roomNameEl = locationCard.querySelector('[data-el="room-name"]');
  const controlHintEl = locationCard.querySelector('[data-el="control-hint"]');

  const inspKickerEl = inspectorCard.querySelector('[data-el="insp-kicker"]');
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

  const modalTabButtons = modalBackdrop.querySelectorAll('[data-modal-tab]');
  const modalBodyEl = modalBackdrop.querySelector('[data-el="modal-body"]');
  const modalRateNoteEl = modalBackdrop.querySelector('[data-el="modal-rate-note"]');
  const closeModalBtn = modalBackdrop.querySelector('[data-action="close-modal"]');

  function syncBuildSystemUI() {
    systemButtons.forEach((b) => {
      b.classList.toggle('active', b.dataset.system === activeBuildSystem);
    });
    if (brandSubtitleEl) {
      brandSubtitleEl.textContent =
        activeBuildSystem === 'mali'
          ? 'Béton Armé Mali + Gymnase Acier 18 m · ~$1.02M (617M FCFA) · 12–14 mois'
          : 'Acier Préfabriqué Chine Q355B · ~$1.38M (835M FCFA) · 8–9 mois';
    }
    if (lastInspectedKey && !inspectorCard.classList.contains('hidden')) {
      showMaterialInspector(lastInspectedKey);
    }
  }
  syncBuildSystemUI();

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

  function calcLoanMetrics() {
    const usdToXof = costData?.currencyRates?.usdToXof || 605;
    const budget = Math.max(400000, Number(simState.budgetUSD) || 1020000);
    const downPct = Math.min(60, Math.max(10, Number(simState.downPct) || 25));
    const cashDown = Math.round(budget * (downPct / 100));
    const loanUSD = Math.max(0, budget - cashDown);
    const monthlyRate = (Number(simState.annualRatePct) || 12) / 100 / 12;
    const nMonths = Math.max(12, (Number(simState.termYears) || 10) * 12);

    const monthlyPaymentUSD =
      loanUSD === 0
        ? 0
        : monthlyRate === 0
          ? loanUSD / nMonths
          : (loanUSD * (monthlyRate * Math.pow(1 + monthlyRate, nMonths))) /
            (Math.pow(1 + monthlyRate, nMonths) - 1);

    const annualDebtServiceUSD = monthlyPaymentUSD * 12;
    const annualTuitionNetPerStudent =
      (Number(simState.tuitionPerStudentUSD) || 660) * ((Number(simState.netMarginPct) || 35) / 100);
    const studentsNeeded = Math.ceil(annualDebtServiceUSD / Math.max(100, annualTuitionNetPerStudent));

    return {
      usdToXof,
      budget,
      downPct,
      cashDown,
      loanUSD,
      monthlyPaymentUSD,
      monthlyPaymentXOF: monthlyPaymentUSD * usdToXof,
      annualDebtServiceUSD,
      studentsNeeded
    };
  }

  function updateSimulatorOutputs() {
    const outLoanEl = modalBodyEl.querySelector('[data-sim-out="loan"]');
    if (!outLoanEl) return;
    const m = calcLoanMetrics();

    const setVal = (key, text) => {
      const el = modalBodyEl.querySelector(`[data-sim-out="${key}"]`);
      if (el) el.textContent = text;
    };
    setVal('budget-val', `${fmtUSD(m.budget)} (${fmtXOF(m.budget * m.usdToXof)})`);
    setVal('down-val', `${m.downPct} % (${fmtUSD(m.cashDown)})`);
    setVal('rate-val', `${Number(simState.annualRatePct).toFixed(1)} % / an`);
    setVal('term-val', `${simState.termYears} ans`);

    setVal('down-amount', `${fmtUSD(m.cashDown)} · ${fmtXOF(m.cashDown * m.usdToXof)}`);
    setVal('loan', `${fmtUSD(m.loanUSD)} · ${fmtXOF(m.loanUSD * m.usdToXof)}`);
    setVal('monthly', `${fmtUSD(m.monthlyPaymentUSD)} / mois · ${fmtXOF(m.monthlyPaymentXOF)}`);
    setVal('annual', `${fmtUSD(m.annualDebtServiceUSD)} / an · ${fmtXOF(m.annualDebtServiceUSD * m.usdToXof)}`);
    setVal('students', `~${m.studentsNeeded} élèves/an (sur 800 places max)`);
  }

  function renderCostModal() {
    if (!costData) return;
    modalRateNoteEl.textContent = costData.currencyRates?.rateDateNote || '';

    modalTabButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.modalTab === activeModalTab);
    });

    const metrics = costData.projectMetrics || {};
    const ffe = costData.furnitureEstimate || null;
    const usdToXof = costData.currencyRates?.usdToXof || 605;

    const renderFfePill = (sc) =>
      sc?.includesFurniture
        ? '<span class="ffe-pill included">✔ Mobilier scolaire inclus</span>'
        : '<span class="ffe-pill excluded">Hors mobilier scolaire</span>';

    const renderFurnitureSection = (activeSc, sectionNum) => {
      if (!ffe || !activeSc) return '';
      if (activeSc.includesFurniture) {
        return `
          <div class="info-card ffe-card ffe-included-card">
            <div class="modal-section-title">${sectionNum}. Mobilier Scolaire &amp; Équipements (FF&amp;E) — Inclus ✔</div>
            <div class="ffe-note">
              Ce scénario <strong>Clé-en-Main ($1,72M)</strong> inclut déjà <strong>800 tables-bancs</strong>, tableaux blancs/verts, bureaux d'administration, équipements sportifs et 2 conteneurs dédiés. Aucun budget mobilier séparé n'est à ajouter hors labo informatique spécifique.
            </div>
          </div>
        `;
      }
      const tier = activeSc.isPhase1 ? ffe.phase1 : ffe.fullLocal;
      const combinedUSD = (Number(activeSc.totalUSD) || 0) + (Number(tier?.recommendedUSD) || 50000);
      const combinedXOF = combinedUSD * usdToXof;
      return `
        <div class="info-card ffe-card">
          <div class="ffe-header-row">
            <div class="modal-section-title" style="margin-bottom:0;">${sectionNum}. Mobilier Scolaire &amp; Équipements (FF&amp;E) — En Sus (Hors Bâtiment)</div>
            <button type="button" class="hud-btn pill" data-jump-sim="${esc(combinedUSD)}">Simuler bâtiment + mobilier →</button>
          </div>
          <div class="ffe-note">${esc(ffe.note)}</div>
          <div class="ffe-summary-bar">
            <div>
              <div class="ffe-sum-label">${esc(tier?.label)}</div>
              <div class="ffe-sum-val">+${esc(tier?.rangeUSD)} <span class="tiny-note">(${esc(tier?.rangeXOF)})</span></div>
            </div>
            <div>
              <div class="ffe-sum-label">Total indicatif Bâtiment + Mobilier local</div>
              <div class="ffe-sum-val highlight">~${fmtUSD(combinedUSD)} <span class="tiny-note">(${fmtXOF(combinedXOF)})</span></div>
            </div>
          </div>
          <table class="compare-table">
            <thead><tr><th>Poste Mobilier &amp; Équipements (R+3 · 23 classes)</th><th>FCFA</th><th>USD</th></tr></thead>
            <tbody>
              ${(ffe.items || [])
                .map(
                  (it) => `
                <tr>
                  <td><strong>${esc(it.label)}</strong><div class="tiny-note">${esc(it.note)}</div></td>
                  <td style="white-space:nowrap;"><strong>${esc(it.rangeXOF)}</strong></td>
                  <td style="white-space:nowrap;">${esc(it.rangeUSD)}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
          <div class="matrix-footnote">
            ${activeSc.isPhase1 ? 'Pour Phase 1 (~12 classes / 400 élèves), comptez environ 55–60 % de ces postes (14 M – 22 M FCFA · $23k – $36k).' : `Variante mobilier moderne importé + labo info/sciences : ${esc(ffe.fullModern?.rangeUSD)} (${esc(ffe.fullModern?.rangeXOF)}).`}
          </div>
        </div>
      `;
    };

    const kpiHeader = `
      <div class="kpi-strip">
        <div class="kpi-box"><div class="kpi-label">Parcelle 51×25 m</div><div class="kpi-value">${(metrics.plotAreaM2 || 1275).toLocaleString('fr-FR')} m²</div></div>
        <div class="kpi-box"><div class="kpi-label">Emprise 45×19 m</div><div class="kpi-value">${(metrics.footprintM2 || 855).toLocaleString('fr-FR')} m²</div></div>
        <div class="kpi-box"><div class="kpi-label">Bâtiment R+3</div><div class="kpi-value">${(metrics.grossFloorAreaM2 || 3420).toLocaleString('fr-FR')} m²</div></div>
        <div class="kpi-box"><div class="kpi-label">Salles de Classe</div><div class="kpi-value">${metrics.classroomsCount || 23} (+ Gymnase)</div></div>
        <div class="kpi-box"><div class="kpi-label">Capacité Max</div><div class="kpi-value">${metrics.estimatedStudentCapacity || 800} élèves</div></div>
      </div>
    `;

    if (activeModalTab === 'mali') {
      const maliScenarios = costData.maliScenarios || [];
      const activeMali = maliScenarios.find((s) => s.id === selectedMaliTierId) || maliScenarios[1] || maliScenarios[0];
      const rates = costData.bamakoUnitRates || [];

      modalBodyEl.innerHTML = `
        ${kpiHeader}
        <div class="callout-banner">
          <div>
            <strong>Option construite au Mali (Recommandée pour le financement bancaire) :</strong>
            Le béton armé local + maçonnerie à Bamako coûte <strong>~$270k–$360k de moins</strong> que le tout-préfabriqué chinois, évite les ~44 % de douanes HS 9406 et se débloque facilement par tranches auprès des banques maliennes.
          </div>
          <button type="button" class="hud-btn cta" data-jump-sim="${esc(activeMali?.totalUSD)}">Simuler ce prêt →</button>
        </div>

        <div>
          <div class="modal-section-title">1. Choix de la Formule Locale Mali (3 Options Claires)</div>
          <div class="tier-tabs">
            ${maliScenarios
              .map(
                (sc) => `
              <button type="button" class="tier-card ${sc.id === activeMali?.id ? 'active' : ''}" data-mali-tier-id="${esc(sc.id)}">
                <div class="tier-top">
                  <span class="tier-name">${esc(sc.name)}</span>
                  <span class="tier-badge">${esc(sc.badge)}</span>
                </div>
                <div class="tier-price">${fmtUSD(sc.totalUSD)} <span style="font-size:12px;font-weight:500;color:#94a3b8;">(${esc(sc.costPerM2USD)} $/m²)</span></div>
                <div class="tier-xof">${fmtXOF(sc.totalXOF)} · ~${esc(sc.buildMonths)} mois</div>
                <div class="tier-ffe-row">${renderFfePill(sc)}</div>
                <div class="tier-desc">${esc(sc.description)}</div>
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="two-col-grid">
          <div class="info-card">
            <div class="modal-section-title">2. Pourquoi choisir « ${esc(activeMali?.name)} »</div>
            <ul class="info-list">
              <li><strong>Importations requises :</strong> ${esc(activeMali?.importContainers)}</li>
              <li><strong>Délai estimé :</strong> ~${esc(activeMali?.buildMonths)} mois</li>
              ${(activeMali?.highlights || []).map((h) => `<li>✔ ${esc(h)}</li>`).join('')}
            </ul>
          </div>
          <div class="info-card">
            <div class="modal-section-title">3. Prix Moyens Constatés à Bamako (2025–2026)</div>
            <table class="compare-table">
              <thead><tr><th>Poste Local</th><th>FCFA</th><th>USD</th></tr></thead>
              <tbody>
                ${rates.map((r) => `<tr><td>${esc(r.item)}</td><td><strong>${esc(r.rateXOF)}</strong></td><td>${esc(r.rateUSD)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <div class="modal-section-title">4. Détail du Budget — ${esc(activeMali?.name)}</div>
          <div class="breakdown-list">
            ${(activeMali?.breakdown || [])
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
        ${renderFurnitureSection(activeMali, 5)}
      `;

      modalBodyEl.querySelectorAll('[data-mali-tier-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedMaliTierId = btn.dataset.maliTierId;
          renderCostModal();
        });
      });
    } else if (activeModalTab === 'prefab') {
      const scenarios = costData.scenarios || [];
      const activeScenario = scenarios.find((s) => s.id === selectedTierId) || scenarios[0];
      const logistics = costData.containerLogistics || {};
      const advisories = costData.engineeringAdvisories || [];

      modalBodyEl.innerHTML = `
        ${kpiHeader}
        <div class="callout-banner">
          <div>
            <strong>Option Préfabriqué Chine :</strong> Livre l'école ~5–7 mois plus vite (une rentrée scolaire d'avance), mais exige d'obtenir l'<strong>exonération douanière API-Mali</strong> sinon les droits HS 9406 (+44 %) font grimper la facture à ~$1,62M.
          </div>
          <button type="button" class="hud-btn cta" data-jump-sim="${esc(activeScenario?.totalUSD)}">Simuler ce prêt →</button>
        </div>

        <div>
          <div class="modal-section-title">1. Choix du Scénario Préfabriqué Chine (3 Niveaux)</div>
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
                <div class="tier-ffe-row">${renderFfePill(sc)}</div>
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
              <li><strong>Fret maritime + Route Bamako :</strong> ${fmtUSD(logistics.oceanFreightPerContainerUSD)} + ${fmtUSD(logistics.overlandTruckingPerContainerUSD)} / 40'HQ</li>
              <li><strong>Total Logistique (Standard) :</strong> ${fmtUSD(logistics.totalLogisticsUSD)} · ~${esc(logistics.leadTimeWeeks)} sem. transit</li>
            </ul>
          </div>

          <div class="info-card">
            <div class="modal-section-title">4. Exigences Techniques Climat Mali</div>
            <div class="advisory-list">
              ${advisories
                .slice(0, 3)
                .map((adv) => {
                  const sevClass =
                    adv.severity === 'critical' ? 'sev-critical' : adv.severity === 'high' ? 'sev-high' : 'sev-medium';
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
        </div>
        ${renderFurnitureSection(activeScenario, 5)}
      `;

      modalBodyEl.querySelectorAll('[data-tier-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedTierId = btn.dataset.tierId;
          renderCostModal();
        });
      });
    } else if (activeModalTab === 'compare') {
      const matrix = costData.comparisonMatrix || [];
      modalBodyEl.innerHTML = `
        ${kpiHeader}
        <div class="info-card">
          <div class="modal-section-title">Tableau Comparatif Direct — Quel système choisir à Bamako ?</div>
          <table class="compare-table compare-matrix">
            <thead>
              <tr>
                <th>Critère Décisif</th>
                <th>🇲🇱 Hybride Mali ⭐ ($1.02M)</th>
                <th>🇲🇱 100 % Béton Mali ($1.11M)</th>
                <th>🇨🇳 Préfab Chine ($1.38M)</th>
              </tr>
            </thead>
            <tbody>
              ${matrix
                .map(
                  (row) => `
                <tr>
                  <td><strong>${esc(row.criterion)}</strong></td>
                  <td class="col-highlight">${esc(row.maliHybrid)}</td>
                  <td>${esc(row.maliConcrete)}</td>
                  <td>${esc(row.chinaPrefab)}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
          <div class="matrix-footnote">* Si l'exonération douanière API-Mali (HS 9406) n'est pas obtenue, le Préfab Chine monte à ~$1,62M (+44,3 % droits & TVA sur CIF).</div>
        </div>

        <div class="two-col-grid">
          <div class="info-card">
            <div class="modal-section-title">Choisissez 🇲🇱 Hybride Mali (ou Phase 1) si…</div>
            <ul class="info-list">
              <li>✔ Vous souhaitez un <strong>financement bancaire progressif</strong> adapté aux banques maliennes.</li>
              <li>✔ Vous voulez payer les travaux en <strong>FCFA par tranches vérifiées</strong> au fur et à mesure.</li>
              <li>✔ Vous voulez une école fraîche à 42 °C, silencieuse et réparable localement pendant 50 ans.</li>
            </ul>
          </div>
          <div class="info-card">
            <div class="modal-section-title">Choisissez 🇨🇳 Préfab Chine si…</div>
            <ul class="info-list">
              <li>✔ Vous avez déjà sécurisé un <strong>Arrêté d'exonération douanière API-Mali</strong>.</li>
              <li>✔ Ouvrir <strong>8–10 mois plus tôt</strong> (1 année de scolarité supplémentaire) compense le surcoût de ~$360k.</li>
              <li>✔ Vous disposez de capitaux ou d'un partenaire pour couvrir le paiement avant expédition (LC).</li>
            </ul>
          </div>
        </div>
      `;
    } else if (activeModalTab === 'financing') {
      const fp = costData.financingPlan || {};
      const requirements = fp.requirements || [];
      const presets = fp.presets || [];
      const banks = fp.banks || [];
      const steps = fp.roadmapSteps || [];
      const m = calcLoanMetrics();

      modalBodyEl.innerHTML = `
        <div class="callout-banner">
          <div>
            <strong>${esc(fp.title || 'Financement Bancaire au Mali')} :</strong>
            Simulez votre plan de financement scolaire selon l'option constructive retenue, votre apport personnel et les conditions usuelles des banques de l'UEMOA / Mali.
          </div>
        </div>

        <div class="two-col-grid">
          <div class="info-card">
            <div class="modal-section-title">1. Simulateur de Prêt Bancaire Mali (Indicatif)</div>
            <div class="preset-row">
              ${presets
                .map(
                  (p) => `
                <button type="button" class="hud-btn pill ${simState.budgetUSD === p.budgetUSD ? 'active' : ''}" data-sim-preset="${esc(p.id)}">${esc(p.label)}</button>
              `
                )
                .join('')}
            </div>

            <div class="sim-controls">
              <label class="sim-slider">
                <div class="sim-label-row"><span>Coût Total Projet</span><strong data-sim-out="budget-val">${fmtUSD(m.budget)}</strong></div>
                <input type="range" min="500000" max="1800000" step="10000" value="${m.budget}" data-sim-input="budgetUSD" />
              </label>
              <label class="sim-slider">
                <div class="sim-label-row"><span>Apport Personnel (%)</span><strong data-sim-out="down-val">${m.downPct} %</strong></div>
                <input type="range" min="15" max="50" step="5" value="${m.downPct}" data-sim-input="downPct" />
              </label>
              <div class="sim-two-sliders">
                <label class="sim-slider">
                  <div class="sim-label-row"><span>Taux Banque Mali</span><strong data-sim-out="rate-val">${Number(simState.annualRatePct).toFixed(1)} % / an</strong></div>
                  <input type="range" min="8" max="15" step="0.5" value="${simState.annualRatePct}" data-sim-input="annualRatePct" />
                </label>
                <label class="sim-slider">
                  <div class="sim-label-row"><span>Durée du Prêt</span><strong data-sim-out="term-val">${simState.termYears} ans</strong></div>
                  <input type="range" min="5" max="15" step="1" value="${simState.termYears}" data-sim-input="termYears" />
                </label>
              </div>
            </div>

            <div class="sim-results">
              <div class="sim-result-row"><span>Apport personnel requis</span><strong data-sim-out="down-amount"></strong></div>
              <div class="sim-result-row"><span>Montant du prêt bancaire</span><strong data-sim-out="loan"></strong></div>
              <div class="sim-result-row"><span>Mensualité estimée</span><strong data-sim-out="monthly"></strong></div>
              <div class="sim-result-row"><span>Charge annuelle de dette</span><strong data-sim-out="annual"></strong></div>
              <div class="sim-result-row"><span>Point mort scolarités (~400k FCFA/an, marge 35 %)</span><strong data-sim-out="students"></strong></div>
            </div>
            <div class="matrix-footnote">Note : les préréglages couvrent le bâtiment hors mobilier scolaire (ajoutez +$30k Phase 1 ou +$50k R+3 local via le curseur ou le bouton « Simuler bâtiment + mobilier »).</div>
          </div>

          <div class="info-card">
            <div class="modal-section-title">2. Exigences Clés des Banques au Mali</div>
            <ul class="info-list">
              ${requirements
                .map(
                  (req) => `
                <li><strong>${esc(req.label)} :</strong> ${esc(req.detail)}</li>
              `
                )
                .join('')}
            </ul>
          </div>
        </div>

        <div class="two-col-grid">
          <div class="info-card">
            <div class="modal-section-title">3. Feuille de Route de Préparation (4 Étapes)</div>
            <div class="roadmap-list">
              ${steps
                .map(
                  (st) => `
                <div class="roadmap-step">
                  <span class="roadmap-window">${esc(st.window)}</span>
                  <div>
                    <div class="roadmap-title">${esc(st.title)}</div>
                    <div class="roadmap-detail">${esc(st.detail)}</div>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="info-card">
            <div class="modal-section-title">4. Banques, Fonds de Garantie &amp; Partenaires</div>
            <ul class="info-list">
              ${banks.map((b) => `<li><strong>${esc(b.name)} :</strong> ${esc(b.role)}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;

      updateSimulatorOutputs();

      modalBodyEl.querySelectorAll('[data-sim-input]').forEach((input) => {
        input.addEventListener('input', () => {
          simState[input.dataset.simInput] = Number(input.value);
          modalBodyEl.querySelectorAll('[data-sim-preset]').forEach((b) => b.classList.remove('active'));
          updateSimulatorOutputs();
        });
      });

      modalBodyEl.querySelectorAll('[data-sim-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const preset = presets.find((p) => p.id === btn.dataset.simPreset);
          if (!preset) return;
          simState.budgetUSD = preset.budgetUSD;
          renderCostModal();
        });
      });
    }

    modalBodyEl.querySelectorAll('[data-jump-sim]').forEach((btn) => {
      btn.addEventListener('click', () => {
        simState.budgetUSD = Number(btn.dataset.jumpSim) || 1020000;
        activeModalTab = 'financing';
        renderCostModal();
      });
    });
  }

  function openCostModal(tabName) {
    if (tabName) {
      activeModalTab = tabName;
    } else {
      activeModalTab = activeBuildSystem === 'mali' ? 'mali' : 'prefab';
    }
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
  systemButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const sys = btn.dataset.system === 'prefab' ? 'prefab' : 'mali';
      if (sys === activeBuildSystem) return;
      activeBuildSystem = sys;
      syncBuildSystemUI();
      if (onBuildSystemChange) onBuildSystemChange(sys);
    });
  });

  modalTabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeModalTab = btn.dataset.modalTab;
      renderCostModal();
    });
  });

  guideBtn.addEventListener('click', () => {
    guideCard.classList.toggle('hidden');
    guideBtn.classList.toggle('active', !guideCard.classList.contains('hidden'));
  });

  closeGuideBtn.addEventListener('click', () => {
    guideCard.classList.add('hidden');
    guideBtn.classList.remove('active');
  });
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

  costModalBtn.addEventListener('click', () => openCostModal());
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
  const MAP_X_MIN = -22.5;
  const MAP_X_MAX = 22.5;
  const MAP_Z_MIN = -9.5;
  const MAP_Z_MAX = 9.5;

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

    // VOISIN NORD / RUE PRINCIPALE indicators
    miniCtx.fillStyle = 'rgba(148, 163, 184, 0.35)';
    miniCtx.font = '600 8px Inter, sans-serif';
    miniCtx.textAlign = 'center';
    miniCtx.fillText('▲ VOISIN NORD (COUR 3 m)', MINI_W * 0.5, 9);
    miniCtx.fillText('▼ RUE PRINCIPALE (51 m)', MINI_W * 0.5, MINI_H - 4);

    // Building footprint frame (45×19 m)
    const topLeft = worldToMini(-22.5, -9.5);
    const botRight = worldToMini(22.5, 9.5);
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
          .replace('Salle de sport (18×19m)', 'GYM')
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
    const activeSpecs =
      activeBuildSystem === 'mali' && maliMaterialSpecs ? maliMaterialSpecs : materialSpecs;
    const spec = activeSpecs?.[materialKey] || materialSpecs?.[materialKey];
    if (!spec) return;
    lastInspectedKey = materialKey;
    if (inspKickerEl) {
      inspKickerEl.textContent =
        activeBuildSystem === 'mali' ? 'Inspecteur Matériau — Option Mali' : 'Inspecteur Matériau — Préfab Chine';
    }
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
      roomNameEl.textContent = state.currentRoom?.name || 'Site 1 275 m²';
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
