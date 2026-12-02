"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Lock, RotateCcw, X } from "lucide-react";
import { useRef, useState } from "react";
import { glossary } from "../content/glossary";
import { lessons } from "../content/lessons";
import { modules, sources, type Lesson } from "../content/catalog";
import { study } from "../content/transfer";
import { reinforcement } from "../content/reinforcement";
import {
  advanceLesson,
  beginLesson,
  exerciseIds,
  type ExerciseId,
} from "../lib/course";
import { lessonUrl, useProgress, type Progress } from "../lib/progress";
import { Assessment } from "./assessment";
import { Pip } from "./identity";
import { PromptComparison, RedactionExercise } from "./prompt-comparison";
import { Simulation } from "./simulations";

const titles: Record<ExerciseId, string> = {
  activity: "Apply the idea",
  reinforce: "Build recall",
  check: "Knowledge check",
  transfer: "Try a new case",
};

function getQuestion(lesson: Lesson, id: ExerciseId) {
  const questions = {
    activity: lesson.activity,
    reinforce: reinforcement[lesson.id],
    check: lesson.check,
    transfer: study[lesson.id].transfer,
  };
  return questions[id];
}

function prerequisite(lesson: Lesson, records: Progress["lessons"]) {
  if (records[lesson.id]?.started) return;
  const before =
    lessons[lessons.findIndex((item) => item.id === lesson.id) - 1];
  if (before?.module === lesson.module && !records[before.id]?.completed)
    return before;
}

export function CourseOverview() {
  const records = useProgress((state) => state.data.lessons);
  const next =
    lessons.find((item) => records[item.id]?.checkpoint?.queue.length) ??
    lessons.find((item) => !records[item.id]?.transferred);
  const count = Object.values(records).reduce(
    (sum, item) => sum + (item.mistakes?.length ?? 0),
    0,
  );
  return (
    <div className="course-overview">
      <div>
        {next ? (
          <Link className="button button-accent" href={lessonUrl(next)}>
            {records[next.id]?.checkpoint?.queue.length
              ? "Resume lesson"
              : "Start next lesson"}{" "}
            <ArrowRight size={17} />
          </Link>
        ) : (
          <span>
            <CheckCircle2 size={17} /> Course complete
          </span>
        )}
        {next && <p>{next.title}</p>}
      </div>
      <Link className="button" href="/learn/review/">
        <RotateCcw size={16} /> Review mistakes{count > 0 ? " · " + count : ""}
      </Link>
    </div>
  );
}

