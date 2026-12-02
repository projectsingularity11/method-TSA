"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, Award, Download, Upload } from "lucide-react";
import { labs, modules } from "../content/catalog";
import { lessons } from "../content/lessons";
import { missions } from "../content/missions";
import { lessonUrl, parseProgress, useProgress } from "../lib/progress";

export function ProgressSummary() {
  const data = useProgress((state) => state.data);
  const completed = lessons.filter(
    (item) => data.lessons[item.id]?.completed,
  ).length;
  return (
    <div className="summary-panel">
      <div>
        <strong>
          {completed}
          <small> / {lessons.length}</small>
        </strong>
        <span>Lessons completed</span>
      </div>
      <progress
        value={completed}
        max={lessons.length}
        aria-label="Lesson completion"
      />
      <div className="summary-foot">
        <span>
          {Object.keys(data.labs).length} of {labs.length} labs
        </span>
        <span>
          {Object.keys(data.missions).length} of {missions.length} missions
          attempted
        </span>
      </div>
    </div>
  );
}

const linksTo = [
  [],
  ["Machine learning"],
  ["Machine learning"],
  ["Machine learning"],
  [],
  ["Prompt"],
  ["Prompt"],
  ["Grounding", "Transfer"],
  ["Softmax", "Grounding"],
  ["Generalization"],
  ["Prompt"],
  ["Data minimization", "Transfer"],
];
function dateTime(date: string) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(
    new Date(date),
  );
}

