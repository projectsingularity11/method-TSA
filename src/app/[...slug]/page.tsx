import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock,
  FileText,
} from "lucide-react";
import {
  labs,
  modules,
  sources,
  sourcesAccessDate,
  type Source,
} from "../../content/catalog";
import { lessons } from "../../content/lessons";
import { missions } from "../../content/missions";
import { siteOrigin } from "../../lib/site-origin";
import { pages } from "../../lib/routes";
import {
  Breadcrumb,
  LabWorkspace,
  LessonWorkspace,
  MissionWorkspace,
  PageIntro,
} from "../../components/workspaces";
import { LabStatus, LessonStatus } from "../../components/status";
import { ProgressPage } from "../../components/progress-ui";
import { Glossary } from "../../components/glossary-ui";
import { LabArtwork, MissionArtwork } from "../../components/lab-artwork";
import { Pip } from "../../components/identity";
import { PathwayFigure } from "../../components/visuals";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return pages.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = pages.find((item) => item.slug.join("/") === slug.join("/"));
  return page
    ? {
        title: page.title,
        openGraph: {
          title: page.title + " | Method",
          ...(siteOrigin
            ? {
                images: [
                  {
                    url: siteOrigin + "/method-social.png",
                    width: 1200,
                    height: 630,
                  },
                ],
              }
            : {}),
        },
      }
    : { title: "Page unavailable" };
}
const eventLinks = [
  [
    "National TSA annual challenge",
    "https://tsaweb.org/competitions/themes-and-problems?hspage=4",
  ],
  [
    "2027 and 2028 Webmaster event guide",
    "https://www.pca-tsa.org/HS/HS%20-%20Webmaster.pdf",
  ],
  [
    "Texas TSA competitive events",
    "https://texastsa.org/high-school-competitive-events/",
  ],
  [
    "Texas TSA copyright and AI policy",
    "https://texastsa.org/wp-content/uploads/2026/10/Copyright-AI-and-Uniqueness-of-Student-Work.pdf",
  ],
];
const documents = [
  [
    "Student Copyright Checklist",
    "Student completion required",
    "/documents/student-copyright-checklist.pdf",
  ],
  [
    "Resources and AI Reflection",
    "Student completion required",
    "/documents/resources-ai-reflection.pdf",
  ],
  ["Development and AI use log", "Build record", "/documents/ai-usage-log.txt"],
  [
    "Webmaster rubric alignment",
    "Project evidence and open submission requirements",
    "/documents/rubric.txt",
  ],
];

