import test from 'node:test';
import assert from 'node:assert/strict';
import {
  areaFromDiameter,
  continuityFromAreas,
  continuityFromDiameters,
} from '../../../js/physics/hydraulics/continuity.js';

test('areaFromDiameter uses circular section area', () => {
  const area = areaFromDiameter(0.1);
  assert.ok(Math.abs(area - Math.PI * 0.1 ** 2 / 4) < 1e-12);
});

test('equal areas preserve velocity', () => {
  const result = continuityFromAreas({ area1: 0.02, velocity1: 3, area2: 0.02 });
  assert.equal(result.velocity2, 3);
  assert.equal(result.flowRate, 0.06);
});

test('halving diameter quadruples velocity for incompressible steady flow', () => {
  const result = continuityFromDiameters({
    diameter1: 0.2,
    velocity1: 1,
    diameter2: 0.1,
  });

  assert.ok(Math.abs(result.velocity2 - 4) < 1e-12);
});

test('invalid physical inputs are rejected', () => {
  assert.throws(
    () => continuityFromDiameters({ diameter1: 0, velocity1: 1, diameter2: 0.1 }),
    RangeError,
  );
});
