"use client";
import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  classify,
  dataset,
  evaluate,
  evidence,
  retrieve,
  tokenize,
  type Point,
} from "../lib/engine";
import type { LabId } from "../content/catalog";
import { Probability } from "./probability";

type Run = { onRun?: () => void };
const originalText = "The student opened their notebook!";
const untrained: Point[] = [];
const defaultTraining = dataset(22, 0, 0, 34);
const heldOut = dataset(180, 0.5, 0, 287);
const size = 22;
const percent = (value: number | null) =>
  value === null ? "—" : Math.round(value * 100) + "%";

export function Simulation({
  id,
  onRun,
  requireComparison,
}: Run & { id: LabId; requireComparison?: boolean }) {
  const [cycle, setCycle] = useState(0);
  if (id === "probability") return <Probability onRun={onRun} />;
  return (
    <section className="simulation">
      <div className="sim-toolbar">
        <button className="bare" onClick={() => setCycle(cycle + 1)}>
          <RotateCcw size={15} /> Reset
        </button>
      </div>
      <div className="sim-body" key={id + "/" + cycle}>
        {id === "tokenization" && <Tokenization onRun={onRun} />}
        {id === "classification" && <Classification onRun={onRun} />}
        {id === "representations" && <Representations onRun={onRun} />}
        {id === "grounding" && <Grounding onRun={onRun} />}
        {id === "bias" && (
          <Bias onRun={onRun} requireComparison={requireComparison} />
        )}
      </div>
    </section>
  );
}

function Tokenization({ onRun }: Run) {
  const [text, setText] = useState(originalText);
  const tokens = tokenize(text);
  const [selected, setSelected] = useState<number | null>(null);
  function update(value: string) {
    setText(value);
    setSelected(null);
    if (value.trim() && value !== originalText) onRun?.();
  }
  return (
    <>
      <label className="field">
        Text to tokenize
        <textarea
          value={text}
          maxLength={600}
          onChange={(event) => update(event.target.value)}
          rows={3}
        />
      </label>
      <div className="token-presets">
        <span>Try:</span>
        {["wait!", "wait !", "hello  world"].map((example) => (
          <button
            key={example}
            type="button"
            aria-pressed={text === example}
            onClick={() => update(example)}
          >
            {example}
          </button>
        ))}
      </div>
      <div className="metric-line" aria-live="polite">
        <strong>{tokens.length}</strong> tokens <span>·</span>{" "}
        <strong>{[...text].length}</strong> Unicode code points
      </div>
      <div className="token-list" aria-label="Token sequence">
        {tokens.length ? (
          tokens.map((token, index) => (
            <button
              type="button"
              key={index}
              aria-pressed={selected === index}
              onClick={() => setSelected(selected === index ? null : index)}
              className={"token tone-" + (index % 4)}
              title={
                "Token " +
                (index + 1) +
                " · " +
                [...token].length +
                " code points"
              }
            >
              {token.replace(/ /g, "␣").replace(/\n/g, "↵").replace(/\t/g, "⇥")}
            </button>
          ))
        ) : (
          <p>Enter text to see its token boundaries.</p>
        )}
      </div>
      <p className="token-inspect" aria-live="polite">
        {selected === null
          ? "Select a token to inspect its length."
          : `Token ${selected + 1} of ${tokens.length} · ${[...tokens[selected]].length} Unicode code points`}
      </p>
      <p className="hint">
        Each tile is one token. ␣ marks a space, ↵ a line break, and ⇥ a tab.
      </p>
    </>
  );
}

