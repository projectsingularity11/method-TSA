export function softmax(logits: number[], temperature: number) {
  const highest = Math.max(...logits);
  const weights = logits.map((value) =>
    Math.exp((value - highest) / Math.max(temperature, 0.001)),
  );
  const total = weights.reduce((sum, value) => sum + value, 0);
  return weights.map((value) => value / total);
}

export function random(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function draw(probabilities: number[], uniform: number) {
  let cumulative = 0;
  for (const [index, probability] of probabilities.entries()) {
    cumulative += probability;
    if (uniform < cumulative) return index;
  }
  return probabilities.length - 1;
}

export function tokenize(value: string) {
  return value.match(/\s+|\p{L}+(?:\p{M}+\p{L}*)*|\p{N}+|[^\s]/gu) ?? [];
}

export type Point = { x: number; y: number; label: number; group: number };
export function classify(training: Point[], x: number, y: number, k = 3) {
  if (!training.length) return null;
  const nearest = training
    .map((point) => ({
      label: point.label,
      distance: (point.x - x) ** 2 + (point.y - y) ** 2,
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, k);
  return nearest.reduce((sum, point) => sum + point.label, 0) * 2 >
    nearest.length
    ? 1
    : 0;
}

export function dataset(
  count: number,
  minority: number,
  noise: number,
  seed: number,
) {
  const rng = random(seed);
  return Array.from({ length: count }, (_, index): Point => {
    const group = Number(index >= count - Math.round(count * minority));
    const x = rng(),
      y = rng();
    const truth = group ? Number(y > 0.54) : Number(x > 0.5);
    return { x, y, group, label: rng() < noise ? 1 - truth : truth };
  });
}

export function evaluate(training: Point[], test: Point[], k = 3) {
  let correct = 0,
    tp = 0,
    fp = 0,
    fn = 0;
  for (const point of test) {
    const prediction = classify(training, point.x, point.y, k);
    if (prediction === point.label) correct++;
    if (prediction === 1 && point.label === 1) tp++;
    if (prediction === 1 && point.label === 0) fp++;
    if (prediction === 0 && point.label === 1) fn++;
  }
  return {
    accuracy: test.length ? correct / test.length : null,
    precision: tp + fp ? tp / (tp + fp) : null,
    recall: tp + fn ? tp / (tp + fn) : null,
  };
}

export const evidence = [
  {
    id: "A",
    title: "Harbor School shade trial",
    text: "Fictional field notes. On one clear afternoon, students recorded 31 °C on an unshaded bench and 27 °C on a shaded bench. Measurements were taken once at each bench. The study did not measure classroom temperatures.",
  },
  {
    id: "B",
    title: "Harbor School observation protocol",
    text: "Fictional protocol. Repeat shade and sun observations at the same time on several days. Compare benches with similar material and exposure. Keep classroom and courtyard readings separate.",
  },
  {
    id: "C",
    title: "Harbor School measurement log",
    text: "Fictional equipment log. A surface thermometer recorded bench temperature. Air temperature and electricity use were outside the scope of the field trial.",
  },
];

export function retrieve(query: string) {
  const words = (value: string) =>
    new Set(value.toLowerCase().match(/[a-z]{3,}/g) ?? []);
  const input = words(query);
  return evidence
    .map((source) => {
      const document = words(source.title + " " + source.text);
      const overlap = [...input].filter((word) => document.has(word)).length;
      return {
        ...source,
        score: input.size ? overlap / Math.sqrt(input.size * document.size) : 0,
      };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);
}

export function scoreAnswer(
  selected: number[],
  correct: number[],
  ordered = false,
) {
  if (selected.length !== correct.length) return false;
  return ordered
    ? selected.every((value, index) => value === correct[index])
    : new Set(selected).size === correct.length &&
        correct.every((value) => selected.includes(value));
}
