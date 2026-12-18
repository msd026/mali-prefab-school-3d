/**
 * Unified 3D Coordinate & Architectural Specification
 * Units: 1 unit = 1 meter, Right-Handed Y-Up
 * Origin (0, 0, 0) = Building ground center
 * Plot: 51.0 m (ONO-ESE) × 25.0 m (N-S) = 1,275 m²
 * Building: 45.0 m × 19.0 m = 855 m² footprint (3,420 m² R+3) with 3.0 m setbacks
 * +X = ESE, -X = ONO (Salle de sport side)
 * +Z = South-Southwest / Front (RUE PRINCIPALE 51 m), -Z = North / Rear (VOISIN NORD 3 m court)
 */

export const BUILDING_SCALE = {
  x: 0.9,
  z: 0.95
};

export const RAW_BUILDING = {
  columnLinesX: [-25, -15, -5, 5, 15, 25],
  columnLinesZ: [-10, -2, 2, 10],
  truss: {
    xMin: -25.0,
    xMax: -5.0,
    yMin: 6.2,
    yMax: 7.2,
    zPositions: [-10, -2, 2, 10]
  }
};

export const SITE = {
  lengthX: 51.0,
  xMin: -25.5,
  xMax: 25.5,
  widthZ: 25.0,
  widthWestZ: 25.0,
  zMinWest: -12.5,
  zMaxWest: 12.5,
  widthEastZ: 25.0,
  zMinEast: -12.5,
  zMaxEast: 12.5,
  areaM2: 1275,
  orientationLabel: 'ONO–ESE (~25°)',
  partyWallHeight: 2.8,
  rue1: {
    label: 'RUE PRINCIPALE (51 m · ONO–ESE)',
    sidewalkInnerZ: 12.5,
    roadZMin: 14.2,
    roadZMax: 22.8,
    sidewalkOuterZ: 24.4
  },
  rearCourtyard: {
    label: 'COUR NORD / SECOURS (3 m)',
    zMin: -12.5,
    zMax: -9.5
  },
  /** Half-width of the 51×25 m rectangular plot */
  halfWidthAtX() {
    return this.widthZ * 0.5;
  }
};

export const BUILDING = {
  lengthX: 45.0,
  widthZ: 19.0,
  footprintAreaM2: 855,
  xMin: -22.5,
  xMax: 22.5,
  zMin: -9.5,
  zMax: 9.5,
  bayWidth: 9.0,
  columnLinesX: [-22.5, -13.5, -4.5, 4.5, 13.5, 22.5],
  columnLinesZ: [-9.5, -1.9, 1.9, 9.5],
  bays: [
    { index: 1, xMin: -22.5, xMax: -13.5, centerX: -18.0 },
    { index: 2, xMin: -13.5, xMax: -4.5, centerX: -9.0 },
    { index: 3, xMin: -4.5, xMax: 4.5, centerX: 0.0 },
    { index: 4, xMin: 4.5, xMax: 13.5, centerX: 9.0 },
    { index: 5, xMin: 13.5, xMax: 22.5, centerX: 18.0 }
  ],
  wings: {
    front: { id: 'front', label: 'Aile Sud (Rue Principale)', zMin: 1.9, zMax: 9.5, depth: 7.6 },
    alley: { id: 'alley', label: 'Allée Centrale', zMin: -1.9, zMax: 1.9, width: 3.8 },
    rear: { id: 'rear', label: 'Aile Nord (Cour Nord)', zMin: -9.5, zMax: -1.9, depth: 7.6 }
  },
  floorHeight: 3.6,
  floorsCount: 4,
  slabThickness: 0.16,
  wallThickness: 0.15,
  extWallThickness: 0.12,
  doorWidth: 2.0,
  doorHeight: 2.4,
  roof: {
    yMin: 14.4,
    yMax: 15.2,
    solarY: 15.6
  },
  truss: {
    xMin: -22.5,
    xMax: -4.5,
    yMin: 6.2,
    yMax: 7.2,
    zPositions: [-9.5, -1.9, 1.9, 9.5]
  }
};