function Grid({
  points,
  training,
  k,
  probe,
  onPoint,
}: {
  points: Point[];
  training: Point[];
  k: number;
  probe?: [number, number];
  onPoint?: (x: number, y: number) => void;
}) {
  const cells = useMemo(
    () =>
      training.length
        ? Array.from({ length: size * size }, (_, index) =>
            classify(
              training,
              ((index % size) + 0.5) / size,
              (Math.floor(index / size) + 0.5) / size,
              k,
            ),
          )
        : [],
    [training, k],
  );
  return (
    <div className="plot">
      <svg
        viewBox="0 0 324 324"
        role="img"
        aria-label="Decision boundary chart. Features run horizontally and vertically. Orange squares and blue circles mark labeled points."
        onClick={
          onPoint
            ? (event) => {
                const matrix = event.currentTarget.getScreenCTM();
                if (!matrix) return;
                const point = new DOMPoint(
                  event.clientX,
                  event.clientY,
                ).matrixTransform(matrix.inverse());
                const toFeature = (value: number) =>
                  Math.min(1, Math.max(0, (value - 12) / 300));
                onPoint(toFeature(point.x), toFeature(point.y));
              }
            : undefined
        }
      >
        <rect
          x="12"
          y="12"
          width="300"
          height="300"
          fill="var(--muted-surface)"
        />
        {cells.map((label, index) => (
          <rect
            key={index}
            x={12 + ((index % size) * 300) / size}
            y={12 + (Math.floor(index / size) * 300) / size}
            width={300 / size + 0.25}
            height={300 / size + 0.25}
            fill={label ? "#d4754f" : "#6e97bb"}
            opacity=".27"
          />
        ))}
        {[0.25, 0.5, 0.75].map((value) => (
          <path
            key={value}
            d={`M${12 + value * 300} 12v300M12 ${12 + value * 300}h300`}
            fill="none"
            stroke="var(--line)"
            strokeDasharray="2 5"
          />
        ))}
        {points.map((point, index) =>
          point.label ? (
            <rect
              key={index}
              x={8 + point.x * 300}
              y={8 + point.y * 300}
              width="8"
              height="8"
              fill="#a64326"
              stroke="#fff2e0"
              strokeWidth="1"
            />
          ) : (
            <circle
              key={index}
              cx={12 + point.x * 300}
              cy={12 + point.y * 300}
              r="4.7"
              fill="#285779"
              stroke="#ecf7ff"
              strokeWidth="1"
            />
          ),
        )}
        {probe && (
          <path
            d={`M${4 + probe[0] * 300} ${12 + probe[1] * 300}h16m-8-8v16`}
            stroke="var(--ink)"
            strokeWidth="2"
          />
        )}
      </svg>
      <div className="plot-legend">
        <span>
          <i className="dot blue-dot" /> Blue class
        </span>
        <span>
          <i className="dot orange-dot" /> Orange class
        </span>
      </div>
    </div>
  );
}

