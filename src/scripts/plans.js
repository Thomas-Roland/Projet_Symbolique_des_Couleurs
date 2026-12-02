import { FIGURE_MARKUP, SHOT_SCALE, SHOT_ANGLES } from '../data/plans.js';

const planScaleList = document.getElementById('planScaleList');
const planAngleList = document.getElementById('planAngleList');
const camOverview = document.getElementById('camOverview');
const camMonitor = document.getElementById('camMonitor');
const camMonitorWrap = document.getElementById('camMonitorWrap');
const planTitle = document.getElementById('planTitle');
const planDesc = document.getElementById('planDesc');

let currentShot = SHOT_SCALE[2]; // Plan moyen par défaut
let currentAngle = SHOT_ANGLES[0];

SHOT_SCALE.forEach((shot) => {
  const b = document.createElement('button');
  b.className = 'plan-btn' + (shot.id === currentShot.id ? ' active' : '');
  b.innerHTML = `<span>${shot.name}</span><span class="tag">${shot.tag}</span>`;
  b.addEventListener('click', () => {
    currentShot = shot;
    renderPlans();
  });
  planScaleList.appendChild(b);
});

SHOT_ANGLES.forEach((angle) => {
  const b = document.createElement('button');
  b.className = 'plan-btn' + (angle.id === currentAngle.id ? ' active' : '');
  b.innerHTML = `<span>${angle.name}</span><span class="tag"></span>`;
  b.addEventListener('click', () => {
    currentAngle = angle;
    renderPlans();
  });
  planAngleList.appendChild(b);
});

function renderPlans() {
  document.querySelectorAll('#planScaleList .plan-btn').forEach((b, i) => b.classList.toggle('active', SHOT_SCALE[i].id === currentShot.id));
  document.querySelectorAll('#planAngleList .plan-btn').forEach((b, i) => b.classList.toggle('active', SHOT_ANGLES[i].id === currentAngle.id));

  const f = currentShot.frame;
  // Vue d'ensemble : figure complète + rectangle de la fenêtre caméra, fond assombri hors-cadre
  camOverview.innerHTML = `
    ${FIGURE_MARKUP}
    <path d="M0,0 H300 V640 H0 Z M${f.x},${f.y} h${f.w} v${f.h} h${-f.w} Z" fill="rgba(0,0,0,0.45)" fill-rule="evenodd"/>
    <rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" fill="none" stroke="var(--accent)" stroke-width="4" stroke-dasharray="10,7"/>
  `;
  // Moniteur caméra : on recadre le viewBox sur la fenêtre choisie
  camMonitor.setAttribute('viewBox', `${f.x} ${f.y} ${f.w} ${f.h}`);
  camMonitor.innerHTML = FIGURE_MARKUP;

  camMonitorWrap.style.transform = currentAngle.tilt ? `perspective(900px) rotateX(${currentAngle.tilt}deg)` : 'none';

  const angleSuffix = currentAngle.id === 'normal' ? '' : ` — ${currentAngle.name}`;
  planTitle.textContent = currentShot.name + angleSuffix;
  planDesc.textContent = currentShot.desc + (currentAngle.id === 'normal' ? '' : ' ' + currentAngle.desc);
}
renderPlans();
