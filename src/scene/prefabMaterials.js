import * as THREE from 'three';

/**
 * Technical specification metadata for every prefabricated & civil material
 * used in the Mali R+3 Modular School 3D model.
 */
export const PREFAB_MATERIAL_SPECS = {
  steelFrame: {
    name: 'Ossature Acier Q355B Boulonnée (Poteaux & Poutres H)',
    chineseSpec: 'Profilés laminés à chaud HN/HW en acier Q355B (GB/T 1591), apprêt époxy riche en zinc + finition polyuréthane gris anthracite, platines boulonnées haute résistance 10.9S.',
    dimensions: 'Poteaux HW 300×300×10×15 mm · Poutres principales HN 450×200×9×14 mm · Entraxes 9,0 m × 7,6 m',
    thermalAcoustic: 'Conductivité λ = 50 W/m·K · Protection feu intumescente R60/R90 · Résistance sismique & vent 140 km/h',
    usage: 'Squelette porteur R+3 principal, portiques transversaux et noyaux d’escaliers A/B',
    unitCostHint: '~$1,350 – $1,550 / tonne FOB Chine (~840 000 FCFA/t)'
  },
  transferTruss: {
    name: 'Poutres-Treillis Warren Grande Portée (18 m)',
    chineseSpec: 'Fermes treillis soudées en atelier acier Q355B, membrures tubulaires/H boulonnées sur chantier par goussets pré-percés.',
    dimensions: 'Portée libre 18,0 m · Hauteur structurale 1,00 m (Y = 6,20 à 7,20 m) · Charge reprise : planchers R2 + R3',
    thermalAcoustic: 'Flèche limitée à L/400 sous charge scolaire · Désolidarisation élastomère anti-vibrations',
    usage: 'Franchissement sans poteau au-dessus de la Salle de sport double hauteur (342 m²) pour porter les classes R2/R3',
    unitCostHint: '~$1,650 / tonne FOB (+15% usinage treillis)'
  },
  corrugatedDeck: {
    name: 'Bac Acier Collaborant Galvanisé (Plancher Mixte)',
    chineseSpec: 'Tôle profilée galvanisée Z275 type YX51-250-750 ou YX75-200-600 en acier S350GD, connecteurs goujons Nelson soudés.',
    dimensions: 'Épaisseur acier 1,00 mm · Ondes H = 51–75 mm · Largeur utile 750 mm · Longueur sur mesure 8–10 m',
    thermalAcoustic: 'Coffrage perdu + armature inférieure · Associé à 100 mm de béton coulé sur place : Rw ≥ 52 dB, REI 60',
    usage: 'Sous-face des planchers R1, R2, R3 et platelage technique de toiture',
    unitCostHint: '~$18 – $24 / m² FOB (~12 500 FCFA/m²)'
  },
  sandwichWallExt: {
    name: 'Panneau Sandwich Façade Isolant Laine de Roche (Extérieur)',
    chineseSpec: 'Parement extérieur tôle PPGI PVDF 0,6 mm nervurée anti-UV Sahel, âme laine de roche haute densité 120 kg/m³, parement intérieur 0,5 mm.',
    dimensions: 'Épaisseur totale 100 mm · Largeur modulaire 1 000 mm · Emboîtement mâle-femelle à rupture de pont thermique',
    thermalAcoustic: 'Incombustible Euroclasse A1 · U = 0,38 W/m²·K (coupe la chaleur 45°C Mali) · Rw = 34 dB',
    usage: 'Enveloppe extérieure Rue Principale, Cour Nord et pignons mitoyens VOISIN',
    unitCostHint: '~$28 – $35 / m² FOB (~19 500 FCFA/m²)'
  },
  sandwichWallInt: {
    name: 'Cloison Modulaire Acoustique Laine de Roche (Intérieur)',
    chineseSpec: 'Panneau sandwich double face tôle prélaquée antibactérienne blanc cassé, âme laine de roche 100 kg/m³ + lisse d’étanchéité sol/plafond.',
    dimensions: 'Épaisseur 75 mm · Hauteur libre 3,45 m · Largeur utile 1 150 mm',
    thermalAcoustic: 'Classe feu A1 · Affaiblissement acoustique Rw = 38 dB entre salles de classe adjacentes',
    usage: 'Cloisonnement Allée Centrale, salles S1–S23, Administration et Salles des Profs',
    unitCostHint: '~$22 – $27 / m² FOB (~15 000 FCFA/m²)'
  },
  sandwichRoof: {
    name: 'Toiture Sandwich Joint Debout Haute Réflectance (Cool-Roof)',
    chineseSpec: 'Système toiture 4 ondes à fixation cachée 360°, tôle Al-Zn AZ150 revêtement PVDF terre cuite claire / blanc solaire, âme PIR/Laine de roche.',
    dimensions: 'Épaisseur 100 mm · Pente 3% vers noues latérales · Porte-à-faux 1,2 m',
    thermalAcoustic: 'SRI > 75 (réduit température sous toiture de 8–10°C) · Étanchéité mousson EPDM intégrée',
    usage: 'Couverture complète 855 m² supportant les châssis photovoltaïques',
    unitCostHint: '~$32 – $39 / m² FOB (~22 000 FCFA/m²)'
  },
  briseSoleil: {
    name: 'Brise-Soleil Aluminium Anodisé Anti-Solaire',
    chineseSpec: 'Lames elliptiques/rectangulaires extrudées alliage 6063-T5, thermolaquage bronze-ocre sablé résistant au vent de sable Harmattan.',
    dimensions: 'Lames 200 × 45 mm · Pas vertical 280 mm · Montants porteurs fixés sur lisses acier',
    thermalAcoustic: 'Réduit les apports solaires directs de 65% tout en conservant la ventilation et la lumière naturelle',
    usage: 'Façades Sud/Nord Rue Principale et Cour Nord devant les baies vitrées des classes',
    unitCostHint: '~$45 – $60 / m² façade équipée FOB'
  },
  glassCurtain: {
    name: 'Menuiserie Aluminium Rupture Pont Thermique + Double Vitrage Low-E',
    chineseSpec: 'Châssis coulissants et oscillo-battants série 70 aluminium laqué gris anthracite, double vitrage trempé 6+12A+6 mm Low-E teinté solaire.',
    dimensions: 'Modules fenêtres 2,40 × 1,50 m · Allège 1,00 m · Portes vitrées hall 2,40 × 2,60 m',
    thermalAcoustic: 'Facteur solaire g = 0,38 · Ug = 1,8 W/m²·K · Sécurité verre trempé scolaire',
    usage: 'Baies de classes, hall d’Entrée Principale, mezzanine Salle de sport et impostes',
    unitCostHint: '~$95 – $125 / m² FOB (~68 000 FCFA/m²)'
  },
  concreteSlab: {
    name: 'Dalle Béton Armé Coulée sur Place (Fondation & Chape Mixte)',
    chineseSpec: 'Béton dosé à 350 kg/m³ CEM II 42,5 (local Mali) sur treillis soudé ST25, coulé sur bac acier collaborant ou radier.',
    dimensions: 'Dallage RDC 150 mm sur hérisson latérite · Table de compression étages 100 mm sur bac acier',
    thermalAcoustic: 'Inertie thermique forte · Rw plancher mixte ≥ 52 dB · Tenue aux chocs et charges d’exploitation 4 kN/m²',
    usage: 'Radier/longrines REZ et dalle collaborante des niveaux R1, R2, R3',
    unitCostHint: '~$42 – $55 / m² posé Mali (~29 000 FCFA/m²)'
  },
  terrazzoAlley: {
    name: 'Carrelage Granito Terrazzo Sahélien (Circulations)',
    chineseSpec: 'Dalles terrazzo pressées haute résistance aux granulats de basalte, quartz et latérite locale, finition antidérapante R10.',
    dimensions: 'Format 600 × 600 × 18 mm · Pose collée sur chape',
    thermalAcoustic: 'Haute résistance à l’abrasion (800+ élèves/jour) et au sable · Entretien facile',
    usage: 'Allée Centrale (3,8 m de large sur 45 m), paliers, Administration et Bibliothèque',
    unitCostHint: '~$18 – $24 / m² posé Mali (~13 000 FCFA/m²)'
  },
  hardwoodGym: {
    name: 'Parquet Sportif Érable sur Lambourdes Élastiques',
    chineseSpec: 'Système sportif certifié EN 14904 : lames érable dur 22 mm verni mat antidérapant sur double lambourdage et plots amortissants.',
    dimensions: 'Surface sportive 18 × 19 m (342 m²) · Traçage basketball réglementaire intégré',
    thermalAcoustic: 'Absorption des chocs > 53% · Réduction bruits d’impact ΔLw = 21 dB',
    usage: 'Sol de la Salle de sport double hauteur (Bays 1–2 REZ)',
    unitCostHint: '~$55 – $75 / m² fourni-posé (~40 000 FCFA/m²)'
  },
  asphaltRoad: {
    name: 'Enrobé / Latérite Améliorée Voirie Urbaine (Rue 51 m)',
    chineseSpec: 'Béton bitumineux ou grave-latérite stabilisée au ciment compactée à 98% OPM avec caniveaux d\'hivernage.',
    dimensions: 'Largeur voie ~8,6 m le long des 51 m · Marquage et zone dépose-minute',
    thermalAcoustic: 'Adapté au trafic bus scolaires et véhicules légers · Drainage latéral caniveaux',
    usage: 'Voie d’accès frontale (axe ONO–ESE, façade 51 m)',
    unitCostHint: '~$30 – $40 / m² voirie complète'
  },
  sidewalkTile: {
    name: 'Pavés Autobloquants Latérite-Ciment (Trottoirs & Parvis)',
    chineseSpec: 'Pavés béton vibré teintés ocre-sahel, posés sur lit de sable 40 mm avec bordures T2.',
    dimensions: 'Format 200 × 100 × 60 mm · Résistance compression ≥ 35 MPa',
    thermalAcoustic: 'Perméabilité partielle eaux de pluie · Réduit l’îlot de chaleur devant l’Entrée Principale',
    usage: 'Parvis d’accueil, cour Nord 3 m et reculs périphériques parcelle 51×25 m',
    unitCostHint: '~$14 – $19 / m² posé Mali (~10 000 FCFA/m²)'
  },
  neighborMasonry: {
    name: 'Mur Mitoyen Agglos Ciment Enduit (3 Côtés VOISIN)',
    chineseSpec: 'Maçonnerie de parpaings creux 20×20×40 cm chaînée BA tous les 4 m, enduit ciment taloché teinte sable-latérite.',
    dimensions: 'Hauteur 2,80 m · Semelle filante béton armé · Chaperon de protection pluie',
    thermalAcoustic: 'Barrière pare-feu et acoustique sur les 3 côtés mitoyens (ONO, ESE & Nord) de la parcelle 51×25 m',
    usage: 'Clôtures mitoyennes (X = ±25,5 m et Z = -12,5 m) et volumes contextuels voisins',
    unitCostHint: '~$38 – $48 / m² mur complet'
  },
  parkingConcrete: {
    name: 'Dalle Béton Quartzée Antidérapante (Parking Couvert)',
    chineseSpec: 'Béton armé fibré finition balayée + durcisseur quartz gris industriel, bandes de guidage jaunes et butées.',
    dimensions: 'Zone couverte 18 × 7,6 m (137 m²) sous R1 · Épaisseur 180 mm',
    thermalAcoustic: 'Résistance huiles et poinçonnement · Pente 1,5% vers caniveau extérieur',
    usage: 'Parking couvert Bays 4–5 Façade REZ (véhicules direction & minibus)',
    unitCostHint: '~$35 – $45 / m² posé Mali'
  },
  solarPV: {
    name: 'Centrale Solaire Photovoltaïque Monocristalline Hybride',
    chineseSpec: 'Panneaux N-Type TOPCon 580 Wc bifaciaux + onduleurs hybrides triphasés et parc batteries LiFePO4 en local technique.',
    dimensions: 'Modules 2 278 × 1 134 mm · ~120 panneaux (70 kWc max sur toiture 855 m²)',
    thermalAcoustic: 'Ombrage additionnel de la toiture (-3°C) · Autonomie face aux coupures réseau EDM',
    usage: 'Production électrique diurne (climatisation/ventilation, éclairage LED, salle informatique)',
    unitCostHint: '~$0,85 – $1,15 / Wc clé-en-main avec stockage partiel'
  },
  woodDesk: {
    name: 'Mobilier Scolaire Acier-Bois Tropicalisé',
    chineseSpec: 'Piètement tube acier thermolaqué époxy, plateau contreplaqué marin stratifié hêtre haute densité chants ABS.',
    dimensions: 'Tables-bancs biplaces 120 × 50 × 75 cm · Bibliothèques et bureaux professeurs assortis',
    thermalAcoustic: 'Résistant à l’humidité saisonnière et aux termites · Empilable / modulaire',
    usage: 'Équipement des 23 salles de classe, Bibliothèque, Administration et Salles des Profs',
    unitCostHint: '~$65 – $90 / ensemble élève importé en conteneur'
  },
  metalLocker: {
    name: 'Casiers & Équipements Métalliques Émaillés',
    chineseSpec: 'Tôle acier laminée à froid 0,8 mm pliée, peinture poudre époxy gris bleu/terracotta, ouïes d’aération.',
    dimensions: 'Blocs 180 × 90 × 45 cm · Fixation murale affleurante en couloir',
    thermalAcoustic: 'Incombustible · Hygiénique · Verrouillage par cadenas ou serrure scolaire',
    usage: 'Casiers élèves en Allée Centrale, coffrets sécurité incendie et blocs sanitaires',
    unitCostHint: '~$180 – $240 / colonne de 6 casiers'
  },
  foliage: {
    name: 'Végétation Sahélienne d’Ombrage (Neems & Manguiers)',
    chineseSpec: 'Essences locales résistantes à la sécheresse (Azadirachta indica / Khaya senegalensis) en fosses plantées drainées.',
    dimensions: 'Hauteur plantation 3,5–5,0 m · Houppier ombrageant parvis et trottoirs',
    thermalAcoustic: 'Microclimat rafraîchissant (-2 à -4°C ressentis sur le parvis et la façade 51 m) et brise-poussière',
    usage: 'Alignement paysager sur la rue frontale et parvis d’entrée',
    unitCostHint: '~$45 – $90 / arbre planté avec protection'
  }
};

