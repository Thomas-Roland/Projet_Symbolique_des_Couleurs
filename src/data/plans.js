// Mannequin générique (silhouette non réaliste) dans un espace 0..300 x 0..640
export const FIGURE_MARKUP = `
  <rect x="0" y="0" width="300" height="640" fill="var(--paper-dim)"/>
  <line x1="0" y1="620" x2="300" y2="620" stroke="var(--line)" stroke-width="2"/>
  <g fill="var(--ink-soft)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round">
    <circle cx="150" cy="80" r="38"/>
    <rect x="140" y="116" width="20" height="18"/>
    <polygon points="100,132 200,132 190,300 110,300"/>
    <polygon points="110,300 190,300 198,340 102,340"/>
    <rect x="66" y="136" width="26" height="178" rx="12"/>
    <rect x="208" y="136" width="26" height="178" rx="12"/>
    <rect x="114" y="340" width="32" height="262" rx="10"/>
    <rect x="154" y="340" width="32" height="262" rx="10"/>
    <rect x="110" y="600" width="40" height="20" rx="4"/>
    <rect x="150" y="600" width="40" height="20" rx="4"/>
  </g>
  <g fill="var(--ink)">
    <circle cx="136" cy="78" r="4"/>
    <circle cx="164" cy="78" r="4"/>
  </g>
`;

// Échelle des plans, du plus large (Plan général) au plus serré (Très gros plan).
export const SHOT_SCALE = [
  { id: 'general', name: 'Plan général', tag: 'PG', frame: { x: -170, y: -120, w: 640, h: 880 },
    desc: "Le sujet est minuscule dans le cadre : le décor et l'environnement dominent entièrement l'image. Utilisé pour planter une situation ou un lieu." },
  { id: 'ensemble', name: "Plan d'ensemble", tag: 'PE', frame: { x: -70, y: -50, w: 440, h: 740 },
    desc: "Le personnage entier est visible mais reste petit dans un cadre encore large : on montre le sujet et son environnement proche." },
  { id: 'moyen', name: 'Plan moyen', tag: 'PM', frame: { x: 20, y: 10, w: 260, h: 630 },
    desc: "Cadrage du corps entier, de la tête aux pieds, avec une marge réduite. Le décor reste visible mais secondaire." },
  { id: 'italien', name: 'Plan italien', tag: '—', frame: { x: 30, y: 10, w: 240, h: 475 },
    desc: "Le cadrage coupe juste au-dessus des genoux. Un plan intermédiaire, moins courant, entre le plan moyen et le plan américain." },
  { id: 'americain', name: 'Plan américain', tag: 'PA', frame: { x: 40, y: 10, w: 220, h: 420 },
    desc: "Le personnage est coupé à mi-cuisse. Très utilisé au cinéma (le « plan cow-boy ») pour montrer l'action tout en restant proche du visage." },
  { id: 'taille', name: 'Rapproché taille', tag: 'PRT', frame: { x: 55, y: 10, w: 190, h: 330 },
    desc: "Le cadrage s'arrête à la taille : on se rapproche du personnage tout en gardant un peu de contexte autour de lui." },
  { id: 'poitrine', name: 'Rap. poitrine', tag: 'PRP', frame: { x: 70, y: 10, w: 160, h: 220 },
    desc: "Le cadrage s'arrête à la poitrine, proche du portrait classique. L'expression du visage devient centrale." },
  { id: 'gros', name: 'Gros plan', tag: 'GP', frame: { x: 80, y: 10, w: 140, h: 170 },
    desc: "Le visage occupe presque tout le cadre : on cherche à montrer une émotion ou une expression précise." },
  { id: 'tresgros', name: 'Très gros plan', tag: 'TGP', frame: { x: 105, y: 50, w: 90, h: 70 },
    desc: "Cadrage extrême sur un détail — ici les yeux — pour une intensité maximale. Aussi appelé « insert » lorsqu'il isole un objet." },
];

export const SHOT_ANGLES = [
  { id: 'normal', name: 'Hauteur d’homme', tilt: 0,
    desc: "La caméra est placée à hauteur des yeux du personnage : c'est l'angle le plus neutre, sans effet de domination." },
  { id: 'plongee', name: 'Plongée', tilt: -16,
    desc: "La caméra filme du dessus, vers le bas : le personnage paraît plus petit, écrasé, fragile ou dominé." },
  { id: 'contreplongee', name: 'Contre-plongée', tilt: 16,
    desc: "La caméra filme du dessous, vers le haut : le personnage paraît plus grand, puissant ou impressionnant." },
];
