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
    plotAreaM2: 1500,
    footprintM2: 1000,
    grossFloorAreaM2: 4000,
    structuralSlabAreaM2: 3600,
    gymAreaM2: 400,
    classroomsCount: 23,
    estimatedStudentCapacity: 920,
  },

  scenarios: [
    {
      id: 'eco',
      name: 'Économique',
      badge: 'Base Import',
      description:
        'Structure acier Q355B + treillis 20m + bacs collaborants importés (20×40\'HQ), enveloppe mixte avec maçonnerie locale en agglos à Bamako, fenêtres simple vitrage et MEP de base (sans autonomie solaire).',
      totalUSD: 1280000,
      totalXOF: toXof(1280000),
      costPerM2USD: 320,
      breakdown: buildBreakdown(1280000, [
        {
          key: 'fob_prefab',
          label: 'Kit Acier Q355B + Bac Collaborant (FOB Chine)',
          usd: 380000,
          notes:
            '235 t acier Q355B (ossature R+3 + treillis Warren 20m), 32 t bac acier galvanisé Z275, toiture tôle/PU basique (~95 $/m² GFA).',
        },
        {
          key: 'logistics',
          label: 'Fret Maritime + Transport Routier Dakar/Abidjan → Bamako',
          usd: 158000,
          notes:
            '20 conteneurs 40\'HQ × 7 900 $ (4 650 $ fret Qingdao/Shanghai + 3 250 $ transit portuaire, corridor TRIE et acheminement Bamako).',
        },
        {
          key: 'customs',
          label: 'Douanes Mali, Transit & Dédouanement',
          usd: 86000,
          notes:
            'Hypothèse optimisation HS 7308/9406 + exonération partielle (~16 % effectif sur CIF). Sans agrément Code des Investissements, prévoir jusqu\'à ~44 % sur HS 9406.',
        },
        {
          key: 'civil_works',
          label: 'Génie Civil Bamako, Maçonnerie Locale & Montage Grue',
          usd: 460000,
          notes:
            'Fondations béton armé sur latérite/argile, dalle RDC + 2 600 m² chape béton sur bac acier, murs locaux en agglos + enduit/peinture, grue mobile 45t.',
        },
        {
          key: 'mep_water',
          label: 'MEP Standard, Sanitaires (4 niveaux) & Forage + Château d\'eau',
          usd: 110000,
          notes:
            'Plomberie, assainissement/fosse septique, électricité TGBT + brasseurs d\'air, forage 60m + réservoir 10 m³, raccordement EDM.',
        },
        {
          key: 'soft_contingency',
          label: 'Études Géotechniques, Bureau de Contrôle & Aléas (6 %)',
          usd: 86000,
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
        'Système complet recommandé pour le climat sahélien : ossature Q355B, dalles mixtes acier-béton acoustiques, panneaux sandwich Laine de Roche A1 (75–100 mm), brise-soleil alu, vitrage Low-E et kit solaire hybride de secours 30 kWp.',
      totalUSD: 1600000,
      totalXOF: toXof(1600000),
      costPerM2USD: 400,
      breakdown: buildBreakdown(1600000, [
        {
          key: 'fob_prefab',
          label: 'Kit Institutionnel Complet Q355B + Rockwool A1 (FOB Chine)',
          usd: 620000,
          notes:
            '235 t Q355B + 32 t bac Z275 + 4 200 m² panneaux Laine de Roche 75–100 mm incombustibles A1, double vitrage Low-E, brise-soleil aluminium et portes coupe-feu (~155 $/m² GFA).',
        },
        {
          key: 'logistics',
          label: 'Fret Maritime + Transport Routier Dakar/Abidjan → Bamako',
          usd: 189600,
          notes:
            '24 conteneurs 40\'HQ × 7 900 $ (4 650 $ fret maritime + 3 250 $ THC, TRIE, dépotage/convoyage vers Bamako).',
        },
        {
          key: 'customs',
          label: 'Douanes Mali & Transit (Sous Agrément Éducatif / Code Inv.)',
          usd: 89400,
          notes:
            'Exonération DD (20 %) et TVA (18 %) ciblée via Code des Investissements (Loi 2012-016) / Convention Éducative : ~11 % effectif sur CIF (RS 1 %, PCS/AES, frais transitaire).',
        },
        {
          key: 'civil_works',
          label: 'Fondations R+3, Dalles Béton Collaborantes & Montage Grue',
          usd: 395000,
          notes:
            'Radier/semelles BA renforcées sous appuis des treillis 20m, 3 600 m² béton structurel + treillis soudé, voirie parking/boucle bus, levage grue mobile 45–50t.',
        },
        {
          key: 'mep_solar',
          label: 'MEP Complet, Forage + Solaire Hybride Secours (30 kWp)',
          usd: 196000,
          notes:
            'Électricité, sécurité incendie/RIA, sanitaires 4 niveaux, forage + château d\'eau, splits Inverter Admin/Biblio + solaire hybride 30 kWp / 45 kWh LiFePO4 (continuité délestages EDM).',
        },
        {
          key: 'soft_contingency',
          label: 'Ingénierie, Supervision Chinoise/Locale & Aléas (7 %)',
          usd: 110000,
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
        'École 100 % opérationnelle dès le premier jour : isolation Rockwool haute densité 100 mm, plafonds acoustiques, climatisation complète, centrale solaire autonome 80 kWp + 160 kWh LiFePO4 et mobilier complet pour 920 élèves.',
      totalUSD: 2000000,
      totalXOF: toXof(2000000),
      costPerM2USD: 500,
      breakdown: buildBreakdown(2000000, [
        {
          key: 'fob_prefab',
          label: 'Kit Clé-en-Main + Plafonds Acoustiques + Mobilier 920 Élèves',
          usd: 780000,
          notes:
            'Spécification Standard + panneaux 100 mm haute densité, faux-plafonds acoustiques, revêtement sportif salle 400 m², 920 tables-bancs, bureaux admin, tableaux et équipements (~195 $/m²).',
        },
        {
          key: 'logistics',
          label: 'Fret Maritime + Transport Routier Dakar/Abidjan → Bamako',
          usd: 205400,
          notes:
            '26 conteneurs 40\'HQ × 7 900 $ incluant 2 conteneurs dédiés mobilier scolaire, sol sportif et équipements solaires.',
        },
        {
          key: 'customs',
          label: 'Douanes Mali & Transit (Mix Exonéré + Mobilier/Équipements)',
          usd: 114600,
          notes:
            'Exonération structure/solaire via Code des Investissements + droits applicables sur mobilier et finitions non exonérées.',
        },
        {
          key: 'civil_works',
          label: 'Génie Civil Renforcé, Aménagements Extérieurs & Montage',
          usd: 420000,
          notes:
            'Fondations renforcées, dalles collaborantes + chapes époxy/carrelage, pavage bi-accès RUE 1 / RUE 2, clôtures mitoyennes VOISIN et montage complet.',
        },
        {
          key: 'solar_autonomous',
          label: 'Centrale Solaire Autonome 80 kWp + 160 kWh LiFePO4 Climatisée',
          usd: 155000,
          notes:
            'Panneaux N-Type en toiture (ombrière thermique passive), onduleurs triphasés 80 kW, armoires batteries LiFePO4 160 kWh en local climatisé (autonomie totale hors EDM).',
        },
        {
          key: 'mep_fitout',
          label: 'MEP Avancé, Climatisation Inverter 23 Salles & Sécurité',
          usd: 185000,
          notes:
            'Climatisation splits Inverter haute efficacité + brasseurs, vidéosurveillance, contrôle d\'accès, réseau informatique et traitement d\'eau potable.',
        },
        {
          key: 'soft_contingency',
          label: 'Maîtrise d\'Œuvre EPC, Contrôle Technique & Aléas (7 %)',
          usd: 140000,
          notes:
            'Pilotage OPC complet, géotechnique, certification incendie/ERP et marge de sécurité budgétaire.',
        },
      ]),
    },
  ],

  containerLogistics: {
    containers40HQ: 24,
    estimatedSteelTons: 267,
    estimatedPanelM2: 4200,
    route: 'Qingdao / Shanghai → Port de Dakar (ou Abidjan) → Corridor TRIE → Bamako',
    oceanFreightPerContainerUSD: 4650,
    overlandTruckingPerContainerUSD: 3250,
    totalLogisticsUSD: 189600,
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
      phase: 'Levage charpente Q355B, pose treillis 20m & bacs acier collaborants',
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
    concreteMonths: 18,
    prefabCostUSD: 1600000,
    concreteCostUSD: 1920000,
    prosPrefab: [
      'Gain de calendrier de 9 à 11 mois (~8 mois vs ~18 mois en béton armé coulé sur place), permettant d\'ouvrir une année scolaire plus tôt.',
      'Franchissement propre de la portée de 20m au-dessus de la salle de sport via treillis Warren usinés CNC, évitant des poutres précontraintes complexes sur site.',
      'Qualité structurelle constante (acier Q355B certifié, galvanisation Z275) indépendante des fluctuations locales de qualité du ciment/fer à béton.',
      'Chantier propre et sec sur une parcelle urbaine contrainte de 1 500 m² (mitoyens VOISIN des deux côtés courts) avec faible nuisance de coffrage.',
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
      title: 'Treillis de transfert portée 20m sur la Salle de Sport (R2 & R3 au-dessus)',
      severity: 'critical',
      detail:
        'La salle de sport de 400 m² (20m × 20m, double hauteur REZ+R1) supporte directement les salles de classe R2 et R3 au-dessus. Spécifier des treillis de transfert Warren en acier Q355B (hauteur d\'âme ~1,80–2,20 m intégrée dans la structure R2 ou en retombée haute), avec contre-flèche calculée, boulons précontraints 10.9S et contrôle de flèche L/400 sous charge scolaire (3,5–4,0 kN/m²). Les tronçons >11,8m doivent être éclissés pour tenir en conteneur 40\'HQ.',
    },
    {
      title: 'Confort thermique sahélien : Laine de Roche A1 obligatoire (proscrire l\'EPS)',
      severity: 'critical',
      detail:
        'À Bamako (>42 °C en saison chaude), interdire les panneaux EPS (polystyrène) : hautement inflammables (non conformes ERP scolaire) et dégradés par la chaleur. Imposer des panneaux sandwich Laine de Roche 75–100 mm (classe feu A1, densité ≥100 kg/m³) couplés aux brise-soleil aluminium extérieurs sur façades RUE, vitrage double Low-E, ventilation traversante vers l\'allée centrale et panneaux solaires en sur-toiture créant un ombrage ventilé.',
    },
    {
      title: 'Isolation acoustique & vibratoire entre classes et Salle de Sport',
      severity: 'high',
      detail:
        'Un plancher sec en acier ou tôle seule transmettrait les bruits d\'impact et résonnerait comme un tambour au-dessus de la salle de sport. La dalle collaborante (bac acier galvanisé 1,0 mm + goujons connecteurs + 10–12 cm de béton coulé à Bamako avec treillis soudé) est indispensable pour atteindre ΔLw / STC ≥ 52 dB, coupler le diaphragme parasismique/vent et absorber les vibrations des étages R2/R3.',
    },
    {
      title: 'Protection anticorrosion & étanchéité mousson sahélienne',
      severity: 'high',
      detail:
        'Pour l\'hivernage (juin–septembre, pluies battantes) et l\'harmattan abrasif : exiger galvanisation Z275 g/m² sur bacs collaborants et pannes C/Z, grenaillage Sa 2.5 + primaire époxy riche en zinc + finition polyuréthane sur l\'ossature H-beam, toiture à joints debouts/recouvrements munis de joints EPDM + mastic polyuréthane UV, et chéneaux surdimensionnés avec trop-pleins.',
    },
    {
      title: 'Boucle bi-voirie (RUE 1 / RUE 2) & mitoyenneté VOISIN sur parcelle 1 500 m²',
      severity: 'medium',
      detail:
        'Avec 50m × 20m implantés sur 55m × 27m, les marges côté VOISIN (2,5m aux extrémités) imposent des façades coupe-feu REI 120 sans vues directes et des noues/caniveaux empêchant tout ruissellement vers les voisins. Les deux voies longitudinales RUE 1 et RUE 2 permettent une boucle à sens unique vitale : RUE 1 dédiée à l\'entrée piétonne/administration et au parking couvert (6–8 véhicules), RUE 2 dédiée à la dépose bus scolaire et à la logistique/secours incendie.',
    },
  ],
};
