import { labs, modules } from "../content/catalog";
import { lessons } from "../content/lessons";
import { missions } from "../content/missions";
export const pages = [
  { slug: ["learn"], title: "Learn" },
  { slug: ["learn", "review"], title: "Review mistakes" },
  ...modules.map((module) => ({
    slug: ["learn", module.id],
    title: module.title,
  })),
  ...lessons.map((lesson) => ({
    slug: ["learn", lesson.module, lesson.id],
    title: lesson.title,
  })),
  { slug: ["labs"], title: "Labs" },
  ...labs.map((lab) => ({ slug: ["labs", lab.id], title: lab.title })),
  { slug: ["missions"], title: "Missions" },
  ...missions.map((mission) => ({
    slug: ["missions", mission.id],
    title: mission.title,
  })),
  { slug: ["progress"], title: "Your progress" },
  { slug: ["glossary"], title: "Glossary" },
  { slug: ["references"], title: "References" },
  { slug: ["about"], title: "About Method" },
  { slug: ["accessibility"], title: "Accessibility" },
];
