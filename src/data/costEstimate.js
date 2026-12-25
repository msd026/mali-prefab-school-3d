/**
 * Mali Prefabricated R+3 School — Cost & Feasibility Model (2025–2026)
 * Grounded in 2025–2026 Chinese Q355B steel prefab FOB benchmarks,
 * Qingdao/Shanghai -> Dakar/Abidjan -> Bamako container corridor logistics,
 * WAEMU/AES Mali customs regimes, and Bamako civil/solar EPC rates.
 */

const USD_TO_XOF = 605;

const toXof = (usd) => Math.round(usd * USD_TO_XOF);

const buildBreakdown = (totalUSD, items) =>
  items.map((item) => ({
    key: item.key,
    label: item.label,
    usd: item.usd,
    xof: toXof(item.usd),
    pct: Number(((item.usd / totalUSD) * 100).toFixed(1)),
    notes: item.notes,
  }));

export const COST_DATA = {
  currencyRates: {
    usdToXof: USD_TO_XOF,
    rateDateNote:
      'Taux budgétaire 2025–2026 : 1 USD = 605 XOF (FCFA), basé sur la fourchette marché 570–610 XOF/USD (ancrage EUR fixe : 1 EUR = 655,957 XOF).',
  },

  projectMetrics: {
    plotAreaM2: 1275,
    plotDimensions: '51 m × 25 m (ONO–ESE)',
    footprintM2: 855,
    grossFloorAreaM2: 3420,
    structuralSlabAreaM2: 3078,
    gymAreaM2: 342,
    classroomsCount: 23,
    estimatedStudentCapacity: 800,
  },

  scenarios: [
    {
      id: 'eco',
      name: 'Économique',
      badge: 'Base Import',
      description:
        'Structure acier Q355B + treillis 18m + bacs collaborants importés (17×40\'HQ), enveloppe mixte avec maçonnerie locale en agglos à Bamako, fenêtres simple vitrage et MEP de base (sans autonomie solaire).',
      totalUSD: 1100000,
      totalXOF: toXof(1100000),
      costPerM2USD: 322,
      includesFurniture: false,
      breakdown: buildBreakdown(1100000, [
        {
          key: 'fob_prefab',
          label: 'Kit Acier Q355B + Bac Collaborant (FOB Chine)',
          usd: 325000,
          notes:
            '202 t acier Q355B (ossature R+3 + treillis Warren 18m), 28 t bac acier galvanisé Z275, toiture tôle/PU basique (~95 $/m² GFA).',
        },
        {
          key: 'logistics',
          label: 'Fret Maritime + Transport Routier Dakar/Abidjan → Bamako',
          usd: 134300,
          notes:
            '17 conteneurs 40\'HQ × 7 900 $ (4 650 $ fret Qingdao/Shanghai + 3 250 $ transit portuaire, corridor TRIE et acheminement Bamako).',
        },
        {
          key: 'customs',
          label: 'Douanes Mali, Transit & Dédouanement',
          usd: 73700,
          notes:
            'Hypothèse optimisation HS 7308/9406 + exonération partielle (~16 % effectif sur CIF). Sans agrément Code des Investissements, prévoir jusqu\'à ~44 % sur HS 9406.',
        },
        {
          key: 'civil_works',
          label: 'Génie Civil Bamako, Maçonnerie Locale & Montage Grue',
          usd: 395000,
          notes:
            'Fondations béton armé adaptées (étude sol + drainage hivernage), dalle RDC + 2 223 m² chape béton sur bac acier, murs agglos + enduit/peinture, grue mobile 45t.',
        },
        {
          key: 'mep_water',
          label: 'MEP Standard, Sanitaires (4 niveaux) & Forage + Château d\'eau',
          usd: 98000,
          notes:
            'Plomberie, assainissement/fosse septique, électricité TGBT + brasseurs d\'air, forage 60m + réservoir 10 m³, raccordement EDM.',
        },
        {
          key: 'soft_contingency',
          label: 'Études Géotechniques, Bureau de Contrôle & Aléas (6,7 %)',
          usd: 74000,
          notes:
            'Sondages sol, visa bureau de contrôle (Securitas/Veritas), permis de construire et provision pour imprévus.',
        },
      ]),
    },
    {
      id: 'standard',
      name: 'Standard Recommandé',
      badge: 'Rockwool + Composite Deck',
      description:
        'Système complet recommandé pour le climat sahélien : ossature Q355B, dalles mixtes acier-béton acoustiques, panneaux sandwich Laine de Roche A1 (75–100 mm), brise-soleil alu, vitrage Low-E et kit solaire hybride de secours 25 kWp.',
      totalUSD: 1380000,
      totalXOF: toXof(1380000),
      costPerM2USD: 404,
      includesFurniture: false,
      breakdown: buildBreakdown(1380000, [
        {
          key: 'fob_prefab',
          label: 'Kit Institutionnel Complet Q355B + Rockwool A1 (FOB Chine)',
          usd: 535000,
          notes:
            '202 t Q355B + 28 t bac Z275 + 3 650 m² panneaux Laine de Roche 75–100 mm incombustibles A1, double vitrage Low-E, brise-soleil aluminium et portes coupe-feu (~156 $/m² GFA).',
        },
        {
          key: 'logistics',
          label: 'Fret Maritime + Transport Routier Dakar/Abidjan → Bamako',
          usd: 165900,
          notes:
            '21 conteneurs 40\'HQ × 7 900 $ (4 650 $ fret maritime + 3 250 $ THC, TRIE, dépotage/convoyage vers Bamako).',
        },
        {
          key: 'customs',
          label: 'Douanes Mali & Transit (Sous Agrément Éducatif / Code Inv.)',
          usd: 77100,
          notes:
            'Exonération DD (20 %) et TVA (18 %) ciblée via Code des Investissements (Loi 2012-016) / Convention Éducative : ~11 % effectif sur CIF (RS 1 %, PCS/AES, frais transitaire).',
        },
        {
          key: 'civil_works',
          label: 'Fondations R+3, Dalles Béton Collaborantes & Montage Grue',
          usd: 340000,
          notes:
            'Radier/semelles BA renforcées sous appuis des treillis 18m (soubassement surélevé + drainage), 3 078 m² béton structurel + treillis soudé, voirie parvis/cour 1 275 m², levage grue 45t.',
        },
        {
          key: 'mep_solar',
          label: 'MEP Complet, Forage + Solaire Hybride Secours (25 kWp)',
          usd: 168000,
          notes:
            'Électricité, sécurité incendie/RIA, sanitaires 4 niveaux, forage + château d\'eau, splits Inverter Admin/Biblio + solaire hybride 25 kWp / 40 kWh LiFePO4 (continuité délestages EDM).',
        },
        {
          key: 'soft_contingency',
          label: 'Ingénierie, Supervision Chinoise/Locale & Aléas (6,8 %)',
          usd: 94000,
          notes:
            'Étude géotechnique, contrôle technique, 2 superviseurs montage usine Chine (6 semaines) et provision de réserve.',
        },
      ]),
    },
    {
      id: 'premium',
      name: 'Clé-en-Main + Solaire',
      badge: 'Autonome & Équipé',
      description:
        'École 100 % opérationnelle dès le premier jour : isolation Rockwool haute densité 100 mm, plafonds acoustiques, climatisation complète, centrale solaire autonome 70 kWp + 140 kWh LiFePO4 et mobilier complet pour 800 élèves.',
      totalUSD: 1720000,
      totalXOF: toXof(1720000),
      costPerM2USD: 503,
      includesFurniture: true,
      breakdown: buildBreakdown(1720000, [
        {
          key: 'fob_prefab',
          label: 'Kit Clé-en-Main + Plafonds Acoustiques + Mobilier 800 Élèves',
          usd: 670000,
          notes:
            'Spécification Standard + panneaux 100 mm haute densité, faux-plafonds acoustiques, revêtement sportif salle 342 m², 800 tables-bancs, bureaux admin, tableaux et équipements (~196 $/m²).',
        },
        {
          key: 'logistics',
          label: 'Fret Maritime + Transport Routier Dakar/Abidjan → Bamako',
          usd: 181700,
          notes:
            '23 conteneurs 40\'HQ × 7 900 $ incluant 2 conteneurs dédiés mobilier scolaire, sol sportif et équipements solaires.',
        },
        {
          key: 'customs',
          label: 'Douanes Mali & Transit (Mix Exonéré + Mobilier/Équipements)',
          usd: 98300,
          notes:
            'Exonération structure/solaire via Code des Investissements + droits applicables sur mobilier et finitions non exonérées.',
        },
        {
          key: 'civil_works',
          label: 'Génie Civil Renforcé, Aménagements Extérieurs & Montage',
          usd: 360000,
          notes:
            'Fondations renforcées (soubassement drainé), dalles collaborantes + chapes époxy/carrelage, pavage façade 51 m, clôtures mitoyennes 3 côtés VOISIN et montage complet.',
        },
        {
          key: 'solar_autonomous',
          label: 'Centrale Solaire Autonome 70 kWp + 140 kWh LiFePO4 Climatisée',
          usd: 140000,
          notes:
            'Panneaux N-Type en toiture (ombrière thermique passive), onduleurs triphasés 70 kW, armoires batteries LiFePO4 140 kWh en local climatisé (autonomie totale hors EDM).',
        },
        {
          key: 'mep_fitout',
          label: 'MEP Avancé, Climatisation Inverter 23 Salles & Sécurité',
          usd: 155000,
          notes:
            'Climatisation splits Inverter haute efficacité + brasseurs, vidéosurveillance, contrôle d\'accès, réseau informatique et traitement d\'eau potable.',
        },
        {
          key: 'soft_contingency',
          label: 'Maîtrise d\'Œuvre EPC, Contrôle Technique & Aléas (6,7 %)',
          usd: 115000,
          notes:
            'Pilotage OPC complet, géotechnique, certification incendie/ERP et marge de sécurité budgétaire.',
        },
      ]),
    },
  ],

  containerLogistics: {
    containers40HQ: 21,
    estimatedSteelTons: 230,
    estimatedPanelM2: 3650,
    route: 'Qingdao / Shanghai → Port de Dakar (ou Abidjan) → Corridor TRIE → Bamako',
    oceanFreightPerContainerUSD: 4650,
    overlandTruckingPerContainerUSD: 3250,
    totalLogisticsUSD: 165900,
    leadTimeWeeks: 10,
  },

  timelineWeeks: [
    {
      phase: 'Études géotechniques, plans EXE & Agrément Code des Investissements',
      weeks: 5,
      parallelizable: true,
      notes: 'Lancement simultané des sondages de sol à Bamako et de la validation des plans d\'atelier chinois.',
    },
    {
      phase: 'Fabrication usine en Chine (Q355B, treillis 20m, panneaux Rockwool)',
      weeks: 7,
      parallelizable: true,
      notes: 'Préfabrication CNC en usine pendant l\'exécution des fondations à Bamako (chevauchement clé).',
    },
    {
      phase: 'Terrassement & fondations béton armé à Bamako',
      weeks: 6,
      parallelizable: true,
      notes: 'Réalisé en parallèle de la fabrication en Chine et du début du transit maritime.',
    },
    {
      phase: 'Fret maritime Qingdao → Dakar/Abidjan + corridor routier TRIE → Bamako',
      weeks: 10,
      parallelizable: true,
      notes: '6 semaines mer + 2 semaines port/dédouanement + 2 semaines convoi routier (dépotage portuaire recommandé pour éviter surestaries).',
    },
    {
      phase: 'Levage charpente Q355B, pose treillis 18m & bacs acier collaborants',
      weeks: 6,
      parallelizable: false,
      notes: 'Assemblage boulonné haute résistance 10.9S avec grue mobile 45–50t sur site.',
    },
    {
      phase: 'Coulage dalles béton, pose façade Rockwool, brise-soleil & toiture',
      weeks: 5,
      parallelizable: true,
      notes: 'Mise hors d\'eau / hors d\'air rapide dès la fin du levage des étages R2/R3.',
    },
    {
      phase: 'MEP, centrale solaire PV, finitions intérieures & réception',
      weeks: 6,
      parallelizable: false,
      notes: 'Câblage, sanitaires 4 niveaux, forage, tests charge/acoustique et mise en service.',
    },
  ],

  comparisonConcreteVsPrefab: {
    prefabMonths: 8,
    concreteMonths: 17,
    prefabCostUSD: 1380000,
    concreteCostUSD: 1620000,
    prosPrefab: [
      'Gain de calendrier de 8 à 10 mois (~8 mois vs ~17 mois en béton armé coulé sur place), permettant d\'ouvrir une année scolaire plus tôt.',
      'Franchissement propre de la portée de 18m au-dessus de la salle de sport via treillis Warren usinés CNC, évitant des poutres précontraintes complexes sur site.',
      'Qualité structurelle constante (acier Q355B certifié, galvanisation Z275) indépendante des fluctuations locales de qualité du ciment/fer à béton.',
      'Chantier propre et sec sur une parcelle urbaine contrainte de 1 275 m² (51×25 m, mitoyens VOISIN sur 3 côtés) avec faible nuisance de coffrage.',
      'Performance thermique supérieure grâce aux panneaux Laine de Roche 75–100 mm + brise-soleil aluminium (réduction ~30 % de la charge de climatisation).',
    ],
    risksPrefab: [
      'Risque douanier majeur : sans agrément Code des Investissements ou convention État (exonération DD 20 % + TVA 18 %), les droits sur HS 9406 atteignent ~44 % du CIF.',
      'Surestaries et détention conteneurs (15 000–25 000 FCFA/jour/40\'HQ au-delà de 14–21 jours) : impose un dépotage à Dakar/Abidjan ou une rotation camion très stricte.',
      'Sensibilité des délais au corridor routier Dakar/Abidjan → Bamako et aux aléas portuaires ; nécessite un transitaire aguerri au transit TRIE.',
      'Tolérances millimétriques des tiges d\'ancrage dans les massifs béton : exige un géomètre et des gabarits acier livrés par avion avant le premier conteneur.',
      'Risque acoustique et vibratoire si le plancher reste sec : le coulage d\'une dalle béton sur bac collaborant est impératif pour un usage scolaire R+3.',
    ],
  },

  engineeringAdvisories: [
    {
      title: 'Treillis de transfert portée 18m sur la Salle de Sport (R2 & R3 au-dessus)',
      severity: 'critical',
      detail:
        'La salle de sport de 342 m² (18m × 19m, double hauteur REZ+R1) supporte directement les salles de classe R2 et R3 au-dessus. Spécifier des treillis de transfert Warren en acier Q355B (hauteur d\'âme ~1,70–2,00 m intégrée dans la structure R2 ou en retombée haute), avec contre-flèche calculée, boulons précontraints 10.9S et contrôle de flèche L/400 sous charge scolaire (3,5–4,0 kN/m²). Les tronçons >11,8m doivent être éclissés pour tenir en conteneur 40\'HQ.',
    },
    {
      title: 'Confort thermique sahélien : Laine de Roche A1 obligatoire (proscrire l\'EPS)',
      severity: 'critical',
      detail:
        'À Bamako (>42 °C en saison chaude), interdire les panneaux EPS (polystyrène) : hautement inflammables (non conformes ERP scolaire) et dégradés par la chaleur. Imposer des panneaux sandwich Laine de Roche 75–100 mm (classe feu A1, densité ≥100 kg/m³) couplés aux brise-soleil aluminium extérieurs sur façades, vitrage double Low-E, ventilation traversante vers l\'allée centrale et panneaux solaires en sur-toiture créant un ombrage ventilé.',
    },
    {
      title: 'Isolation acoustique & vibratoire entre classes et Salle de Sport',
      severity: 'high',
      detail:
        'Un plancher sec en acier ou tôle seule transmettrait les bruits d\'impact et résonnerait comme un tambour au-dessus de la salle de sport. La dalle collaborante (bac acier galvanisé 1,0 mm + goujons connecteurs + 10–12 cm de béton coulé à Bamako avec treillis soudé) est indispensable pour atteindre ΔLw / STC ≥ 52 dB, coupler le diaphragme parasismique/vent et absorber les vibrations des étages R2/R3.',
    },
    {
      title: 'Étude de sol, soubassement surélevé & drainage hivernage (parcelle 51×25 m)',
      severity: 'high',
      detail:
        'Avant de couler les fondations R+3, exiger une étude géotechnique complète (vérification nappe phréatique et portance) et prévoir un soubassement surélevé (+40 à +60 cm) avec caniveaux périphériques pour évacuer les pluies d\'hivernage vers la rue frontale sans ruisseler chez les voisins mitoyens.',
    },
    {
      title: 'Façade unique 51 m (ONO–ESE) & reculs 3 m sur 3 côtés VOISIN',
      severity: 'medium',
      detail:
        'Implanté à 45m × 19m sur une parcelle close de 51m × 25m (marge uniforme de 3,0 m autour du bâtiment), le projet concentre l\'entrée piétonne et le parking couvert sur la rue frontale (51 m, axe ONO–ESE). Prévoir des murs mitoyens coupe-feu REI 120 et une bande de dégagement libre côté Nord (3 m) pour l\'évacuation et la sécurité incendie.',
    },
  ],

  // ================= OPTION MALI (BÉTON ARMÉ LOCAL / HYBRIDE) =================
  maliScenarios: [
    {
      id: 'mali-phase1',
      name: 'Phase 1 Mali (REZ + R1)',
      badge: 'Démarrage Prudent',
      buildMonths: 9,
      importContainers: '0 × 40\'HQ (100 % local)',
      description:
        'Construction 100 % locale à Bamako sur les fondations dimensionnées pour R+3 : ouverture immédiate avec ~12 salles de classe (400 élèves), Administration, Bibliothèque et Parking. Les étages R2/R3 et le gymnase sont financés ensuite par les écolages.',
      totalUSD: 660000,
      totalXOF: toXof(660000),
      costPerM2USD: 386,
      includesFurniture: false,
      isPhase1: true,
      highlights: [
        'Déblocage bancaire facile en FCFA par tranches d\'avancement',
        'Budget initial réduit : permet d\'ouvrir rapidement et d\'autofinancer R2/R3 par les scolarités',
        'Zéro risque douanier HS 9406 ni attente portuaire Dakar/Abidjan',
      ],
      breakdown: buildBreakdown(660000, [
        {
          key: 'gros_oeuvre',
          label: 'Fondations R+3 + Gros Œuvre Béton Armé (REZ + R1 · 1 710 m²)',
          usd: 305000,
          notes:
            'Semelles/radier dimensionnés pour 4 niveaux dès le départ, poteaux/poutres 350 kg/m³, planchers hourdis 16+4 et murs agglos 20/15 cm (~108 000 FCFA/m²).',
        },
        {
          key: 'second_oeuvre',
          label: 'Second Œuvre, Enduits, Carrelage Terrazzo & Menuiseries Alu',
          usd: 175000,
          notes:
            'Enduits double couche, carrelage granito anti-abrasion, menuiseries aluminium locales vitrées, peinture lessivable et étanchéité provisoire dalle R1.',
        },
        {
          key: 'mep_water',
          label: 'Électricité, Plomberie, Forage + Château d\'Eau & Solaire 15 kWp',
          usd: 100000,
          notes:
            'Sanitaires RDC + R1, fosse septique dimensionnée 800 élèves, forage 60 m, brasseurs d\'air et kit solaire hybride de continuité.',
        },
        {
          key: 'vrd_soft',
          label: 'Clôtures VOISIN (3 côtés), Drainage Rue 51 m, BET & Aléas (12 %)',
          usd: 80000,
          notes:
            'Étude géotechnique Bamako, plans BET R+3, drainage hivernage, visa bureau de contrôle, murs mitoyens et réserve chantier.',
        },
      ]),
    },
    {
      id: 'mali-hybrid',
      name: 'Hybride Mali Recommandé (R+3 + Gym Acier)',
      badge: 'Meilleur Rapport Coût / Risque',
      buildMonths: 13,
      importContainers: '4 × 40\'HQ (Treillis gymnase uniquement)',
      description:
        'Le meilleur des deux mondes : tout le R+3 (23 classes, admin, parkings, dalles hourdis sur 3 420 m²) est bâti en béton armé local à Bamako, et seuls les 4 treillis acier de 18 m + couverture du gymnase sont importés (~4 conteneurs). Garde exactement le plan 3D.',
      totalUSD: 1020000,
      totalXOF: toXof(1020000),
      costPerM2USD: 298,
      includesFurniture: false,
      highlights: [
        '~$360 000 (218 M FCFA) moins cher que le tout-préfabriqué Chine ($1.38M)',
        'Réduit l\'importation de 21 à 4 conteneurs (risque douane divisé par 5)',
        'Fraîcheur thermique sahélienne et acoustique supérieures grâce aux murs 20 cm + hourdis',
      ],
      breakdown: buildBreakdown(1020000, [
        {
          key: 'gros_oeuvre_ba',
          label: 'Fondations & Gros Œuvre Béton Armé Local (3 078 m² dalles)',
          usd: 410000,
          notes:
            'Béton 350 kg/m³ (ciment ~85k FCFA/t, fer HA FeE500 ~500k FCFA/t), planchers hourdis 16+4 sur classes, murs agglos 20/15 cm (~80 500 FCFA/m² sur 3 078 m²).',
        },
        {
          key: 'gym_steel_kit',
          label: 'Kit Acier Importé Gymnase 18 m (4 × 40\'HQ tout compris)',
          usd: 95000,
          notes:
            '4 treillis Warren Q355B éclissés + bac collaborant gymnase + transport Dakar/Bamako + droits HS 7308 (~10–20 %) + montage grue.',
        },
        {
          key: 'finitions',
          label: 'Enduits, Carrelage Terrazzo, Menuiserie Alu & Brise-Soleil',
          usd: 230000,
          notes:
            'Finitions complètes des 23 salles, Allée Centrale, Administration, Bibliothèque, parquet/sol sportif gymnase et façades ventilées.',
        },
        {
          key: 'mep_solar',
          label: 'MEP Complet 4 Niveaux, Forage + Solaire Hybride 25 kWp',
          usd: 155000,
          notes:
            'Plomberie, sanitaires 4 niveaux, sécurité incendie ERP, climatisation Admin/Biblio/Labo, brasseurs et centrale solaire secours 25 kWp / 40 kWh.',
        },
        {
          key: 'vrd_engineering',
          label: 'VRD Façade 51 m, Murs VOISIN (3 côtés), Drainage, BET & Aléas (12,7 %)',
          usd: 130000,
          notes:
            'Géotechnique Bamako, drainage hivernage, ingénierie béton/acier, contrôle technique (Veritas/Securitas), murs mitoyens et imprévus.',
        },
      ]),
    },
    {
      id: 'mali-concrete',
      name: '100 % Béton Local (Gym en Toiture R2/R3)',
      badge: 'Zéro Importation',
      buildMonths: 15,
      importContainers: '0 × 40\'HQ (Matériaux Bamako)',
      description:
        'Variante 100 % locale sans aucun conteneur : classes en bas et sur niveaux intermédiaires, ou gymnase couvert par charpente légère locale en dernier niveau pour supprimer les lourdes poutres de transfert sous classes.',
      totalUSD: 1110000,
      totalXOF: toXof(1110000),
      costPerM2USD: 325,
      includesFurniture: false,
      highlights: [
        '100 % finançable en FCFA sans lettre de crédit ni devise étrangère',
        'Entretien et modifications faciles par n\'importe quel maçon local pendant 50 ans',
        'Compatible à 100 % avec le financement progressif des banques maliennes',
      ],
      breakdown: buildBreakdown(1110000, [
        {
          key: 'gros_oeuvre_full',
          label: 'Gros Œuvre Béton Armé Complet R+3 (Poutres Longues Incluses)',
          usd: 535000,
          notes:
            'Structure BA complète incluant ferraillage renforcé / poutres de grande portée et coffrages lourds à Bamako.',
        },
        {
          key: 'second_oeuvre_full',
          label: 'Second Œuvre Complet, Carrelage, Alu & Étanchéité Toiture',
          usd: 270000,
          notes:
            'Cloisons, enduits, terrazzo, menuiseries vitrées, garde-corps, peintures et étanchéité bicouche toiture terrasse.',
        },
        {
          key: 'mep_solar_full',
          label: 'MEP 4 Niveaux, Sécurité ERP, Forage & Solaire 25 kWp',
          usd: 165000,
          notes:
            'Réseaux complets eau/élec, forage, splits bureaux, ventilation salles et secours photovoltaïque.',
        },
        {
          key: 'vrd_soft_full',
          label: 'VRD Parcelle 1 275 m² (51×25 m), Drainage, BET & Aléas (12,6 %)',
          usd: 140000,
          notes:
            'Pavage parvis/parking façade 51 m, murs VOISIN 3 côtés, études sols/structures, bureau de contrôle et marge d\'aléas matériaux.',
        },
      ]),
    },
  ],

  bamakoUnitRates: [
    { item: 'Gros œuvre BA R+3 (ciment 350 kg/m³)', rateXOF: '95 000 – 130 000 FCFA / m²', rateUSD: '$157 – $215 / m²' },
    { item: 'Clé-en-main école R+3 standard', rateXOF: '220 000 – 310 000 FCFA / m²', rateUSD: '$364 – $512 / m²' },
    { item: 'Ciment CEM II 42,5 (Bamako)', rateXOF: '75 000 – 95 000 FCFA / tonne', rateUSD: '$124 – $157 / t' },
    { item: 'Acier HA FeE500 (fer à béton)', rateXOF: '450 000 – 550 000 FCFA / tonne', rateUSD: '$744 – $909 / t' },
  ],

  furnitureEstimate: {
    note:
      'Les budgets bâtiment ci-dessus couvrent la construction, les réseaux (eau/élec/solaire) et les aménagements extérieurs, HORS mobilier scolaire (tables-bancs, tableaux, bureaux) — sauf le scénario Préfab Chine « Clé-en-Main + Solaire » ($1,72M).',
    phase1: {
      label: 'Phase 1 (~12 classes · 400 élèves · Local Bamako)',
      recommendedUSD: 30000,
      rangeUSD: '$23 000 – $36 000',
      rangeXOF: '14 M – 22 M FCFA',
    },
    fullLocal: {
      label: 'R+3 Complet (23 classes · 800 élèves · Standard Local Bamako)',
      recommendedUSD: 50000,
      rangeUSD: '$40 000 – $61 000',
      rangeXOF: '24 M – 37 M FCFA',
    },
    fullModern: {
      label: 'Option Mobilier Moderne Importé + Labo Info / Sciences',
      recommendedUSD: 105000,
      rangeUSD: '$80 000 – $135 000',
      rangeXOF: '48 M – 82 M FCFA',
    },
    items: [
      {
        label: '400 tables-bancs doubles (800 élèves · métal + bois Bamako)',
        rangeXOF: '10 M – 14 M FCFA',
        rangeUSD: '$16.5k – $23k',
        note: 'Ou sets individuels importés (table + chaise) : 28 M – 44 M FCFA ($46k – $73k).',
      },
      {
        label: '23 tableaux blancs/verts + 23 bureaux profs, chaises & armoires',
        rangeXOF: '4,5 M – 7 M FCFA',
        rangeUSD: '$7.5k – $11.5k',
        note: 'Équipement complet pour les 23 salles de classe.',
      },
      {
        label: 'Administration, Salle des profs & Bibliothèque (bureaux, rayons, IT)',
        rangeXOF: '6 M – 10 M FCFA',
        rangeUSD: '$10k – $16.5k',
        note: 'Accueil, direction, rayonnages bibliothèque et postes informatiques administratifs.',
      },
      {
        label: 'Équipements Salle de Sport (paniers, filets, tapis, bancs)',
        rangeXOF: '3 M – 6 M FCFA',
        rangeUSD: '$5k – $10k',
        note: 'Le revêtement de sol sportif est déjà inclus dans Hybride Mali ; ici : agrès et matériel.',
      },
      {
        label: 'Option : Labo Informatique / Sciences (20–30 postes)',
        rangeXOF: '+6 M – 15 M FCFA',
        rangeUSD: '+$10k – $25k',
        note: 'Poste facultatif selon le programme pédagogique visé.',
      },
    ],
  },

  comparisonMatrix: [
    {
      criterion: 'Coût total estimé (3 420 m²)',
      maliHybrid: '$1 020 000 (617 M FCFA)',
      maliConcrete: '$1 110 000 (672 M FCFA)',
      chinaPrefab: '$1 380 000 exo* ($1.62M sans exo)',
    },
    {
      criterion: 'Délai de chantier',
      maliHybrid: '12 – 14 mois',
      maliConcrete: '14 – 16 mois',
      chinaPrefab: '8 – 9 mois (1 rentrée gagnée)',
    },
    {
      criterion: 'Risque douanier & portuaire',
      maliHybrid: 'Très faible (4 conteneurs acier)',
      maliConcrete: 'Zéro (0 conteneur)',
      chinaPrefab: 'Élevé (21 ct · ~44 % si pas d\'exo)',
    },
    {
      criterion: 'Accord banques maliennes',
      maliHybrid: 'Élevé (déblocages par tranches)',
      maliConcrete: 'Très élevé (standard bancaire)',
      chinaPrefab: 'Difficile (80 % payé avant arrivée)',
    },
    {
      criterion: 'Confort 42 °C & acoustique',
      maliHybrid: 'Excellent (inertie murs 20 cm + hourdis)',
      maliConcrete: 'Excellent (masse thermique maximale)',
      chinaPrefab: 'Bon si Rockwool + dalle béton',
    },
    {
      criterion: 'Possibilité de phaser',
      maliHybrid: 'Facile (REZ+R1 d\'abord possible)',
      maliConcrete: 'Très facile (étage par étage)',
      chinaPrefab: 'Difficile (lot structure commandé d\'un bloc)',
    },
    {
      criterion: 'Mobilier (tables, tableaux, admin)',
      maliHybrid: 'Hors budget (+$40k–$61k local)',
      maliConcrete: 'Hors budget (+$40k–$61k local)',
      chinaPrefab: 'Hors Standard · Inclus en Clé-en-Main ($1.72M)',
    },
  ],

  financingPlan: {
    title: 'Guide de Financement Scolaire au Mali (Banques & Garanties)',
    defaults: {
      budgetUSD: 1020000,
      downPct: 25,
      annualRatePct: 12.0,
      termYears: 10,
      tuitionPerStudentUSD: 660,
      netMarginPct: 35,
    },
    presets: [
      { id: 'p-phase1', label: 'Phase 1 Mali ($660k)', budgetUSD: 660000 },
      { id: 'p-hybrid', label: 'Hybride Mali ($1.02M) ⭐', budgetUSD: 1020000 },
      { id: 'p-concrete', label: '100 % Béton Mali ($1.11M)', budgetUSD: 1110000 },
      { id: 'p-prefab', label: 'Préfab Chine ($1.38M)', budgetUSD: 1380000 },
    ],
    requirements: [
      { label: 'Titre Foncier (TF) définitif', detail: 'Indispensable pour l\'hypothèque bancaire ; les Permis d\'Occuper ou Lettres d\'Attribution doivent être convertis en TF au préalable.' },
      { label: 'Apport personnel (20 % – 30 %)', detail: 'Les banques maliennes financent généralement jusqu\'à 70 %–80 % du projet sous réserve de garanties immobilières suffisantes.' },
      { label: 'Structure OHADA & Bilans SYSCOHADA', detail: 'Une séparation SCI foncière / SARL école et 2 à 3 bilans certifiés avec Quitus Fiscal facilitent l\'accès aux plafonds élevés.' },
      { label: 'Domiciliation & Différé (12–18 mois)', detail: 'Domicilier les frais de scolarité à la banque prêteuse et demander un différé d\'amortissement couvrant le chantier + la 1re rentrée.' },
    ],
    banks: [
      { name: 'BDM-SA / BMS-SA / BOA-Mali / Ecobank / Coris / BNDA', role: 'Crédits d\'investissement 7–10 ans (~10 %–13 %/an), hypothèque sur Titre Foncier + domiciliation des flux scolaires.' },
      { name: 'FGSP S.A. (Mali) & FAGACE (Régional)', role: 'Fonds de garantie couvrant 50 %–70 % du risque de crédit pour compléter les garanties réelles.' },
      { name: 'BOAD / Proparco / IFC / EduFinance', role: 'Lignes de refinancement éducation via banques partenaires, particulièrement adaptées aux phases d\'extension.' },
      { name: 'API-Mali (Code des Investissements)', role: 'Exonération possible de DD (20 %) et TVA (18 %) sur équipements importés éligibles (crucial en option Préfab Chine).' },
    ],
    roadmapSteps: [
      {
        window: 'Phase 1',
        title: 'Sécurisation Foncière (TF) & Structure Juridique OHADA',
        detail: 'Vérifier le Titre Foncier définitif de la parcelle 51×25 m (1 275 m²), immatriculer la société porteuse et ouvrir un compte bancaire dédié au Mali.',
      },
      {
        window: 'Phase 2',
        title: 'Études Géotechniques, Plans BET & Autorisation Éducation',
        detail: 'Réaliser les sondages de sol (portance + nappe), valider les plans structurels R+3 (45×19 m et treillis 18 m du gymnase) et déposer le dossier d\'autorisation scolaire.',
      },
      {
        window: 'Phase 3',
        title: 'Montage Dossier Bancaire, Garantie FGSP & Exonération',
        detail: 'Présenter le business plan (capacité ~800 élèves), solliciter la garantie FGSP/FAGACE et négocier un différé d\'amortissement de 12–18 mois.',
      },
      {
        window: 'Phase 4',
        title: 'Exécution Chantier & Ouverture Rentrée Scolaire',
        detail: 'Piloter les déblocages par tranches d\'avancement (option Mali) ou l\'expédition conteneurs (option Préfab) jusqu\'à la réception technique.',
      },
    ],
  },
};