/**
 * Technical specification metadata when switching to the Mali Local Concrete (Hybrid) build mode:
 * Reinforced concrete structure + local masonry built in Bamako, with imported steel trusses
 * only over the 20m clear-span Salle de sport.
 */
export const MALI_CONCRETE_MATERIAL_SPECS = {
  steelFrame: {
    name: 'Ossature Béton Armé Coulée sur Place (Poteaux & Poutres BA)',
    chineseSpec: 'Béton dosé à 350 kg/m³ (ciment local CEM II 42,5) + acier Haute Adhérence FeE500 façonné sur chantier à Bamako, coffrage bois/métallique.',
    dimensions: 'Poteaux BA 35×35 à 40×40 cm · Poutres principales 25×55 cm · Trame porteuse 4,5 m / 9,0 m',
    thermalAcoustic: 'Forte inertie thermique sahélienne · Coupe-feu intrinsèque REI 120 · Zéro risque douanier',
    usage: 'Structure porteuse R+3 des ailes salles de classe, administration, escaliers et parking',
    unitCostHint: '~150 000 – 180 000 FCFA / m³ coulé (~$250 – $300 / m³)'
  },
  transferTruss: {
    name: 'Treillis Acier 18 m Importés (Seul Lot Préfab sur Gymnase)',
    chineseSpec: '4 fermes Warren Q355B éclissées (≤11,8 m) importées en ~4 conteneurs 40\'HQ pour franchir les 18 m sans poteaux au-dessus du gymnase.',
    dimensions: 'Portée libre 18,0 m · Hauteur 1,00 m (Y = 6,20 à 7,20 m) · Appuis sur poteaux BA renforcés',
    thermalAcoustic: 'Évite les poutres précontraintes complexes à Bamako tout en économisant ~17 conteneurs vs tout-préfab',
    usage: 'Franchissement de la Salle de sport (342 m²) en mode Hybride Mali — porte les étages R2 + R3',
    unitCostHint: '~$85 000 – $105 000 tout compris (FOB + fret + douane pour 4×40\'HQ)'
  },
  corrugatedDeck: {
    name: 'Plancher Dalle Hourdis Béton 16+4 cm (Entrevous Locaux)',
    chineseSpec: 'Poutrelles préfabriquées Bamako + entrevous béton (hourdis 16 cm) + table de compression 4–5 cm sur treillis soudé.',
    dimensions: 'Épaisseur totale 20–22 cm · Entraxe poutrelles 60 cm · Chape d’usure lissée',
    thermalAcoustic: 'Très bonne isolation acoustique inter-étages (≥53 dB) · Inertie fraîcheur nocturne · Zéro effet tambour',
    usage: 'Planchers des niveaux R1, R2, R3 au-dessus des classes et de l’Allée Centrale',
    unitCostHint: '~22 000 – 28 000 FCFA / m² posé (~$36 – $46 / m²)'
  },
  sandwichWallExt: {
    name: 'Murs Agglos Creux 20 cm + Enduit Taloché Sahel (Façades)',
    chineseSpec: 'Parpaings vibrés locaux 20×20×40 cm + potelets/chaînages BA + double enduit ciment-chaux et peinture acrylique anti-UV.',
    dimensions: 'Épaisseur finie 24 cm · Résistance thermique massique élevée face aux pics de 42–45 °C',
    thermalAcoustic: 'Déphasage thermique 8–10 h (garde les classes fraîches) · Coupe-feu REI 120 côté VOISIN',
    usage: 'Façades extérieures Rue Principale, Cour Nord et murs coupe-feu mitoyens VOISIN',
    unitCostHint: '~18 000 – 24 000 FCFA / m² fini (~$30 – $40 / m²)'
  },
  sandwichWallInt: {
    name: 'Cloisons Agglos 15 cm + Enduit Lissé & Peinture Lavable',
    chineseSpec: 'Parpaings locaux 15×20×40 cm montés au mortier dosé à 300 kg/m³, enduit lissé et 2 couches peinture satinée lessivable.',
    dimensions: 'Épaisseur finie 18 cm · Hauteur sous plafond 3,40 m · Linteaux BA sur portes',
    thermalAcoustic: 'Affaiblissement acoustique ~44 dB entre classes adjacentes · Résiste aux chocs scolaires pendant 40+ ans',
    usage: 'Cloisonnement Allée Centrale, salles S1–S23, Administration et Sanitaires',
    unitCostHint: '~13 500 – 17 500 FCFA / m² fini (~$22 – $29 / m²)'
  },
  sandwichRoof: {
    name: 'Toiture Terrasse Béton Étanchéité Bicouche + Cool-Roof',
    chineseSpec: 'Dalle BA pentée + forme de pente + étanchéité bitumineuse autoprotégée + peinture élastomère réflective blanche/terre cuite.',
    dimensions: 'Surface 855 m² · Acrotères 60 cm + gargouilles d’évacuation pluies d’hivernage',
    thermalAcoustic: 'Résiste aux vents Harmattan et tornades d’hivernage · Supporte facilement l’ombrage solaire PV',
    usage: 'Couverture durable R+3 et terrasse technique pour centrale solaire PV',
    unitCostHint: '~28 000 – 36 000 FCFA / m² complet (~$46 – $60 / m²)'
  },
  briseSoleil: {
    name: 'Brise-Soleil Maçonnés / Lames Alu Assemblées à Bamako',
    chineseSpec: 'Casquettes béton armé et lames pare-soleil aluminium anodisé fabriquées/posées par les ateliers métalliques de Bamako.',
    dimensions: 'Débord 45–60 cm · Protection directe contre le soleil rasant Est/Ouest et zénithal',
    thermalAcoustic: 'Réduit l’ensoleillement direct des vitrages de ~60 % sans importation lourde',
    usage: 'Façades Rue Principale et Cour Nord devant les fenêtres des salles S1–S23',
    unitCostHint: '~25 000 – 35 000 FCFA / m² façade (~$41 – $58 / m²)'
  },
  glassCurtain: {
    name: 'Menuiserie Aluminium Locale + Vitrage Teinté Solaire',
    chineseSpec: 'Profilés alu posés par menuisiers de Bamako, vitrage sécurit/feuilleté teinté bronze ou vert anti-éblouissement.',
    dimensions: 'Baies coulissantes 2,40 × 1,50 m avec grilles de sécurité ou impostes ventilées',
    thermalAcoustic: 'Remplacement rapide en cas de bris de vitre (pièces disponibles à Bamako)',
    usage: 'Fenêtres de classes, Entrée Principale et galerie vitrée sur Salle de sport',
    unitCostHint: '~45 000 – 65 000 FCFA / m² posé (~$75 – $108 / m²)'
  },
  concreteSlab: {
    name: 'Fondations Semelles / Radier BA & Dallage RDC (Bamako)',
    chineseSpec: 'Béton armé 350 kg/m³ sur hérisson latérite compacté, longrines de redressement et amorces poteaux R+3.',
    dimensions: 'Dallage RDC 150 mm · Semelles dimensionnées selon étude géotechnique Bamako',
    thermalAcoustic: 'Ancrage parasismique/vent et stabilité durable sur sol latéritique ou argileux',
    usage: 'Infrastructure complète, parking couvert et massifs d’appui du gymnase',
    unitCostHint: '~145 000 – 175 000 FCFA / m³ BA (~$240 – $290 / m³)'
  },
  terrazzoAlley: PREFAB_MATERIAL_SPECS.terrazzoAlley,
  hardwoodGym: PREFAB_MATERIAL_SPECS.hardwoodGym,
  asphaltRoad: PREFAB_MATERIAL_SPECS.asphaltRoad,
  sidewalkTile: PREFAB_MATERIAL_SPECS.sidewalkTile,
  neighborMasonry: PREFAB_MATERIAL_SPECS.neighborMasonry,
  parkingConcrete: PREFAB_MATERIAL_SPECS.parkingConcrete,
  solarPV: PREFAB_MATERIAL_SPECS.solarPV,
  woodDesk: {
    ...PREFAB_MATERIAL_SPECS.woodDesk,
    chineseSpec: 'Fabrication menuiserie métallique & bois locale à Bamako (tube carré peint époxy + bois rouge/contreplaqué verni).',
    unitCostHint: '~32 000 – 45 000 FCFA / table-banc biplace (~$53 – $75)'
  },
  metalLocker: PREFAB_MATERIAL_SPECS.metalLocker,
  foliage: PREFAB_MATERIAL_SPECS.foliage
};

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

