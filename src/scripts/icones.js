import { ICONS, ICON_CATEGORIES } from '../data/icones.js';
import { buildSVG, exportShape } from '../lib/svg.js';

const iconGrid = document.getElementById('iconGrid');
const iconCats = document.getElementById('iconCats');
const iconCount = document.getElementById('iconCount');
const iconEditorPreview = document.getElementById('iconEditorPreview');
const iconEditorName = document.getElementById('iconEditorName');
const iconEditorCat = document.getElementById('iconEditorCat');
const iconColorInput = document.getElementById('iconColor');
const iconSizeInput = document.getElementById('iconSize');
const iconFormatInput = document.getElementById('iconFormat');

let iconCurrentCat = '';
let iconCurrentSearch = '';
let iconCurrentBg = 'transparent';
let selectedIcon = ICONS[0];

ICON_CATEGORIES.forEach((c) => {
  const b = document.createElement('button');
  b.className = 'chip' + (c.id === '' ? ' active' : '');
  b.textContent = c.label;
  b.dataset.cat = c.id;
  b.addEventListener('click', () => {
    iconCurrentCat = c.id;
    document.querySelectorAll('#iconCats .chip').forEach((ch) => ch.classList.remove('active'));
    b.classList.add('active');
    renderIconGrid();
  });
  iconCats.appendChild(b);
});

function renderIconGrid() {
  const q = iconCurrentSearch.trim().toLowerCase();
  const filtered = ICONS.filter((s) => {
    const okCat = !iconCurrentCat || s.category === iconCurrentCat;
    const okSearch = !q || s.name.toLowerCase().includes(q);
    return okCat && okSearch;
  });
  iconGrid.innerHTML = '';
  filtered.forEach((icon) => {
    const cell = document.createElement('div');
    cell.className = 'shape-cell' + (icon.id === selectedIcon.id ? ' selected' : '');
    cell.title = icon.name;
    cell.innerHTML = buildSVG(icon, { color: 'currentColor', bg: 'transparent', size: 100, strokeWidth: 7 });
    cell.addEventListener('click', () => {
      selectedIcon = icon;
      updateIconEditor();
      renderIconGrid();
    });
    iconGrid.appendChild(cell);
  });
  iconCount.textContent = `${filtered.length} icône${filtered.length > 1 ? 's' : ''} affichée${filtered.length > 1 ? 's' : ''} sur ${ICONS.length} au total.`;
}

function updateIconEditor() {
  const catLabel = ICON_CATEGORIES.find((c) => c.id === selectedIcon.category);
  iconEditorName.textContent = selectedIcon.name;
  iconEditorCat.textContent = catLabel ? catLabel.label : selectedIcon.category;
  iconEditorPreview.innerHTML = buildSVG(selectedIcon, { color: iconColorInput.value, bg: iconCurrentBg, size: 200, strokeWidth: 7 });
}

document.getElementById('iconSearch').addEventListener('input', (e) => {
  iconCurrentSearch = e.target.value;
  renderIconGrid();
});
document.getElementById('iconBgSeg').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  document.querySelectorAll('#iconBgSeg button').forEach((x) => x.classList.remove('active'));
  b.classList.add('active');
  iconCurrentBg = b.dataset.bg;
  updateIconEditor();
});
iconColorInput.addEventListener('input', updateIconEditor);

document.getElementById('iconDownloadBtn').addEventListener('click', () => {
  const size = Math.max(32, Math.min(4000, parseInt(iconSizeInput.value, 10) || 512));
  exportShape(selectedIcon, {
    color: iconColorInput.value,
    bg: iconCurrentBg,
    size,
    format: iconFormatInput.value,
    filename: 'icon-' + selectedIcon.id,
    strokeWidth: 7,
  });
});

/* --- Galerie de styles d'interface (démo statique) --- */
const UI_STYLE_DEMO_ICONS = ['bell', 'heart', 'settings'];
document.querySelectorAll('.style-stage').forEach((stage) => {
  UI_STYLE_DEMO_ICONS.forEach((id) => {
    const icon = ICONS.find((i) => i.id === id);
    if (!icon) return;
    const btn = document.createElement('div');
    btn.className = 'ui-btn';
    btn.innerHTML = buildSVG(icon, { color: 'currentColor', bg: 'transparent', size: 26, strokeWidth: 7 });
    stage.appendChild(btn);
  });
});

updateIconEditor();
renderIconGrid();
