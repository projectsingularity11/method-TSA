# Verification

Run `npm run lint`, `npm test`, `npm run build`, and `npm run test:e2e` in that order. Browser checks serve the exported `out/` tree.

- Vitest tests Unicode token boundaries, stable softmax, seeded samples, nearest neighbors, undefined metrics, retrieval, assessment rules, content and routes, and progress migration and persistence.
- Playwright tests direct route access, 404, all six labs, lesson and transfer completion, all three missions, local import/export/reset, mobile navigation, themes, glossary search, and references.
- The accessibility test captures six layouts and checks for runtime errors, horizontal overflow, and axe violations under WCAG 2.0 and 2.1 A/AA tags. Automated checks complement keyboard and visual review.

For installed Playwright browsers, use `npx playwright install chromium firefox webkit` and run `METHOD_CROSS_BROWSER=1 npm run test:e2e`. In this Cloud environment the Playwright Firefox download returned HTTP 403. Edge and Safari-specific verification are still part of the team’s final deployment review.

## December 2, 2026 run

Rendered and reviewed the homepage at 1920 × 1080, 1440 × 900, 1280 × 800, 768 × 1024, and 390 × 844. Reviewed the curriculum, lesson, all six labs, three missions, glossary, progress, references and mobile menu in Chromium. The selected light and dark layouts passed the automated axe WCAG 2.0 and 2.1 A/AA checks. This does not certify full WCAG conformance.

On a cold local static preview with Chromium, 390 × 844 viewport, 4× CPU slowdown, 150 ms latency and approximately 1.6 Mbit/s download:

| Route              | Largest contentful paint | Cumulative layout shift | Slowest observed test interaction |
| ------------------ | ------------------------ | ----------------------- | --------------------------------- |
| Home               | 0.98 s                   | 0.004                   | 144 ms                            |
| Learn              | 1.01 s                   | 0.041                   | Not probed                        |
| Classification lab | 0.81 s                   | 0.0004                  | 184 ms                            |

The interaction column reports the sampled Event Timing durations for the demo and classifier controls. These are controlled local measurements, rather than field INP or a Lighthouse score. Repeat against the final deployed origin.