function finalizeTexture(canvas, { repeatX = 1, repeatY = 1, isColor = true, anisotropy = 8 } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createRibbedPanelTextures({
  baseHex = '#efe7da',
  shadowHex = '#d8ccb9',
  highlightHex = '#faf5ec',
  ribCount = 16,
  microNoise = 8
} = {}) {
  const w = 512;
  const h = 512;
  const colorCanvas = makeCanvas(w, h);
  const ctx = colorCanvas.getContext('2d');
  const bumpCanvas = makeCanvas(w, h);
  const bCtx = bumpCanvas.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);

  const ribW = w / ribCount;
  for (let i = 0; i < ribCount; i++) {
    const x = i * ribW;
    // Soft trapezoidal profile across each rib
    const grad = ctx.createLinearGradient(x, 0, x + ribW, 0);
    grad.addColorStop(0, shadowHex);
    grad.addColorStop(0.18, highlightHex);
    grad.addColorStop(0.55, baseHex);
    grad.addColorStop(0.85, baseHex);
    grad.addColorStop(1, shadowHex);
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, ribW, h);

    const bGrad = bCtx.createLinearGradient(x, 0, x + ribW, 0);
    bGrad.addColorStop(0, '#444444');
    bGrad.addColorStop(0.2, '#e2e2e2');
    bGrad.addColorStop(0.55, '#b8b8b8');
    bGrad.addColorStop(0.85, '#b8b8b8');
    bGrad.addColorStop(1, '#444444');
    bCtx.fillStyle = bGrad;
    bCtx.fillRect(x, 0, ribW, h);
  }

  // Horizontal panel module seams (every 1000mm equivalent -> 2 per tile)
  ctx.strokeStyle = 'rgba(60, 52, 44, 0.25)';
  ctx.lineWidth = 2;
  bCtx.strokeStyle = '#222222';
  bCtx.lineWidth = 3;
  for (const y of [0, h / 2]) {
    ctx.beginPath();
    ctx.moveTo(0, y + 1);
    ctx.lineTo(w, y + 1);
    ctx.stroke();

    bCtx.beginPath();
    bCtx.moveTo(0, y + 1);
    bCtx.lineTo(w, y + 1);
    bCtx.stroke();
  }

  // Subtle metallic micro-grain
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = ((Math.sin(i * 12.9898) * 43758.5453) % 1) * microNoise - microNoise * 0.5;
    d[i] = Math.min(255, Math.max(0, d[i] + n));
    d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + n));
    d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + n));
  }
  ctx.putImageData(imgData, 0, 0);

  return {
    map: finalizeTexture(colorCanvas, { repeatX: 2, repeatY: 1, isColor: true }),
    bumpMap: finalizeTexture(bumpCanvas, { repeatX: 2, repeatY: 1, isColor: false })
  };
}

