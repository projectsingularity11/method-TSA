import { expect, it } from "vitest";
import {
  advanceLesson,
  beginLesson,
  checkpointSchema,
  exerciseIds,
} from "../../src/lib/course";
import { reinforcement } from "../../src/content/reinforcement";
import { lessons } from "../../src/content/lessons";

it("rotates missed exercises and counts retries separately from first-try accuracy", () => {
  const start = beginLesson(false);
  const missed = advanceLesson(start, false);
  expect(missed.queue).toEqual(["reinforce", "check", "transfer", "activity"]);
  expect(missed.firstCorrect).toBe(0);
  const completed = missed.queue.reduce(
    (state) => advanceLesson(state, true),
    missed,
  );
  expect(completed.queue).toEqual([]);
  expect(completed).toMatchObject({ attempts: 5, firstCorrect: 3, best: 4 });
  expect(checkpointSchema.safeParse(completed).success).toBe(true);
  expect(
    checkpointSchema.safeParse({ ...start, queue: ["activity", "activity"] })
      .success,
  ).toBe(false);
});

it("supplies reinforcement for every lesson and guards the experiment stage", () => {
  expect(Object.keys(reinforcement).sort()).toEqual(
    lessons.map((item) => item.id).sort(),
  );
  const state = beginLesson(true);
  expect(state.queue).toEqual(exerciseIds);
  expect(advanceLesson(state, true)).toBe(state);
});
