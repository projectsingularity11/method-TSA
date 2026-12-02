"use client";
import { useState } from "react";

const versions = [
  {
    name: "Open-ended",
    prompt: "Summarize the Harbor School notes about shade.",
    output:
      "Adding shade lowered school temperatures and probably saved electricity.",
    explanation:
      "The scope of “school temperatures” is too broad. The notes measured two bench surfaces and do not cover electricity.",
  },
  {
    name: "With context",
    prompt:
      "Write two sentences for the school science newsletter about the two benches in the Harbor School notes.",
    output:
      "The bench in the shade measured 27 °C and the bench in the sun measured 31 °C. This probably means classrooms were cooler.",
    explanation:
      "Naming the audience and benches improves the first sentence. The second still adds an inference outside the measurements.",
  },
  {
    name: "Source-limited",
    prompt:
      "Write two sentences for the science newsletter. Use only sources A–C. Cite the measured bench temperatures and name an outcome that was outside the trial.",
    output:
      "On one afternoon, the shaded bench measured 27 °C and the sunlit bench 31 °C (source A). Electricity use was outside the trial (source C).",
    explanation:
      "The response preserves the units, conditions, and scope. Open the sources yourself before relying on the output.",
  },
];

export function PromptComparison() {
  const [active, setActive] = useState(0);
  const item = versions[active];
  return (
    <div className="prompt comparison-wrap">
      <div className="sim-toolbar">
        <span className="data-label">PROMPT COMPARISON</span>
        <span className="hint">Authored examples</span>
      </div>
      <div className="sim-body">
        <div className="actions">
          {versions.map(({ name }, index) => (
            <button
              type="button"
              key={name}
              className="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="drafts" aria-live="polite">
          <div className="example">
            <strong>Instruction</strong>
            <p>{item.prompt}</p>
          </div>
          <div className="example">
            <strong>Example output</strong>
            <p>{item.output}</p>
          </div>
        </div>
        <p className="hint">{item.explanation}</p>
      </div>
    </div>
  );
}

const redactions = [
  { name: "Name", value: "Jordan Ellis", sensitive: true },
  { name: "Student ID", value: "Fictional ID ST-048", sensitive: true },
  {
    name: "Study constraint",
    value: "Three twenty-minute study blocks",
    sensitive: false,
  },
  {
    name: "Grade",
    value: "Fictional recent exam result of 61%",
    sensitive: true,
  },
];
export function RedactionExercise() {
  const [removed, setRemoved] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const remaining = redactions.filter((_, index) => !removed.includes(index));
  return (
    <section className="comparison-wrap" aria-label="Redact a fictional prompt">
      <div className="sim-toolbar">
        <span className="data-label">FICTIONAL PROMPT REDACTION</span>
        <button
          type="button"
          className="bare"
          onClick={() => {
            setRemoved([]);
            setChecked(false);
          }}
        >
          Reset
        </button>
      </div>
      <div className="sim-body">
        <p>
          Remove details that are unnecessary for planning a generic study
          schedule.
        </p>
        <div className="choices">
          {redactions.map((item, index) => (
            <label key={item.name}>
              <input
                type="checkbox"
                checked={removed.includes(index)}
                onChange={() => {
                  setChecked(false);
                  setRemoved(
                    removed.includes(index)
                      ? removed.filter((value) => value !== index)
                      : [...removed, index],
                  );
                }}
              />
              Remove {item.name.toLowerCase()}{" "}
              <span className="muted">({item.value})</span>
            </label>
          ))}
        </div>
        <div className="example redaction-preview">
          <strong>Prompt preview</strong>
          <p>
            Suggest a study schedule.
            {remaining.length
              ? " Details: " +
                remaining.map((item) => item.value).join(", ") +
                "."
              : ""}
          </p>
        </div>
        <button
          type="button"
          className="button"
          onClick={() => setChecked(true)}
        >
          Check redaction
        </button>
        <div aria-live="polite">
          {checked && (
            <p className="hint">
              {remaining.some((item) => item.sensitive)
                ? "The preview still includes unnecessary information. Keep only the schedule constraint."
                : remaining.length
                  ? "The task still makes sense and the irrelevant personal details are gone."
                  : "Add the useful time constraint back so the response can fit the learner’s schedule."}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