function createSteelFrameTextures({ baseColor = '#2b394a', accentColor = '#3c4f66', boltColor = '#9aa8b8' } = {}) {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const bump = makeCanvas(w, h);
  const bCtx = bump.getContext('2d');

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);

  // Subtle brushed steel streaks
  for (let i = 0; i < 180; i++) {
    const y = (i * 29) % h;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.035)';
    ctx.fillRect(0, y, w, 2);
  }

  // Flange edge highlights
  ctx.fillStyle = accentColor;
  ctx.fillRect(0, 0, 18, h);
  ctx.fillRect(w - 18, 0, 18, h);

  // Bolted splice plate band at mid-height and bottom
  for (const py of [24, 240]) {
    ctx.fillStyle = 'rgba(20, 28, 38, 0.45)';
    ctx.fillRect(10, py, w - 20, 64);
    ctx.strokeStyle = 'rgba(180, 200, 220, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, py, w - 20, 64);

    bCtx.fillStyle = '#b4b4b4';
    bCtx.fillRect(10, py, w - 20, 64);

    // 10.9S Hex bolts
    for (let bx = 38; bx < w - 30; bx += 54) {
      for (const by of [py + 18, py + 46]) {
        ctx.fillStyle = '#182028';
        ctx.beginPath();
        ctx.arc(bx + 1, by + 1, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = boltColor;
        ctx.beginPath();
        ctx.arc(bx, by, 6, 0, Math.PI * 2);
        ctx.fill();

        bCtx.fillStyle = '#ffffff';
        bCtx.beginPath();
        bCtx.arc(bx, by, 6, 0, Math.PI * 2);
        bCtx.fill();
      }
    }
  }

  return {
    map: finalizeTexture(canvas, { repeatX: 1, repeatY: 2, isColor: true }),
    bumpMap: finalizeTexture(bump, { repeatX: 1, repeatY: 2, isColor: false })
  };
}

