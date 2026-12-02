"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { glossary } from "../content/glossary";
import { lessonUrl } from "../lib/progress";

export function Glossary() {
  const [query, setQuery] = useState("");
  const terms = glossary
    .filter((term) =>
      [term.term, term.aliases, term.definition].some((value) =>
        value?.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    )
    .sort((a, b) => a.term.localeCompare(b.term));
  return (
    <>
      <label className="field glossary-search">
        Find a term
        <div>
          <Search size={19} />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search terms and aliases"
          />
        </div>
      </label>
      <p className="hint" role="status">
        {terms.length} {terms.length === 1 ? "term" : "terms"}
      </p>
      {terms.length ? (
        <dl className="glossary-grid">
          {terms.map((item) => (
            <div
              key={item.term}
              id={item.term.toLowerCase().replaceAll(" ", "-")}
              className="glossary-entry"
            >
              <dt>{item.term}</dt>
              <dd>{item.definition}</dd>
              <dd className="muted">{item.example}</dd>
              <dd>
                <Link className="text-link" href={lessonUrl(item.lesson)}>
                  {item.lesson.title} <ArrowUpRight size={15} />
                </Link>
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <div className="example">
          <h2>No matching terms</h2>
          <p>Try a broader term such as “probability”, “AI”, or “test”.</p>
          <button className="button" onClick={() => setQuery("")}>
            Clear search
          </button>
        </div>
      )}
    </>
  );
}
