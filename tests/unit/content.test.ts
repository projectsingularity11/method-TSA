import { expect, it, vi } from "vitest";
import {
  labs,
  modules,
  sources,
  type Question,
} from "../../src/content/catalog";
import { lessons } from "../../src/content/lessons";
import { glossary } from "../../src/content/glossary";
import { missions } from "../../src/content/missions";
import { study } from "../../src/content/transfer";
import { pages } from "../../src/lib/routes";
import { parseProgress, useProgress } from "../../src/lib/progress";

function validQuestion(item: Question) {
  expect(item.correct.length).toBeGreaterThan(0);
  expect(new Set(item.correct).size).toBe(item.correct.length);
  expect(item.feedback.length).toBe(item.choices.length);
  for (const index of item.correct) expect(item.choices[index]).toBeTruthy();
}

it("maps all curriculum entities to valid static paths and references", () => {
  expect(lessons).toHaveLength(12);
  expect(labs).toHaveLength(6);
  expect(missions).toHaveLength(3);
  expect(glossary.length).toBeGreaterThanOrEqual(40);
  expect(new Set(pages.map((item) => item.slug.join("/"))).size).toBe(
    pages.length,
  );
  expect(new Set(lessons.map((item) => item.id)).size).toBe(lessons.length);
  for (const pathway of modules)
    expect(lessons.filter((item) => item.module === pathway.id)).toHaveLength(
      4,
    );
  for (const entry of lessons) {
    expect(sources[entry.source].url).toMatch(/^https:\/\//);
    expect(!entry.lab || labs.some((item) => item.id === entry.lab)).toBe(true);
    expect(entry.sections).toHaveLength(3);
    expect(study[entry.id].investigation.length).toBeGreaterThan(100);
    [entry.activity, entry.check, study[entry.id].transfer].forEach(
      validQuestion,
    );
  }
  for (const mission of missions)
    for (const step of mission.steps) validQuestion(step.question);
  for (const term of glossary) expect(lessons).toContain(term.lesson);
});

it("validates progress order, rejects unknown IDs, and migrates older documents", () => {
  const date = "2026-12-02T00:00:00.000Z";
  expect(parseProgress({ version: 0 })).toEqual({
    version: 2,
    lessons: {},
    labs: {},
    missions: {},
  });
  expect(
    parseProgress({
      version: 1,
      lessons: { "what-is-ai": { started: date, attempts: 0 } },
    }).version,
  ).toBe(2);
  expect(() => parseProgress({ version: 17 })).toThrow();
  expect(() =>
    parseProgress({
      version: 2,
      lessons: {},
      labs: { invalid: date },
      missions: {},
    }),
  ).toThrow();
  expect(() =>
    parseProgress({
      version: 2,
      lessons: {
        "what-is-ai": { started: date, transferred: date, attempts: 0 },
      },
      labs: {},
      missions: {},
    }),
  ).toThrow();
});

it("preserves earned progress and clears records on reset", () => {
  const storage = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  try {
    const store = useProgress.getState();
    store.reset();
    store.lesson("what-is-ai", "passed");
    expect(
      useProgress.getState().data.lessons["what-is-ai"].completed,
    ).toBeUndefined();
    store.lesson("what-is-ai", "practiced");
    store.lesson("what-is-ai", "passed");
    store.lesson("what-is-ai", "retry");
    store.lesson("what-is-ai", "transferred");
    store.mission("biased-model", 100, true);
    store.mission("biased-model", 10, false);
    expect(useProgress.getState().data.lessons["what-is-ai"]).toMatchObject({
      attempts: 3,
      transferred: expect.any(String),
      completed: expect.any(String),
    });
    expect(useProgress.getState().data.missions["biased-model"].score).toBe(
      100,
    );
    expect(parseProgress(JSON.parse(storage.get("method-progress")!))).toEqual(
      useProgress.getState().data,
    );
    store.reset();
    expect(useProgress.getState().data.lessons).toEqual({});
  } finally {
    vi.unstubAllGlobals();
  }
});
