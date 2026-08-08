import { createState } from '../../../js/core/state.js';
import { continuityFromDiameters } from '../../../js/physics/hydraulics/continuity.js';

const elements = {
  diameter1: document.querySelector('#diameter1'),
  velocity1: document.querySelector('#velocity1'),
  diameter2: document.querySelector('#diameter2'),
  d1Value: document.querySelector('#d1-value'),
  v1Value: document.querySelector('#v1-value'),
  d2Value: document.querySelector('#d2-value'),
  velocity2: document.querySelector('#velocity2'),
  flowRate: document.querySelector('#flow-rate'),
  canvas: document.querySelector('#flow-canvas'),
};

const state = createState({
  diameter1: Number(elements.diameter1.value),
  velocity1: Number(elements.velocity1.value),
  diameter2: Number(elements.diameter2.value),
});

function derivePhysics(current) {
  return continuityFromDiameters(current);
}

function bindRange(element, key) {
  element.addEventListener('input', () => {
    state.set({ [key]: Number(element.value) });
  });
}

bindRange(elements.diameter1, 'diameter1');
bindRange(elements.velocity1, 'velocity1');
bindRange(elements.diameter2, 'diameter2');

function renderUI(current, physics) {
  elements.d1Value.textContent = `${current.diameter1.toFixed(2)} m`;
  elements.v1Value.textContent = `${current.velocity1.toFixed(1)} m/s`;
  elements.d2Value.textContent = `${current.diameter2.toFixed(2)} m`;
  elements.velocity2.textContent = `${physics.velocity2.toFixed(2)} m/s`;
  elements.flowRate.textContent = `${physics.flowRate.toFixed(4)} m³/s`;
}

function setupCanvas(canvas) {
  const context = canvas.getContext('2d');

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { width: rect.width, height: rect.height };
  }

  return { context, resize };
}

const canvas = setupCanvas(elements.canvas);
let canvasSize = canvas.resize();

function drawArrow(ctx, x, y, length) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + length, y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + length, y);
  ctx.lineTo(x + length - 8, y - 5);
  ctx.lineTo(x + length - 8, y + 5);
  ctx.closePath();
  ctx.fill();
}

function renderFlow(current, physics) {
  const { context: ctx } = canvas;
  const { width, height } = canvasSize;
  ctx.clearRect(0, 0, width, height);

  const centerY = height / 2;
  const leftX = width * 0.08;
  const neckStart = width * 0.48;
  const rightX = width * 0.92;
  const maxDiameter = 0.30;
  const maxPipeHeight = Math.min(height * 0.58, 180);
  const h1 = maxPipeHeight * current.diameter1 / maxDiameter;
  const h2 = maxPipeHeight * current.diameter2 / maxDiameter;

  ctx.fillStyle = 'rgba(34, 211, 238, .08)';
  ctx.strokeStyle = 'rgba(94, 234, 212, .75)';
  ctx.lineWidth = 2;

  const top1 = centerY - h1 / 2;
  const bottom1 = centerY + h1 / 2;
  const top2 = centerY - h2 / 2;
  const bottom2 = centerY + h2 / 2;

  ctx.beginPath();
  ctx.moveTo(leftX, top1);
  ctx.lineTo(neckStart, top1);
  ctx.lineTo(neckStart + width * .10, top2);
  ctx.lineTo(rightX, top2);
  ctx.lineTo(rightX, bottom2);
  ctx.lineTo(neckStart + width * .10, bottom2);
  ctx.lineTo(neckStart, bottom1);
  ctx.lineTo(leftX, bottom1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#34d399';
  ctx.fillStyle = '#34d399';
  ctx.lineWidth = 2.4;

  const leftArrow = Math.min(width * .18, 38 + current.velocity1 * 15);
  const rightArrow = Math.min(width * .23, 38 + physics.velocity2 * 15);
  drawArrow(ctx, leftX + width * .08, centerY, leftArrow);
  drawArrow(ctx, neckStart + width * .18, centerY, rightArrow);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 14px system-ui, sans-serif';
  ctx.fillText(`v₁ = ${current.velocity1.toFixed(1)} m/s`, leftX, Math.max(24, top1 - 18));
  ctx.fillText(`v₂ = ${physics.velocity2.toFixed(2)} m/s`, neckStart + width * .11, Math.max(24, top2 - 18));
}

function render(current) {
  const physics = derivePhysics(current);
  renderUI(current, physics);
  renderFlow(current, physics);
}

state.subscribe(render, { immediate: true });

const resizeObserver = new ResizeObserver(() => {
  canvasSize = canvas.resize();
  render(state.get());
});
resizeObserver.observe(elements.canvas);
