"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Lock,
} from "lucide-react";
import { labs, question } from "../content/catalog";
import type { Mission } from "../content/missions";
import { useProgress } from "../lib/progress";
import { Assessment } from "./assessment";
import { Pip } from "./identity";
import { LabArtwork, MissionArtwork } from "./lab-artwork";
import { EvidenceLibrary, Simulation } from "./simulations";

export function Breadcrumb({ items }: { items: [string, string?][] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {items.map(([label, href]) => (
        <span key={label}>
          <ChevronRight size={13} />
          {href ? (
            <Link href={href}>{label}</Link>
          ) : (
            <span aria-current="page">{label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
export function PageIntro({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="page-intro">
      <h1>{title}</h1>
      {description && <p>{description}</p>}
      {children}
    </header>
  );
}

function Outline({
  label,
  children,
}: {
  label: React.ReactNode;
  children: React.ReactNode;
}) {
  const panel = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (panel.current && window.matchMedia("(max-width: 650px)").matches)
      panel.current.open = false;
  }, []);
  return (
    <details ref={panel} open>
      <summary>{label}</summary>
      {children}
    </details>
  );
}

export function LabWorkspace({ lab }: { lab: (typeof labs)[number] }) {
  const [ran, setRan] = useState(false);
  const completed = useProgress((state) => state.data.labs[lab.id]);
  const save = useProgress((state) => state.lab);
  const assessment = question(
    lab.prediction,
    lab.choices,
    lab.answer,
    lab.choices.map(() => lab.explanation),
  );
  return (
    <div className="container page lab-page">
      <Breadcrumb items={[["Labs", "/labs/"], [lab.title]]} />
      <div className="lab-intro">
        <PageIntro title={lab.title} description={lab.question} />
        <LabArtwork id={lab.id} />
      </div>
      <Simulation id={lab.id} onRun={() => setRan(true)} />
      <div className="lab-follow">
        <section className="lesson-section">
          <h2>Interpret the result</h2>
          {!ran && !completed && (
            <p className="hint">
              <Lock size={14} /> Run the experiment to unlock the
              interpretation.
            </p>
          )}
          <Assessment
            question={assessment}
            disabled={!ran && !completed}
            onResult={(correct) => {
              if (correct) save(lab.id);
            }}
          />
          {completed && (
            <p className="success-line">
              <CheckCircle2 size={17} /> Lab completed
            </p>
          )}
        </section>
        <aside className="example">
          <div className="lab-guide">
            <Pip mood={completed ? "ready" : "curious"} />
            <h2>How the model works</h2>
          </div>
          <p>{lab.model}</p>
          <Link className="text-link" href="/labs/">
            More experiments
          </Link>
        </aside>
      </div>
    </div>
  );
}

export function MissionWorkspace({ mission }: { mission: Mission }) {
  const [answers, setAnswers] = useState<
    { correct: boolean; choices: number[] }[]
  >([]);
  const [position, setPosition] = useState(0);
  const [run, setRun] = useState(false);
  const [draft, setDraft] = useState("");
  const [review, setReview] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const pendingFocus = useRef(false);
  const save = useProgress((store) => store.mission);
  const step = mission.steps[position];
  const transfer = position === mission.steps.length - 1;
  const recorded = answers[position] !== undefined;
  const score = Math.round(
    (answers.filter((answer) => answer.correct).length / mission.steps.length) *
      100,
  );
  useEffect(() => {
    if (pendingFocus.current) {
      heading.current?.focus();
      pendingFocus.current = false;
    }
  }, [position, review]);
  function advance() {
    pendingFocus.current = true;
    if (transfer) {
      save(mission.id, score, answers.at(-1)?.correct === true);
      setReview(true);
    } else {
      setPosition(position + 1);
      setRun(false);
    }
  }
  return (
    <div className="container workspace-page">
      <Breadcrumb items={[["Missions", "/missions/"], [mission.title]]} />
      <PageIntro title={mission.title} description={mission.description}>
        <div className="lesson-meta">
          <span>Fictional case study</span>
          <span>
            <Clock size={15} /> {mission.duration} min
          </span>
        </div>
      </PageIntro>
      <div className="work-layout mission-layout">
        <aside className="workspace-aside">
          <Outline
            label={
              "Case file · " +
              (review
                ? "Review"
                : "Step " + (position + 1) + " of " + mission.steps.length)
            }
          >
            <ol>
              {mission.steps.map((item, index) => (
                <li
                  className={
                    index === position && !review ? "current-step" : ""
                  }
                  key={item.title}
                >
                  {index < position || review ? (
                    <CheckCircle2 size={15} />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                  {item.title}
                </li>
              ))}
            </ol>
            <progress
              value={answers.length}
              max={mission.steps.length}
              aria-label="Mission steps complete"
            />
          </Outline>
        </aside>
        <article className="lesson-content mission-content">
          {review ? (
            <>
              <h2 ref={heading} tabIndex={-1}>
                Case review
              </h2>
              <div className="result">
                <strong>
                  {score}% · {answers.filter((answer) => answer.correct).length}{" "}
                  of {mission.steps.length} decisions supported
                </strong>
                <p>
                  {answers.at(-1)?.correct
                    ? "Independent transfer passed."
                    : "Independent transfer needs another attempt."}{" "}
                  {score === 100
                    ? "Your decisions hold up across the case."
                    : "Review the specific decisions below before starting a new run."}
                </p>
              </div>
              {mission.steps.map((item, index) => (
                <details
                  className="review-item"
                  open={!answers[index].correct}
                  key={item.title}
                >
                  <summary>
                    {item.title} ·{" "}
                    {answers[index].correct ? "Supported" : "Needs revision"}
                  </summary>
                  <p>
                    Your response:{" "}
                    {answers[index].choices
                      .map((choice) => item.question.choices[choice])
                      .join(" → ")}
                  </p>
                  {[
                    ...new Set([
                      ...item.question.correct,
                      ...answers[index].choices,
                    ]),
                  ].map((choice) => (
                    <p key={choice}>
                      <strong>{item.question.choices[choice]}</strong>{" "}
                      {item.question.feedback[choice]}
                    </p>
                  ))}
                </details>
              ))}
              <div className="example">
                <div className="lab-guide">
                  <Pip mood={answers.at(-1)?.correct ? "ready" : "curious"} />
                  <h3>Transfer rubric</h3>
                </div>
                <p>{mission.rubric}</p>
                <p>Your draft (self-assessed): {draft}</p>
              </div>
              <div className="actions">
                <button
                  className="button"
                  onClick={() => {
                    pendingFocus.current = true;
                    setAnswers([]);
                    setPosition(0);
                    setRun(false);
                    setDraft("");
                    setReview(false);
                  }}
                >
                  Retry mission
                </button>
                <Link className="button button-dark" href="/progress/">
                  View progress <ArrowRight size={16} />
                </Link>
              </div>
            </>
          ) : (
            <>
              <h2 ref={heading} tabIndex={-1}>
                {step.title}
              </h2>
              <div className="case-brief">
                <p>{step.brief}</p>
                {!step.lab && !step.compare && !step.evidence && (
                  <MissionArtwork
                    index={
                      mission.id === "unreliable-research-assistant"
                        ? 0
                        : mission.id === "biased-model"
                          ? 1
                          : 2
                    }
                  />
                )}
              </div>
              {step.lab && (
                <Simulation
                  id={step.lab}
                  requireComparison={step.requireComparison}
                  key={"experiment-" + position}
                  onRun={() => setRun(true)}
                />
              )}
              {step.compare && (
                <div className="drafts">
                  <div className="example">
                    <strong>Draft A</strong>
                    <p>
                      Shade caused a 20% fall in power consumption and improved
                      attendance.
                    </p>
                  </div>
                  <div className="example">
                    <strong>Draft B</strong>
                    <p>
                      In one trial, the shaded bench measured 27 °C and the
                      unshaded bench measured 31 °C (source A). Power use was
                      outside the trial (source C).
                    </p>
                  </div>
                </div>
              )}
              {transfer && (
                <label className="field transfer-field">
                  Your independent reasoning
                  <textarea
                    rows={4}
                    maxLength={1600}
                    value={draft}
                    disabled={recorded}
                    onChange={(event) => setDraft(event.target.value)}
                  />
                  <span>
                    Write your reasoning before selecting a verdict. Compare it
                    with the rubric after submission.
                  </span>
                </label>
              )}
              {step.lab && !run && (
                <p className="hint">
                  <Lock size={14} />
                  {step.requireComparison
                    ? "Save a baseline and run with a different group share at the same noise level."
                    : "Run the experiment before recording a decision."}
                </p>
              )}
              <div
                className={step.evidence ? "case-evidence-layout" : undefined}
              >
                {step.evidence && (
                  <EvidenceLibrary key={"evidence-" + position} />
                )}
                <Assessment
                  key={"decision-" + position}
                  question={step.question}
                  review={false}
                  disabled={
                    (!!step.lab && !run) ||
                    (transfer && draft.trim().length < 8)
                  }
                  onResult={(correct, choices) =>
                    setAnswers([...answers, { correct, choices }])
                  }
                />
              </div>
              {recorded && (
                <div className="decision-next">
                  <p>
                    {answers[position].correct
                      ? "This decision is supported."
                      : "This decision needs review. The case review will show the reasoning."}
                  </p>
                  <button className="button button-accent" onClick={advance}>
                    {transfer ? "Review case" : "Next step"}{" "}
                    <ArrowRight size={17} />
                  </button>
                </div>
              )}
            </>
          )}
        </article>
      </div>
    </div>
  );
}
