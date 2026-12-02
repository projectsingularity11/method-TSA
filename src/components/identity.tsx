import { useId } from "react";

export function MethodMark() {
  return (
    <svg
      className="method-mark"
      viewBox="0 0 40 40"
      width="38"
      height="38"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill="currentColor" />
      <path
        className="mark-fold"
        d="M9 28V13l11 8 11-8v15M15 28v-5l5 4 5-4v5"
        fill="none"
        stroke="var(--mark-line)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        className="mark-dot"
        cx="20"
        cy="11"
        r="2"
        fill="var(--mark-signal)"
      />
    </svg>
  );
}

export function Pip({ mood = "curious" }: { mood?: "curious" | "ready" }) {
  const id = useId();
  return (
    <svg className={"pip pip-" + mood} viewBox="0 0 114 104" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2="1" y2="1">
          <stop stopColor="#efffa9" />
          <stop offset="1" stopColor="#a6ce4d" />
        </linearGradient>
      </defs>
      <ellipse cx="57" cy="94" rx="35" ry="5" fill="#10150d" opacity=".18" />
      <path
        d="m55 22 3-10 10-5"
        fill="none"
        stroke="#26331b"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle
        cx="69"
        cy="7"
        r="4"
        fill="#f7cc5d"
        stroke="#26331b"
        strokeWidth="2"
      />
      <path
        d="M23 51 13 57l1 13 15 4m62-23 10 6-1 13-15 4M39 76l-5 14h15m26-14 5 14H65"
        fill="#718d3f"
        stroke="#26331b"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M32 35 59 21l27 14 7 28-15 20H38L21 65z"
        fill={`url(#${id})`}
        stroke="#26331b"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="m32 35 15 11h34l5-11M47 46l-9 37"
        fill="none"
        stroke="#607339"
        opacity=".5"
      />
      <rect x="38" y="46" width="43" height="25" rx="11" fill="#26331b" />
      <g className="pip-eyes" fill="#edff9f">
        <rect x="48" y="53" width="5" height="9" rx="2.5" />
        <rect x="66" y="53" width="5" height="9" rx="2.5" />
      </g>
      {mood === "ready" && (
        <path
          d="M55 64q5 5 10 0"
          stroke="#edff9f"
          fill="none"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
