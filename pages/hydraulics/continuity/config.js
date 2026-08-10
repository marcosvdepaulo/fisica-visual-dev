export const continuityExperienceConfig = Object.freeze({
  id: "hydraulics-continuity",
  title: "Equação da Continuidade",
  eyebrow: "Hidráulica · Fundação técnica",
  description:
    "Experiência mínima para validar interface, estado, modelo físico e renderização.",
  variables: {
    diameter1: { label: "Diâmetro 1", unit: "m", min: 0.08, max: 0.3, step: 0.01, initial: 0.2 },
    velocity1: { label: "Velocidade 1", unit: "m/s", min: 0.2, max: 5, step: 0.1, initial: 1 },
    diameter2: { label: "Diâmetro 2", unit: "m", min: 0.05, max: 0.3, step: 0.01, initial: 0.1 }
  }
});
