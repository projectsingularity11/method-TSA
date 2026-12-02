"use client";
import { useState } from "react";
import Link from "next/link";
import { RotateCcw, Shuffle } from "lucide-react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { cubicOut } from "../lib/vendor/cubic-out";
import { draw, random, softmax } from "../lib/engine";
import { PredictionGraph } from "./visuals";

const words = ["notebook", "laptop", "textbook", "backpack"];
const defaults = [2.2, 1.5, 0.8, 0.15];
const contexts = [
  {
    label: "Classroom",
    prompt: "The student opened their",
    words,
    logits: defaults,
  },
  {
    label: "Kitchen",
    prompt: "She sliced a fresh",
    words: ["apple", "lemon", "peach", "tomato"],
    logits: [2.35, 1.8, 1.25, 1.1],
  },
  {
    label: "Outdoors",
    prompt: "The hikers followed the",
    words: ["trail", "river", "map", "road"],
    logits: [2.8, 1.4, 0.9, 0.4],
  },
];
const SoftmaxFormula = dynamic(() => import("./softmax-formula"));

export function Probability({
  compact = false,
  onRun,
}: {
  compact?: boolean;
  onRun?: () => void;
}) {
  const [contextIndex, setContextIndex] = useState(0);
  const context = contexts[contextIndex];
  const words = context.words;
  const [temp, setTemp] = useState(1);
  const [logits, setLogits] = useState(defaults);
  const [seed, setSeed] = useState(42);
  const [samples, setSamples] = useState<number[]>([]);
  const reduce = useReducedMotion();
  const probabilities = softmax(logits, temp);
  const selected =
    samples.at(-1) ?? probabilities.indexOf(Math.max(...probabilities));
  function sample(count: number) {
    const rng = random(seed);
    for (let index = 0; index < samples.length; index++) rng();
    const picks = Array.from({ length: count }, () =>
      draw(probabilities, rng()),
    );
    setSamples([...samples, ...picks]);
    onRun?.();
  }
  function changeTemperature(value: number) {
    setTemp(value);
    setSamples([]);
  }
  function reset() {
    setTemp(1);
    setLogits(defaults);
    setSeed(42);
    setSamples([]);
  }
  return (
    <LazyMotion features={domAnimation}>
      <section
        className={"prediction " + (compact ? "compact" : "full")}
        aria-label="Next-token experiment"
      >
        <div className="instrument-head">
          <span>
            <i /> NEXT-TOKEN PREDICTION
          </span>
          {compact ? (
            <Link href="/labs/probability/" aria-label="Open probability lab">
              Open lab
            </Link>
          ) : (
            <button className="bare" onClick={reset}>
              <RotateCcw size={15} /> Reset
            </button>
          )}
        </div>
        <div className="instrument-body">
          <div className="graph-wrap">
            {compact && (
              <div
                className="prompt-contexts"
                role="group"
                aria-label="Prediction context"
              >
                {contexts.map((entry, index) => (
                  <button
                    key={entry.label}
                    type="button"
                    aria-pressed={index === contextIndex}
                    onClick={() => {
                      setContextIndex(index);
                      setLogits(entry.logits);
                      setSamples([]);
                    }}
                  >
                    {entry.label}
                  </button>
                ))}
              </div>
            )}
            <div className="instrument-prompt">
              {context.prompt}{" "}
              <span>{samples.length ? words[selected] : "___"}</span>
            </div>
            <PredictionGraph selected={selected} />
            <div className="graph-axis">
              <span>INPUT</span>
              <span>REPRESENTATION</span>
              <span>OUTPUT</span>
            </div>
          </div>
          <div className="distribution">
            <div className="data-label">CANDIDATE TOKENS</div>
            {words.map((word, index) => (
              <div
                className={
                  "prob-row " + (selected === index ? "highlight" : "")
                }
                key={word}
              >
                <span>{word}</span>
                <div className="bar-track">
                  <m.div
                    className="bar-fill"
                    initial={false}
                    animate={{ width: probabilities[index] * 100 + "%" }}
                    transition={{ duration: reduce ? 0 : 0.24, ease: cubicOut }}
                  />
                </div>
                <strong>{(probabilities[index] * 100).toFixed(1)}%</strong>
              </div>
            ))}
            <label className="slider-label">
              Temperature{" "}
              <span className="readout" aria-hidden="true">
                {temp.toFixed(2)}
              </span>
              <input
                type="range"
                min=".05"
                max="3"
                step=".05"
                value={temp}
                onChange={(event) =>
                  changeTemperature(Number(event.target.value))
                }
              />
            </label>
            <button className="instrument-button" onClick={() => sample(1)}>
              <Shuffle size={15} /> Sample token
            </button>
          </div>
        </div>
        {!compact && (
          <div className="prob-controls">
            <div className="control-grid">
              {words.map((word, index) => (
                <label key={word}>
                  {word} logit{" "}
                  <span className="readout" aria-hidden="true">
                    {logits[index].toFixed(2)}
                  </span>
                  <input
                    type="range"
                    min="-4"
                    max="5"
                    step=".05"
                    value={logits[index]}
                    onChange={(event) => {
                      setLogits(
                        logits.map((value, i) =>
                          i === index ? Number(event.target.value) : value,
                        ),
                      );
                      setSamples([]);
                    }}
                  />
                </label>
              ))}
            </div>
            <div className="form-row">
              <label>
                Random seed{" "}
                <input
                  type="number"
                  value={seed}
                  onChange={(event) => {
                    setSeed(Number(event.target.value));
                    setSamples([]);
                  }}
                />
              </label>
              <button className="instrument-button" onClick={() => sample(20)}>
                Sample 20 tokens
              </button>
            </div>
            <p aria-live="polite">
              {samples.length
                ? samples.length + " draws. Latest: " + words[selected] + "."
                : "Draw tokens to compare observed frequencies with the distribution."}
            </p>
            {samples.length > 0 && (
              <>
                <p className="sequence">
                  {samples
                    .slice(-30)
                    .map((index) => words[index])
                    .join(" · ")}
                </p>
                <p>
                  {words
                    .map(
                      (word, index) =>
                        word +
                        " " +
                        samples.filter((value) => value === index).length,
                    )
                    .join("  |  ")}
                </p>
              </>
            )}
            <SoftmaxFormula />
          </div>
        )}
        <div className="instrument-foot">
          <span>SIMPLIFIED MODEL</span>
          <span aria-live="polite">
            {samples.length
              ? "SAMPLED " + words[selected].toUpperCase()
              : "SOFTMAX · 4 CANDIDATES"}
          </span>
        </div>
      </section>
    </LazyMotion>
  );
}
