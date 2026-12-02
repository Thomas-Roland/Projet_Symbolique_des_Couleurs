import { SHAPES, CATEGORIES } from '../data/formes.js';
import { buildSVG, exportShape } from '../lib/svg.js';

const shapeGrid = document.getElementById('shapeGrid');
const shapeCats = document.getElementById('shapeCats');
const shapeCount = document.getElementById('shapeCount');
const editorPreview = document.getElementById('editorPreview');
const editorName = document.getElementById('editorName');
const editorCat = document.getElementById('editorCat');
const shapeColorInput = document.getElementById('shapeColor');
const shapeSizeInput = document.getElementById('shapeSize');
const shapeFormatInput = document.getElementById('shapeFormat');

let currentCat = '';
let currentSearch = '';
let currentBg = 'transparent';
let selectedShape = SHAPES[0];

CATEGORIES.forEach((c) => {
  const b = document.createElement('button');
  b.className = 'chip' + (c.id === '' ? ' active' : '');
  b.textContent = c.label;
  b.dataset.cat = c.id;
  b.addEventListener('click', () => {
    currentCat = c.id;
    document.querySelectorAll('#shapeCats .chip').forEach((ch) => ch.classList.remove('active'));
    b.classList.add('active');
    renderGrid();
  });
  shapeCats.appendChild(b);
});

function renderGrid() {
  const q = currentSearch.trim().toLowerCase();
  const filtered = SHAPES.filter((s) => {
    const okCat = !currentCat || s.category === currentCat;
    const okSearch = !q || s.name.toLowerCase().includes(q);
    return okCat && okSearch;
  });
  shapeGrid.innerHTML = '';
  filtered.forEach((shape) => {
    const cell = document.createElement('div');
    cell.className = 'shape-cell' + (shape.id === selectedShape.id ? ' selected' : '');
    cell.title = shape.name;
    cell.innerHTML = buildSVG(shape, { color: 'currentColor', bg: 'transparent', size: 100, strokeWidth: 6 });
    cell.addEventListener('click', () => {
      selectedShape = shape;
      updateEditor();
      renderGrid();
    });
    shapeGrid.appendChild(cell);
  });
  shapeCount.textContent = `${filtered.length} forme${filtered.length > 1 ? 's' : ''} affichée${filtered.length > 1 ? 's' : ''} sur ${SHAPES.length} au total.`;
}

function updateEditor() {
  const catLabel = CATEGORIES.find((c) => c.id === selectedShape.category);
  editorName.textContent = selectedShape.name;
  editorCat.textContent = catLabel ? catLabel.label : selectedShape.category;
  editorPreview.innerHTML = buildSVG(selectedShape, { color: shapeColorInput.value, bg: currentBg, size: 200, strokeWidth: 5 });
}

document.getElementById('shapeSearch').addEventListener('input', (e) => {
  currentSearch = e.target.value;
  renderGrid();
});

document.getElementById('bgSeg').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  document.querySelectorAll('#bgSeg button').forEach((x) => x.classList.remove('active'));
  b.classList.add('active');
  currentBg = b.dataset.bg;
  updateEditor();
});
shapeColorInput.addEventListener('input', updateEditor);

document.getElementById('downloadBtn').addEventListener('click', () => {
  const size = Math.max(32, Math.min(4000, parseInt(shapeSizeInput.value, 10) || 512));
  exportShape(selectedShape, {
    color: shapeColorInput.value,
    bg: currentBg,
    size,
    format: shapeFormatInput.value,
    filename: selectedShape.id,
    strokeWidth: 4,
  });
});

updateEditor();
renderGrid();
