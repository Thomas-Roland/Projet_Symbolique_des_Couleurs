import { UI_CATEGORIES, LIQUID_COMPONENTS, LIQUID_DEMOS } from '../data/material.js';

const uiLibraryBar = document.getElementById('uiLibraryBar');
const uiCategoryBar = document.getElementById('uiCategoryBar');
const liquidLibrary = document.getElementById('liquidLibrary');
const liquidGrid = document.getElementById('liquidGrid');
const materialStudio = document.getElementById('materialStudio');

let currentLibrary = 'all';
let currentUICat = 'Toutes';
let liquidVariant = 'regular';

function renderUICategories() {
  uiCategoryBar.innerHTML = '';
  const labels = UI_CATEGORIES[currentLibrary] || ['Toutes'];
  labels.forEach((label, i) => {
    const b = document.createElement('button');
    const isActive = label === currentUICat || (i === 0 && !labels.includes(currentUICat));
    b.className = 'ui-category-btn' + (isActive ? ' active' : '');
    b.textContent = label;
    b.onclick = () => {
      currentUICat = label;
      renderUICategories();
      renderLiquid();
    };
    uiCategoryBar.appendChild(b);
  });
}

function renderLiquid() {
  liquidGrid.innerHTML = '';
  LIQUID_COMPONENTS.filter((x) => currentUICat === 'Toutes' || x[0] === currentUICat).forEach(([cat, title, desc, type]) => {
    const c = document.createElement('article');
    c.className = 'liquid-card ' + liquidVariant;
    c.innerHTML = `<div><small>${cat}</small><h3>${title}</h3><p>${desc}</p></div><div class="liquid-demo">${LIQUID_DEMOS[type] || LIQUID_DEMOS.inspector}</div>`;
    liquidGrid.appendChild(c);
  });
}

uiLibraryBar.addEventListener('click', (e) => {
  const b = e.target.closest('[data-library]');
  if (!b) return;
  currentLibrary = b.dataset.library;
  currentUICat = 'Toutes';
  document.querySelectorAll('#uiLibraryBar .ui-library-btn').forEach((x) => x.classList.toggle('active', x === b));
  liquidLibrary.hidden = currentLibrary !== 'liquid-glass';
  materialStudio.hidden = !(currentLibrary === 'all' || currentLibrary === 'material');
  uiCategoryBar.hidden = currentLibrary === 'material';
  renderUICategories();
  renderLiquid();
});

document.querySelectorAll('.liquid-variant button').forEach((b) =>
  b.addEventListener('click', () => {
    liquidVariant = b.dataset.variant;
    document.querySelectorAll('.liquid-variant button').forEach((x) => x.classList.toggle('active', x === b));
    renderLiquid();
  })
);

materialStudio.hidden = false;
uiCategoryBar.hidden = false;
renderUICategories();
renderLiquid();
