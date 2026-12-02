"use client";
import { create } from "zustand";
import { z } from "zod";
import { labs } from "../content/catalog";
import { lessons } from "../content/lessons";
import {
  checkpointSchema,
  exerciseIds,
  type Checkpoint,
  type ExerciseId,
} from "./course";
import { missions } from "../content/missions";

const timestamp = z.string().datetime();
const lessonsIds = new Set(lessons.map((item) => item.id));
const labIds = new Set<string>(labs.map((item) => item.id));
const missionIds = new Set(missions.map((item) => item.id));
const progressSchema = z.object({
  version: z.literal(2),
  lessons: z.record(
    z.string().refine((id) => lessonsIds.has(id)),
    z
      .object({
        started: timestamp,
        practiced: timestamp.optional(),
        completed: timestamp.optional(),
        transferred: timestamp.optional(),
        attempts: z.number().int().nonnegative(),
        checkpoint: checkpointSchema.optional(),
        mistakes: z
          .array(z.enum(exerciseIds))
          .max(exerciseIds.length)
          .optional(),
      })
      .refine(
        (item) =>
          (!item.completed || !!item.practiced) &&
          (!item.transferred || !!item.completed),
      ),
  ),
  labs: z.record(
    z.string().refine((id) => labIds.has(id)),
    timestamp,
  ),
  missions: z.record(
    z.string().refine((id) => missionIds.has(id)),
    z.object({
      date: timestamp,
      score: z.number().min(0).max(100),
      transfer: z.boolean(),
    }),
  ),
});
export type Progress = z.infer<typeof progressSchema>;
const empty = (): Progress => ({
  version: 2,
  lessons: {},
  labs: {},
  missions: {},
});
const key = "method-progress";
export function parseProgress(value: unknown): Progress {
  if (
    typeof value === "object" &&
    value !== null &&
    "version" in value &&
    (value.version === 0 || value.version === 1)
  ) {
    return progressSchema.parse({
      lessons: {},
      labs: {},
      missions: {},
      ...value,
      version: 2,
    });
  }
  return progressSchema.parse(value);
}
type Action = "started" | "practiced" | "passed" | "retry" | "transferred";
type Store = {
  data: Progress;
  ready: boolean;
  storageError: boolean;
  load: () => void;
  replace: (data: Progress) => void;
  reset: () => void;
  lesson: (id: string, action: Action) => void;
  lab: (id: string) => void;
  checkpoint: (
    id: string,
    next: Checkpoint,
    answer?: { exercise: ExerciseId; correct: boolean },
  ) => void;
  reviewMistake: (id: string, exercise: ExerciseId) => void;
  mission: (id: string, score: number, transfer: boolean) => void;
};
export const useProgress = create<Store>((set, get) => ({
  data: empty(),
  ready: false,
  storageError: false,
  load: () => {
    if (get().ready) return;
    try {
      const raw = localStorage.getItem(key);
      set({
        data: raw ? parseProgress(JSON.parse(raw)) : empty(),
        ready: true,
      });
    } catch {
      set({ ready: true, storageError: true });
    }
  },
  replace: (data) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      set({ data, storageError: false });
    } catch {
      set({ data, storageError: true });
    }
  },
  reset: () => get().replace(empty()),
  lesson: (id, action) => {
    get().load();
    const { data, replace } = get();
    const saved = data.lessons[id];
    if (action === "started" && saved) return;
    const date = new Date().toISOString();
    const entry = {
      ...saved,
      started: saved?.started ?? date,
      attempts: saved?.attempts ?? 0,
    };
    if (action === "practiced") entry.practiced ??= date;
    if (action === "transferred" && entry.completed) entry.transferred ??= date;
    if (action === "passed" || action === "retry") {
      entry.attempts++;
      if (action === "passed" && entry.practiced) entry.completed ??= date;
    }
    replace({ ...data, lessons: { ...data.lessons, [id]: entry } });
  },
  checkpoint: (id, next, answer) => {
    get().load();
    const { data, replace } = get();
    const now = new Date().toISOString();
    const entry = {
      ...(data.lessons[id] ?? { started: now, attempts: 0 }),
      checkpoint: next,
    };
    if (answer) {
      if (answer.exercise === "check") entry.attempts++;
      if (!answer.correct)
        entry.mistakes = [
          ...new Set([...(entry.mistakes ?? []), answer.exercise]),
        ];
    }
    if (!next.queue.length) {
      entry.practiced ??= now;
      entry.completed ??= now;
      entry.transferred ??= now;
    }
    replace({ ...data, lessons: { ...data.lessons, [id]: entry } });
  },
  reviewMistake: (id, exercise) => {
    const { data, replace } = get();
    const entry = data.lessons[id];
    if (!entry?.mistakes?.includes(exercise)) return;
    replace({
      ...data,
      lessons: {
        ...data.lessons,
        [id]: {
          ...entry,
          mistakes: entry.mistakes.filter((item) => item !== exercise),
        },
      },
    });
  },
  lab: (id) => {
    get().load();
    const { data, replace } = get();
    if (data.labs[id]) return;
    replace({
      ...data,
      labs: { ...data.labs, [id]: new Date().toISOString() },
    });
  },
  mission: (id, score, transfer) => {
    get().load();
    const { data, replace } = get();
    const previous = data.missions[id];
    if (
      previous &&
      ((previous.transfer && !transfer) ||
        (previous.transfer === transfer && previous.score >= score))
    )
      return;
    replace({
      ...data,
      missions: {
        ...data.missions,
        [id]: { date: new Date().toISOString(), score, transfer },
      },
    });
  },
}));
export function lessonUrl(lesson: (typeof lessons)[number]) {
  return "/learn/" + lesson.module + "/" + lesson.id + "/";
}