function createGalvanizedDeckTextures() {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const bump = makeCanvas(w, h);
  const bCtx = bump.getContext('2d');

  ctx.fillStyle = '#b7c0c9';
  ctx.fillRect(0, 0, w, h);

  // Zinc spangle crystals
  for (let i = 0; i < 420; i++) {
    const x = ((i * 73) % w);
    const y = ((i * 137) % h);
    const s = 6 + (i % 14);
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(110,122,135,0.12)';
    ctx.fillRect(x, y, s, s);
  }

  // Corrugated deck ribs
  const ribs = 12;
  const rw = w / ribs;
  for (let i = 0; i < ribs; i++) {
    const x = i * rw;
    const grad = ctx.createLinearGradient(x, 0, x + rw, 0);
    grad.addColorStop(0, '#78828d');
    grad.addColorStop(0.25, '#dce3ea');
    grad.addColorStop(0.6, '#b8c2cc');
    grad.addColorStop(0.85, '#929da8');
    grad.addColorStop(1, '#6f7984');
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, rw, h);

    const bGrad = bCtx.createLinearGradient(x, 0, x + rw, 0);
    bGrad.addColorStop(0, '#2a2a2a');
    bGrad.addColorStop(0.25, '#f0f0f0');
    bGrad.addColorStop(0.65, '#dcdcdc');
    bGrad.addColorStop(1, '#2a2a2a');
    bCtx.fillStyle = bGrad;
    bCtx.fillRect(x, 0, rw, h);
  }

  return {
    map: finalizeTexture(canvas, { repeatX: 6, repeatY: 6, isColor: true }),
    bumpMap: finalizeTexture(bump, { repeatX: 6, repeatY: 6, isColor: false })
  };
}

function createHardwoodGymTexture() {
  const w = 1024;
  const h = 1024;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const bump = makeCanvas(w, h);
  const bCtx = bump.getContext('2d');

  ctx.fillStyle = '#cfa062';
  ctx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#999999';
  bCtx.fillRect(0, 0, w, h);

  const rows = 32;
  const rowH = h / rows;
  const tones = ['#d7a96b', '#c99654', '#dfba7f', '#c18b49', '#d2a160'];

  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    const offset = (r % 3) * 140;
    for (let x = -offset; x < w; x += 256) {
      const idx = Math.abs((r * 7 + Math.floor(x / 256) * 3)) % tones.length;
      ctx.fillStyle = tones[idx];
      ctx.fillRect(x, y, 256, rowH);

      // Wood grain lines
      ctx.strokeStyle = 'rgba(130, 75, 25, 0.14)';
      ctx.lineWidth = 1;
      for (let g = 4; g < rowH; g += 7) {
        ctx.beginPath();
        ctx.moveTo(x + 2, y + g);
        ctx.lineTo(x + 254, y + g + ((r % 2) ? 1 : -1));
        ctx.stroke();
      }

      // Plank seams
      ctx.strokeStyle = 'rgba(95, 55, 20, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, 256, rowH);

      bCtx.strokeStyle = '#505050';
      bCtx.lineWidth = 2;
      bCtx.strokeRect(x, y, 256, rowH);
    }
  }

  // Basketball court markings baked cleanly on 1:1 gym floor texture
  // Outer court boundary
  const pad = 64;
  ctx.strokeStyle = '#f8f5ef';
  ctx.lineWidth = 10;
  ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

  // Center line (along Z at X=mid)
  ctx.beginPath();
  ctx.moveTo(w / 2, pad);
  ctx.lineTo(w / 2, h - pad);
  ctx.stroke();

  // Center circle + inner orange paint
  ctx.fillStyle = 'rgba(217, 95, 34, 0.78)';
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 108, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#f8f5ef';
  ctx.lineWidth = 8;
  ctx.stroke();

  // Painted keys (left and right)
  const keyW = 210;
  const keyH = 260;
  for (const leftSide of [true, false]) {
    const kx = leftSide ? pad : w - pad - keyW;
    const ky = h / 2 - keyH / 2;
    ctx.fillStyle = 'rgba(28, 78, 128, 0.82)';
    ctx.fillRect(kx, ky, keyW, keyH);
    ctx.strokeStyle = '#f8f5ef';
    ctx.lineWidth = 8;
    ctx.strokeRect(kx, ky, keyW, keyH);

    // Free throw circle
    const ftx = leftSide ? kx + keyW : kx;
    ctx.beginPath();
    ctx.arc(ftx, h / 2, 95, 0, Math.PI * 2);
    ctx.stroke();

    // 3-point arc
    const hoopX = leftSide ? pad + 56 : w - pad - 56;
    ctx.beginPath();
    ctx.arc(
      hoopX,
      h / 2,
      300,
      leftSide ? -Math.PI * 0.43 : Math.PI * 0.57,
      leftSide ? Math.PI * 0.43 : Math.PI * 1.43
    );
    ctx.stroke();
  }

  return {
    map: finalizeTexture(canvas, { repeatX: 1, repeatY: 1, isColor: true }),
    bumpMap: finalizeTexture(bump, { repeatX: 1, repeatY: 1, isColor: false })
  };
}

function createTerrazzoTexture() {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#e7dfd3';
  ctx.fillRect(0, 0, w, h);

  // Sahelian terrazzo stone chips (terracotta, ochre, basalt, cream)
  const chips = ['#b85c38', '#d4a359', '#57534e', '#cbbba6', '#9a6b4c', '#f5f0e6'];
  for (let i = 0; i < 1100; i++) {
    const x = (i * 197 + (i % 13) * 31) % w;
    const y = (i * 313 + (i % 17) * 23) % h;
    const rx = 2 + (i % 6);
    const ry = 2 + ((i * 3) % 5);
    ctx.fillStyle = chips[i % chips.length];
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, (i % 6) * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 600x600mm tile grout grid (2x2 per texture tile)
  ctx.strokeStyle = 'rgba(120, 108, 96, 0.42)';
  ctx.lineWidth = 3;
  for (const p of [0, 256]) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(w, p);
    ctx.stroke();
  }

  return finalizeTexture(canvas, { repeatX: 12, repeatY: 4, isColor: true });
}

function createAsphaltTexture() {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const bump = makeCanvas(w, h);
  const bCtx = bump.getContext('2d');

  ctx.fillStyle = '#2c3036';
  ctx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#707070';
  bCtx.fillRect(0, 0, w, h);

  for (let i = 0; i < 6500; i++) {
    const x = (i * 151 + (i % 29) * 17) % w;
    const y = (i * 263 + (i % 23) * 19) % h;
    const v = 32 + (i % 48);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
    ctx.fillRect(x, y, 2, 2);

    const bv = 80 + (i % 110);
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.fillRect(x, y, 2, 2);
  }

  return {
    map: finalizeTexture(canvas, { repeatX: 10, repeatY: 4, isColor: true }),
    bumpMap: finalizeTexture(bump, { repeatX: 10, repeatY: 4, isColor: false })
  };
}

function createSidewalkTileTexture() {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#cbb79f';
  ctx.fillRect(0, 0, w, h);

  const cols = 4;
  const rows = 8;
  const cw = w / cols;
  const rh = h / rows;
  const pavers = ['#d4c1aa', '#c6b095', '#cfb89e', '#bfa78c'];

  for (let r = 0; r < rows; r++) {
    const shift = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + shift;
      const y = r * rh;
      ctx.fillStyle = pavers[(r * 3 + c + 10) % pavers.length];
      ctx.fillRect(x + 2, y + 2, cw - 4, rh - 4);
    }
  }
  return finalizeTexture(canvas, { repeatX: 14, repeatY: 4, isColor: true });
}

