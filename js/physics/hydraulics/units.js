export const SI = Object.freeze({
  gravity: 9.80665,
  waterDensity20C: 998.2,
  waterDynamicViscosity20C: 1.002e-3,
});

const LENGTH_TO_METERS = Object.freeze({
  m: 1,
  cm: 1e-2,
  mm: 1e-3,
});

const PRESSURE_TO_PASCALS = Object.freeze({
  Pa: 1,
  kPa: 1e3,
  MPa: 1e6,
  bar: 1e5,
});

function convert(value, unit, table, quantityName) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    throw new TypeError(`${quantityName}: value must be finite.`);
  }

  const factor = table[unit];
  if (factor === undefined) {
    throw new RangeError(`${quantityName}: unsupported unit "${unit}".`);
  }

  return numeric * factor;
}

export function toMeters(value, unit = 'm') {
  return convert(value, unit, LENGTH_TO_METERS, 'length');
}

export function toPascals(value, unit = 'Pa') {
  return convert(value, unit, PRESSURE_TO_PASCALS, 'pressure');
}
