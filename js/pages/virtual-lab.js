import '../main.js';
import { api } from '../api.js';
import { t } from '../i18n.js';
import { $, esc, formatDateTime } from '../utils.js';

const state = {
  animating: false,
  animationId: null,
  trials: [],
};

const ORIGIN_X = 50;
const GROUND_Y = 350;
const CANVAS_WIDTH = 700; // available horizontal ground space in SVG

function initVirtualLab() {
  bindControls();
  updateCannonVisual();
  updateTargetMarker();
}

function bindControls() {
  const velSlider = $('param-velocity');
  const angleSlider = $('param-angle');
  const targetInput = $('param-target');

  velSlider.addEventListener('input', () => {
    $('val-velocity').textContent = `${velSlider.value} m/s`;
  });

  angleSlider.addEventListener('input', () => {
    $('val-angle').textContent = `${angleSlider.value}°`;
    updateCannonVisual();
  });

  targetInput.addEventListener('input', () => {
    updateTargetMarker();
  });

  $('sim-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    if (state.animating) return;
    await runSimulation();
  });

  $('sim-reset-btn').addEventListener('click', () => {
    resetSimulation();
  });
}

function updateCannonVisual() {
  const angle = Number($('param-angle').value);
  const rad = (angle * Math.PI) / 180;
  const length = 38;
  const barrel = $('sim-cannon-barrel');
  if (barrel) {
    const x2 = length * Math.cos(rad);
    const y2 = -length * Math.sin(rad);
    barrel.setAttribute('x2', x2.toFixed(1));
    barrel.setAttribute('y2', y2.toFixed(1));
  }
}

function updateTargetMarker() {
  const targetDist = Math.max(5, Math.min(250, Number($('param-target').value) || 60));
  const marker = $('sim-target-marker');
  // Visual scale: map 0 to 200m -> 50 to 750px (factor ~ 3.5 px/meter)
  const scale = 3.5;
  const targetX = Math.min(760, ORIGIN_X + targetDist * scale);
  if (marker) {
    marker.setAttribute('transform', `translate(${targetX.toFixed(1)}, ${GROUND_Y})`);
  }
}

async function runSimulation() {
  const velocity = Number($('param-velocity').value);
  const angle = Number($('param-angle').value);
  const gravity = Number($('param-gravity').value);
  const targetDist = Number($('param-target').value) || 60;

  const launchBtn = $('sim-launch-btn');
  const badge = $('sim-status-badge');

  launchBtn.disabled = true;
  state.animating = true;
  badge.className = 'badge badge--warning';
  badge.textContent = t('lab.statusFlying');

  // Request theoretical data from API
  const res = await api.simulateKinematics({ velocity, angle, gravity }).catch((err) => {
    console.error(err);
    // Fallback calculation in case of network issue
    const rad = (angle * Math.PI) / 180;
    const vx = velocity * Math.cos(rad);
    const vy = velocity * Math.sin(rad);
    const tFlight = (2 * vy) / gravity;
    return {
      flightTime: Number(tFlight.toFixed(2)),
      range: Number((vx * tFlight).toFixed(2)),
      maxHeight: Number(((vy * vy) / (2 * gravity)).toFixed(2)),
      trajectory: [],
    };
  });

  // Display metrics
  $('metric-range').textContent = `${res.range} m`;
  $('metric-max-height').textContent = `${res.maxHeight} m`;
  $('metric-flight-time').textContent = `${res.flightTime} s`;

  // Animate SVG Projectile
  animateTrajectory(res, velocity, angle, gravity, targetDist);
}

