import { useId } from "react";

export function MethodMark() {
  return (
    <span className="method-mark" aria-hidden="true">
      <Pip />
    </span>
  );
}

export function Pip({
  mood = "curious",
  speaking = false,
}: {
  mood?: "curious" | "ready";
  speaking?: boolean;
}) {
  const id = useId();
  return (
    <svg
      className={"pip pip-" + mood + (speaking ? " pip-speaking" : "")}
      viewBox="0 0 160 150"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="10%" x2="100%" y1="0%" y2="100%">
          <stop stopColor="#ddebf7" />
          <stop offset=".42" stopColor="#94b9d9" />
          <stop offset="1" stopColor="#4b6f8e" />
        </linearGradient>
      </defs>
      <g
        className="pip-legs"
        fill="none"
        stroke="#80a7ca"
        strokeWidth="6"
        strokeLinecap="round"
      >
        <path className="pip-leg-left" d="m61 112-5 15-10 2" />
        <path className="pip-leg-right" d="m99 112 5 15 10 2" />
      </g>
      <g fill="#597d9d" stroke="#131a21" strokeWidth="3">
        <path d="M43 79c-11-2-20 7-23 19 13 3 23-2 28-9z" />
        <path
          className="pip-hand"
          d="M117 79c11-2 20 7 23 19-13 3-23-2-28-9z"
        />
      </g>
      <path
        d="M80 13c9 18 30 33 40 52 15 30-1 52-27 57C69 127 42 117 36 99 27 71 54 47 70 27c4-5 8-11 10-14Z"
        fill={`url(#${id})`}
        stroke="#1f2b35"
        strokeWidth="3"
      />
      <path
        d="M68 37C57 54 46 62 43 78"
        fill="none"
        stroke="#e8eff5"
        strokeOpacity=".78"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M40 99q40 26 79-1"
        fill="none"
        stroke="#293f52"
        strokeOpacity=".46"
        strokeWidth="2"
      />
      <rect x="52" y="69" width="56" height="33" rx="16" fill="#131a21" />
      <g className="pip-eyes" fill="#e5eef5">
        <rect x="65" y="79" width="6" height="10" rx="3" />
        <rect x="89" y="79" width="6" height="10" rx="3" />
      </g>
      {mood === "ready" && (
        <ellipse
          className="pip-mouth"
          cx="80"
          cy="92"
          rx="4"
          ry="2"
          fill="#e5eef5"
        />
      )}
    </svg>
  );
}
