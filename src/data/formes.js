import {
  polygonPoints, starPoints, spiralPath, flowerElements, sunElements,
  atomElements, snowflakePath, triskelePath, bandPoints,
} from '../lib/geometry.js';

export const CATEGORIES = [
  { id: '', label: 'Toutes' },
  { id: 'polygones', label: 'Polygones' },
  { id: 'etoiles', label: 'Étoiles' },
  { id: 'fleches', label: 'Flèches' },
  { id: 'croix', label: 'Croix' },
  { id: 'geometrie', label: 'Géométrie' },
  { id: 'nature', label: 'Nature' },
  { id: 'symboles', label: 'Symboles' },
];

const POLY_NAMES = {
  3: 'Triangle équilatéral', 4: 'Carré', 5: 'Pentagone', 6: 'Hexagone', 7: 'Heptagone',
  8: 'Octogone', 9: 'Ennéagone', 10: 'Décagone', 11: 'Hendécagone', 12: 'Dodécagone',
};

export const SHAPES = [];

// --- Polygones réguliers 3..40
for (let n = 3; n <= 40; n++) {
  SHAPES.push({
    id: 'poly-' + n,
    name: POLY_NAMES[n] || `Polygone à ${n} côtés`,
    category: 'polygones',
    mode: 'fill',
    elements: [{ type: 'polygon', points: polygonPoints(n) }],
  });
}

// --- Étoiles 3..24, deux variantes
for (let n = 3; n <= 24; n++) {
  SHAPES.push({
    id: 'star-' + n + '-fine', name: `Étoile à ${n} branches`, category: 'etoiles', mode: 'fill',
    elements: [{ type: 'polygon', points: starPoints(n, 42, 15) }],
  });
  SHAPES.push({
    id: 'star-' + n + '-large', name: `Étoile à ${n} branches (large)`, category: 'etoiles', mode: 'fill',
    elements: [{ type: 'polygon', points: starPoints(n, 42, 28) }],
  });
}

