# method

Method teaches AI literacy to students in grades 9–12 through twelve lessons, six interactive browser labs, and three applied missions. It is a static Next.js application. Simulations and assessment run locally, and progress stays in the current browser.

## Run locally

Use Node 22 or later.

```sh
npm ci
npm run dev
```

Open the URL printed by Next.js. For a production-equivalent local preview of the static files:

```sh
npm run build
npm run preview
```

The preview listens at `127.0.0.1:4173`. The development and preview commands serve files for inspection. The site itself requires only static hosting.

## Verify

```sh
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Use `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to point Playwright at an installed Chromium executable. Enable the additional browser projects with `METHOD_CROSS_BROWSER=1` after installing Playwright Firefox and WebKit. See [testing notes](docs/TESTING.md).

## Deploy to Vercel or another static host

Import this repository in Vercel. Set the project root to the directory containing this README, use the **Other** framework preset, set the build command to `npm run build`, and set the output directory to `out`. The install command may use `npm ci`. Verify the public access settings before publishing a competition-facing site.

On another static host, publish the contents of `out/`. The host should serve directory indexes and use `404.html` for unknown addresses. The build generates directory-based paths so lessons, labs, and missions can open directly and on refresh.

No environment variables are needed for the app. For canonical sitemap and social preview URLs, set the optional `METHOD_SITE_ORIGIN` to the deployed origin, such as your actual custom domain, before building. Vercel can supply its production domain through the standard system environment variable automatically.

## Project notes

- [Architecture](docs/ARCHITECTURE.md)
- [Curriculum](docs/CURRICULUM.md)
- [Design](DESIGN.md)
- [Sources and licensing](docs/SOURCES.md)
- [AI use record](public/documents/ai-usage-log.txt)
- [Webmaster rubric alignment](public/documents/rubric.txt)

The public References page links to the 2026–2027 challenge, event rules, source materials, and unsigned worksheets. The student team must confirm eligibility with its advisor, produce and verify its own contributions, and replace the worksheets with the completed official PDFs before submission. See the [Texas TSA copyright and AI policy](https://texastsa.org/wp-content/uploads/2026/10/Copyright-AI-and-Uniqueness-of-Student-Work.pdf).
