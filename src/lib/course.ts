import { z } from "zod";

export const exerciseIds = [
  "activity",
  "reinforce",
  "check",
  "transfer",
] as const;
export type ExerciseId = (typeof exerciseIds)[number];

export const checkpointSchema = z.object({
  stage: z.enum(["experiment", "questions"]),
  queue: z
    .array(z.enum(exerciseIds))
    .max(exerciseIds.length)
    .refine((items) => new Set(items).size === items.length),
  attempted: z.array(z.enum(exerciseIds)).max(exerciseIds.length),
  attempts: z.number().int().nonnegative(),
  firstCorrect: z.number().int().min(0).max(exerciseIds.length),
  streak: z.number().int().nonnegative(),
  best: z.number().int().nonnegative(),
  pending: z
    .object({
      correct: z.boolean(),
      choices: z.array(z.number().int().nonnegative()).max(12),
    })
    .optional(),
});
export type Checkpoint = z.infer<typeof checkpointSchema>;

export function beginLesson(experiment: boolean): Checkpoint {
  return {
    stage: experiment ? "experiment" : "questions",
    queue: [...exerciseIds],
    attempted: [],
    attempts: 0,
    firstCorrect: 0,
    streak: 0,
    best: 0,
  };
}

export function advanceLesson(state: Checkpoint, correct: boolean): Checkpoint {
  const [exercise, ...rest] = state.queue;
  if (state.stage !== "questions" || !exercise) return state;
  const first = !state.attempted.includes(exercise);
  const streak = correct ? state.streak + 1 : 0;
  return {
    ...state,
    pending: undefined,
    queue: correct ? rest : [...rest, exercise],
    attempted: first ? [...state.attempted, exercise] : state.attempted,
    attempts: state.attempts + 1,
    firstCorrect: state.firstCorrect + Number(first && correct),
    streak,
    best: Math.max(state.best, streak),
  };
}
