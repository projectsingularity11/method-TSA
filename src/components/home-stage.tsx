"use client";

import Link from "next/link";
import { ArrowRight, Lightbulb } from "lucide-react";
import { useState } from "react";
import { Probability } from "./probability";
import { Pip } from "./identity";

const hints = [
  "Try raising the temperature. Watch the candidate probabilities move closer together.",
  "Sample twice at the same temperature. The most likely token does not have to win.",
  "Lower the temperature and compare. Does one candidate now dominate?",
];

export function HomeStage() {
  const [hint, setHint] = useState(-1);
  return (
    <section
      className="home-stage"
      onPointerMove={(event) => {
        if (
          event.pointerType !== "mouse" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty(
          "--spot-x",
          event.clientX - bounds.left + "px",
        );
        event.currentTarget.style.setProperty(
          "--spot-y",
          event.clientY - bounds.top + "px",
        );
      }}
    >
      <div className="hero-dots" aria-hidden="true" />
      <div className="stage-inner container">
        <div className="hero-type">
          <h1>Understand how AI works</h1>
          <p>
            Run experiments, test your reasoning, and learn when to trust an AI
            answer.
          </p>
          <div className="actions">
            <Link href="/learn/" className="button stage-primary">
              Start learning <ArrowRight size={17} />
            </Link>
            <Link href="/labs/" className="button stage-secondary">
              Explore the labs
            </Link>
          </div>
        </div>
        <div className="stage-lab">
          <Probability compact />
          <div className="stage-guide">
            <button
              className="pip-control"
              aria-expanded={hint >= 0}
              aria-controls="pip-home-hint"
              onClick={() => setHint(hint < 0 ? 0 : -1)}
              aria-label={
                hint < 0
                  ? "Show Pip’s experiment hint"
                  : "Hide Pip’s experiment hint"
              }
            >
              <Pip mood={hint < 0 ? "curious" : "ready"} />
              <span>
                <Lightbulb size={13} /> {hint < 0 ? "Get a hint" : "Hide hint"}
              </span>
            </button>
            <div className="pip-note" id="pip-home-hint" hidden={hint < 0}>
              <p aria-live="polite">{hints[hint]}</p>
              <button
                type="button"
                onClick={() => setHint((hint + 1) % hints.length)}
              >
                Next hint
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
