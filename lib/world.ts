export type Stop = { id: string; pos: [number, number, number]; look: [number, number, number]; ax: number; r: number; z: number };
export const STOPS: Stop[] = [
  { id: "hero", z: 0, ax: 3.2, r: 3.4, pos: [0, 0.3, 9], look: [0, 0, 0] },
  { id: "about", z: -26, ax: 3.2, r: 3.4, pos: [0, 0.2, -17], look: [0, 0, -26] },
  { id: "experience", z: -52, ax: 3.2, r: 3.6, pos: [0, 0.2, -43], look: [0, 0, -52] },
  { id: "education", z: -78, ax: 3.2, r: 3.6, pos: [0, 0.4, -69], look: [0, 0, -78] },
  { id: "skills", z: -104, ax: 3.2, r: 3.6, pos: [0, 0.2, -95], look: [0, 0, -104] },
  { id: "proj-sales", z: -130, ax: 3.2, r: 3.2, pos: [0, 0.2, -121], look: [0, 0, -130] },
  { id: "proj-facefolio", z: -156, ax: 3.2, r: 3.2, pos: [0, 0.2, -147], look: [0, 0, -156] },
  { id: "proj-turf", z: -182, ax: 3.2, r: 3.2, pos: [0, 0.2, -173], look: [0, 0, -182] },
  { id: "research", z: -208, ax: 3.2, r: 3.6, pos: [0, 0.2, -199], look: [0, 0, -208] },
  { id: "posts", z: -234, ax: 3.2, r: 3.4, pos: [0, 0.2, -225], look: [0, 0, -234] },
  { id: "contact", z: -260, ax: 3.2, r: 3.4, pos: [0, 0.2, -251], look: [0, 0, -260] },
];
export const world = { s: 0, target: 0, velocity: 0, pointer: { x: 0, y: 0 }, hover: false, mobile: false, reduced: false, quality: 1, layer: -1 };
