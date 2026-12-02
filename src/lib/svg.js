import { ptsToStr } from './geometry.js';

function elementMarkup(el, shape, strokeWidth) {
  const isStroke = shape.mode === 'stroke';
  const fillAttr = el.forceFill ? 'currentColor' : isStroke ? 'none' : 'currentColor';
  const strokeAttr = isStroke ? 'currentColor' : 'none';
  const evenodd = shape.evenodd ? ' fill-rule="evenodd"' : '';
  const rotateAttr = el.rotate !== undefined ? ` transform="rotate(${el.rotate} ${el.cx} ${el.cy})"` : '';
  const dashAttr = el.dash ? ` stroke-dasharray="${el.dash}"` : '';
  switch (el.type) {
    case 'polygon':
      return `<polygon points="${ptsToStr(el.points)}" fill="${fillAttr}" stroke="${strokeAttr}" stroke-width="${strokeWidth}" stroke-linejoin="round"${evenodd}${dashAttr}/>`;
    case 'path':
      return `<path d="${el.d}" fill="${fillAttr}" stroke="${strokeAttr}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"${evenodd}${dashAttr}/>`;
    case 'circle':
      return `<circle cx="${el.cx}" cy="${el.cy}" r="${el.r}" fill="${el.forceFill ? 'currentColor' : fillAttr}" stroke="${strokeAttr}" stroke-width="${strokeWidth}"${dashAttr}/>`;
    case 'ellipse':
      return `<ellipse cx="${el.cx}" cy="${el.cy}" rx="${el.rx}" ry="${el.ry}" fill="${fillAttr}" stroke="${strokeAttr}" stroke-width="${strokeWidth}"${rotateAttr}${dashAttr}/>`;
    case 'line':
      return `<line x1="${el.x1}" y1="${el.y1}" x2="${el.x2}" y2="${el.y2}" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round"${dashAttr}/>`;
  }
  return '';
}

export function buildSVG(shape, { color = '#2A46FF', bg = 'transparent', size = 300, strokeWidth = 4 } = {}) {
  const parts = shape.elements.map((el) => elementMarkup(el, shape, strokeWidth)).join('');
  const bgRect = bg && bg !== 'transparent' ? `<rect x="0" y="0" width="100" height="100" fill="${bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}" style="color:${color}">${bgRect}${parts}</svg>`;
}

/** Télécharge une forme/icône au format SVG ou PNG. */
export function exportShape(shape, { color, bg, size, format, filename, strokeWidth = 4 }) {
  const svgString = buildSVG(shape, { color, bg, size, strokeWidth });
  if (format === 'svg') {
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    triggerDownload(URL.createObjectURL(blob), filename + '.svg');
    return;
  }
  const svg64 = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgString)));
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (bg !== 'transparent') {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, size, size);
    }
    ctx.drawImage(img, 0, 0, size, size);
    canvas.toBlob((blob) => triggerDownload(URL.createObjectURL(blob), filename + '.png'), 'image/png');
  };
  img.src = svg64;
}

export function triggerDownload(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
