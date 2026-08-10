import { createState } from '../../../js/core/state.js';
import { createResponsiveCanvas } from '../../../js/core/canvas.js';
import { bindSlider } from '../../../js/components/slider.js';
import { continuityFromDiameters } from '../../../js/physics/hydraulics/continuity.js';
import { continuityExperienceConfig } from './config.js';

const elements = {
  diameter1: document.querySelector('#diameter1'),
  velocity1: document.querySelector('#velocity1'),
  diameter2: document.querySelector('#diameter2'),
  diameter1Label: document.querySelector('#diameter1-label'),
  velocity1Label: document.querySelector('#velocity1-label'),
  diameter2Label: document.querySelector('#diameter2-label'),
  d1Value: document.querySelector('#d1-value'),
  v1Value: document.querySelector('#v1-value'),
  d2Value: document.querySelector('#d2-value'),
  velocity2: document.querySelector('#velocity2'),
  flowRate: document.querySelector('#flow-rate'),
  canvas: document.querySelector('#flow-canvas'),
};

const controls = {
  diameter1: { input: elements.diameter1, label: elements.diameter1Label, output: elements.d1Value, decimals: 2 },
  velocity1: { input: elements.velocity1, label: elements.velocity1Label, output: elements.v1Value, decimals: 1 },
  diameter2: { input: elements.diameter2, label: elements.diameter2Label, output: elements.d2Value, decimals: 2 },
};

for (const [key, control] of Object.entries(controls)) {
  const variable = continuityExperienceConfig.variables[key];
  control.label.textContent = variable.label;
  control.input.min = String(variable.min);
  control.input.max = String(variable.max);
  control.input.step = String(variable.step);
  control.input.value = String(variable.initial);
}

const state = createState({
  diameter1: continuityExperienceConfig.variables.diameter1.initial,
  velocity1: continuityExperienceConfig.variables.velocity1.initial,
  diameter2: continuityExperienceConfig.variables.diameter2.initial,
});

function derivePhysics(current) {
  return continuityFromDiameters(current);
}

for (const [key, control] of Object.entries(controls)) {
  const variable = continuityExperienceConfig.variables[key];
  bindSlider({
    input: control.input,
    output: control.output,
    format: (value) => `${value.toFixed(control.decimals)} ${variable.unit}`,
    onChange: (value) => state.set({ [key]: value }),
  });
}

function renderUI(physics) {
  elements.velocity2.textContent = `${physics.velocity2.toFixed(2)} m/s`;
  elements.flowRate.textContent = `${physics.flowRate.toFixed(4)} m³/s`;
}

let canvasSize;
let renderAfterResize = () => {};
const canvas = createResponsiveCanvas(elements.canvas, {
  onResize(size) {
    canvasSize = size;
    renderAfterResize();
  },
});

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
  canvas.clear();

  const centerY = height / 2;
  const leftX = width * 0.08;
  const neckStart = width * 0.48;
  const rightX = width * 0.92;
  const maxDiameter = Math.max(
    continuityExperienceConfig.variables.diameter1.max,
    continuityExperienceConfig.variables.diameter2.max,
  );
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
  renderUI(physics);
  renderFlow(current, physics);
}

state.subscribe(render, { immediate: true });
renderAfterResize = () => render(state.get());