export function LessonSession({ lesson }: { lesson: Lesson }) {
  const records = useProgress((state) => state.data.lessons);
  const record = records[lesson.id];
  const previous = prerequisite(lesson, records);
  const save = useProgress((state) => state.checkpoint);
  const [ran, setRan] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const checkpoint = record?.checkpoint;
  const pathway = modules.find((item) => item.id === lesson.module)!;
  const exercise = checkpoint?.queue[0];
  const next = lessons[lessons.findIndex((item) => item.id === lesson.id) + 1];
  const hasExperiment =
    !!lesson.lab ||
    lesson.id === "useful-instructions" ||
    lesson.id === "privacy-safety";
  const done = checkpoint !== undefined && !exercise;
  const completed = checkpoint
    ? exerciseIds.length - checkpoint.queue.length
    : 0;

  function focus() {
    requestAnimationFrame(() => heading.current?.focus());
  }
  function start() {
    setRan(false);
    save(lesson.id, beginLesson(hasExperiment));
    focus();
  }

  return (
    <div className="container course-player">
      <header className="course-player-header">
        <Link
          className="icon-button"
          href={"/learn/" + pathway.id + "/"}
          aria-label="Back to learning pathway"
        >
          <X size={19} />
        </Link>
        <div>
          <h1>{lesson.title}</h1>
          <label className="course-progress">
            <progress
              aria-label="Exercises completed"
              max={exerciseIds.length}
              value={completed}
            />
            <span>
              {completed}/{exerciseIds.length}
            </span>
          </label>
        </div>
      </header>
      {!checkpoint && (
        <section className="course-screen">
          <Pip mood="ready" />
          <h2 ref={heading} tabIndex={-1}>
            Before you start
          </h2>
          <p>{lesson.objective}</p>
          <div className="course-example">
            <strong>Worked example</strong>
            <p>{lesson.example}</p>
          </div>
          {previous ? (
            <div className="course-lock">
              <Lock size={17} />
              <p>
                Complete{" "}
                <Link href={lessonUrl(previous)}>{previous.title}</Link> to
                unlock this lesson.
              </p>
            </div>
          ) : (
            <button
              className="button button-accent course-continue"
              onClick={start}
            >
              Start lesson <ArrowRight size={17} />
            </button>
          )}
        </section>
      )}
      {checkpoint?.stage === "experiment" && (
        <section className="course-screen course-experiment">
          <h2 ref={heading} tabIndex={-1}>
            Try it yourself
          </h2>
          <p>{study[lesson.id].investigation}</p>
          {lesson.lab && (
            <Simulation id={lesson.lab} onRun={() => setRan(true)} />
          )}
          {lesson.id === "useful-instructions" && <PromptComparison />}
          {lesson.id === "privacy-safety" && <RedactionExercise />}
          {lesson.lab && !ran && (
            <p className="hint">Use the experiment controls to continue.</p>
          )}
          <button
            className="button button-accent course-continue"
            disabled={!!lesson.lab && !ran}
            onClick={() => {
              save(lesson.id, { ...checkpoint, stage: "questions" });
              focus();
            }}
          >
            Continue to exercises
          </button>
        </section>
      )}
      {checkpoint?.stage === "questions" && exercise && (
        <section
          className="course-screen course-question"
          key={checkpoint.attempts}
        >
          <div className="course-question-heading">
            <Pip
              mood={checkpoint.pending?.correct ? "ready" : "curious"}
              speaking={!!checkpoint.pending?.correct}
            />
            <h2 ref={heading} tabIndex={-1}>
              {checkpoint.attempted.includes(exercise)
                ? "Try that again"
                : titles[exercise]}
            </h2>
          </div>
          {checkpoint.streak >= 2 && (
            <p className="course-streak">
              {checkpoint.streak} correct in a row
            </p>
          )}
          <Assessment
            question={getQuestion(lesson, exercise)}
            previousAnswer={checkpoint.pending}
            onResult={(correct, choices) =>
              save(
                lesson.id,
                { ...checkpoint, pending: { correct, choices } },
                { exercise, correct },
              )
            }
            continueWith={(correct) => {
              save(lesson.id, advanceLesson(checkpoint, correct));
              focus();
            }}
          />
        </section>
      )}
      {done && (
        <section className="course-screen course-complete">
          <Pip mood="ready" />
          <h2 ref={heading} tabIndex={-1}>
            Lesson complete
          </h2>
          <p>Concept mastered</p>
          <dl>
            <div>
              <dt>First try</dt>
              <dd>
                {Math.round(
                  (100 * checkpoint.firstCorrect) / exerciseIds.length,
                )}
                %
              </dd>
            </div>
            <div>
              <dt>Best run</dt>
              <dd>{checkpoint.best} correct</dd>
            </div>
          </dl>
          <p>{lesson.takeaway}</p>
          <div className="actions">
            <Link
              className="button button-accent"
              href={next ? lessonUrl(next) : "/learn/"}
            >
              {next ? "Next lesson" : "Back to Learn"} <ArrowRight size={17} />
            </Link>
            <button className="button" onClick={start}>
              Replay lesson
            </button>
            {(record?.mistakes?.length ?? 0) > 0 && (
              <Link className="button" href="/learn/review/">
                Review mistakes
              </Link>
            )}
          </div>
        </section>
      )}
      {(!checkpoint || done) && (
        <div className="course-screen">
          {" "}
          <details className="course-notes">
            <summary>Read the concept notes</summary>
            {lesson.sections.map(([title, text]) => (
              <section key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </section>
            ))}
            <p>
              <b>Takeaway:</b> {lesson.takeaway}
            </p>
            <p>
              <a href={sources[lesson.source].url}>
                {sources[lesson.source].title}
              </a>{" "}
              · {sources[lesson.source].organization}
            </p>
            <div className="tags">
              {glossary
                .filter((item) => item.lesson.id === lesson.id)
                .slice(0, 4)
                .map(({ term }) => (
                  <Link
                    key={term}
                    href={
                      "/glossary/#" +
                      encodeURIComponent(
                        term.toLowerCase().replaceAll(" ", "-"),
                      )
                    }
                  >
                    {term}
                  </Link>
                ))}
            </div>
          </details>
        </div>
      )}
    </div>
  );
}

