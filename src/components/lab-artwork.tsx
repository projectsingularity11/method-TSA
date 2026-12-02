import { useId } from "react";
import type { LabId } from "../content/catalog";

export function LabArtwork({ id }: { id: LabId }) {
  const dots = useId();
  return (
    <svg
      className={"lab-art lab-art-" + id}
      viewBox="0 0 360 158"
      aria-hidden="true"
    >
      <defs>
        <pattern id={dots} width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".85" fill="currentColor" opacity=".21" />
        </pattern>
      </defs>
      <rect width="360" height="158" fill={`url(#${dots})`} />
      <g
        className="art-subject"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      >
        {id === "tokenization" && (
          <g>
            <path
              d="M44 74H316M44 131H316"
              strokeDasharray="3 4"
              opacity=".45"
            />
            <rect
              x="81"
              y="29"
              width="198"
              height="32"
              rx="5"
              fill="currentColor"
              fillOpacity=".08"
            />
            <text x="180" y="50" textAnchor="middle">
              open book
            </text>
            <path d="M180 61v13m-89 14v-8h178v8m-93-14v14" />
            {["open", "␣", "book"].map((token, i) => (
              <g key={token}>
                <rect
                  x={57 + i * 89}
                  y="91"
                  width="68"
                  height="32"
                  rx="5"
                  fill="currentColor"
                  fillOpacity={i === 1 ? 0.23 : 0.1}
                />
                <text x={91 + i * 89} y="112" textAnchor="middle">
                  {token}
                </text>
              </g>
            ))}
          </g>
        )}
        {id === "probability" && (
          <g>
            <path
              d="M50 123H307M50 35v88M52 93h255m-255-29h255"
              strokeDasharray="3 4"
              opacity=".45"
            />
            {[72, 48, 30, 15].map((height, i) => (
              <rect
                key={height}
                x={76 + i * 55}
                y={122 - height}
                width="31"
                height={height}
                rx="3"
                fill="currentColor"
                fillOpacity={i === 0 ? 0.42 : 0.13}
              />
            ))}
            <path
              d="M92 40c23 6 39 18 55 27s33 11 55 21 42 13 55 13"
              strokeDasharray="4 4"
            />
            <circle cx="92" cy="40" r="4" fill="currentColor" />
          </g>
        )}
        {(id === "classification" || id === "bias") && (
          <g>
            <rect
              x="54"
              y="24"
              width="252"
              height="109"
              rx="7"
              fill="currentColor"
              fillOpacity=".05"
            />
            {id === "classification" ? (
              <>
                <path
                  d="M222 24 238 47 201 70 154 77 140 133"
                  strokeDasharray="5 4"
                />
                {[
                  [82, 54],
                  [109, 76],
                  [128, 46],
                  [125, 103],
                  [171, 56],
                  [87, 112],
                ].map(([x, y]) => (
                  <circle
                    key={x}
                    cx={x}
                    cy={y}
                    r="5"
                    fill="currentColor"
                    fillOpacity=".35"
                  />
                ))}
                {[
                  [163, 103],
                  [184, 89],
                  [209, 115],
                  [234, 86],
                  [254, 54],
                  [281, 96],
                ].map(([x, y]) => (
                  <rect
                    key={x}
                    x={x}
                    y={y}
                    width="10"
                    height="10"
                    fill="currentColor"
                    fillOpacity=".12"
                  />
                ))}
                <path d="M172 71h14m-7-7v14" />
              </>
            ) : (
              <>
                <path d="M180 24v109" strokeDasharray="4 4" />
                <text x="91" y="51">
                  GROUP A
                </text>
                <text x="212" y="51">
                  GROUP B
                </text>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
                  <circle
                    key={i}
                    cx={87 + (i % 4) * 18}
                    cy={72 + Math.floor(i / 4) * 17}
                    r="4"
                    fill="currentColor"
                    fillOpacity=".45"
                  />
                ))}
                {[0, 1, 2, 3].map((i) => (
                  <rect
                    key={i}
                    x={211 + (i % 2) * 18}
                    y={68 + Math.floor(i / 2) * 17}
                    width="8"
                    height="8"
                    rx="1"
                    fill="currentColor"
                    fillOpacity=".28"
                  />
                ))}
              </>
            )}
          </g>
        )}
        {id === "representations" && (
          <g>
            <path
              d="M74 123H292M74 32v91"
              strokeDasharray="4 4"
              opacity=".45"
            />
            <ellipse
              cx="125"
              cy="61"
              rx="44"
              ry="28"
              strokeDasharray="3 4"
              opacity=".55"
            />
            <ellipse
              cx="239"
              cy="94"
              rx="43"
              ry="26"
              strokeDasharray="3 4"
              opacity=".55"
            />
            <path
              d="M100 55 147 68 224 83M224 83l37 16"
              strokeDasharray="4 4"
            />
            {[
              [100, 55],
              [125, 84],
              [147, 68],
              [131, 45],
              [224, 83],
              [261, 99],
              [233, 111],
            ].map(([x, y]) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r="5"
                fill="currentColor"
                fillOpacity=".52"
              />
            ))}
          </g>
        )}
        {id === "grounding" && (
          <g>
            <rect
              x="56"
              y="31"
              width="103"
              height="98"
              rx="6"
              fill="currentColor"
              fillOpacity=".09"
            />
            <rect
              x="213"
              y="31"
              width="91"
              height="98"
              rx="6"
              fill="currentColor"
              fillOpacity=".09"
            />
            <path
              d="M70 55h72m-72 14h57m-57 19h72m-72 19h51m107-52h61m-61 14h47m-47 19h61m-61 19h39"
              opacity=".56"
            />
            <path
              d="M144 88c42 0 31-33 84-33m-106 52c48 0 53-19 106-19"
              strokeDasharray="4 4"
            />
            <circle
              cx="182"
              cy="75"
              r="13"
              fill="currentColor"
              fillOpacity=".13"
            />
            <path d="m176 75 4 4 7-8" />
          </g>
        )}
      </g>
    </svg>
  );
}

export function MissionArtwork({ index }: { index: number }) {
  if (index !== 2)
    return <LabArtwork id={index === 0 ? "grounding" : "bias"} />;
  return (
    <svg
      className="lab-art mission-study-art"
      viewBox="0 0 360 158"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M82 76h196" strokeDasharray="4 5" />
        <path d="M115 61l8 15-8 15m112-30 8 15-8 15" />
        {[
          ["TRY", 73],
          ["HINT", 180],
          ["RETRY", 287],
        ].map(([label, x]) => (
          <g key={label}>
            <circle cx={x} cy="76" r="28" fill="var(--olive-bg)" />
            <text x={x} y="80" textAnchor="middle">
              {label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
