// Adapted only with a TypeScript parameter type from d3-ease v3.0.1, src/cubic.js.
// Copyright 2010–2021 Mike Bostock and 2001 Robert Penner.
// BSD-3-Clause. See the notice in public/documents/licenses/d3-ease.txt.
export function cubicOut(t: number) {
  return --t * t * t + 1;
}