// --- Formes spéciales
const SPECIALS = [
  { id: 'losange', name: 'Losange', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[50,4],[92,50],[50,96],[8,50]] }] },
  { id: 'rect-h', name: 'Rectangle horizontal', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[8,32],[92,32],[92,68],[8,68]] }] },
  { id: 'rect-v', name: 'Rectangle vertical', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[32,8],[68,8],[68,92],[32,92]] }] },
  { id: 'trapeze', name: 'Trapèze', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[26,20],[74,20],[92,80],[8,80]] }] },
  { id: 'trapeze-inv', name: 'Trapèze inversé', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[8,20],[92,20],[74,80],[26,80]] }] },
  { id: 'parallelogramme', name: 'Parallélogramme', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[26,20],[86,20],[74,80],[14,80]] }] },
  { id: 'triangle-iso-inv', name: 'Triangle isocèle inversé', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[15,15],[85,15],[50,85]] }] },
  { id: 'triangle-rect', name: 'Triangle rectangle', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[15,85],[15,15],[85,85]] }] },
  { id: 'triangle-scalene', name: 'Triangle scalène', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[8,88],[58,8],[92,66]] }] },
  { id: 'croix-grecque', name: 'Croix grecque', category: 'croix', mode: 'fill', elements: [{ type: 'polygon', points: [[37,5],[63,5],[63,37],[95,37],[95,63],[63,63],[63,95],[37,95],[37,63],[5,63],[5,37],[37,37]] }] },
  { id: 'croix-latine', name: 'Croix latine', category: 'croix', mode: 'fill', elements: [{ type: 'polygon', points: [[40,5],[60,5],[60,42],[95,42],[95,60],[60,60],[60,95],[40,95],[40,60],[5,60],[5,42],[40,42]] }] },
  { id: 'croix-andre', name: 'Croix de Saint-André', category: 'croix', mode: 'stroke', elements: [{ type: 'path', d: 'M10,10 L90,90 M90,10 L10,90' }] },
  { id: 'croix-celtique', name: 'Croix celtique (simplifiée)', category: 'croix', mode: 'stroke', elements: [{ type: 'circle', cx: 50, cy: 50, r: 22 }, { type: 'line', x1: 50, y1: 6, x2: 50, y2: 94 }, { type: 'line', x1: 6, y1: 50, x2: 94, y2: 50 }] },
  { id: 'ankh', name: 'Ankh (simplifié)', category: 'symboles', mode: 'stroke', elements: [{ type: 'circle', cx: 50, cy: 26, r: 16 }, { type: 'line', x1: 50, y1: 42, x2: 50, y2: 94 }, { type: 'line', x1: 24, y1: 60, x2: 76, y2: 60 }] },
  { id: 'fleche-haut', name: 'Flèche haut', category: 'fleches', mode: 'fill', elements: [{ type: 'polygon', points: [[50,4],[78,36],[62,36],[62,96],[38,96],[38,36],[22,36]] }] },
  { id: 'fleche-bas', name: 'Flèche bas', category: 'fleches', mode: 'fill', elements: [{ type: 'polygon', points: [[50,96],[22,64],[38,64],[38,4],[62,4],[62,64],[78,64]] }] },
  { id: 'fleche-gauche', name: 'Flèche gauche', category: 'fleches', mode: 'fill', elements: [{ type: 'polygon', points: [[4,50],[36,22],[36,38],[96,38],[96,62],[36,62],[36,78]] }] },
  { id: 'fleche-droite', name: 'Flèche droite', category: 'fleches', mode: 'fill', elements: [{ type: 'polygon', points: [[96,50],[64,78],[64,62],[4,62],[4,38],[64,38],[64,22]] }] },
  { id: 'chevron-haut', name: 'Chevron haut', category: 'fleches', mode: 'stroke', elements: [{ type: 'path', d: 'M20,64 L50,32 L80,64' }] },
  { id: 'chevron-bas', name: 'Chevron bas', category: 'fleches', mode: 'stroke', elements: [{ type: 'path', d: 'M20,36 L50,68 L80,36' }] },
  { id: 'chevron-gauche', name: 'Chevron gauche', category: 'fleches', mode: 'stroke', elements: [{ type: 'path', d: 'M64,20 L32,50 L64,80' }] },
  { id: 'chevron-droite', name: 'Chevron droite', category: 'fleches', mode: 'stroke', elements: [{ type: 'path', d: 'M36,20 L68,50 L36,80' }] },
  { id: 'ellipse-h', name: 'Ellipse horizontale', category: 'geometrie', mode: 'fill', elements: [{ type: 'ellipse', cx: 50, cy: 50, rx: 42, ry: 24 }] },
  { id: 'ellipse-v', name: 'Ellipse verticale', category: 'geometrie', mode: 'fill', elements: [{ type: 'ellipse', cx: 50, cy: 50, rx: 24, ry: 42 }] },
  { id: 'anneau', name: 'Anneau', category: 'geometrie', mode: 'fill', evenodd: true, elements: [{ type: 'path', d: 'M50,8 A42,42 0 1 0 50,92 A42,42 0 1 0 50,8 Z M50,26 A24,24 0 1 1 50,74 A24,24 0 1 1 50,26 Z' }] },
  { id: 'demi-cercle', name: 'Demi-cercle', category: 'geometrie', mode: 'fill', elements: [{ type: 'path', d: 'M8,50 A42,42 0 0 1 92,50 Z' }] },
  { id: 'quart-cercle', name: 'Quart de cercle', category: 'geometrie', mode: 'fill', elements: [{ type: 'path', d: 'M50,50 L50,8 A42,42 0 0 1 92,50 Z' }] },
  { id: 'croissant', name: 'Croissant de lune', category: 'nature', mode: 'fill', evenodd: true, elements: [{ type: 'path', d: 'M62,8 A42,42 0 1 0 62,92 A34,34 0 1 1 62,8 Z' }] },
  { id: 'coeur', name: 'Cœur', category: 'symboles', mode: 'fill', elements: [{ type: 'path', d: 'M50,88 C22,66 6,46 6,28 C6,13 18,4 32,4 C42,4 50,12 50,22 C50,12 58,4 68,4 C82,4 94,13 94,28 C94,46 78,66 50,88 Z' }] },
  { id: 'hexagramme', name: 'Hexagramme', category: 'symboles', mode: 'stroke', elements: [{ type: 'polygon', points: polygonPoints(3, 40, -90) }, { type: 'polygon', points: polygonPoints(3, 40, 90) }] },
  { id: 'spirale', name: 'Spirale', category: 'symboles', mode: 'stroke', elements: [{ type: 'path', d: spiralPath(2.4, 3, 42, 80, 0) }] },
  { id: 'spirale-double', name: 'Spirale double', category: 'symboles', mode: 'stroke', elements: [{ type: 'path', d: spiralPath(2, 3, 40, 60, 0) + ' ' + spiralPath(2, 3, 40, 60, 180) }] },
  { id: 'triskele', name: 'Triskèle', category: 'symboles', mode: 'stroke', elements: [{ type: 'path', d: triskelePath() }] },
  { id: 'flocon', name: 'Flocon de neige', category: 'nature', mode: 'stroke', elements: [{ type: 'path', d: snowflakePath() }] },
  { id: 'infini', name: 'Infini', category: 'symboles', mode: 'stroke', elements: [{ type: 'path', d: 'M25,50 C25,35 40,35 50,50 C60,65 75,65 75,50 C75,35 60,35 50,50 C40,65 25,65 25,50 Z' }] },
  { id: 'vague', name: 'Vague', category: 'nature', mode: 'stroke', elements: [{ type: 'path', d: 'M4,58 C18,38 30,38 44,58 C58,78 70,78 84,58 C92,46 94,46 96,50' }] },
  { id: 'zigzag', name: 'Zigzag', category: 'geometrie', mode: 'stroke', elements: [{ type: 'path', d: 'M10,80 L30,20 L50,80 L70,20 L90,80' }] },
  { id: 'eclair', name: 'Éclair', category: 'nature', mode: 'fill', elements: [{ type: 'path', d: 'M55,4 L18,58 L44,58 L34,96 L84,40 L56,40 Z' }] },
  { id: 'goutte', name: "Goutte d'eau", category: 'nature', mode: 'fill', elements: [{ type: 'path', d: 'M50,6 C68,30 84,50 84,66 A34,34 0 1 1 16,66 C16,50 32,30 50,6 Z' }] },
  { id: 'sablier', name: 'Sablier', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[18,8],[82,8],[50,50],[82,92],[18,92],[50,50]] }] },
  { id: 'gemme', name: 'Gemme taillée', category: 'symboles', mode: 'fill', elements: [{ type: 'polygon', points: [[50,4],[74,28],[96,34],[70,44],[50,96],[30,44],[4,34],[26,28]] }] },
  { id: 'bouclier', name: 'Bouclier', category: 'symboles', mode: 'fill', elements: [{ type: 'path', d: 'M50,4 L90,18 L90,48 C90,74 72,90 50,96 C28,90 10,74 10,48 L10,18 Z' }] },
  { id: 'fleur-5', name: 'Fleur à 5 pétales', category: 'nature', mode: 'fill', elements: flowerElements(5) },
  { id: 'fleur-6', name: 'Fleur à 6 pétales', category: 'nature', mode: 'fill', elements: flowerElements(6) },
  { id: 'fleur-8', name: 'Fleur à 8 pétales', category: 'nature', mode: 'fill', elements: flowerElements(8, 20, 13, 7) },
  { id: 'soleil', name: 'Soleil', category: 'nature', mode: 'stroke', elements: sunElements() },
  { id: 'oeil', name: 'Œil (simplifié)', category: 'symboles', mode: 'stroke', elements: [{ type: 'ellipse', cx: 50, cy: 50, rx: 38, ry: 20 }, { type: 'circle', cx: 50, cy: 50, r: 9 }] },
  { id: 'atome', name: 'Atome', category: 'symboles', mode: 'stroke', elements: atomElements() },
  { id: 'nuage', name: 'Nuage', category: 'nature', mode: 'fill', elements: [{ type: 'path', d: 'M24,68 A15,15 0 1 1 28,38 A20,20 0 0 1 64,30 A17,17 0 0 1 84,52 A14,14 0 1 1 80,68 Z' }] },
  { id: 'feuille', name: 'Feuille', category: 'nature', mode: 'fill', elements: [{ type: 'path', d: 'M50,4 C82,20 90,55 50,96 C10,55 18,20 50,4 Z' }] },
  { id: 'engrenage', name: 'Engrenage (simplifié)', category: 'symboles', mode: 'fill', elements: [{ type: 'polygon', points: starPoints(10, 42, 34) }] },
  { id: 'yin-yang', name: 'Yin Yang (contour)', category: 'symboles', mode: 'stroke', elements: [{ type: 'path', d: 'M50,10 A40,40 0 0 1 50,90 A20,20 0 0 1 50,50 A20,20 0 0 0 50,10 Z' }, { type: 'circle', cx: 50, cy: 30, r: 5 }, { type: 'circle', cx: 50, cy: 70, r: 5 }] },
  { id: 'maison', name: 'Maison', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[20,54],[20,92],[80,92],[80,54],[50,14]] }] },
  { id: 'ruban', name: 'Ruban', category: 'symboles', mode: 'fill', elements: [{ type: 'polygon', points: [[14,28],[86,28],[86,70],[64,54],[50,70],[36,54],[14,70]] }] },
  { id: 'arche', name: 'Arche', category: 'geometrie', mode: 'fill', elements: [{ type: 'path', d: 'M14,92 L14,50 A36,36 0 0 1 86,50 L86,92 Z' }] },
];
SHAPES.push(...SPECIALS);

