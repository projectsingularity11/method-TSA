import { useId } from "react";
import {
  Boxes,
  BrainCircuit,
  ChartNoAxesCombined,
  FileSearch,
  Focus,
  ScanText,
} from "lucide-react";

export const labIcons = [
  ScanText,
  ChartNoAxesCombined,
  Focus,
  Boxes,
  FileSearch,
  BrainCircuit,
];

export function PredictionGraph({ selected }: { selected: number }) {
  const plotId = useId();
  const inputs = [35, 70, 105, 140, 175];
  const middle = [27, 64, 105, 146, 183];
  const outputs = [47, 87, 127, 167];
  return (
    <svg
      className="prediction-graph"
      viewBox="0 0 420 210"
      role="img"
      aria-label="Input nodes feed intermediate representations that connect to four candidate output tokens"
    >
      <defs>
        <pattern
          id={plotId}
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r=".65" fill="#ddc9ac" opacity=".26" />
        </pattern>
      </defs>
      <rect width="420" height="210" fill={`url(#${plotId})`} />
      <path
        d="M30 10h16m-8-8v16M382 10h16m-8-8v16M30 199h16m-8-8v16M382 199h16m-8-8v16"
        stroke="#645e50"
      />
      {inputs.flatMap((y, i) =>
        middle.map((end, j) => {
          const active = i === 2 && (j === 1 || j === 2 || j === 3);
          return (
            <path
              key={i + "-" + j}
              d={`M74 ${y} C125 ${y} 148 ${end} 204 ${end}`}
              fill="none"
              stroke={active ? "#e99463" : "#8f806b"}
              strokeWidth={active ? 1.5 : 0.75}
              opacity={active ? 0.9 : 0.24}
            />
          );
        }),
      )}
      {middle.flatMap((y, i) =>
        outputs.map((end, j) => {
          const active = i === 2 && j === selected;
          return (
            <path
              key={i + "-" + j}
              className={active ? "signal-line" : undefined}
              d={`M216 ${y} C268 ${y} 291 ${end} 344 ${end}`}
              fill="none"
              stroke={active ? "#ffc099" : "#9a806a"}
              strokeWidth={active ? 1.8 : 0.75}
              opacity={active ? 1 : 0.28}
            />
          );
        }),
      )}
      {inputs.map((y, i) => (
        <circle
          key={y}
          cx="70"
          cy={y}
          r={i === 2 ? 5 : 3}
          fill={i === 2 ? "#ffb88e" : "#a39a85"}
        />
      ))}
      {middle.map((y, i) => (
        <rect
          key={y}
          x="205"
          y={y - 4}
          width="8"
          height="8"
          rx="1"
          fill={i === 2 ? "#ffb88e" : "#b37b60"}
          transform={`rotate(45 209 ${y})`}
        />
      ))}
      {outputs.map((y, i) => (
        <g key={y}>
          {i === selected && (
            <circle
              cx="350"
              cy={y}
              r="10"
              fill="none"
              stroke="#e99463"
              opacity=".65"
            />
          )}
          <circle
            cx="350"
            cy={y}
            r={i === selected ? 5 : 3}
            fill={i === selected ? "#ffc099" : "#ad9f89"}
          />
        </g>
      ))}
    </svg>
  );
}

export function PathwayFigure({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 360 120" aria-hidden="true" className="path-figure">
      <defs>
        <pattern
          id={"dots-" + index}
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r=".8" fill="currentColor" opacity=".22" />
        </pattern>
      </defs>
      <rect width="360" height="120" fill={"url(#dots-" + index + ")"} />
      {index === 0 && (
        <g fill="none" stroke="currentColor">
          <path d="M45 89H315M45 26v63" opacity=".4" />
          {[28, 50, 69, 38, 21, 43, 63, 31, 15].map((h, i) => (
            <rect
              key={i}
              x={55 + i * 28}
              y={89 - h}
              width="16"
              height={h}
              fill="currentColor"
              fillOpacity={i === 2 ? 0.67 : 0.15}
            />
          ))}
          <path
            d="M56 55c35 0 44-39 63-39s33 54 59 54 42-45 57-45 35 37 68 37"
            strokeDasharray="3 5"
          />
        </g>
      )}
      {index === 1 && (
        <g fill="none" stroke="currentColor">
          {[43, 138, 233].map((x, i) => (
            <g key={x}>
              <rect
                x={x}
                y={30 + i * 5}
                width="72"
                height="55"
                rx="4"
                fill="currentColor"
                fillOpacity=".07"
              />
              <path
                d={`M${x + 12} ${45 + i * 5}h42m-42 12h32m-32 12h24`}
                opacity=".65"
              />
            </g>
          ))}
          <path d="m115 59 23 3m72 0 23 5" strokeDasharray="3 3" />
        </g>
      )}
      {index === 2 && (
        <g fill="none" stroke="currentColor">
          <circle cx="180" cy="60" r="40" opacity=".35" />
          <circle cx="180" cy="60" r="26" />
          <circle
            cx="180"
            cy="60"
            r="11"
            fill="currentColor"
            fillOpacity=".25"
          />
          <path
            d="M43 60h274M180 10v100M124 24l112 72m0-72-112 72"
            strokeDasharray="4 5"
            opacity=".65"
          />
          {[74, 116, 244, 286].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={i % 2 ? 48 : 72}
              r="4"
              fill="currentColor"
            />
          ))}
        </g>
      )}
    </svg>
  );
}
