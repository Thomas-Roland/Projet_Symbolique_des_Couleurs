import COLOR_DATA from '../data/couleurs.json';

const colorGrid = document.getElementById('colorGrid');
const colorDetail = document.getElementById('colorDetail');
const detailSwatch = document.getElementById('detailSwatch');
const detailName = document.getElementById('detailName');
const detailList = document.getElementById('detailList');

function openColor(c) {
  colorDetail.classList.add('active');
  detailSwatch.style.background = c.hex;
  detailName.textContent = c.name;
  detailList.innerHTML = '';
  c.entries.forEach((e) => {
    const row = document.createElement('div');
    row.className = 'culture-row';
    row.innerHTML = `<div class="culture">${e.culture}</div><div class="meaning">${e.meaning}</div>`;
    detailList.appendChild(row);
  });
  colorDetail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

COLOR_DATA.forEach((c) => {
  const card = document.createElement('button');
  card.className = 'color-card';
  card.innerHTML = `<div class="color-swatch" style="background:${c.hex}"></div><div class="clabel">${c.name}</div>`;
  card.addEventListener('click', () => openColor(c));
  colorGrid.appendChild(card);
});
openColor(COLOR_DATA[0]);