// --- Géométrie supplémentaire
const GEO_EXTRA = [
  { id: 'cercle', name: 'Cercle', category: 'geometrie', mode: 'fill', elements: [{ type: 'circle', cx: 50, cy: 50, r: 42 }] },
  { id: 'carre-arrondi', name: 'Carré arrondi', category: 'geometrie', mode: 'fill', elements: [{ type: 'path', d: 'M20,10 L80,10 Q90,10 90,20 L90,80 Q90,90 80,90 L20,90 Q10,90 10,80 L10,20 Q10,10 20,10 Z' }] },
  { id: 'rectangle-cadre', name: 'Rectangle (contour)', category: 'geometrie', mode: 'stroke', elements: [{ type: 'polygon', points: [[10,30],[90,30],[90,70],[10,70]] }] },
  { id: 'carre-cadre', name: 'Carré (contour)', category: 'geometrie', mode: 'stroke', elements: [{ type: 'polygon', points: [[20,20],[80,20],[80,80],[20,80]] }] },
  { id: 'losange-cadre', name: 'Losange (contour)', category: 'geometrie', mode: 'stroke', elements: [{ type: 'polygon', points: [[50,6],[90,50],[50,94],[10,50]] }] },
  { id: 'triangle-cadre', name: 'Triangle (contour)', category: 'geometrie', mode: 'stroke', elements: [{ type: 'polygon', points: [[50,8],[90,88],[10,88]] }] },
  { id: 'cercle-cadre', name: 'Cercle (contour)', category: 'geometrie', mode: 'stroke', elements: [{ type: 'circle', cx: 50, cy: 50, r: 38 }] },
  { id: 'croix-fine', name: 'Croix fine', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[45,10],[55,10],[55,45],[90,45],[90,55],[55,55],[55,90],[45,90],[45,55],[10,55],[10,45],[45,45]] }] },
  { id: 'trait-diagonal', name: 'Trait diagonal', category: 'geometrie', mode: 'stroke', elements: [{ type: 'path', d: 'M15,15 L85,85' }] },
  { id: 'double-trait', name: 'Double trait diagonal', category: 'geometrie', mode: 'stroke', elements: [{ type: 'path', d: 'M10,25 L75,90 M25,10 L90,75' }] },
  { id: 'escalier', name: 'Escalier', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[10,90],[10,65],[35,65],[35,40],[60,40],[60,15],[90,15],[90,90]] }] },
  { id: 'forme-l', name: 'Forme en L', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[15,15],[45,15],[45,60],[85,60],[85,85],[15,85]] }] },
  { id: 'forme-t', name: 'Forme en T', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[15,15],[85,15],[85,35],[60,35],[60,85],[40,85],[40,35],[15,35]] }] },
  { id: 'accolade', name: 'Accolade', category: 'geometrie', mode: 'stroke', elements: [{ type: 'path', d: 'M30,10 C45,10 40,25 40,35 C40,45 55,48 60,50 C55,52 40,55 40,65 C40,75 45,90 30,90' }] },
  { id: 'arc-cercle', name: 'Arc de cercle', category: 'geometrie', mode: 'stroke', elements: [{ type: 'path', d: 'M15,85 A50,50 0 0 1 85,15' }] },
  { id: 'anneau-carre', name: 'Anneau carré', category: 'geometrie', mode: 'fill', evenodd: true, elements: [{ type: 'path', d: 'M12,12 L88,12 L88,88 L12,88 Z M30,30 L70,30 L70,70 L30,70 Z' }] },
  { id: 'bande-diagonale', name: 'Bande diagonale', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: bandPoints(45, 140, 20) }] },
  { id: 'hexagone-allonge', name: 'Hexagone allongé', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[30,10],[70,10],[92,50],[70,90],[30,90],[8,50]] }] },
  { id: 'losange-allonge', name: 'Losange allongé', category: 'geometrie', mode: 'fill', elements: [{ type: 'polygon', points: [[50,2],[68,50],[50,98],[32,50]] }] },
  { id: 'ligne-pointillee', name: 'Ligne pointillée', category: 'geometrie', mode: 'stroke', elements: [{ type: 'path', d: 'M8,50 L92,50', dash: '8,6' }] },
  { id: 'cercle-pointille', name: 'Cercle pointillé', category: 'geometrie', mode: 'stroke', elements: [{ type: 'circle', cx: 50, cy: 50, r: 38, dash: '6,5' }] },
];
SHAPES.push(...GEO_EXTRA);
