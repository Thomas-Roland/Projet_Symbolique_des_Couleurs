import { FONT_LIST, CAT_LABELS, WEIGHTS } from '../data/polices.js';
import { escapeHtml, copyToClipboard } from '../lib/helpers.js';

const fontGrid = document.getElementById('fontGrid');
const fontText = document.getElementById('fontText');
const fontTextColor = document.getElementById('fontTextColor');
const fontBgColor = document.getElementById('fontBgColor');
const fontSearch = document.getElementById('fontSearch');
const fontCat = document.getElementById('fontCat');
const fontFocus = document.getElementById('fontFocus');
const focusName = document.getElementById('focusName');
const focusCat = document.getElementById('focusCat');
const focusSample = document.getElementById('focusSample');
const focusAlpha = document.getElementById('focusAlpha');
const weightSeg = document.getElementById('weightSeg');
const fontCopyFeedback = document.getElementById('fontCopyFeedback');

let focusedFont = null;
let focusedWeight = 400;
let focusedItalic = false;

const familyParam = (name) => encodeURIComponent(name).replace(/%20/g, '+');

/* --- Chargement des polices Google Fonts, par lots de 14 --- */
function chunk(arr, n) {
  const out = [];
  for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n));
  return out;
}
chunk(FONT_LIST, 14).forEach((batch) => {
  const families = batch.map((f) => 'family=' + familyParam(f.n) + ':ital,wght@0,300;0,400;0,500;0,600;0,700;1,400').join('&');
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?' + families + '&display=swap';
  document.head.appendChild(link);
});

/* --- Grille --- */
function renderFontGrid() {
  const q = fontSearch.value.trim().toLowerCase();
  const cat = fontCat.value;
  fontGrid.innerHTML = '';
  FONT_LIST.filter((f) => (!q || f.n.toLowerCase().includes(q)) && (!cat || f.c === cat)).forEach((f) => {
    const card = document.createElement('div');
    card.className = 'font-card';
    card.style.background = fontBgColor.value;
    card.style.color = fontTextColor.value;
    card.innerHTML = `<div class="fname"><span>${f.n}</span><span class="cat">${CAT_LABELS[f.c]}</span></div>
      <div class="sample" style="font-family:'${f.n}',sans-serif;">${escapeHtml(fontText.value || 'Aa Bb Cc')}</div>`;
    card.addEventListener('click', () => {
      focusedFont = f;
      focusedWeight = 400;
      focusedItalic = false;
      renderFocus();
    });
    fontGrid.appendChild(card);
  });
}

/* --- Aperçu détaillé --- */
function renderFocus() {
  if (!focusedFont) {
    fontFocus.classList.remove('active');
    return;
  }
  fontFocus.classList.add('active');
  focusName.textContent = focusedFont.n;
  focusCat.textContent = CAT_LABELS[focusedFont.c];
  weightSeg.innerHTML = '';
  WEIGHTS.forEach((w) => {
    const b = document.createElement('button');
    b.className = 'weight-btn' + (w === focusedWeight ? ' active' : '');
    b.textContent = w;
    b.addEventListener('click', () => {
      focusedWeight = w;
      renderFocus();
    });
    weightSeg.appendChild(b);
  });
  const italicBtn = document.createElement('button');
  italicBtn.className = 'weight-btn' + (focusedItalic ? ' active' : '');
  italicBtn.textContent = 'Italique';
  italicBtn.addEventListener('click', () => {
    focusedItalic = !focusedItalic;
    renderFocus();
  });
  weightSeg.appendChild(italicBtn);

  const style = `font-family:'${focusedFont.n}',sans-serif; font-weight:${focusedWeight}; font-style:${focusedItalic ? 'italic' : 'normal'}; color:${fontTextColor.value}; background:${fontBgColor.value};`;
  focusSample.setAttribute('style', style);
  focusSample.textContent = fontText.value || 'Aa Bb Cc 0123';
  focusAlpha.setAttribute('style', style.replace(/font-size[^;]*;?/, ''));
  focusAlpha.textContent = 'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789';
}

[fontText, fontTextColor, fontBgColor].forEach((el) =>
  el.addEventListener('input', () => {
    renderFontGrid();
    renderFocus();
  })
);
[fontSearch, fontCat].forEach((el) => el.addEventListener('input', renderFontGrid));

/* --- Actions --- */
const genericFamily = (c) => (c === 'serif' ? 'serif' : c === 'monospace' ? 'monospace' : 'sans-serif');

document.getElementById('copyCssBtn').addEventListener('click', () => {
  if (!focusedFont) return;
  const css = `@import url('https://fonts.googleapis.com/css2?family=${familyParam(focusedFont.n)}:wght@400;700&display=swap');\n\nfont-family: '${focusedFont.n}', ${genericFamily(focusedFont.c)};`;
  copyToClipboard(css, fontCopyFeedback);
});
document.getElementById('copyHtmlBtn').addEventListener('click', () => {
  if (!focusedFont) return;
  const html = `<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=${familyParam(focusedFont.n)}:wght@400;700&display=swap" rel="stylesheet">`;
  copyToClipboard(html, fontCopyFeedback);
});
document.getElementById('downloadFontBtn').addEventListener('click', () => {
  if (!focusedFont) return;
  window.open('https://fonts.google.com/specimen/' + familyParam(focusedFont.n), '_blank', 'noopener');
});

renderFontGrid();
