import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FlaskConical,
  Target,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";
import { modules, labs } from "../content/catalog";
import { lessons } from "../content/lessons";
import { missions } from "../content/missions";
import { Probability } from "../components/probability";
import { PathwayFigure, labIcons } from "../components/visuals";
import { ProgressSummary } from "../components/progress-ui";

export default function Home() {
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <h1>
            Understand
            <br /> how <em>AI works</em>
          </h1>
          <p>
            Explore artificial intelligence through interactive experiments,
            practical lessons, and real-world decisions.
          </p>
          <div className="actions">
            <Link className="button button-accent" href="/learn/">
              Start learning <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link" href="/labs/">
              Explore the labs <ArrowRight size={17} />
            </Link>
          </div>
        </div>
        <Probability compact />
      </section>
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
            View curriculum <ArrowUpRight size={17} />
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
                  <ArrowUpRight size={19} />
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
              All experiments <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="feature-rows">
            {labs.slice(0, 3).map((lab, index) => {
              const Icon = labIcons[index];
              return (
                <Link key={lab.id} href={"/labs/" + lab.id + "/"}>
                  <div className="feature-icon">
                    <Icon size={21} />
                  </div>
                  <div>
                    <h3>{lab.title}</h3>
                    <p>{lab.summary}</p>
                  </div>
                  <ArrowUpRight size={18} />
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
            View your progress <ArrowRight size={17} />
          </Link>
        </div>
        <ProgressSummary />
      </section>
    </>
  );
}