export function ProgressPage() {
  const { data, reset, replace, storageError } = useProgress();
  const [notice, setNotice] = useState("");
  const [incoming, setIncoming] = useState<ReturnType<
    typeof parseProgress
  > | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const importDialog = useRef<HTMLDialogElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const next =
    lessons.find(
      (item) =>
        data.lessons[item.id]?.started && !data.lessons[item.id]?.completed,
    ) ?? lessons.find((item) => !data.lessons[item.id]?.completed);
  const nextTransfer = lessons.find(
    (item) =>
      data.lessons[item.id]?.completed && !data.lessons[item.id]?.transferred,
  );
  const nextLab = labs.find((item) => !data.labs[item.id]);
  const nextMission = missions.find(
    (item) => !data.missions[item.id]?.transfer,
  );
  const milestones = [
    {
      label: "First experiment",
      detail: "Run and interpret any lab",
      earned: Object.keys(data.labs).length > 0,
    },
    {
      label: "Evidence editor",
      detail: "Earn full marks in the research assistant mission",
      earned: data.missions["unreliable-research-assistant"]?.score === 100,
    },
    {
      label: "Across the curriculum",
      detail: "Complete at least one lesson in each pathway",
      earned: modules.every((module) =>
        lessons.some(
          (item) =>
            item.module === module.id && data.lessons[item.id]?.completed,
        ),
      ),
    },
  ];
  const activity = [
    ...lessons.flatMap((item) => {
      const record = data.lessons[item.id];
      return record
        ? [
            {
              title: item.title,
              verb: record.transferred
                ? "Mastered concept"
                : record.completed
                  ? "Completed lesson"
                  : record.practiced
                    ? "Practiced lesson"
                    : "Started lesson",
              date:
                record.transferred ??
                record.completed ??
                record.practiced ??
                record.started,
              url: lessonUrl(item),
            },
          ]
        : [];
    }),
    ...labs.flatMap((item) =>
      data.labs[item.id]
        ? [
            {
              title: item.title,
              verb: "Completed lab",
              date: data.labs[item.id],
              url: "/labs/" + item.id + "/",
            },
          ]
        : [],
    ),
    ...missions.flatMap((item) =>
      data.missions[item.id]
        ? [
            {
              title: item.title,
              verb: "Reviewed mission",
              date: data.missions[item.id].date,
              url: "/missions/" + item.id + "/",
            },
          ]
        : [],
    ),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 7);
  function exportProgress() {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "method-progress.json";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    setNotice("Progress export downloaded.");
  }
  async function read(file: File) {
    try {
      if (file.size > 1_000_000) throw new Error("File too large");
      setIncoming(parseProgress(JSON.parse(await file.text())));
      importDialog.current?.showModal();
    } catch {
      setNotice(
        "This file could not be imported. Choose a valid Method progress JSON export.",
      );
    }
  }
  return (
    <>
      <div className="progress-top">
        <ProgressSummary />
        <div className="next-panel">
          <h2>{next ? "Continue learning" : "Keep practicing"}</h2>
          {next ? (
            <Link className="text-link" href={lessonUrl(next)}>
              {next.title} <ArrowRight size={17} />
            </Link>
          ) : nextTransfer ? (
            <Link
              className="text-link"
              href={lessonUrl(nextTransfer) + "#transfer"}
            >
              Transfer practice for {nextTransfer.title}{" "}
              <ArrowRight size={17} />
            </Link>
          ) : nextLab ? (
            <Link className="text-link" href={"/labs/" + nextLab.id + "/"}>
              {nextLab.title} <ArrowRight size={17} />
            </Link>
          ) : nextMission ? (
            <Link
              className="text-link"
              href={"/missions/" + nextMission.id + "/"}
            >
              {nextMission.title} <ArrowRight size={17} />
            </Link>
          ) : (
            <p>Every lesson, lab, and transfer task is complete.</p>
          )}
        </div>
      </div>
      <section className="progress-section">
        <h2>Pathway completion</h2>
        <div className="path-grid">
          {modules.map((module) => {
            const items = lessons.filter((item) => item.module === module.id);
            const done = items.filter(
              (item) => data.lessons[item.id]?.completed,
            ).length;
            return (
              <article className="plain-panel" key={module.id}>
                <h3>{module.title}</h3>
                <p>
                  {done} / {items.length} lessons
                </p>
                <progress
                  value={done}
                  max={items.length}
                  aria-label={module.title + " completion"}
                />
                <p>
                  {items.reduce(
                    (sum, item) => sum + (data.lessons[item.id]?.attempts ?? 0),
                    0,
                  )}{" "}
                  knowledge-check attempts
                </p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="progress-section">
        <h2>Concept mastery map</h2>
        <p className="muted">
          Follow the prerequisite links to see how ideas connect. Mastery comes
          from a completed concept lesson and a passed independent transfer
          question for that concept.
        </p>
        <div className="concept-grid">
          {modules.map((module, moduleIndex) => (
            <div key={module.id} className="concept-column">
              <h3>{module.name}</h3>
              {module.concepts.map((concept, index) => {
                const entry = lessons.filter(
                  (item) => item.module === module.id,
                )[index];
                const record = data.lessons[entry.id];
                const mastered = record?.transferred;
                const status = mastered
                  ? "Mastered"
                  : record?.completed
                    ? "Demonstrated"
                    : record?.practiced
                      ? "Practiced"
                      : record
                        ? "Introduced"
                        : "Unstarted";
                return (
                  <article
                    id={concept.toLowerCase().replaceAll(" ", "-")}
                    key={concept}
                    className="concept"
                  >
                    <div>
                      <Link href={lessonUrl(entry)}>{concept}</Link>
                      <small
                        className={
                          "status " + (status === "Unstarted" ? "" : "attained")
                        }
                      >
                        {status}
                      </small>
                    </div>
                    {linksTo[moduleIndex * 4 + index].length > 0 && (
                      <p>
                        Builds on{" "}
                        {linksTo[moduleIndex * 4 + index].map(
                          (prerequisite, i) => (
                            <span key={prerequisite}>
                              {i ? ", " : ""}
                              <a
                                href={
                                  "#" +
                                  prerequisite
                                    .toLowerCase()
                                    .replaceAll(" ", "-")
                                }
                              >
                                {prerequisite}
                              </a>
                            </span>
                          ),
                        )}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </section>
      <section className="progress-section">
        <h2>Milestones</h2>
        <div className="path-grid">
          {milestones.map((item) => (
            <article className="plain-panel milestone" key={item.label}>
              <Award size={22} />
              <h3>{item.label}</h3>
              <p>{item.detail}</p>
              <span className={"status " + (item.earned ? "attained" : "")}>
                {item.earned ? "Earned" : "To earn"}
              </span>
            </article>
          ))}
        </div>
      </section>
      <div className="progress-top progress-section">
        <section>
          <h2>Mission results</h2>
          {missions.map((item) => (
            <div className="activity-row" key={item.id}>
              <Link href={"/missions/" + item.id + "/"}>{item.title}</Link>
              <span>
                {data.missions[item.id]
                  ? data.missions[item.id].score +
                    "% · Transfer " +
                    (data.missions[item.id].transfer ? "passed" : "pending")
                  : "Unstarted"}
              </span>
            </div>
          ))}
        </section>
        <section>
          <h2>Recent activity</h2>
          {activity.length ? (
            activity.map((item) => (
              <div className="activity-row" key={item.url}>
                <div>
                  <span>{item.verb}</span>
                  <br />
                  <Link href={item.url}>{item.title}</Link>
                </div>
                <time dateTime={item.date}>{dateTime(item.date)}</time>
              </div>
            ))
          ) : (
            <p className="muted">
              Activity appears after you open a lesson, complete a lab, or
              finish a mission.
            </p>
          )}
        </section>
      </div>
      <section className="progress-section data-tools">
        <h2>Your data</h2>
        <p>
          Progress lives in this browser. Export a copy before clearing site
          data or moving to another device.
        </p>
        <div className="actions">
          <button className="button" onClick={exportProgress}>
            <Download size={16} /> Export JSON
          </button>
          <button className="button" onClick={() => file.current?.click()}>
            <Upload size={16} /> Import JSON
          </button>
          <button
            className="button danger-text"
            onClick={() => dialog.current?.showModal()}
          >
            Reset progress
          </button>
        </div>
        <input
          ref={file}
          type="file"
          accept=".json,application/json"
          hidden
          onChange={(event) => {
            const selected = event.target.files?.[0];
            event.target.value = "";
            if (selected) void read(selected);
          }}
        />
        <p role="status">
          {storageError
            ? "Browser storage is unavailable or the saved data is unreadable. Export your current progress or reset to start fresh."
            : notice}
        </p>
        <dialog ref={dialog} aria-labelledby="reset-title">
          <h2 id="reset-title">Reset progress?</h2>
          <p>This deletes your saved Method activity from this browser.</p>
          <form className="actions" method="dialog">
            <button className="button" autoFocus>
              Cancel
            </button>
            <button
              className="button button-accent"
              onClick={() => {
                reset();
                setNotice("Progress reset.");
              }}
            >
              Reset progress
            </button>
          </form>
        </dialog>
        <dialog ref={importDialog} aria-labelledby="import-title">
          <h2 id="import-title">Replace current progress?</h2>
          <p>
            The imported activity will replace the progress saved in this
            browser.
          </p>
          <form className="actions" method="dialog">
            <button className="button" autoFocus>
              Cancel
            </button>
            <button
              className="button button-dark"
              onClick={() => {
                if (incoming) {
                  replace(incoming);
                  setNotice("Progress imported.");
                  setIncoming(null);
                }
              }}
            >
              Import progress
            </button>
          </form>
        </dialog>
      </section>
    </>
  );
}
