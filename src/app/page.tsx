import Link from "next/link";
import {
  BookOpen,
  FlaskConical,
  Target,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";
import { modules, labs } from "../content/catalog";
import { lessons } from "../content/lessons";
import { missions } from "../content/missions";
import { HomeStage } from "../components/home-stage";
import { PathwayFigure } from "../components/visuals";
import { LabArtwork } from "../components/lab-artwork";
import { ProgressSummary } from "../components/progress-ui";

export default function Home() {
  return (
    <>
      <HomeStage />
      <div className="overview-band">
        <div className="container overview-inner">
          <Link href="/learn/">
            <BookOpen size={17} />
            <span>
              <strong>{lessons.length}</strong> lessons
            </span>
          </Link>
          <Link href="/labs/">
            <FlaskConical size={17} />
            <span>
              <strong>{labs.length}</strong> interactive labs
            </span>
          </Link>
          <Link href="/missions/">
            <Target size={17} />
            <span>
              <strong>{missions.length}</strong> applied missions
            </span>
          </Link>
          <Link href="/progress/">
            <ChartNoAxesColumnIncreasing size={17} />
            <span>Track your progress</span>
          </Link>
        </div>
      </div>
      <section className="container home-section">
        <div className="section-heading">
          <h2>Learning pathways</h2>
          <Link className="text-link" href="/learn/">
            View curriculum
          </Link>
        </div>
        <div className="path-grid">
          {modules.map((module, index) => (
            <Link
              className={"path-card " + module.color}
              key={module.id}
              href={"/learn/" + module.id + "/"}
            >
              <div className="path-art">
                <PathwayFigure index={index} />
              </div>
              <div className="path-copy">
                <span className="path-meta">
                  {module.name} ·{" "}
                  {lessons.filter((item) => item.module === module.id).length}{" "}
                  lessons
                </span>
                <div className="path-title">
                  <h3>{module.title}</h3>
                </div>
                <p>{module.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="home-labs">
        <div className="container home-section">
          <div className="section-heading">
            <h2>Inside the lab</h2>
            <Link className="text-link" href="/labs/">
              All experiments
            </Link>
          </div>
          <div className="feature-rows">
            {labs.slice(0, 3).map((lab) => {
              return (
                <Link key={lab.id} href={"/labs/" + lab.id + "/"}>
                  <div className="feature-icon">
                    <LabArtwork id={lab.id} />
                  </div>
                  <div>
                    <h3>{lab.title}</h3>
                    <p>{lab.summary}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="container home-section home-progress">
        <div>
          <h2>Pick up where you left off</h2>
          <p>Your activity is saved in the browser as you work.</p>
          <Link className="text-link" href="/progress/">
            View your progress
          </Link>
        </div>
        <ProgressSummary />
      </section>
    </>
  );
}