function animateTrajectory(data, velocity, angle, gravity, targetDist) {
  const projectile = $('sim-projectile');
  const pathEl = $('sim-trajectory-path');
  const vectorLine = $('sim-vector-line');
  const apexGroup = $('sim-apex-group');
  const badge = $('sim-status-badge');
  const launchBtn = $('sim-launch-btn');

  // Compute scaling factor so trajectory fits within SVG viewport (800x450)
  const maxRange = Math.max(data.range, targetDist, 40);
  const maxHeight = Math.max(data.maxHeight, 20);

  const scaleX = Math.min(3.5, 680 / maxRange);
  const scaleY = Math.min(3.2, 280 / maxHeight);

  const rad = (angle * Math.PI) / 180;
  const vx = velocity * Math.cos(rad);
  const vy = velocity * Math.sin(rad);
  const totalDurationMs = Math.min(4000, Math.max(1500, data.flightTime * 800)); // normalized animation time
  const startTime = performance.now();

  vectorLine.setAttribute('display', 'block');
  apexGroup.setAttribute('display', 'none');

  let pathD = `M ${ORIGIN_X} ${GROUND_Y}`;
  let apexReached = false;
  let apexX = ORIGIN_X;
  let apexY = GROUND_Y;

  function step(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(1, elapsed / totalDurationMs);
    const simTime = progress * data.flightTime;

    const physX = vx * simTime;
    const physY = Math.max(0, vy * simTime - 0.5 * gravity * simTime * simTime);

    const screenX = ORIGIN_X + physX * scaleX;
    const screenY = GROUND_Y - physY * scaleY;

    // Move projectile particle
    projectile.setAttribute('cx', screenX.toFixed(1));
    projectile.setAttribute('cy', screenY.toFixed(1));

    // Update path string
    pathD += ` L ${screenX.toFixed(1)} ${screenY.toFixed(1)}`;
    pathEl.setAttribute('d', pathD);

    // Dynamic tangent velocity vector
    const currentVy = vy - gravity * simTime;
    const vecLen = 28;
    const currentAngle = Math.atan2(-currentVy * scaleY, vx * scaleX);
    vectorLine.setAttribute('x1', screenX.toFixed(1));
    vectorLine.setAttribute('y1', screenY.toFixed(1));
    vectorLine.setAttribute('x2', (screenX + vecLen * Math.cos(currentAngle)).toFixed(1));
    vectorLine.setAttribute('y2', (screenY + vecLen * Math.sin(currentAngle)).toFixed(1));

    // Detect apex
    if (!apexReached && currentVy <= 0) {
      apexReached = true;
      apexX = screenX;
      apexY = screenY;
      apexGroup.setAttribute('transform', `translate(${apexX.toFixed(1)}, ${apexY.toFixed(1)})`);
      apexGroup.setAttribute('display', 'block');
    }

    if (progress < 1) {
      state.animationId = requestAnimationFrame(step);
    } else {
      // Landed
      state.animating = false;
      launchBtn.disabled = false;
      vectorLine.setAttribute('display', 'none');

      const isHit = Math.abs(data.range - targetDist) <= Math.max(2.5, data.range * 0.05);
      if (isHit) {
        badge.className = 'badge badge--success';
        badge.textContent = t('lab.statusHit');
      } else {
        badge.className = 'badge badge--secondary';
        badge.textContent = t('lab.statusLanded');
      }

      addLogEntry({
        velocity,
        angle,
        gravity,
        range: data.range,
        maxHeight: data.maxHeight,
        flightTime: data.flightTime,
        isHit,
      });
    }
  }

  state.animationId = requestAnimationFrame(step);
}

function addLogEntry(entry) {
  state.trials.unshift(entry);
  const logList = $('lab-log');
  const emptyEl = $('lab-log-empty');
  if (emptyEl) emptyEl.remove();

  const li = document.createElement('li');
  const badgeClass = entry.isHit ? 'badge--success' : 'badge--secondary';
  const badgeText = entry.isHit ? 'HIT' : 'LANDED';

  li.innerHTML = `
    <div>
      <strong>Run #${state.trials.length}</strong>: v₀=${esc(entry.velocity)} m/s, θ=${esc(entry.angle)}°, g=${esc(entry.gravity)} m/s²
      <br><small class="text-muted">Range: ${esc(entry.range)} m · h_max: ${esc(entry.maxHeight)} m · t: ${esc(entry.flightTime)} s</small>
    </div>
    <span class="badge ${badgeClass}">${badgeText}</span>
  `;

  logList.insertBefore(li, logList.firstChild);
}

function resetSimulation() {
  if (state.animationId) cancelAnimationFrame(state.animationId);
  state.animating = false;

  $('sim-launch-btn').disabled = false;
  $('sim-projectile').setAttribute('cx', ORIGIN_X);
  $('sim-projectile').setAttribute('cy', GROUND_Y);
  $('sim-trajectory-path').setAttribute('d', '');
  $('sim-vector-line').setAttribute('display', 'none');
  $('sim-apex-group').setAttribute('display', 'none');

  $('metric-range').textContent = '0.0 m';
  $('metric-max-height').textContent = '0.0 m';
  $('metric-flight-time').textContent = '0.0 s';

  const badge = $('sim-status-badge');
  badge.className = 'badge badge--success';
  badge.textContent = t('lab.statusReady');
}

document.addEventListener('langchange', () => {
  const badge = $('sim-status-badge');
  if (badge && !state.animating) {
    badge.textContent = t('lab.statusReady');
  }
});

initVirtualLab();