function createSolarPVTexture() {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  // Aluminum outer frame
  ctx.fillStyle = '#b4bcc4';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#0d2244';
  ctx.fillRect(10, 10, w - 20, h - 20);

  const cols = 6;
  const rows = 10;
  const cw = (w - 28) / cols;
  const ch = (h - 28) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = 14 + c * cw;
      const y = 14 + r * ch;
      const grad = ctx.createLinearGradient(x, y, x + cw, y + ch);
      grad.addColorStop(0, '#102d5c');
      grad.addColorStop(0.5, '#163f7d');
      grad.addColorStop(1, '#0c244b');
      ctx.fillStyle = grad;
      ctx.fillRect(x + 2, y + 2, cw - 4, ch - 4);

      // Fine silver busbars
      ctx.fillStyle = 'rgba(205, 220, 238, 0.55)';
      ctx.fillRect(x + cw * 0.33, y + 2, 1.5, ch - 4);
      ctx.fillRect(x + cw * 0.66, y + 2, 1.5, ch - 4);
    }
  }

  return finalizeTexture(canvas, { repeatX: 1, repeatY: 1, isColor: true });
}

function createBriseSoleilTexture() {
  const w = 256;
  const h = 256;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#b97b45';
  ctx.fillRect(0, 0, w, h);

  const strips = 8;
  const sh = h / strips;
  for (let i = 0; i < strips; i++) {
    const y = i * sh;
    const grad = ctx.createLinearGradient(0, y, 0, y + sh);
    grad.addColorStop(0, '#7c4d26');
    grad.addColorStop(0.35, '#d6975e');
    grad.addColorStop(0.75, '#b8763e');
    grad.addColorStop(1, '#5e3819');
    ctx.fillStyle = grad;
    ctx.fillRect(0, y, w, sh);
  }

  return finalizeTexture(canvas, { repeatX: 2, repeatY: 2, isColor: true });
}

function createConcreteTexture({ baseHex = '#9b9a95', joints = true } = {}) {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 3200; i++) {
    const x = (i * 181) % w;
    const y = (i * 271) % h;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(x, y, 3, 3);
  }

  if (joints) {
    ctx.strokeStyle = 'rgba(50, 50, 48, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, w - 2, h - 2);
  }

  return finalizeTexture(canvas, { repeatX: 6, repeatY: 4, isColor: true });
}

function createNeighborMasonryTexture() {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#ccb699';
  ctx.fillRect(0, 0, w, h);

  const rows = 12;
  const cols = 6;
  const rh = h / rows;
  const cw = w / cols;
  for (let r = 0; r < rows; r++) {
    const shift = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      ctx.strokeStyle = 'rgba(130, 108, 86, 0.25)';
      ctx.lineWidth = 2;
      ctx.strokeRect(c * cw + shift, r * rh, cw, rh);
    }
  }
  return finalizeTexture(canvas, { repeatX: 5, repeatY: 2, isColor: true });
}

function createWoodDeskTexture() {
  const w = 256;
  const h = 256;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#c58f52';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(120, 72, 28, 0.25)';
  ctx.lineWidth = 1.5;
  for (let y = 4; y < h; y += 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(w * 0.33, y + 2, w * 0.66, y - 2, w, y);
    ctx.stroke();
  }
  return finalizeTexture(canvas, { repeatX: 1, repeatY: 1, isColor: true });
}

function createStuccoWallTextures({ baseHex = '#ead8bf', jointHex = 'rgba(145, 118, 86, 0.22)' } = {}) {
  const w = 512;
  const h = 512;
  const colorCanvas = makeCanvas(w, h);
  const ctx = colorCanvas.getContext('2d');
  const bumpCanvas = makeCanvas(w, h);
  const bCtx = bumpCanvas.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);

  for (let i = 0; i < 4200; i++) {
    const x = (i * 197) % w;
    const y = (i * 313) % h;
    const light = i % 2 === 0;
    ctx.fillStyle = light ? 'rgba(255,255,255,0.06)' : 'rgba(120,90,58,0.05)';
    ctx.fillRect(x, y, 4, 3);
    bCtx.fillStyle = light ? '#8d8d8d' : '#737373';
    bCtx.fillRect(x, y, 4, 3);
  }

  // Subtle Bamako architectural plaster reveal grooves
  ctx.strokeStyle = jointHex;
  ctx.lineWidth = 2;
  bCtx.strokeStyle = '#4e4e4e';
  bCtx.lineWidth = 3;
  for (const y of [128, 256, 384]) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
    bCtx.beginPath();
    bCtx.moveTo(0, y);
    bCtx.lineTo(w, y);
    bCtx.stroke();
  }

  return {
    map: finalizeTexture(colorCanvas, { repeatX: 4, repeatY: 2, isColor: true }),
    bumpMap: finalizeTexture(bumpCanvas, { repeatX: 4, repeatY: 2, isColor: false })
  };
}

function createHourdisCeilingTexture() {
  const w = 512;
  const h = 512;
  const colorCanvas = makeCanvas(w, h);
  const ctx = colorCanvas.getContext('2d');
  const bumpCanvas = makeCanvas(w, h);
  const bCtx = bumpCanvas.getContext('2d');

  ctx.fillStyle = '#c4bfb5';
  ctx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);

  const strips = 8;
  const sw = w / strips;
  for (let i = 0; i < strips; i++) {
    const x = i * sw;
    ctx.fillStyle = '#ada79d';
    ctx.fillRect(x, 0, sw * 0.16, h);
    bCtx.fillStyle = '#555555';
    bCtx.fillRect(x, 0, sw * 0.16, h);
  }
  ctx.strokeStyle = 'rgba(70,66,60,0.22)';
  ctx.lineWidth = 1.5;
  for (let y = 0; y < h; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  return {
    map: finalizeTexture(colorCanvas, { repeatX: 6, repeatY: 4, isColor: true }),
    bumpMap: finalizeTexture(bumpCanvas, { repeatX: 6, repeatY: 4, isColor: false })
  };
}

function createConcreteLouverTexture() {
  const w = 256;
  const h = 256;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#c97a40';
  ctx.fillRect(0, 0, w, h);
  const slats = 10;
  const sh = h / slats;
  for (let i = 0; i < slats; i++) {
    const y = i * sh;
    ctx.fillStyle = i % 2 === 0 ? '#d88c52' : '#b76a32';
    ctx.fillRect(0, y, w, sh * 0.72);
    ctx.fillStyle = 'rgba(40, 22, 10, 0.25)';
    ctx.fillRect(0, y + sh * 0.72, w, sh * 0.28);
  }
  return finalizeTexture(canvas, { repeatX: 2, repeatY: 2, isColor: true });
}

function tagMaterial(mat, key) {
  mat.userData.prefabKey = key;
  mat.userData.origOpacity = mat.opacity;
  mat.userData.origTransparent = mat.transparent;
  mat.userData.origDepthWrite = mat.depthWrite;
  mat.userData.origEmissive = mat.emissive ? mat.emissive.getHex() : 0x000000;
  mat.userData.origEmissiveIntensity = mat.emissiveIntensity ?? 0;
  return mat;
}