export default async function Route({ params }: Props) {
  const { slug } = await params;
  const [route, middle, leaf] = slug;
  if (!pages.some((item) => item.slug.join("/") === slug.join("/"))) notFound();
  if (route === "learn" && leaf)
    return (
      <LessonWorkspace
        key={leaf}
        lesson={lessons.find((item) => item.id === leaf)!}
      />
    );
  if (route === "labs" && middle)
    return (
      <LabWorkspace
        key={middle}
        lab={labs.find((item) => item.id === middle)!}
      />
    );
  if (route === "missions" && middle)
    return (
      <MissionWorkspace
        mission={missions.find((item) => item.id === middle)!}
      />
    );
  const pathway = modules.find((item) => item.id === middle);
  if (route === "learn" && pathway) {
    const index = modules.indexOf(pathway);
    const items = lessons.filter((item) => item.module === pathway.id);
    return (
      <div className="container page">
        <Breadcrumb items={[["Learn", "/learn/"], [pathway.name]]} />
        <div className={"module-intro " + pathway.color}>
          <PageIntro title={pathway.title} description={pathway.description} />
          <PathwayFigure index={index} />
        </div>
        <nav className="tabs" aria-label="Learning pathways">
          {modules.map((item) => (
            <Link
              key={item.id}
              href={"/learn/" + item.id + "/"}
              aria-current={item.id === pathway.id ? "page" : undefined}
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="listing">
          {items.map((item, i) => (
            <Link
              key={item.id}
              href={"/learn/" + item.module + "/" + item.id + "/"}
            >
              <span className="list-index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2>{item.title}</h2>
                <p>{item.objective}</p>
              </div>
              <span className="list-tail">
                <LessonStatus id={item.id} />
                <span>
                  <Clock size={15} /> {item.minutes} min
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    );
  }
  if (route === "learn")
    return (
      <div className="container page">
        <Breadcrumb items={[["Learn"]]} />
        <PageIntro
          title="Learn by experimenting"
          description="Start with the fundamentals, then apply what you learn to real decisions about AI."
        />
        <div className="path-grid curriculum-grid">
          {modules.map((item, index) => (
            <article className={"path-card " + item.color} key={item.id}>
              <div className="path-art">
                <PathwayFigure index={index} />
              </div>
              <div className="path-copy">
                <span className="path-meta">{item.name}</span>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                <ol>
                  {lessons
                    .filter((entry) => entry.module === item.id)
                    .map((entry) => (
                      <li key={entry.id}>
                        <Link href={"/learn/" + item.id + "/" + entry.id + "/"}>
                          {entry.title}
                        </Link>
                        <LessonStatus id={entry.id} />
                      </li>
                    ))}
                </ol>
                <Link className="text-link" href={"/learn/" + item.id + "/"}>
                  Open pathway
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="page-callout">
          <BookOpen size={20} />
          <p>Looking for a specific concept?</p>
          <Link className="text-link" href="/glossary/">
            Search the glossary <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  if (route === "labs")
    return (
      <div className="container page catalog-page">
        <Breadcrumb items={[["Labs"]]} />
        <div className="catalog-heading">
          <PageIntro
            title="Interactive labs"
            description="Change a variable and see what happens."
          />
          <div className="catalog-guide">
            <Pip />
            <p>
              Start with Tokenization to see how a model breaks text into
              pieces.
            </p>
          </div>
        </div>
        <div className="lab-catalog">
          {labs.map((item) => (
            <Link
              className="lab-tile"
              key={item.id}
              href={"/labs/" + item.id + "/"}
            >
              <LabArtwork id={item.id} />
              <div className="lab-tile-copy">
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
                <LabStatus id={item.id} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    );
  if (route === "missions")
    return (
      <div className="container page catalog-page">
        <Breadcrumb items={[["Missions"]]} />
        <div className="catalog-heading">
          <PageIntro
            title="Applied missions"
            description="Make a decision, examine the evidence, and explain what you would do."
          />
          <div className="catalog-guide">
            <Pip mood="ready" />
            <p>Each mission ends with a new case to solve on your own.</p>
          </div>
        </div>
        <div className="mission-catalog">
          {missions.map((item, index) => (
            <article className="mission-feature" key={item.id}>
              <MissionArtwork index={index} />
              <div className="mission-feature-copy">
                <span className="path-meta">
                  {item.category} · {item.duration} min
                </span>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                <Link
                  className="button"
                  href={"/missions/" + item.id + "/"}
                  aria-label={"Open mission: " + item.title}
                >
                  Open mission
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  if (route === "progress")
    return (
      <div className="container page">
        <Breadcrumb items={[["Progress"]]} />
        <PageIntro
          title="Your progress"
          description="See what you have practiced, demonstrated, and applied independently."
        />
        <ProgressPage />
      </div>
    );
  if (route === "glossary")
    return (
      <div className="container page">
        <Breadcrumb items={[["Glossary"]]} />
        <PageIntro
          title="Glossary"
          description="Definitions and examples from the curriculum."
        />
        <Glossary />
      </div>
    );
  if (route === "references")
    return (
      <div className="container page">
        <Breadcrumb items={[["References"]]} />
        <PageIntro
          title="References"
          description="Curriculum sources, software credits, and Webmaster documentation."
        />
        <section className="reference-section">
          <h2>Curriculum sources</h2>
          <p>Source links checked {sourcesAccessDate}.</p>
          <div className="reference-list">
            {Object.entries(sources).map(([id, source]) => (
              <article key={id}>
                <div>
                  <span className="muted">
                    {source.organization}
                    {(source as Source).published
                      ? " · " + (source as Source).published
                      : ""}
                  </span>
                  <h3>
                    <a href={source.url}>
                      {source.title} <ArrowUpRight size={16} />
                    </a>
                  </h3>
                  <p>{source.use}</p>
                  <p>
                    {lessons
                      .filter((item) => item.source === id)
                      .map((item) => (
                        <Link
                          key={item.id}
                          href={"/learn/" + item.module + "/" + item.id + "/"}
                        >
                          {item.title}
                        </Link>
                      ))}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="reference-section">
          <h2>Competition documents</h2>
          <p>
            The two PDFs below are unsigned preparation worksheets. Replace them
            with the applicable official forms completed by the student team.
          </p>
          <div className="reference-list">
            {documents.map(([title, description, href]) => (
              <a className="document-link" key={href} href={href}>
                <FileText size={21} />
                <span>
                  <strong>{title}</strong>
                  <small>{description}</small>
                </span>
                <ArrowUpRight size={17} />
              </a>
            ))}
          </div>
          <ul>
            {eventLinks.map(([name, address]) => (
              <li key={address}>
                <a href={address}>{name}</a>
              </li>
            ))}
          </ul>
        </section>
        <section className="reference-section">
          <h2>Frameworks, fonts, and graphics</h2>
          <p>
            Method uses Next.js, React, TypeScript, Tailwind CSS, Motion,
            Zustand, Zod, Lucide, and KaTeX. Geist, Instrument Serif, and IBM
            Plex Mono are self-hosted under the SIL Open Font License. See the
            notices for package and font attribution.
          </p>
          <p>
            The logo, diagrams, fictional field notes, and synthetic datasets
            were created for this build. The linked third-party articles and
            examples remain on their original sites.
          </p>
          <p>
            <a href="/documents/third-party-notices.txt">Third-party notices</a>{" "}
            · <a href="/documents/design-references.txt">Design references</a>
          </p>
        </section>
      </div>
    );
  if (route === "about")
    return (
      <div className="container page">
        <Breadcrumb items={[["About"]]} />
        <PageIntro
          title="About Method"
          description="An interactive AI literacy project for grades 9–12."
        />
        <div className="reading">
          <section>
            <h2>How to use Method</h2>
            <p>
              Work through the three pathways in order or explore a lab first.
              Lessons introduce concepts, labs make the mechanics visible, and
              missions ask you to apply the ideas independently.
            </p>
          </section>
          <section>
            <h2>Simulations and privacy</h2>
            <p>
              The simulations run in your browser with authored examples and
              synthetic datasets. The site does not call a live AI service.
              Lesson, lab, and mission results remain in local browser storage.
              Free-form mission reasoning stays in memory for that attempt.
            </p>
          </section>
          <section>
            <h2>Webmaster project</h2>
            <p>
              Method addresses the 2026–2027 high-school AI learning portal
              challenge. The references page contains the applicable national
              guide, Texas policy, and development documentation.
            </p>
            <Link className="text-link" href="/references/">
              Project references <ArrowRight size={16} />
            </Link>
          </section>
        </div>
      </div>
    );
  return (
    <div className="container page">
      <Breadcrumb items={[["Accessibility"]]} />
      <PageIntro
        title="Accessibility"
        description="Use Method with a keyboard, touch, zoom, or your preferred color theme."
      />
      <div className="reading">
        <section>
          <h2>Navigation</h2>
          <p>
            Use the skip link to move directly to the page content. Tab through
            links and controls in reading order. Lesson outlines can be expanded
            with Enter or Space. Use your browser’s built-in zoom to enlarge
            content.
          </p>
        </section>
        <section>
          <h2>Experiments</h2>
          <p>
            Every graph has an accessible label. Numeric controls and textual
            results are available for the plots, and class markers use shapes as
            well as color. Range inputs support the arrow keys. Mission
            decisions and assessment feedback appear in the reading order.
          </p>
        </section>
        <section>
          <h2>Display preferences</h2>
          <p>
            Use the theme button in the navigation to switch between light and
            dark. Method honors your system’s reduced-motion preference.
          </p>
        </section>
      </div>
    </div>
  );
}