function Classification({ onRun }: Run) {
  const [points, setPoints] = useState(defaultTraining);
  const [model, setModel] = useState<{ points: Point[]; k: number } | null>(
    null,
  );
  const [k, setK] = useState(3);
  const [x, setX] = useState(0.42),
    [y, setY] = useState(0.5),
    [label, setLabel] = useState(0);
  const report = model
    ? evaluate(
        model.points,
        heldOut.filter((item) => item.group === 0),
        model.k,
      )
    : null;
  const result = model ? classify(model.points, x, y, model.k) : null;
  return (
    <div className="sim-split">
      <Grid
        points={points}
        training={model?.points ?? untrained}
        k={model?.k ?? k}
        probe={[x, y]}
        onPoint={(a, b) => {
          setX(Math.round(a * 100) / 100);
          setY(Math.round(b * 100) / 100);
        }}
      />
      <div className="sim-controls">
        <div className="control-grid">
          <label>
            Probe x{" "}
            <span className="readout" aria-hidden="true">
              {x.toFixed(2)}
            </span>
            <input
              type="range"
              min="0"
              max="1"
              step=".01"
              value={x}
              onChange={(event) => setX(Number(event.target.value))}
            />
          </label>
          <label>
            Probe y{" "}
            <span className="readout" aria-hidden="true">
              {y.toFixed(2)}
            </span>
            <input
              type="range"
              min="0"
              max="1"
              step=".01"
              value={y}
              onChange={(event) => setY(Number(event.target.value))}
            />
          </label>
        </div>
        <label className="field">
          Point label
          <select
            value={label}
            onChange={(event) => setLabel(Number(event.target.value))}
          >
            <option value="0">Blue</option>
            <option value="1">Orange</option>
          </select>
        </label>
        <div className="actions">
          <button
            className="button"
            disabled={points.length >= 100}
            onClick={() => setPoints([...points, { x, y, label, group: 0 }])}
          >
            Add at probe
          </button>
          <button
            className="button"
            disabled={!points.length}
            onClick={() => setPoints(points.slice(0, -1))}
          >
            Remove last
          </button>
        </div>
        <div className="actions">
          <button
            className="button"
            onClick={() => setPoints(dataset(38, 0, 0.23, 98))}
          >
            Load noisy sample
          </button>
          <button
            className="button"
            onClick={() =>
              setPoints(
                dataset(40, 0, 0, 61)
                  .filter((item) => item.label === 0)
                  .concat(
                    defaultTraining
                      .filter((item) => item.label === 1)
                      .slice(0, 3),
                  ),
              )
            }
          >
            Load imbalanced sample
          </button>
        </div>
        <label className="field">
          Neighbors (k)
          <select
            value={k}
            onChange={(event) => setK(Number(event.target.value))}
          >
            {[1, 3, 5, 9].map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
        <button
          className="button button-accent"
          disabled={!points.length}
          onClick={() => {
            setModel({ points, k });
            onRun?.();
          }}
        >
          Train classifier
        </button>
        <div aria-live="polite" className="result">
          <strong>{points.length} editable examples</strong>
          <p>
            {report
              ? "Probe predicted " +
                (result ? "orange" : "blue") +
                " · " +
                percent(report.accuracy) +
                " accuracy on 90 unseen examples."
              : "Train to reveal decision regions and test accuracy."}
          </p>
          {model && (model.points !== points || model.k !== k) && (
            <p>Settings changed. Train again to update the boundary.</p>
          )}
        </div>
      </div>
    </div>
  );
}

const terms = [
  { name: "violin", x: 0.2, y: 0.24 },
  { name: "cello", x: 0.34, y: 0.36 },
  { name: "flute", x: 0.44, y: 0.17 },
  { name: "pencil", x: 0.7, y: 0.69 },
  { name: "pen", x: 0.82, y: 0.61 },
  { name: "notebook", x: 0.56, y: 0.78 },
  { name: "guitar", x: 0.25, y: 0.52 },
  { name: "brush", x: 0.78, y: 0.83 },
];
function Representations({ onRun }: Run) {
  const [first, setFirst] = useState(0),
    [second, setSecond] = useState(1);
  const a = terms[first],
    b = terms[second];
  const change = (value: number, target: "first" | "second") => {
    (target === "first" ? setFirst : setSecond)(value);
    onRun?.();
  };
  return (
    <div className="sim-split">
      <div className="plot embedding">
        <svg
          viewBox="0 0 360 298"
          role="img"
          aria-label={
            a.name +
            " and " +
            b.name +
            " compared on an illustrative two-dimensional map"
          }
        >
          <defs>
            <pattern
              id="embed-grid"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1" fill="var(--dim)" />
            </pattern>
          </defs>
          <rect
            width="360"
            height="298"
            fill="url(#embed-grid)"
            opacity=".35"
          />
          <line
            x1={a.x * 360}
            y1={a.y * 298}
            x2={b.x * 360}
            y2={b.y * 298}
            stroke="var(--accent-text)"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          {terms.map((term, index) => (
            <g key={term.name}>
              <circle
                cx={term.x * 360}
                cy={term.y * 298}
                r={index === first || index === second ? 6 : 4}
                fill={
                  index === first || index === second
                    ? "var(--accent-text)"
                    : "var(--dim)"
                }
              />
              <text x={term.x * 360 + 8} y={term.y * 298 - 7} fill="var(--ink)">
                {term.name}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <div className="sim-controls">
        <label className="field">
          First word
          <select
            value={first}
            onChange={(event) => change(Number(event.target.value), "first")}
          >
            {terms.map((term, index) => (
              <option key={term.name} value={index}>
                {term.name}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Second word
          <select
            value={second}
            onChange={(event) => change(Number(event.target.value), "second")}
          >
            {terms.map((term, index) => (
              <option key={term.name} value={index}>
                {term.name}
              </option>
            ))}
          </select>
        </label>
        <div className="result" aria-live="polite">
          <strong>
            {Math.hypot(a.x - b.x, a.y - b.y).toFixed(3)} units apart
          </strong>
          <p>
            Euclidean distance between positions on normalized axes. Compare
            violin–cello with violin–pen.
          </p>
        </div>
      </div>
    </div>
  );
}

export function EvidenceLibrary() {
  const [active, setActive] = useState("A");
  const source = evidence.find((item) => item.id === active)!;
  return (
    <div className="evidence-library">
      <div className="actions">
        {evidence.map((item) => (
          <button
            type="button"
            className="button"
            key={item.id}
            aria-pressed={item.id === active}
            onClick={() => setActive(item.id)}
          >
            Source {item.id}
          </button>
        ))}
      </div>
      <div className="example" aria-live="polite">
        <strong>{source.title}</strong>
        <p>{source.text}</p>
      </div>
    </div>
  );
}

function Grounding({ onRun }: Run) {
  const [query, setQuery] = useState("shade bench temperature");
  const [submitted, setSubmitted] = useState<string | null>(null);
  const results = submitted ? retrieve(submitted) : [];
  return (
    <>
      <form
        className="search-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (query.trim()) {
            setSubmitted(query);
            if (retrieve(query).length) onRun?.();
          }
        }}
      >
        <label className="field">
          Question for the evidence library
          <input
            value={query}
            maxLength={250}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <button className="button button-accent" disabled={!query.trim()}>
          Retrieve passages
        </button>
      </form>
      <div aria-live="polite">
        {submitted !== null && (
          <div className="retrieval">
            <strong>
              {results.length
                ? results.length + " matching passages"
                : "No passages match that wording"}
            </strong>
            {results.map((item) => (
              <article key={item.id}>
                <h3>
                  {item.id} · {item.title}{" "}
                  <small>{item.score.toFixed(3)} similarity</small>
                </h3>
                <p>{item.text}</p>
              </article>
            ))}
            {!results.length && (
              <p>Try “bench temperature” or “electricity use”.</p>
            )}
          </div>
        )}
      </div>
      <EvidenceLibrary />
      <div className="drafts">
        <div className="example">
          <strong>Supported by source A</strong>
          <p>
            In a single comparison, the shaded bench measured 27 °C and the
            sunlit bench 31 °C.
          </p>
        </div>
        <div className="example">
          <strong>Unsupported by sources A–C</strong>
          <p>
            Shade reduced classroom electricity use. Source C says electricity
            was not measured.
          </p>
        </div>
      </div>
    </>
  );
}

function Bias({
  onRun,
  requireComparison,
}: Run & { requireComparison?: boolean }) {
  const [share, setShare] = useState(0.1),
    [noise, setNoise] = useState(0.08);
  const [settings, setSettings] = useState({ share: 0.1, noise: 0.08 });
  const [baseline, setBaseline] = useState<{
    a: number | null;
    b: number | null;
    share: number;
    noise: number;
  } | null>(null);
  const train = useMemo(
    () => dataset(120, settings.share, settings.noise, 51),
    [settings],
  );
  const metrics = useMemo(
    () => ({
      all: evaluate(train, heldOut, 5),
      a: evaluate(
        train,
        heldOut.filter((point) => !point.group),
        5,
      ),
      b: evaluate(
        train,
        heldOut.filter((point) => point.group),
        5,
      ),
    }),
    [train],
  );
  return (
    <div className="sim-split bias-split">
      <Grid points={train} training={train} k={5} />
      <div className="sim-controls">
        <label>
          Group B share{" "}
          <span className="readout" aria-hidden="true">
            {percent(share)}
          </span>
          <input
            type="range"
            min=".05"
            max=".95"
            step=".05"
            value={share}
            aria-valuetext={percent(share)}
            onChange={(event) => setShare(Number(event.target.value))}
          />
        </label>
        <label>
          Training label noise{" "}
          <span className="readout" aria-hidden="true">
            {percent(noise)}
          </span>
          <input
            type="range"
            min="0"
            max=".4"
            step=".01"
            value={noise}
            aria-valuetext={percent(noise)}
            onChange={(event) => setNoise(Number(event.target.value))}
          />
        </label>
        <div className="actions">
          <button
            className="button button-accent"
            onClick={() => {
              setSettings({ share, noise });
              if (
                !requireComparison ||
                (baseline &&
                  baseline.share !== share &&
                  baseline.noise === noise)
              )
                onRun?.();
            }}
          >
            Run comparison
          </button>
          <button
            className="button"
            onClick={() =>
              setBaseline({
                a: metrics.a.accuracy,
                b: metrics.b.accuracy,
                ...settings,
              })
            }
          >
            Save baseline
          </button>
        </div>
        <div className="result" aria-live="polite">
          <strong>Held-out performance</strong>
          {(share !== settings.share || noise !== settings.noise) && (
            <p>Controls changed. Run the comparison to apply them.</p>
          )}
          <table>
            <thead>
              <tr>
                <th scope="col">Group</th>
                <th scope="col">Train</th>
                <th scope="col">Test</th>
                <th scope="col">Acc.</th>
                <th scope="col">Prec.</th>
                <th scope="col">Recall</th>
              </tr>
            </thead>
            <tbody>
              {(
                [
                  ["All", 120, 180, metrics.all],
                  ["A", train.filter((p) => !p.group).length, 90, metrics.a],
                  ["B", train.filter((p) => p.group).length, 90, metrics.b],
                ] as const
              ).map(([name, count, testCount, score]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{count}</td>
                  <td>{testCount}</td>
                  <td>{percent(score.accuracy)}</td>
                  <td>{percent(score.precision)}</td>
                  <td>{percent(score.recall)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {baseline && (
            <p>
              Baseline at {percent(baseline.share)} group B and{" "}
              {percent(baseline.noise)} noise gave {percent(baseline.a)} for A
              and {percent(baseline.b)} for B.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
