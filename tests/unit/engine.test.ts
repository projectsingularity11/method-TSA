import { describe, expect, it } from "vitest";
import {
  classify,
  dataset,
  draw,
  evaluate,
  random,
  retrieve,
  scoreAnswer,
  softmax,
  tokenize,
} from "../../src/lib/engine";

describe("prediction engine", () => {
  it("normalizes extreme logits without overflow", () => {
    const result = softmax([10000, 9998, 9997], 1);
    expect(result.every(Number.isFinite)).toBe(true);
    expect(result.reduce((total, p) => total + p, 0)).toBeCloseTo(1);
    expect(softmax([3, 1, 0], 0)[0]).toBeCloseTo(1);
    expect(softmax([3, 1, 0], 3)[0]).toBeLessThan(softmax([3, 1, 0], 1)[0]);
    expect(softmax([2, 2], 0.05)).toEqual([0.5, 0.5]);
  });
  it("uses deterministic random draws", () => {
    const simulate = (seed: number) => {
      const next = random(seed);
      return Array.from({ length: 25 }, () => draw([0.5, 0.3, 0.2], next()));
    };
    expect(simulate(42)).toEqual(simulate(42));
    expect(simulate(42)).not.toEqual(simulate(43));
    expect(draw([0.5, 0.5], 0.5)).toBe(1);
  });
  it("preserves punctuation, whitespace, and Unicode", () => {
    expect(tokenize("cafe\u0301  42!")).toEqual([
      "cafe\u0301",
      "  ",
      "42",
      "!",
    ]);
    expect(tokenize("a\n🧪")).toEqual(["a", "\n", "🧪"]);
    expect(tokenize("")).toEqual([]);
  });
});

describe("evidence and classification engines", () => {
  it("finds relevant passages without treating overlap as truth", () => {
    expect(retrieve("CLASSROOM electricity").map((item) => item.id)).toContain(
      "C",
    );
    expect(retrieve("azimuth")).toEqual([]);
  });
  it("uses neighbors of the probe and handles undefined metrics", () => {
    const points = [
      { x: 0, y: 0, label: 0, group: 0 },
      { x: 1, y: 1, label: 1, group: 0 },
    ];
    expect(classify(points, 0.12, 0.22, 1)).toBe(0);
    expect(classify(points, 0.9, 0.8, 1)).toBe(1);
    expect(classify([], 0, 0)).toBeNull();
    expect(evaluate(points, [], 1)).toEqual({
      accuracy: null,
      precision: null,
      recall: null,
    });
  });
  it("reproduces synthetic samples and group counts", () => {
    expect(dataset(120, 0.4, 0.08, 51)).toEqual(dataset(120, 0.4, 0.08, 51));
    expect(
      dataset(120, 0.4, 0.08, 51).filter((point) => point.group === 1),
    ).toHaveLength(48);
    const heldOut = dataset(180, 0.5, 0, 287);
    expect(heldOut.filter((point) => point.group === 1)).toHaveLength(90);
  });
});

it("scores sets and orderings independently", () => {
  expect(scoreAnswer([2, 0], [0, 2])).toBe(true);
  expect(scoreAnswer([0, 0], [0, 2])).toBe(false);
  expect(scoreAnswer([2, 0], [0, 2], true)).toBe(false);
  expect(scoreAnswer([0, 2], [0, 2], true)).toBe(true);
});
