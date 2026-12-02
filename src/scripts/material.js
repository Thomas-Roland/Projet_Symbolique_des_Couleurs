import { MATERIAL_FALLBACK, MATERIAL_CATEGORIES } from '../data/material.js';
import { triggerDownload } from '../lib/svg.js';

let materialFamily = 'symbols';
let materialStyle = 'outlined';
let materialSearch = '';
let materialCategory = 'Toutes';
let materialDisplayLimit = 320;
let materialIcons = [];
let selectedMaterial = null;
let materialMetaLoaded = false;

const $ = (id) => document.getElementById(id);
const materialGrid = $('materialGrid');
const materialStatus = $('materialStatus');
const materialSearchInput = $('materialSearch');
const materialDetailPreview = $('materialDetailPreview');
const materialDetailName = $('materialDetailName');
const materialDetailMeta = $('materialDetailMeta');
const materialCategoryBar = $('materialCategoryBar');
const materialAxisNote = $('materialAxisNote');

const materialStyleButtons = () => document.querySelectorAll('#materialStyleSeg button');
const materialFamilyButtons = () => document.querySelectorAll('#materialFamilySeg button');

function materialCategoryOf(name) {
  const n = name.toLowerCase();
  if (materialCategory === 'Toutes') return true;
  return (MATERIAL_CATEGORIES[materialCategory] || []).some((k) => n.includes(k));
}

function updateMaterialAxisState() {
  const symbolMode = materialFamily === 'symbols';
  materialAxisNote.textContent = symbolMode ? 'Axes Symbols actifs' : 'Rendu Icons classique · axes Symbols non utilisés';
  document.querySelectorAll('#materialFill,#materialWeight,#materialGrade,#materialOpsz').forEach((input) => {
    input.disabled = !symbolMode;
    input.closest('.material-control')?.classList.toggle('is-disabled', !symbolMode);
  });
}

function renderMaterialCategories() {
  materialCategoryBar.innerHTML = Object.keys(MATERIAL_CATEGORIES)
    .map((cat) => `<button type="button" class="material-category-btn ${cat === materialCategory ? 'active' : ''}" data-category="${cat}">${cat}</button>`)
    .join('');
  materialCategoryBar.querySelectorAll('button').forEach((b) =>
    b.addEventListener('click', () => {
      materialCategory = b.dataset.category;
      renderMaterialCategories();
      renderMaterialGrid();
    })
  );
}

function materialFontClass() {
  if (materialFamily === 'icons') {
    return { outlined: 'material-icons-outlined', filled: 'material-icons', rounded: 'material-icons-round', sharp: 'material-icons-sharp', twotone: 'material-icons-two-tone' }[materialStyle] || 'material-icons';
  }
  return 'material-symbols-' + materialStyle;
}

function materialGlyphStyle() {
  return `--mfill:${$('materialFill').value};--mwght:${$('materialWeight').value};--mgrad:${$('materialGrade').value};--mopsz:${$('materialOpsz').value};font-size:${$('materialSize').value}px`;
}

function materialGlyph(name, extra = '') {
  const cls = materialFontClass();
  const style = materialFamily === 'symbols' ? materialGlyphStyle() : `font-size:${$('materialSize').value}px`;
  return `<span class="material-glyph ${cls}" style="${style};${extra}">${name}</span>`;
}

function materialMatches(item, q) {
  if (!q) return true;
  const n = item.name.toLowerCase();
  return n.includes(q) || n.replace(/_/g, ' ').includes(q);
}

function renderMaterialGrid() {
  const q = materialSearch.trim().toLowerCase();
  const matched = materialIcons.filter((x) => materialCategoryOf(x.name) && materialMatches(x, q));
  const filtered = materialDisplayLimit === 'all' ? matched : matched.slice(0, Number(materialDisplayLimit));
  materialGrid.innerHTML = '';
  if (!filtered.length) materialGrid.innerHTML = '<div class="material-empty">Aucune icône trouvée dans cette catégorie. Essayez un autre terme ou « Toutes ».</div>';
  filtered.forEach((icon) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'material-cell' + (selectedMaterial?.name === icon.name ? ' selected' : '');
    cell.setAttribute('aria-label', icon.name);
    cell.innerHTML = materialGlyph(icon.name) + `<span class="material-name">${icon.name}</span>`;
    cell.addEventListener('click', () => {
      selectedMaterial = icon;
      updateMaterialDetail();
      renderMaterialGrid();
    });
    materialGrid.appendChild(cell);
  });
  materialStatus.textContent = `${materialIcons.length.toLocaleString('fr-FR')} noms Material disponibles · ${filtered.length.toLocaleString('fr-FR')} affichées · rendu ${materialFamily === 'symbols' ? 'Symbols' : 'Icons classique'} ${materialStyle}${q ? ' · « ' + materialSearch + ' »' : ''}`;
}

