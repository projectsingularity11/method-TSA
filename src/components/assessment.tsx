"use client";
import { useId, useState, useRef, useEffect } from "react";
import { Check, CheckCircle2, CircleAlert } from "lucide-react";
import type { Question } from "../content/catalog";
import { scoreAnswer } from "../lib/engine";

export function Assessment({
  question,
  onResult,
  disabled = false,
  lockCorrect = true,
  review = true,
  continueWith,
  previousAnswer,
}: {
  question: Question;
  onResult?: (correct: boolean, choices: number[]) => void;
  disabled?: boolean;
  lockCorrect?: boolean;
  review?: boolean;
  previousAnswer?: { correct: boolean; choices: number[] };
  continueWith?: (correct: boolean, choices: number[]) => void;
}) {
  const name = useId();
  const guided = !!continueWith;
  const [selected, setSelected] = useState<number[]>(
    previousAnswer?.choices ?? [],
  );
  const [result, setResult] = useState<boolean | null>(
    previousAnswer?.correct ?? null,
  );
  const continueButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (guided && result !== null) continueButton.current?.focus();
  }, [guided, result]);
  const ordered = question.kind === "order";
  function choose(index: number) {
    if (question.kind)
      setSelected(
        selected.includes(index)
          ? selected.filter((item) => item !== index)
          : [...selected, index],
      );
    else setSelected([index]);
    setResult(null);
  }
  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (disabled || locked || submitted || !selected.length) return;
    const correct = scoreAnswer(selected, [...question.correct], ordered);
    setResult(correct);
    onResult?.(correct, selected);
  }
  const locked = result === true && lockCorrect;
  const submitted = (!review || guided) && result !== null;
  return (
    <form className="assessment" onSubmit={submit}>
      <fieldset disabled={disabled || locked || submitted}>
        <legend>{question.prompt}</legend>
        {question.kind && (
          <p className="hint">
            {ordered
              ? "Select options in order. Select one again to remove it."
              : "Select every answer that applies."}
          </p>
        )}
        <div className="choices">
          {question.choices.map((choice, index) => (
            <label
              key={choice}
              className={selected.includes(index) ? "chosen" : ""}
            >
              <input
                name={name}
                type={question.kind ? "checkbox" : "radio"}
                checked={selected.includes(index)}
                onChange={() => choose(index)}
              />
              {ordered && selected.includes(index) && (
                <strong className="order-index">
                  {selected.indexOf(index) + 1}
                </strong>
              )}
              {choice}
            </label>
          ))}
        </div>
      </fieldset>
      {(!guided || result === null) && (
        <div className="actions assessment-buttons">
          <button
            className="button button-dark"
            disabled={
              disabled ||
              locked ||
              submitted ||
              !selected.length ||
              (ordered && selected.length !== question.choices.length)
            }
          >
            {locked ? (
              <>
                <Check size={16} /> Answer saved
              </>
            ) : review ? (
              "Check answer"
            ) : submitted ? (
              "Decision saved"
            ) : (
              "Submit decision"
            )}
          </button>
          {ordered && selected.length > 0 && !locked && !submitted && (
            <button
              type="button"
              className="bare"
              onClick={() => {
                setSelected([]);
                setResult(null);
              }}
            >
              Clear order
            </button>
          )}
        </div>
      )}
      <div aria-live="polite">
        {result !== null &&
          (review ? (
            <div className={"feedback " + (result ? "positive" : "revise")}>
              <strong>
                {result ? (
                  <CheckCircle2 size={17} />
                ) : (
                  <CircleAlert size={17} />
                )}{" "}
                {result
                  ? "Correct"
                  : guided
                    ? "Review and try again later"
                    : "Review the reasoning"}
              </strong>
              {ordered && !result && (
                <p>Consider what each step needs from the step before it.</p>
              )}
              {guided && !result && (
                <p>
                  <b>{ordered ? "Correct order" : "Correct answer"}:</b>{" "}
                  {question.correct
                    .map((index) => question.choices[index])
                    .join(ordered ? " → " : " · ")}
                </p>
              )}
              {[...new Set([...selected, ...question.correct])].map((index) => (
                <p key={index}>{question.feedback[index]}</p>
              ))}
            </div>
          ) : (
            <p className="hint">
              Your decision is recorded. Explanations appear in the case review.
            </p>
          ))}
      </div>
      {guided && result !== null && (
        <button
          type="button"
          ref={continueButton}
          className="button button-dark course-continue"
          onClick={() => continueWith(result, selected)}
        >
          Continue
        </button>
      )}
    </form>
  );
}
