// Moteur de génération de formes (coordonnées dans un repère 0..100)
export const CX = 50;
export const CY = 50;
export const toRad = (d) => (d * Math.PI) / 180;

export function polygonPoints(sides, r = 42, rot = -90) {
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const a = toRad(rot + (i * 360) / sides);
    pts.push([CX + r * Math.cos(a), CY + r * Math.sin(a)]);
  }
  return pts;
}

export function starPoints(points, rOuter = 42, rInner = 18, rot = -90) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = toRad(rot + (i * 180) / points);
    pts.push([CX + r * Math.cos(a), CY + r * Math.sin(a)]);
  }
  return pts;
}

export const ptsToStr = (pts) => pts.map((p) => p[0].toFixed(2) + ',' + p[1].toFixed(2)).join(' ');

export function spiralPath(turns, r0, r1, steps, rot = 0) {
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const r = r0 + (r1 - r0) * t;
    const a = toRad(rot + turns * 360 * t);
    const x = CX + r * Math.cos(a);
    const y = CY + r * Math.sin(a);
    d += (i === 0 ? 'M' : 'L') + x.toFixed(2) + ',' + y.toFixed(2) + ' ';
  }
  return d.trim();
}

export function flowerElements(petals, rPet = 22, rx = 16, ry = 8) {
  const els = [{ type: 'circle', cx: CX, cy: CY, r: 7 }];
  for (let i = 0; i < petals; i++) {
    const angle = -90 + (i * 360) / petals;
    const a = toRad(angle);
    const cx = CX + rPet * Math.cos(a);
    const cy = CY + rPet * Math.sin(a);
    els.push({ type: 'ellipse', cx, cy, rx, ry, rotate: angle });
  }
  return els;
}

export function sunElements() {
  const els = [{ type: 'circle', cx: CX, cy: CY, r: 16 }];
  for (let i = 0; i < 8; i++) {
    const a = toRad(i * 45);
    els.push({
      type: 'line',
      x1: CX + 20 * Math.cos(a),
      y1: CY + 20 * Math.sin(a),
      x2: CX + 38 * Math.cos(a),
      y2: CY + 38 * Math.sin(a),
    });
  }
  return els;
}

export function atomElements() {
  const els = [{ type: 'circle', cx: CX, cy: CY, r: 4, forceFill: true }];
  for (let i = 0; i < 3; i++) els.push({ type: 'ellipse', cx: CX, cy: CY, rx: 40, ry: 15, rotate: i * 60 });
  return els;
}

export function snowflakePath() {
  let d = '';
  for (let i = 0; i < 3; i++) {
    const a = toRad(i * 60);
    const x1 = CX - 40 * Math.cos(a), y1 = CY - 40 * Math.sin(a);
    const x2 = CX + 40 * Math.cos(a), y2 = CY + 40 * Math.sin(a);
    d += `M${x1.toFixed(2)},${y1.toFixed(2)} L${x2.toFixed(2)},${y2.toFixed(2)} `;
    [0.62].forEach((f) => {
      [1, -1].forEach((sign) => {
        const bx = CX + sign * f * 40 * Math.cos(a);
        const by = CY + sign * f * 40 * Math.sin(a);
        const perp = a + Math.PI / 2;
        d += `M${(bx + 8 * Math.cos(perp)).toFixed(2)},${(by + 8 * Math.sin(perp)).toFixed(2)} L${(bx - 8 * Math.cos(perp)).toFixed(2)},${(by - 8 * Math.sin(perp)).toFixed(2)} `;
      });
    });
  }
  return d.trim();
}

export function triskelePath() {
  let d = '';
  for (let i = 0; i < 3; i++) d += spiralPath(1.3, 4, 34, 36, i * 120) + ' ';
  return d.trim();
}

export function bandPoints(angleDeg, length = 140, width = 20) {
  const a = toRad(angleDeg);
  const dx = Math.cos(a), dy = Math.sin(a);
  const px = -dy, py = dx;
  const hl = length / 2, hw = width / 2;
  const p = (sx, sy) => [CX + sx * dx * hl + sy * px * hw, CY + sx * dy * hl + sy * py * hw];
  return [p(-1, -1), p(1, -1), p(1, 1), p(-1, 1)];
}