const XRAY_TRANSPARENT_KEYS = new Set([
  'sandwichWallExt',
  'sandwichWallInt',
  'sandwichRoof',
  'concreteSlab'
]);

const XRAY_HIGHLIGHT_MAP = {
  steelFrame: { color: 0x38bdf8, intensity: 0.28 },
  transferTruss: { color: 0xf59e0b, intensity: 0.45 },
  corrugatedDeck: { color: 0x94a3b8, intensity: 0.16 },
  briseSoleil: { color: 0xd97706, intensity: 0.18 }
};

/**
 * Toggle X-Ray Prefab Skeleton mode across all materials.
 * Semi-transparently fades insulated sandwich walls/roof and concrete slabs
 * while highlighting Q355B steel frames, 20m Warren transfer trusses, and steel decks.
 */
export function setXRayMode(materials, enabled) {
  if (!materials) return;
  materials.isXRay = Boolean(enabled);

  for (const [key, mat] of Object.entries(materials)) {
    if (!mat || !mat.isMaterial) continue;

    if (enabled) {
      if (XRAY_TRANSPARENT_KEYS.has(key)) {
        mat.transparent = true;
        mat.opacity = key === 'sandwichRoof' ? 0.14 : 0.18;
        mat.depthWrite = false;
      } else if (key === 'glassCurtain') {
        mat.transparent = true;
        mat.opacity = 0.14;
        mat.depthWrite = false;
      } else if (XRAY_HIGHLIGHT_MAP[key]) {
        const hi = XRAY_HIGHLIGHT_MAP[key];
        mat.transparent = false;
        mat.opacity = 1.0;
        mat.depthWrite = true;
        if (mat.emissive) {
          mat.emissive.setHex(hi.color);
          mat.emissiveIntensity = hi.intensity;
        }
      }
    } else {
      mat.opacity = mat.userData.origOpacity ?? 1.0;
      mat.transparent = mat.userData.origTransparent ?? false;
      mat.depthWrite = mat.userData.origDepthWrite ?? true;
      if (mat.emissive) {
        mat.emissive.setHex(mat.userData.origEmissive ?? 0x000000);
        mat.emissiveIntensity = mat.userData.origEmissiveIntensity ?? 0;
      }
    }
    mat.needsUpdate = true;
  }
}

/**
 * Switch 3D scene materials in-place between 'mali' (Bamako RC + Masonry + Steel Gym Trusses)
 * and 'prefab' (Chinese Q355B steel + Rockwool sandwich panels).
 */
export function setBuildSystem(materials, system = 'mali') {
  if (!materials) return;
  const target = system === 'prefab' ? 'prefab' : 'mali';
  materials.currentBuildSystem = target;

  for (const [, mat] of Object.entries(materials)) {
    if (!mat || !mat.isMaterial || !mat.userData?.variants) continue;
    const preset = mat.userData.variants[target];
    if (!preset) continue;

    mat.map = preset.map ?? null;
    mat.bumpMap = preset.bumpMap ?? null;
    mat.bumpScale = preset.bumpScale ?? 0.02;
    mat.metalness = preset.metalness ?? 0.1;
    mat.roughness = preset.roughness ?? 0.6;
    if (preset.color !== undefined && mat.color) {
      mat.color.setHex(preset.color);
    }
    mat.needsUpdate = true;
  }

  if (materials.isXRay) {
    setXRayMode(materials, true);
  }
}

/**
 * Create all procedural Canvas PBR materials for the Mali R+3 Modular School.
 * Every material carries `userData.prefabKey`, `origOpacity`, and `origTransparent`
 * for click-to-inspect identification and clean X-Ray toggling.
 */