function updateMaterialDetail() {
  if (!selectedMaterial) return;
  materialDetailPreview.innerHTML = materialGlyph(selectedMaterial.name);
  materialDetailName.textContent = selectedMaterial.name;
  materialDetailMeta.textContent = `Material · ${materialFamily === 'symbols' ? 'Symbols' : 'Icons classique'} · ${materialStyle} · taille, graisse, remplissage, grade et optique réglables`;
}

function setMaterialStyle(style) {
  materialStyle = style;
  materialStyleButtons().forEach((b) => b.classList.toggle('active', b.dataset.style === style));
  renderMaterialGrid();
  updateMaterialDetail();
}

/* --- Événements --- */
materialFamilyButtons().forEach((b) =>
  b.addEventListener('click', () => {
    materialFamily = b.dataset.family;
    materialFamilyButtons().forEach((x) => x.classList.toggle('active', x === b));
    updateMaterialAxisState();
    renderMaterialGrid();
    updateMaterialDetail();
  })
);
materialStyleButtons().forEach((b) => b.addEventListener('click', () => setMaterialStyle(b.dataset.style)));
materialSearchInput.addEventListener('input', (e) => {
  materialSearch = e.target.value;
  renderMaterialGrid();
});
['materialSize', 'materialWeight', 'materialFill', 'materialGrade', 'materialOpsz'].forEach((id) =>
  $(id).addEventListener('input', () => {
    renderMaterialGrid();
    updateMaterialDetail();
  })
);
document.querySelectorAll('.material-page-btn').forEach((btn) =>
  btn.addEventListener('click', () => {
    materialDisplayLimit = btn.dataset.limit === 'all' ? 'all' : Number(btn.dataset.limit);
    document.querySelectorAll('.material-page-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderMaterialGrid();
  })
);

$('materialCopyName').addEventListener('click', async () => {
  if (!selectedMaterial) return;
  await navigator.clipboard?.writeText(selectedMaterial.name);
});
$('materialCopyHtml').addEventListener('click', async () => {
  if (!selectedMaterial) return;
  await navigator.clipboard?.writeText(materialGlyph(selectedMaterial.name));
});
$('materialDownloadSvg').addEventListener('click', () => {
  if (!selectedMaterial) return;
  const size = parseInt($('materialSize').value, 10) || 36;
  const color = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#17181C';
  const font = materialFontClass();
  const symbols = materialFamily === 'symbols';
  const fill = symbols ? $('materialFill').value : 0;
  const weight = symbols ? $('materialWeight').value : 400;
  const grad = symbols ? $('materialGrade').value : 0;
  const opsz = symbols ? $('materialOpsz').value : 24;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><style>@import url('https://fonts.googleapis.com/css2?family=${encodeURIComponent(font)}&display=swap');text{font-family:'${font}';font-size:${size}px;font-variation-settings:'FILL' ${fill},'wght' ${weight},'GRAD' ${grad},'opsz' ${opsz};}</style><rect width="100%" height="100%" fill="none"/><text x="50%" y="50%" text-anchor="middle" dominant-baseline="central" fill="${color}">${selectedMaterial.name}</text></svg>`;
  triggerDownload(URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })), `material-${selectedMaterial.name}-${materialStyle}.svg`);
});

/* --- Chargement du catalogue (fallback local si CORS bloque) --- */
async function loadMaterialCatalogue() {
  const endpoint = 'https://fonts.google.com/metadata/icons?incomplete=1&key=material_symbols';
  try {
    const res = await fetch(endpoint, { mode: 'cors' });
    if (!res.ok) throw new Error('metadata');
    const raw = await res.text();
    const json = JSON.parse(raw.replace(/^\)\]\}'/, '').replace(/^\)]}\n?/, '').trim());
    const names = (json.icons || []).map((x) => x.name).filter(Boolean).map((name) => ({ name }));
    if (names.length) {
      materialIcons = names;
      materialMetaLoaded = true;
    } else {
      materialIcons = MATERIAL_FALLBACK;
    }
  } catch (e) {
    materialIcons = MATERIAL_FALLBACK;
  }
  materialStatus.textContent = `${materialIcons.length.toLocaleString('fr-FR')} noms Material chargés` + (materialMetaLoaded ? ' · catalogue Google Fonts' : ' · catalogue de secours');
  if (!selectedMaterial) selectedMaterial = materialIcons.find((x) => x.name === 'home') || materialIcons[0];
  renderMaterialGrid();
  updateMaterialDetail();
}

renderMaterialCategories();
updateMaterialAxisState();
loadMaterialCatalogue();
