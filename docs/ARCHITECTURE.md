# Architecture

## Static publication

The App Router exports a homepage and a closed set of curriculum and utility routes. The catch-all page validates slugs against the route registry and supplies static parameters for each route. Invalid addresses resolve to the custom 404. Browser scripts initialize interactions after the prerendered document loads.

## Content and calculations

`src/content` contains the source registry, pathways, lesson structures, transfer exercises, glossary, labs, and missions. Content validation tests cover source and lab links, ordering, assessment indices, and route uniqueness.

`src/lib/engine.ts` contains pure calculations. The tokenizer is an educational Unicode-aware grouping procedure. The probability lab uses a stable softmax with a positive temperature floor and an explicit seeded pseudorandom generator. The classifier computes Euclidean nearest-neighbor votes with a stable blue tie-break. A fixed synthetic holdout supports comparisons. Binary cosine retrieval ranks a small local source library. Data and outputs are labeled with their limits in the UI.

## Progress and privacy

The Zustand store hydrates browser-local progress after render and uses Zod validation for stored and imported records. Schema version 2 adds lesson transfer, with migration from versions 0 and 1. Missing data starts an empty record. Corrupt or unavailable storage is reported in Progress. JSON import validates known IDs, settings, dates, completion ordering, and mission scores before asking to replace the current record. Reset is a deliberate dialog action.

A started lesson is **Introduced**. A correct applied activity moves it to **Practiced**. Passing the knowledge check completes the lesson and marks the concept **Demonstrated**. After completion, a new independent transfer question can earn **Mastered**. A lab is completed after a real interaction and correct interpretation. A mission saves the outcome that passes transfer first, then the highest score among outcomes with the same transfer status. Draft text and intermediate decisions stay in memory.

Milestones are derived from meaningful progress. They recognize a completed lab, full marks in the research mission, or demonstrated learning in all three pathways. These are site-defined learning states rather than calibrated measurements of a learner.

No service receives course inputs, drafts, or progress. Source links intentionally navigate to external sites.