export const FLOOR_LEVELS = [
  { index: 0, id: 'REZ', label: 'REZ (RDC)', yMin: 0.0, yMax: 3.6, floorY: 0.0 },
  { index: 1, id: 'R1', label: 'R1 (1er Étage)', yMin: 3.6, yMax: 7.2, floorY: 3.6 },
  { index: 2, id: 'R2', label: 'R2 (2e Étage)', yMin: 7.2, yMax: 10.8, floorY: 7.2 },
  { index: 3, id: 'R3', label: 'R3 (3e Étage)', yMin: 10.8, yMax: 14.4, floorY: 10.8 }
];

function doorZ(zCoord, centerX, width = 2.0, height = 2.4, label = '') {
  return {
    axis: 'z',
    coord: zCoord,
    min: centerX - width * 0.5,
    max: centerX + width * 0.5,
    height,
    label
  };
}

function doorX(xCoord, centerZ, width = 2.0, height = 2.4, label = '') {
  return {
    axis: 'x',
    coord: xCoord,
    min: centerZ - width * 0.5,
    max: centerZ + width * 0.5,
    height,
    label
  };
}

export const RAW_ROOMS = [
  // ================= REZ (Y = 0.0 .. 3.6) =================
  {
    id: 'salle-de-sport',
    name: 'Salle de sport',
    label: 'Salle de sport (18×19m)',
    floor: 'REZ',
    wing: 'west-full',
    xMin: -25, xMax: -5, zMin: -10, zMax: 10, yMin: 0.0, yMax: 7.2,
    category: 'gym',
    doors: [
      doorX(-5, 0, 3.0, 2.8, 'Entrée Gymnase'),
      doorZ(10, -15, 2.2, 2.5, 'Issue Secours Sud')
    ]
  },
  {
    id: 'allee-rez',
    name: 'Allée Centrale REZ',
    label: 'Allée Centrale REZ',
    floor: 'REZ',
    wing: 'alley',
    xMin: -5, xMax: 25, zMin: -2, zMax: 2, yMin: 0.0, yMax: 3.6,
    category: 'circulation',
    doors: []
  },
  {
    id: 'entree-admin',
    name: 'Entrée Principale & Administration',
    label: 'Entrée & Admin',
    floor: 'REZ',
    wing: 'front',
    xMin: -5, xMax: 5, zMin: 2, zMax: 10, yMin: 0.0, yMax: 3.6,
    category: 'admin',
    doors: [
      doorZ(10, 0, 3.6, 2.8, 'Entrée Principale'),
      doorZ(2, 0, 3.6, 2.8, 'Vers Allée Centrale')
    ]
  },
  {
    id: 'bibliotheque-reunion',
    name: 'Bibliothèque & Salle de Réunion',
    label: 'Bibliothèque / Réunion',
    floor: 'REZ',
    wing: 'rear',
    xMin: -5, xMax: 5, zMin: -10, zMax: -2, yMin: 0.0, yMax: 3.6,
    category: 'library',
    doors: [
      doorZ(-2, -2.5, 2.0, 2.4, 'Bibliothèque'),
      doorZ(-2, 2.5, 2.0, 2.4, 'Salle Polyvalente')
    ]
  },
  {
    id: 'parking-rez',
    name: 'Parking Couvert',
    label: 'PARKING (Couvert)',
    floor: 'REZ',
    wing: 'front',
    xMin: 5, xMax: 25, zMin: 2, zMax: 10, yMin: 0.0, yMax: 3.6,
    category: 'parking',
    doors: [
      doorZ(2, 10, 2.2, 2.5, 'Accès Piéton Parking'),
      doorZ(10, 10, 8.8, 3.2, 'Baie Parking Ouest'),
      doorZ(10, 20, 8.8, 3.2, 'Baie Parking Est')
    ]
  },
  {
    id: 'stair-a-rez',
    name: 'Escalier A (Principal)',
    label: 'Escalier A',
    floor: 'REZ',
    wing: 'rear',
    xMin: 5, xMax: 8.5, zMin: -10, zMax: -2, yMin: 0.0, yMax: 3.6,
    category: 'stair',
    doors: [doorZ(-2, 6.75, 2.4, 2.6, 'Escalier A')]
  },
  {
    id: 'toilettes-rez',
    name: 'Toilettes RDC',
    label: 'Toilettes RDC',
    floor: 'REZ',
    wing: 'rear',
    xMin: 8.5, xMax: 15, zMin: -10, zMax: -2, yMin: 0.0, yMax: 3.6,
    category: 'restroom',
    doors: [doorZ(-2, 11.75, 2.0, 2.4, 'WC RDC')]
  },
  {
    id: 'rear-lobby-rez',
    name: 'Hall Accès Cour Nord',
    label: 'Accès Cour Nord',
    floor: 'REZ',
    wing: 'rear',
    xMin: 15, xMax: 21.5, zMin: -10, zMax: -2, yMin: 0.0, yMax: 3.6,
    category: 'circulation',
    doors: [
      doorZ(-2, 18.25, 2.4, 2.6, 'Allée REZ'),
      doorZ(-10, 18.25, 2.6, 2.6, 'Sortie Cour Nord')
    ]
  },
  {
    id: 'stair-b-rez',
    name: 'Escalier B (Secondaire)',
    label: 'Escalier B',
    floor: 'REZ',
    wing: 'rear',
    xMin: 21.5, xMax: 25, zMin: -10, zMax: -2, yMin: 0.0, yMax: 3.6,
    category: 'stair',
    doors: [doorZ(-2, 23.25, 2.4, 2.6, 'Escalier B')]
  },

  // ================= R1 (Y = 3.6 .. 7.2) =================
  {
    id: 'gym-balcony-r1',
    name: 'Mezzanine Gymnase',
    label: 'Galerie Gymnase R1',
    floor: 'R1',
    wing: 'west-balcony',
    xMin: -7, xMax: -5, zMin: -4, zMax: 4, yMin: 3.6, yMax: 7.2,
    category: 'balcony',
    doors: [doorX(-5, 0, 2.8, 2.6, 'Balcon Gymnase')]
  },
  {
    id: 'allee-r1',
    name: 'Allée Centrale R1',
    label: 'Allée Centrale R1',
    floor: 'R1',
    wing: 'alley',
    xMin: -5, xMax: 25, zMin: -2, zMax: 2, yMin: 3.6, yMax: 7.2,
    category: 'circulation',
    doors: []
  },
  {
    id: 's3',
    name: 'S3',
    label: 'S3',
    floor: 'R1',
    wing: 'front',
    xMin: -5, xMax: 5, zMin: 2, zMax: 10, yMin: 3.6, yMax: 7.2,
    category: 'classroom',
    doors: [doorZ(2, 0, 2.0, 2.4, 'S3')]
  },
  {
    id: 's2',
    name: 'S2',
    label: 'S2',
    floor: 'R1',
    wing: 'front',
    xMin: 5, xMax: 15, zMin: 2, zMax: 10, yMin: 3.6, yMax: 7.2,
    category: 'classroom',
    doors: [doorZ(2, 10, 2.0, 2.4, 'S2')]
  },
  {
    id: 's1',
    name: 'Salle 1',
    label: 'Salle 1',
    floor: 'R1',
    wing: 'front',
    xMin: 15, xMax: 25, zMin: 2, zMax: 10, yMin: 3.6, yMax: 7.2,
    category: 'classroom',
    doors: [doorZ(2, 20, 2.0, 2.4, 'Salle 1')]
  },
  {
    id: 'salle-profs-r1',
    name: 'Salle des Profs R1',
    label: 'Salle des Profs',
    floor: 'R1',
    wing: 'rear',
    xMin: -5, xMax: 1.5, zMin: -10, zMax: -2, yMin: 3.6, yMax: 7.2,
    category: 'staff',
    doors: [doorZ(-2, -1.75, 2.0, 2.4, 'Profs R1')]
  },
  {
    id: 'toilettes-r1',
    name: 'Toilettes R1',
    label: 'Toilettes R1',
    floor: 'R1',
    wing: 'rear',
    xMin: 1.5, xMax: 5, zMin: -10, zMax: -2, yMin: 3.6, yMax: 7.2,
    category: 'restroom',
    doors: [doorZ(-2, 3.25, 2.0, 2.4, 'WC R1')]
  },
  {
    id: 'stair-a-r1',
    name: 'Escalier A R1',
    label: 'Escalier A',
    floor: 'R1',
    wing: 'rear',
    xMin: 5, xMax: 8.5, zMin: -10, zMax: -2, yMin: 3.6, yMax: 7.2,
    category: 'stair',
    doors: [doorZ(-2, 6.75, 2.4, 2.6, 'Escalier A')]
  },
  {
    id: 's14',
    name: 'S14',
    label: 'S14',
    floor: 'R1',
    wing: 'rear',
    xMin: 8.5, xMax: 15, zMin: -10, zMax: -2, yMin: 3.6, yMax: 7.2,
    category: 'classroom',
    doors: [doorZ(-2, 11.75, 2.0, 2.4, 'S14')]
  },
  {
    id: 's15',
    name: 'S15',
    label: 'S15',
    floor: 'R1',
    wing: 'rear',
    xMin: 15, xMax: 21.5, zMin: -10, zMax: -2, yMin: 3.6, yMax: 7.2,
    category: 'classroom',
    doors: [doorZ(-2, 18.25, 2.0, 2.4, 'S15')]
  },
  {
    id: 'stair-b-r1',
    name: 'Escalier B R1',
    label: 'Escalier B',
    floor: 'R1',
    wing: 'rear',
    xMin: 21.5, xMax: 25, zMin: -10, zMax: -2, yMin: 3.6, yMax: 7.2,
    category: 'stair',
    doors: [doorZ(-2, 23.25, 2.4, 2.6, 'Escalier B')]
  },

  // ================= R2 (Y = 7.2 .. 10.8) =================
  {
    id: 'allee-r2',
    name: 'Allée Centrale R2',
    label: 'Allée Centrale R2',
    floor: 'R2',
    wing: 'alley',
    xMin: -25, xMax: 25, zMin: -2, zMax: 2, yMin: 7.2, yMax: 10.8,
    category: 'circulation',
    doors: []
  },
  {
    id: 's4', name: 'S4', label: 'S4', floor: 'R2', wing: 'front',
    xMin: -25, xMax: -15, zMin: 2, zMax: 10, yMin: 7.2, yMax: 10.8,
    category: 'classroom', doors: [doorZ(2, -20, 2.0, 2.4, 'S4')]
  },
  {
    id: 's5', name: 'S5', label: 'S5', floor: 'R2', wing: 'front',
    xMin: -15, xMax: -5, zMin: 2, zMax: 10, yMin: 7.2, yMax: 10.8,
    category: 'classroom', doors: [doorZ(2, -10, 2.0, 2.4, 'S5')]
  },
  {
    id: 's6', name: 'S6', label: 'S6', floor: 'R2', wing: 'front',
    xMin: -5, xMax: 5, zMin: 2, zMax: 10, yMin: 7.2, yMax: 10.8,
    category: 'classroom', doors: [doorZ(2, 0, 2.0, 2.4, 'S6')]
  },
  {
    id: 's7', name: 'S7', label: 'S7', floor: 'R2', wing: 'front',
    xMin: 5, xMax: 15, zMin: 2, zMax: 10, yMin: 7.2, yMax: 10.8,
    category: 'classroom', doors: [doorZ(2, 10, 2.0, 2.4, 'S7')]
  },
  {
    id: 's8', name: 'S8', label: 'S8', floor: 'R2', wing: 'front',
    xMin: 15, xMax: 25, zMin: 2, zMax: 10, yMin: 7.2, yMax: 10.8,
    category: 'classroom', doors: [doorZ(2, 20, 2.0, 2.4, 'S8')]
  },
  {
    id: 'west-escape-r2', name: 'Escalier Secours Ouest R2', label: 'Issue Ouest', floor: 'R2', wing: 'rear',
    xMin: -25, xMax: -21.5, zMin: -10, zMax: -2, yMin: 7.2, yMax: 10.8,
    category: 'stair',
    doors: [
      doorZ(-2, -23.25, 2.2, 2.4, 'Issue Ouest'),
      doorX(-25, -6, 2.0, 2.4, 'Sortie Ext.')
    ]
  },
  {
    id: 's16', name: 'S16', label: 'S16', floor: 'R2', wing: 'rear',
    xMin: -21.5, xMax: -15, zMin: -10, zMax: -2, yMin: 7.2, yMax: 10.8,
    category: 'classroom', doors: [doorZ(-2, -18.25, 2.0, 2.4, 'S16')]
  },
  {
    id: 's17', name: 'S17', label: 'S17', floor: 'R2', wing: 'rear',
    xMin: -15, xMax: -5, zMin: -10, zMax: -2, yMin: 7.2, yMax: 10.8,
    category: 'classroom', doors: [doorZ(-2, -10, 2.0, 2.4, 'S17')]
  },
  {
    id: 'salle-profs-r2', name: 'Salle des Profs / Info R2', label: 'Profs / Info R2', floor: 'R2', wing: 'rear',
    xMin: -5, xMax: 1.5, zMin: -10, zMax: -2, yMin: 7.2, yMax: 10.8,
    category: 'staff', doors: [doorZ(-2, -1.75, 2.0, 2.4, 'Profs / Info')]
  },
  {
    id: 'toilettes-r2', name: 'Toilettes R2', label: 'Toilettes R2', floor: 'R2', wing: 'rear',
    xMin: 1.5, xMax: 5, zMin: -10, zMax: -2, yMin: 7.2, yMax: 10.8,
    category: 'restroom', doors: [doorZ(-2, 3.25, 2.0, 2.4, 'WC R2')]
  },
  {
    id: 'stair-a-r2', name: 'Escalier A R2', label: 'Escalier A', floor: 'R2', wing: 'rear',
    xMin: 5, xMax: 8.5, zMin: -10, zMax: -2, yMin: 7.2, yMax: 10.8,
    category: 'stair', doors: [doorZ(-2, 6.75, 2.4, 2.6, 'Escalier A')]
  },
  {
    id: 's18', name: 'S18', label: 'S18', floor: 'R2', wing: 'rear',
    xMin: 8.5, xMax: 15, zMin: -10, zMax: -2, yMin: 7.2, yMax: 10.8,
    category: 'classroom', doors: [doorZ(-2, 11.75, 2.0, 2.4, 'S18')]
  },
  {
    id: 's19', name: 'S19', label: 'S19', floor: 'R2', wing: 'rear',
    xMin: 15, xMax: 21.5, zMin: -10, zMax: -2, yMin: 7.2, yMax: 10.8,
    category: 'classroom', doors: [doorZ(-2, 18.25, 2.0, 2.4, 'S19')]
  },
  {
    id: 'stair-b-r2', name: 'Escalier B R2', label: 'Escalier B', floor: 'R2', wing: 'rear',
    xMin: 21.5, xMax: 25, zMin: -10, zMax: -2, yMin: 7.2, yMax: 10.8,
    category: 'stair', doors: [doorZ(-2, 23.25, 2.4, 2.6, 'Escalier B')]
  },

  // ================= R3 (Y = 10.8 .. 14.4) =================
  {
    id: 'allee-r3',
    name: 'Allée Centrale R3',
    label: 'Allée Centrale R3',
    floor: 'R3',
    wing: 'alley',
    xMin: -25, xMax: 25, zMin: -2, zMax: 2, yMin: 10.8, yMax: 14.4,
    category: 'circulation',
    doors: []
  },
  {
    id: 's9', name: 'S9', label: 'S9', floor: 'R3', wing: 'front',
    xMin: -25, xMax: -15, zMin: 2, zMax: 10, yMin: 10.8, yMax: 14.4,
    category: 'classroom', doors: [doorZ(2, -20, 2.0, 2.4, 'S9')]
  },
  {
    id: 's10', name: 'S10', label: 'S10', floor: 'R3', wing: 'front',
    xMin: -15, xMax: -5, zMin: 2, zMax: 10, yMin: 10.8, yMax: 14.4,
    category: 'classroom', doors: [doorZ(2, -10, 2.0, 2.4, 'S10')]
  },
  {
    id: 's11', name: 'S11', label: 'S11', floor: 'R3', wing: 'front',
    xMin: -5, xMax: 5, zMin: 2, zMax: 10, yMin: 10.8, yMax: 14.4,
    category: 'classroom', doors: [doorZ(2, 0, 2.0, 2.4, 'S11')]
  },
  {
    id: 's12', name: 'S12', label: 'S12', floor: 'R3', wing: 'front',
    xMin: 5, xMax: 15, zMin: 2, zMax: 10, yMin: 10.8, yMax: 14.4,
    category: 'classroom', doors: [doorZ(2, 10, 2.0, 2.4, 'S12')]
  },
  {
    id: 's13', name: 'S13', label: 'S13', floor: 'R3', wing: 'front',
    xMin: 15, xMax: 25, zMin: 2, zMax: 10, yMin: 10.8, yMax: 14.4,
    category: 'classroom', doors: [doorZ(2, 20, 2.0, 2.4, 'S13')]
  },
  {
    id: 'west-escape-r3', name: 'Escalier Secours Ouest R3', label: 'Issue Ouest', floor: 'R3', wing: 'rear',
    xMin: -25, xMax: -21.5, zMin: -10, zMax: -2, yMin: 10.8, yMax: 14.4,
    category: 'stair',
    doors: [
      doorZ(-2, -23.25, 2.2, 2.4, 'Issue Ouest'),
      doorX(-25, -6, 2.0, 2.4, 'Sortie Ext.')
    ]
  },
  {
    id: 's20', name: 'S20', label: 'S20', floor: 'R3', wing: 'rear',
    xMin: -21.5, xMax: -15, zMin: -10, zMax: -2, yMin: 10.8, yMax: 14.4,
    category: 'classroom', doors: [doorZ(-2, -18.25, 2.0, 2.4, 'S20')]
  },
  {
    id: 's21', name: 'S21', label: 'S21', floor: 'R3', wing: 'rear',
    xMin: -15, xMax: -5, zMin: -10, zMax: -2, yMin: 10.8, yMax: 14.4,
    category: 'classroom', doors: [doorZ(-2, -10, 2.0, 2.4, 'S21')]
  },
  {
    id: 'salle-profs-r3', name: 'Salle des Profs / Labo R3', label: 'Profs / Labo R3', floor: 'R3', wing: 'rear',
    xMin: -5, xMax: 1.5, zMin: -10, zMax: -2, yMin: 10.8, yMax: 14.4,
    category: 'staff', doors: [doorZ(-2, -1.75, 2.0, 2.4, 'Labo / Profs')]
  },
  {
    id: 'toilettes-r3', name: 'Toilettes R3', label: 'Toilettes R3', floor: 'R3', wing: 'rear',
    xMin: 1.5, xMax: 5, zMin: -10, zMax: -2, yMin: 10.8, yMax: 14.4,
    category: 'restroom', doors: [doorZ(-2, 3.25, 2.0, 2.4, 'WC R3')]
  },
  {
    id: 'stair-a-r3', name: 'Escalier A R3', label: 'Escalier A', floor: 'R3', wing: 'rear',
    xMin: 5, xMax: 8.5, zMin: -10, zMax: -2, yMin: 10.8, yMax: 14.4,
    category: 'stair', doors: [doorZ(-2, 6.75, 2.4, 2.6, 'Escalier A')]
  },
  {
    id: 's22', name: 'S22', label: 'S22', floor: 'R3', wing: 'rear',
    xMin: 8.5, xMax: 15, zMin: -10, zMax: -2, yMin: 10.8, yMax: 14.4,
    category: 'classroom', doors: [doorZ(-2, 11.75, 2.0, 2.4, 'S22')]
  },
  {
    id: 's23', name: 'S23', label: 'S23', floor: 'R3', wing: 'rear',
    xMin: 15, xMax: 21.5, zMin: -10, zMax: -2, yMin: 10.8, yMax: 14.4,
    category: 'classroom', doors: [doorZ(-2, 18.25, 2.0, 2.4, 'S23')]
  },
  {
    id: 'stair-b-r3', name: 'Escalier B R3', label: 'Escalier B', floor: 'R3', wing: 'rear',
    xMin: 21.5, xMax: 25, zMin: -10, zMax: -2, yMin: 10.8, yMax: 14.4,
    category: 'stair', doors: [doorZ(-2, 23.25, 2.4, 2.6, 'Escalier B')]
  }
];

