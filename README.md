# Symbolique des couleurs

**Atelier Visuel** est une application web destinée aux graphistes, illustrateurs, monteurs, webdesigners et étudiants en communication visuelle. Elle rassemble plusieurs outils de référence graphique dans une interface unique.

L'application présente ses outils en une page verticale à défilement continu, sans menu ni onglets. Elle permet notamment d'explorer des formes vectorielles, de tester des polices Google Fonts, de consulter la symbolique des couleurs dans différentes cultures, de composer des palettes, de visualiser des plans de caméra et de parcourir des bibliothèques d'icônes.

## Fonctionnalités

### Bibliothèque de formes

- Plus de 100 formes graphiques.
- Recherche et classement par catégories.
- Personnalisation de la couleur et du fond.
- Export en SVG ou en PNG.
- Choix de la taille d'export jusqu'à 4000 px.

### Testeur de polices

- Catalogue de plus de 60 polices Google Fonts.
- Prévisualisation avec texte personnalisé.
- Réglage des couleurs du texte et du fond.
- Filtrage par style : sans-serif, serif, display, manuscrite ou monospace.
- Ajustement de la graisse et de l'italique lorsque la police les prend en charge.
- Copie du CSS, du HTML ou du lien Google Fonts.

### Symbolique des couleurs

- Repères culturels sur les couleurs.
- Comparaison des significations en France, au Japon, en Corée du Sud et à l'échelle internationale.
- Sélection d'une couleur pour afficher ses associations culturelles.
- Remarque importante : les significations sont indicatives et peuvent évoluer selon les époques, les régions et les contextes.

### Nuances de couleurs

- Plus de 100 teintes prêtes à l'emploi.
- Codes hexadécimaux copiables.
- Générateur de couleur aléatoire.
- Sélection automatique des nuances associées à une couleur.

### Plans et cadrage

- Visualisation des principaux plans : plan général, plan américain, plan poitrine, plan moyen, gros plan, insert, etc.
- Simulation des angles de prise de vue : plongée, contre-plongée, vue normale.
- Aperçu de la position de la fenêtre caméra et du cadrage réel.
- Mannequin générique utilisé uniquement comme repère visuel.

### UI et icônes

- Aperçu de plusieurs styles d'interface : Material Design 3, Liquid Glass, Glassmorphism, Neumorphism et Flat/Minimal.
- Catalogue Material Icons et Material Symbols.
- Variantes Outlined, Filled, Rounded, Sharp et Two Tone.
- Réglages des axes de rendu : taille, poids, remplissage, grade et optique.
- Recherche par nom ou catégorie.
- Export SVG et copie du HTML.

## Stack technique

- [Astro](https://astro.build/) 5
- JavaScript natif
- CSS
- SVG
- Google Fonts
- Material Symbols et Material Icons

Le projet ne nécessite pas de framework frontend supplémentaire ni de base de données.

## Prérequis

- Node.js 18.17 ou version plus récente
- npm

## Installation

```bash
git clone <URL_DU_DEPOT>
cd Symbique_des_couleurs
npm install
```

## Démarrage local

```bash
npm run dev
```

Astro ouvre ensuite l'application sur `http://localhost:4321` par défaut.

## Commandes disponibles

| Commande | Description |
| --- | --- |
| `npm run dev` | Lance le serveur de développement avec rechargement automatique |
| `npm run build` | Génère la version de production dans `dist/` |
| `npm run preview` | Prévisualise localement le build de production |

## Structure du projet

```text
.
├── public/                 # Ressources publiques
├── src/
│   ├── components/         # Sections et composants Astro
│   ├── data/               # Catalogues de formes, couleurs, polices, plans, etc.
│   ├── layouts/            # Mise en page globale
│   ├── lib/                # Utilitaires SVG, géométrie et helpers
│   ├── pages/              # Pages Astro
│   ├── scripts/            # Comportements interactifs JavaScript
│   └── styles/             # Feuilles de style globales
├── astro.config.mjs
├── package.json
└── package-lock.json
```

## Déploiement

Créer une version de production :

```bash
npm run build
```

Le dossier `dist/` peut être déployé sur un hébergeur compatible avec les sites statiques, comme Netlify, Vercel, GitHub Pages ou Cloudflare Pages.

## Notes

- Les formes sont générées en SVG vectoriel.
- Les polices sont chargées depuis Google Fonts.
- Les significations culturelles des couleurs sont fournies à titre de repères généraux.
- Le mannequin du simulateur de plans est une silhouette générique et ne représente pas une personne réelle.

## Licence

Aucune licence n'est actuellement définie dans ce dépôt. Vérifier les droits d'utilisation avant toute redistribution ou utilisation commerciale.
