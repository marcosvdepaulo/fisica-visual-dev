/**
 * Incompressible steady-flow continuity relation.
 * A1 * v1 = A2 * v2 = Q
 *
 * SI input/output:
 * - area: m²
 * - velocity: m/s
 * - flowRate: m³/s
 */
function assertPositiveFinite(name, value) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be a positive finite number.`);
  }
}

export function areaFromDiameter(diameter) {
  assertPositiveFinite('diameter', diameter);
  return Math.PI * (diameter ** 2) / 4;
}

export function continuityFromAreas({ area1, velocity1, area2 }) {
  assertPositiveFinite('area1', area1);
  assertPositiveFinite('velocity1', velocity1);
  assertPositiveFinite('area2', area2);

  const flowRate = area1 * velocity1;
  const velocity2 = flowRate / area2;

  return Object.freeze({
    area1,
    velocity1,
    area2,
    velocity2,
    flowRate,
  });
}

export function continuityFromDiameters({ diameter1, velocity1, diameter2 }) {
  const area1 = areaFromDiameter(diameter1);
  const area2 = areaFromDiameter(diameter2);

  return Object.freeze({
    diameter1,
    diameter2,
    ...continuityFromAreas({ area1, velocity1, area2 }),
  });
}
