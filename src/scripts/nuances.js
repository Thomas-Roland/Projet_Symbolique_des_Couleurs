import { hslToHex, hexToHsl, idealTextColor, copyToClipboard } from '../lib/helpers.js';

/* --- Nuancier par défaut --- */
const NUANCES = [];
for (let hue = 0; hue < 360; hue += 10) {
  [15, 28, 41, 54, 67, 80, 90].forEach((light) => NUANCES.push(hslToHex(hue, 65, light)));
}
for (let i = 0; i < 20; i++) {
  const l = Math.round(((i + 1) * 100) / 21);
  NUANCES.push(hslToHex(0, 0, l));
}

const nuanceGrid = document.getElementById('nuanceGrid');
document.getElementById('nuanceCount').textContent = NUANCES.length;

NUANCES.forEach((hex) => {
  const cell = document.createElement('div');
  cell.className = 'nuance-cell';
  cell.style.background = hex;
  cell.title = 'Cliquer pour copier ' + hex;
  cell.innerHTML = `<div class="nuance-hex" style="color:${idealTextColor(hex)}; background:transparent;">${hex}</div>`;
  cell.addEventListener('click', () => {
    copyToClipboard(hex, null);
    const label = cell.querySelector('.nuance-hex');
    const original = label.textContent;
    label.textContent = 'Copié !';
    setTimeout(() => {
      label.textContent = original;
    }, 900);
  });
  nuanceGrid.appendChild(cell);
});

/* --- Couleur aléatoire + nuances --- */
const randomPreview = document.getElementById('randomPreview');
const randomHex = document.getElementById('randomHex');
const randomShades = document.getElementById('randomShades');
let currentRandom = '#2A46FF';
let currentPalette = [];

function randomHexColor() {
  const h = Math.floor(Math.random() * 360);
  const s = 40 + Math.floor(Math.random() * 50);
  const l = 30 + Math.floor(Math.random() * 45);
  return hslToHex(h, s, l);
}

function renderRandomShades(selectedHex) {
  randomShades.innerHTML = '';
  currentPalette.forEach((shadeHex) => {
    const sw = document.createElement('button');
    sw.type = 'button';
    sw.className = 'sh' + (shadeHex === selectedHex ? ' active' : '');
    sw.style.background = shadeHex;
    sw.setAttribute('aria-label', 'Sélectionner ' + shadeHex);
    sw.setAttribute('aria-pressed', shadeHex === selectedHex ? 'true' : 'false');
    sw.title = shadeHex + ' — sélectionner cette nuance';
    const label = document.createElement('span');
    label.className = 'sh-label';
    label.style.color = idealTextColor(shadeHex);
    label.textContent = shadeHex;
    sw.appendChild(label);
    sw.addEventListener('click', () => {
      currentRandom = shadeHex;
      randomPreview.style.background = shadeHex;
      randomHex.textContent = shadeHex;
      renderRandomShades(shadeHex);
    });
    randomShades.appendChild(sw);
  });
}

function updateRandom(hex) {
  currentRandom = hex;
  randomPreview.style.background = hex;
  randomHex.textContent = hex;
  const { h, s } = hexToHsl(hex);
  currentPalette = [15, 30, 45, 65, 85].map((l) => hslToHex(h, s, l));
  renderRandomShades(hex);
}

document.getElementById('randomBtn').addEventListener('click', () => updateRandom(randomHexColor()));
document.getElementById('randomCopyBtn').addEventListener('click', () => copyToClipboard(currentRandom, null));
updateRandom(randomHexColor());