export function MistakeReview() {
  const records = useProgress((state) => state.data.lessons);
  const clear = useProgress((state) => state.reviewMistake);
  const [round, setRound] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const mistakes = lessons.flatMap((lesson) =>
    (records[lesson.id]?.mistakes ?? []).map((exercise) => ({
      lesson,
      exercise,
    })),
  );
  const current = mistakes.length
    ? mistakes[round % mistakes.length]
    : undefined;
  return (
    <div className="container course-player">
      <header className="course-player-header">
        <Link className="icon-button" href="/learn/" aria-label="Back to Learn">
          <X size={19} />
        </Link>
        <div>
          <h1>Review mistakes</h1>
          <p>
            {mistakes.length} {mistakes.length === 1 ? "exercise" : "exercises"}{" "}
            remaining
          </p>
        </div>
      </header>
      <section
        className="course-screen course-question"
        key={round + ":" + current?.lesson.id + ":" + current?.exercise}
      >
        {current ? (
          <>
            <div className="course-question-heading">
              <Pip />
              <h2 ref={heading} tabIndex={-1}>
                {current.lesson.title}
              </h2>
            </div>
            <Assessment
              question={getQuestion(current.lesson, current.exercise)}
              continueWith={(correct) => {
                if (correct) clear(current.lesson.id, current.exercise);
                else setRound(round + 1);
                requestAnimationFrame(() => heading.current?.focus());
              }}
            />
          </>
        ) : (
          <>
            <Pip mood="ready" />
            <h2 ref={heading} tabIndex={-1}>
              You’re all caught up
            </h2>
            <p>Exercises you miss during lessons appear here.</p>
            <Link className="button button-accent" href="/learn/">
              Back to Learn
            </Link>
          </>
        )}
      </section>
    </div>
  );
}

export function LessonPath({ items }: { items: Lesson[] }) {
  const records = useProgress((state) => state.data.lessons);
  const recommended =
    items.find((item) => records[item.id]?.checkpoint?.queue.length) ??
    items.find((item) => !records[item.id]?.transferred);
  return (
    <ol className="learning-track">
      {items.map((item, index) => {
        const record = records[item.id];
        const mastered = !!record?.transferred;
        const resume = !!record?.checkpoint?.queue.length;
        const locked = prerequisite(item, records);
        const current = !locked && item.id === recommended?.id;
        return (
          <li key={item.id}>
            <Link
              href={lessonUrl(item)}
              className={current ? "track-current" : undefined}
            >
              <span className="track-marker" aria-hidden="true">
                {mastered ? (
                  <CheckCircle2 size={18} />
                ) : locked ? (
                  <Lock size={14} />
                ) : (
                  index + 1
                )}
              </span>
              <span className="track-lesson">{item.title}</span>
              <span className="track-status">
                {resume
                  ? "Resume"
                  : mastered
                    ? "Mastered"
                    : current
                      ? "Up next"
                      : record?.completed
                        ? "Completed"
                        : locked
                          ? "Locked"
                          : ""}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