export function createPrefabMaterials() {
  const steelTex = createSteelFrameTextures({
    baseColor: '#2c3b4d',
    accentColor: '#3f546d',
    boltColor: '#b7c4d1'
  });

  const trussTex = createSteelFrameTextures({
    baseColor: '#1f364d',
    accentColor: '#d97706',
    boltColor: '#e2e8f0'
  });

  const deckTex = createGalvanizedDeckTextures();
  const extPanelTex = createRibbedPanelTextures({
    baseHex: '#f1e8da',
    shadowHex: '#d5c7b2',
    highlightHex: '#fcf8f2',
    ribCount: 16
  });
  const intPanelTex = createRibbedPanelTextures({
    baseHex: '#f6f4ef',
    shadowHex: '#e3dfd6',
    highlightHex: '#ffffff',
    ribCount: 20,
    microNoise: 4
  });
  const roofPanelTex = createRibbedPanelTextures({
    baseHex: '#c86a3f',
    shadowHex: '#9d4c27',
    highlightHex: '#dd8559',
    ribCount: 12
  });
  const gymTex = createHardwoodGymTexture();
  const terrazzoTex = createTerrazzoTexture();
  const asphaltTex = createAsphaltTexture();
  const sidewalkTex = createSidewalkTileTexture();
  const solarTex = createSolarPVTexture();
  const louverTex = createBriseSoleilTexture();
  const concreteTex = createConcreteTexture({ baseHex: '#a3a19b', joints: true });
  const parkingTex = createConcreteTexture({ baseHex: '#7d8084', joints: true });
  const neighborTex = createNeighborMasonryTexture();
  const woodTex = createWoodDeskTexture();

  // Mali Local Reinforced Concrete + Stucco variants for live 3D switching
  const maliRcFrameTex = createConcreteTexture({ baseHex: '#928f88', joints: false });
  const maliExtStuccoTex = createStuccoWallTextures({ baseHex: '#ead8be' });
  const maliIntPlasterTex = createStuccoWallTextures({
    baseHex: '#f6f2ea',
    jointHex: 'rgba(180, 170, 155, 0.12)'
  });
  const maliHourdisTex = createHourdisCeilingTexture();
  const maliRoofTerraceTex = createConcreteTexture({ baseHex: '#d5cbbd', joints: true });
  const maliLouverTex = createConcreteLouverTexture();

  const materials = {
    steelFrame: tagMaterial(
      new THREE.MeshStandardMaterial({
        map: steelTex.map,
        bumpMap: steelTex.bumpMap,
        bumpScale: 0.025,
        metalness: 0.72,
        roughness: 0.36
      }),
      'steelFrame'
    ),
    transferTruss: tagMaterial(
      new THREE.MeshStandardMaterial({
        map: trussTex.map,
        bumpMap: trussTex.bumpMap,
        bumpScale: 0.03,
        metalness: 0.78,
        roughness: 0.32
      }),
      'transferTruss'
    ),
    corrugatedDeck: tagMaterial(
      new THREE.MeshStandardMaterial({
        map: deckTex.map,
        bumpMap: deckTex.bumpMap,
        bumpScale: 0.035,
        metalness: 0.84,
        roughness: 0.34,
        side: THREE.DoubleSide
      }),
      'corrugatedDeck'
    ),
    sandwichWallExt: tagMaterial(
      new THREE.MeshStandardMaterial({
        map: extPanelTex.map,
        bumpMap: extPanelTex.bumpMap,
        bumpScale: 0.028,
        metalness: 0.18,
        roughness: 0.56
      }),
      'sandwichWallExt'
    ),
    sandwichWallInt: tagMaterial(
      new THREE.MeshStandardMaterial({
        map: intPanelTex.map,
        bumpMap: intPanelTex.bumpMap,
        bumpScale: 0.014,
        metalness: 0.08,
        roughness: 0.68
      }),
      'sandwichWallInt'
    ),
    sandwichRoof: tagMaterial(
      new THREE.MeshStandardMaterial({
        map: roofPanelTex.map,
        bumpMap: roofPanelTex.bumpMap,
        bumpScale: 0.035,
        metalness: 0.25,
        roughness: 0.48
      }),
      'sandwichRoof'
    ),
    briseSoleil: tagMaterial(
      new THREE.MeshStandardMaterial({
        map: louverTex,
        metalness: 0.65,
        roughness: 0.38
      }),
      'briseSoleil'
    ),
    glassCurtain: tagMaterial(
      new THREE.MeshPhysicalMaterial({
        color: 0x99cbe8,
        metalness: 0.05,
        roughness: 0.08,
        transmission: 0.48,
        transparent: true,
        opacity: 0.42,
        ior: 1.5,
        reflectivity: 0.85,
        depthWrite: false,
        side: THREE.DoubleSide
      }),
      'glassCurtain'
    ),
    concreteSlab: tagMaterial(
      new THREE.MeshStandardMaterial({
        map: concreteTex,
        metalness: 0.04,
        roughness: 0.86
      }),
      'concreteSlab'
    ),
    terrazzoAlley: tagMaterial(
      new THREE.MeshStandardMaterial({
        map: terrazzoTex,
        metalness: 0.06,
        roughness: 0.42
      }),
      'terrazzoAlley'
    ),
    hardwoodGym: tagMaterial(
      new THREE.MeshStandardMaterial({
        map: gymTex.map,
        bumpMap: gymTex.bumpMap,
        bumpScale: 0.008,
        metalness: 0.05,
        roughness: 0.32
      }),
      'hardwoodGym'
    ),
    asphaltRoad: tagMaterial(
      new THREE.MeshStandardMaterial({
        map: asphaltTex.map,
        bumpMap: asphaltTex.bumpMap,
        bumpScale: 0.02,
        metalness: 0.02,
        roughness: 0.92
      }),
      'asphaltRoad'
    ),
    sidewalkTile: tagMaterial(
      new THREE.MeshStandardMaterial({
        map: sidewalkTex,
        metalness: 0.03,
        roughness: 0.84
      }),
      'sidewalkTile'
    ),
    neighborMasonry: tagMaterial(
      new THREE.MeshStandardMaterial({
        map: neighborTex,
        metalness: 0.02,
        roughness: 0.9
      }),
      'neighborMasonry'
    ),
    parkingConcrete: tagMaterial(
      new THREE.MeshStandardMaterial({
        map: parkingTex,
        metalness: 0.05,
        roughness: 0.82
      }),
      'parkingConcrete'
    ),
    solarPV: tagMaterial(
      new THREE.MeshStandardMaterial({
        map: solarTex,
        metalness: 0.55,
        roughness: 0.18
      }),
      'solarPV'
    ),
    woodDesk: tagMaterial(
      new THREE.MeshStandardMaterial({
        map: woodTex,
        metalness: 0.04,
        roughness: 0.52
      }),
      'woodDesk'
    ),
    metalLocker: tagMaterial(
      new THREE.MeshStandardMaterial({
        color: 0x4b6584,
        metalness: 0.55,
        roughness: 0.42
      }),
      'metalLocker'
    ),
    foliage: tagMaterial(
      new THREE.MeshStandardMaterial({
        color: 0x3b7a3d,
        metalness: 0.02,
        roughness: 0.82
      }),
      'foliage'
    )
  };

  // Register swappable 'prefab' vs 'mali' appearance presets
  materials.steelFrame.userData.variants = {
    prefab: { map: steelTex.map, bumpMap: steelTex.bumpMap, bumpScale: 0.025, metalness: 0.72, roughness: 0.36, color: 0xffffff },
    mali: { map: maliRcFrameTex, bumpMap: null, bumpScale: 0.015, metalness: 0.04, roughness: 0.85, color: 0xffffff }
  };
  materials.corrugatedDeck.userData.variants = {
    prefab: { map: deckTex.map, bumpMap: deckTex.bumpMap, bumpScale: 0.035, metalness: 0.84, roughness: 0.34, color: 0xffffff },
    mali: { map: maliHourdisTex.map, bumpMap: maliHourdisTex.bumpMap, bumpScale: 0.022, metalness: 0.04, roughness: 0.86, color: 0xffffff }
  };
  materials.sandwichWallExt.userData.variants = {
    prefab: { map: extPanelTex.map, bumpMap: extPanelTex.bumpMap, bumpScale: 0.028, metalness: 0.18, roughness: 0.56, color: 0xffffff },
    mali: { map: maliExtStuccoTex.map, bumpMap: maliExtStuccoTex.bumpMap, bumpScale: 0.02, metalness: 0.02, roughness: 0.88, color: 0xffffff }
  };
  materials.sandwichWallInt.userData.variants = {
    prefab: { map: intPanelTex.map, bumpMap: intPanelTex.bumpMap, bumpScale: 0.014, metalness: 0.08, roughness: 0.68, color: 0xffffff },
    mali: { map: maliIntPlasterTex.map, bumpMap: maliIntPlasterTex.bumpMap, bumpScale: 0.01, metalness: 0.02, roughness: 0.86, color: 0xffffff }
  };
  materials.sandwichRoof.userData.variants = {
    prefab: { map: roofPanelTex.map, bumpMap: roofPanelTex.bumpMap, bumpScale: 0.035, metalness: 0.25, roughness: 0.48, color: 0xffffff },
    mali: { map: maliRoofTerraceTex, bumpMap: null, bumpScale: 0.015, metalness: 0.05, roughness: 0.82, color: 0xffffff }
  };
  materials.briseSoleil.userData.variants = {
    prefab: { map: louverTex, bumpMap: null, bumpScale: 0.01, metalness: 0.65, roughness: 0.38, color: 0xffffff },
    mali: { map: maliLouverTex, bumpMap: null, bumpScale: 0.01, metalness: 0.12, roughness: 0.72, color: 0xffffff }
  };

  Object.defineProperty(materials, 'setXRayMode', {
    value: (enabled) => setXRayMode(materials, enabled),
    enumerable: false,
    configurable: true
  });

  Object.defineProperty(materials, 'setBuildSystem', {
    value: (system) => setBuildSystem(materials, system),
    enumerable: false,
    configurable: true
  });

  Object.defineProperty(materials, 'currentBuildSystem', {
    value: 'prefab',
    enumerable: false,
    writable: true,
    configurable: true
  });

  Object.defineProperty(materials, 'isXRay', {
    value: false,
    enumerable: false,
    writable: true,
    configurable: true
  });

  return materials;
}