function scaleDoor(d) {
  if (d.axis === 'z') {
    return {
      ...d,
      coord: Number((d.coord * BUILDING_SCALE.z).toFixed(3)),
      min: Number((d.min * BUILDING_SCALE.x).toFixed(3)),
      max: Number((d.max * BUILDING_SCALE.x).toFixed(3))
    };
  }
  return {
    ...d,
    coord: Number((d.coord * BUILDING_SCALE.x).toFixed(3)),
    min: Number((d.min * BUILDING_SCALE.z).toFixed(3)),
    max: Number((d.max * BUILDING_SCALE.z).toFixed(3))
  };
}

export const ROOMS = RAW_ROOMS.map((r) => ({
  ...r,
  xMin: Number((r.xMin * BUILDING_SCALE.x).toFixed(3)),
  xMax: Number((r.xMax * BUILDING_SCALE.x).toFixed(3)),
  zMin: Number((r.zMin * BUILDING_SCALE.z).toFixed(3)),
  zMax: Number((r.zMax * BUILDING_SCALE.z).toFixed(3)),
  doors: (r.doors || []).map(scaleDoor)
}));

export const TELEPORTS = [
  {
    id: 'facade',
    label: 'Façade Rue (51 m)',
    description: 'Vue frontale R+3 (45×19 m) depuis la Rue Principale (ONO–ESE)',
    mode: 'orbit',
    floorIndex: -1,
    pos: [0, 11.0, 40],
    target: [0, 6.6, 0]
  },
  {
    id: 'site',
    label: 'Site 1 275 m²',
    description: 'Vue aérienne parcelle rectangulaire 51×25 m (ONO–ESE), clôturée 3 côtés VOISIN & Rue Principale',
    mode: 'orbit',
    floorIndex: -1,
    pos: [22, 48, 30],
    target: [0, 3.5, 0]
  },
  {
    id: 'entrance',
    label: 'Entrée Principale',
    description: 'Parvis extérieur face au portique d’entrée Rue Principale',
    mode: 'walk',
    floorIndex: 0,
    pos: [0, 1.65, 13.4],
    target: [0, 1.65, 0]
  },
  {
    id: 'alley-rez',
    label: 'Allée Centrale',
    description: 'Couloir central REZ desservant Administration, Bibliothèque, Gymnase & Escaliers',
    mode: 'walk',
    floorIndex: 0,
    pos: [0, 1.65, 0],
    target: [10.8, 1.65, 0]
  },
  {
    id: 'classroom-r1',
    label: 'Classe S3 (R1)',
    description: 'Intérieur salle de classe modulaire S3 au 1er étage',
    mode: 'walk',
    floorIndex: 1,
    pos: [-3.4, 5.25, 5.7],
    target: [3.8, 5.0, 5.7]
  },
  {
    id: 'gym',
    label: 'Salle de sport',
    description: 'Gymnase double hauteur 18×19 m sous poutres treillis Warren',
    mode: 'walk',
    floorIndex: 0,
    pos: [-7.6, 1.65, 0],
    target: [-19, 2.8, 0]
  },
  {
    id: 'gym-balcony',
    label: 'Balcon Gymnase',
    description: 'Mezzanine vitrée R1 surplombant la Salle de sport',
    mode: 'walk',
    floorIndex: 1,
    pos: [-5.1, 5.25, 0],
    target: [-16, 2.5, 0]
  },
  {
    id: 'parking',
    label: 'Parking Couvert',
    description: 'Baies acier ouvertes sous R1 côté Rue Principale (véhicules & bus scolaire)',
    mode: 'walk',
    floorIndex: 0,
    pos: [13.5, 1.65, 11.2],
    target: [13.5, 1.5, 5.2]
  }
];
