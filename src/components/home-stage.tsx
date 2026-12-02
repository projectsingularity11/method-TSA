"use client";

import { ArrowDown, Lightbulb } from "lucide-react";
import { useState } from "react";
import { Probability } from "./probability";
import { Pip } from "./identity";

const hints = [
  "Try raising the temperature. Watch the candidate probabilities move closer together.",
  "Sample twice at the same temperature. The most likely token does not have to win.",
  "Lower the temperature and compare. Does one candidate now dominate?",
];

function WaterSurface() {
  return (
    <svg
      className="water-surface"
      viewBox="0 0 1600 480"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="water-ink" x1="0%" x2="100%" y1="100%" y2="10%">
          <stop stopColor="#0d0f10" />
          <stop offset=".28" stopColor="#496b88" />
          <stop offset=".55" stopColor="#98bbd9" />
          <stop offset=".77" stopColor="#2c465c" />
          <stop offset="1" stopColor="#0d0f10" />
        </linearGradient>
        <radialGradient id="water-wash">
          <stop stopColor="#405c74" stopOpacity=".46" />
          <stop offset="1" stopColor="#0d0f10" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="805" cy="331" rx="630" ry="161" fill="url(#water-wash)" />
      <g className="water-contours" fill="none" stroke="url(#water-ink)">
        {Array.from({ length: 16 }, (_, index) => {
          const y = 215 + index * 13;
          return (
            <path
              key={index}
              opacity={0.22 + index * 0.025}
              strokeWidth={index % 4 === 0 ? 1.4 : 0.8}
              d={`M-110 ${y + 58} C190 ${y + 110} 390 ${y + 42} 570 ${y - 8} S780 ${y - 52} 930 ${y - 2} S1230 ${y + 114} 1710 ${y - 122}`}
            />
          );
        })}
      </g>
      <ellipse
        className="water-ring"
        cx="800"
        cy="320"
        rx="93"
        ry="13"
        fill="none"
        stroke="#92b4d2"
        strokeOpacity=".35"
      />
      <ellipse
        className="water-ring water-ring-outer"
        cx="800"
        cy="320"
        rx="142"
        ry="22"
        fill="none"
        stroke="#92b4d2"
        strokeOpacity=".23"
      />
    </svg>
  );
}

export function HomeStage() {
  const [hint, setHint] = useState(-1);
  const [glide, setGlide] = useState(0);
  return (
    <>
      <section className="home-stage water-hero">
        <WaterSurface />
        <div className="hero-bubbles" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="water-content">
          <h1>Method</h1>
          <button
            className="water-pip"
            type="button"
            onClick={() => setGlide(glide + 1)}
            aria-label="Make Pip glide"
            title="Make Pip glide"
          >
            <span
              className={glide ? "pip-glide" : "pip-arrival"}
              key={glide}
              aria-hidden="true"
            >
              <Pip mood={glide % 2 ? "ready" : "curious"} />
            </span>
          </button>
          <p>Learn AI by experimenting.</p>
          <a className="water-next" href="#prediction">
            Try the demo <ArrowDown size={16} />
          </a>
        </div>
      </section>
      <section
        className="container home-section prediction-section"
        id="prediction"
        aria-labelledby="prediction-title"
      >
        <div className="prediction-intro">
          <h2 id="prediction-title">How does AI pick the next word?</h2>
          <div className="stage-guide">
            <button
              type="button"
              className="pip-control"
              aria-expanded={hint >= 0}
              aria-controls="pip-home-hint"
              aria-label={
                hint < 0
                  ? "Show Pip’s experiment hint"
                  : "Hide Pip’s experiment hint"
              }
              onClick={() => setHint(hint < 0 ? 0 : -1)}
            >
              <Pip mood={hint < 0 ? "curious" : "ready"} speaking={hint >= 0} />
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
        <div className="stage-lab">
          <Probability compact />
        </div>
      </section>
    </>
  );
}
