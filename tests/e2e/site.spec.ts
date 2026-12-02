import { test, expect, type Page } from "@playwright/test";
import { pages } from "../../src/lib/routes";

test("every static learning page and support page renders directly", async ({
  page,
  request,
}) => {
  for (const route of pages) {
    const path = "/" + route.slug.join("/") + "/";
    expect((await request.get(path)).status(), path).toBe(200);
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  const response = await page.goto("/missing-method-page/");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "Page unavailable" }),
  ).toBeVisible();
});

test("learner demonstrates and transfers a concept, reloads, and moves progress via JSON", async ({
  page,
}) => {
  await page.goto("/learn/foundations/learning-from-data/");
  await expect(
    page.getByText("to unlock this lesson.", { exact: false }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Start lesson" })).toHaveCount(
    0,
  );
  await page.goto("/learn/foundations/what-is-ai/");
  await page.getByRole("button", { name: "Start lesson" }).click();
  await answer(page, ".course-screen", ["Generative system"]);
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await answer(page, ".course-screen", ["A timer sounds after 60 seconds"]);
  await page.reload();
  await expect(page.getByText("Correct", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await answer(page, ".course-screen", [
    "Its parameters were fit using examples",
    "It predicts for unseen examples using those learned parameters",
  ]);
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await answer(page, ".course-screen", [
    "The second kiosk uses labeled examples to learn how to handle new descriptions",
  ]);
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(
    page.getByText("Concept mastered", { exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByText("Lesson complete", { exact: true }),
  ).toBeVisible();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Progress" })
    .click();
  await expect(page.locator("#machine-learning")).toContainText("Mastered");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export JSON" }).click();
  const file = await download;
  const location = await file.path();
  expect(location).toBeTruthy();
  await page
    .getByRole("button", { name: "Reset progress", exact: true })
    .click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Cancel" })
    .click();
  await expect(page.locator("#machine-learning")).toContainText("Mastered");
  await page
    .getByRole("button", { name: "Reset progress", exact: true })
    .click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Reset progress" })
    .click();
  await expect(page.locator("#machine-learning")).toContainText("Unstarted");
  await page.locator("input[type=file]").setInputFiles({
    name: "invalid.json",
    mimeType: "application/json",
    buffer: Buffer.from('{"version":77}'),
  });
  await expect(page.getByRole("status")).toContainText("could not be imported");
  await page.locator("input[type=file]").setInputFiles(location!);
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Import progress" })
    .click();
  await expect(page.locator("#machine-learning")).toContainText("Mastered");
});

test("six lab workspaces operate and award completion after interpretation", async ({
  page,
}) => {
  await page.goto("/labs/tokenization/");
  await page.getByLabel("Text to tokenize").fill("toy !");
  await expect(page.getByLabel("Token sequence")).toContainText("␣");
  await answer(page, ".lab-follow", ["It increases by one"]);
  await expect(page.getByText("Lab completed", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(page.getByLabel("Text to tokenize")).toHaveValue(
    "The student opened their notebook!",
  );

  await page.goto("/labs/probability/");
  await page.getByRole("button", { name: "Sample 20 tokens" }).click();
  const sequence = await page.locator(".sequence").innerText();
  await page.getByRole("button", { name: "Reset" }).click();
  await page.getByRole("button", { name: "Sample 20 tokens" }).click();
  await expect(page.locator(".sequence")).toHaveText(sequence);
  await answer(page, ".lab-follow", [
    "It generally falls toward a uniform share",
  ]);

  await page.goto("/labs/classification/");
  await page.getByRole("button", { name: "Add at probe" }).click();
  await page.getByRole("button", { name: "Train classifier" }).click();
  await expect(page.getByText("23 editable examples")).toBeVisible();
  await expect(page.getByText(/accuracy on 90 unseen/)).toBeVisible();
  await answer(page, ".lab-follow", ["Neutral"]);

  await page.goto("/labs/representations/");
  await page.getByLabel("Second word").selectOption({ label: "violin" });
  await expect(page.getByText("0.000 units apart")).toBeVisible();
  await answer(page, ".lab-follow", ["They are close in this displayed space"]);

  await page.goto("/labs/grounding/");
  await page.getByRole("button", { name: "Retrieve passages" }).click();
  await expect(page.getByText(/matching passages/)).toBeVisible();
  await page.getByRole("button", { name: "Source C" }).click();
  await expect(
    page.getByText(/Air temperature and electricity use were outside/).last(),
  ).toBeVisible();
  await answer(page, ".lab-follow", ["No, it states that evidence is missing"]);

  await page.goto("/labs/bias/");
  await page.getByRole("button", { name: "Save baseline" }).click();
  await expect(page.getByText(/Baseline at 10% group B/)).toBeVisible();
  await page.getByRole("button", { name: "Run comparison" }).click();
  await expect(page.getByRole("table")).toBeVisible();
  await answer(page, ".lab-follow", ["The larger group’s score"]);
  await page.goto("/progress/");
  await expect(page.getByText("6 of 6 labs")).toBeVisible();
  await expect(
    page.locator(".milestone").filter({ hasText: "First experiment" }),
  ).toContainText("Earned");
});

test("mission feedback follows student decisions and saves independent transfer", async ({
  page,
}) => {
  await page.goto("/missions/learning-without-outsourcing/");
  await decide(page, ["Solve the real quiz and give me copy-ready steps"]);
  await decide(page, [
    "A made-up linear equation",
    "A request for one hint at a time",
  ]);
  await decide(page, [
    "Try a practice exercise without help first",
    "Ask for a focused hint about your sticking point",
    "Try a fresh problem on your own",
    "Check your fresh answer by substitution",
  ]);
  await page
    .getByLabel("Your independent reasoning")
    .fill("10 + 8 = 2x, so x = 9. Both sides equal 35.");
  await decide(page, ["x = 9"], true);
  await expect(
    page.getByText("75% · 3 of 4 decisions supported"),
  ).toBeVisible();
  await expect(page.getByText(/Independent transfer passed/)).toBeVisible();
  await expect(
    page.getByText(/That substitutes the assessed reasoning/),
  ).toBeVisible();
  await page.getByRole("link", { name: "View progress" }).click();
  await expect(page.getByText("75% · Transfer passed")).toBeVisible();
});

test("mobile navigation, theme persistence, glossary and home experiment", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: "method home" }).first(),
  ).toHaveText("method");
  await page.getByRole("button", { name: "Sample token" }).click();
  await expect(page.getByText(/^SAMPLED /)).toBeVisible();
  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Labs" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Interactive labs" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Glossary", exact: true }).click();
  await page.getByRole("searchbox").fill("HOLDOUT");
  await expect(page.getByText("Test set", { exact: true })).toBeVisible();
  await page.getByRole("searchbox").fill("xyz xyz");
  await expect(
    page.getByRole("heading", { name: "No matching terms" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.getByText("50 terms", { exact: true })).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

async function answer(page: Page, selector: string, choices: string[]) {
  const assessment = page.locator(selector);
  for (const item of choices)
    await assessment.getByText(item, { exact: true }).click();
  await assessment
    .getByRole("button", { name: "Check answer", exact: true })
    .click();
  await expect(assessment.getByText("Correct", { exact: true })).toBeVisible();
}
async function decide(page: Page, choices: string[], last = false) {
  for (const item of choices)
    await page.locator(".choices").getByText(item, { exact: true }).click();
  await page.getByRole("button", { name: "Submit decision" }).click();
  await page
    .getByRole("button", { name: last ? "Review case" : "Next step" })
    .click();
}

test("the research case links authored drafts to evidence and awards the editor milestone", async ({
  page,
}) => {
  await page.goto("/missions/unreliable-research-assistant/");
  await decide(page, [
    "The bench temperature difference",
    "The power savings",
    "The attendance improvement",
  ]);
  await page.getByRole("button", { name: "Sample token", exact: true }).click();
  await decide(page, [
    "Probability measures how plausible the continuation is under this model",
  ]);
  await decide(page, [
    "Use the provided records, cite a passage for each observation, and flag missing measurements",
  ]);
  await decide(page, ["Draft B"]);
  await page.getByRole("button", { name: "Source C" }).click();
  await expect(
    page.getByText("Harbor School measurement log", { exact: true }),
  ).toBeVisible();
  await decide(page, [
    "Classroom electricity use fell 20%",
    "Attendance improved after shade was introduced",
  ]);
  await decide(page, [
    "Fictional student name and email",
    "Invitation to inspect an individual attendance record",
  ]);
  await decide(page, [
    "An independently verified limited observation with the required disclosure",
  ]);
  await page
    .getByLabel("Your independent reasoning")
    .fill(
      "The 4 mL difference comes from one comparison, with no school-wide measurements.",
    );
  await decide(
    page,
    [
      "The containers differed by 4 mL in this comparison, with no measurement of school-wide use",
    ],
    true,
  );
  await expect(
    page.getByText("100% · 8 of 8 decisions supported"),
  ).toBeVisible();
  await page.getByRole("link", { name: "View progress" }).click();
  await expect(
    page.locator(".milestone").filter({ hasText: "Evidence editor" }),
  ).toContainText("Earned");
});

test("the model audit compares subgroup runs and records the deployment decision", async ({
  page,
}) => {
  await page.goto("/missions/biased-model/");
  await page.getByRole("button", { name: "Run comparison" }).click();
  await decide(page, ["It may provide too few examples of group B’s pattern"]);
  await page.getByRole("button", { name: "Run comparison" }).click();
  await expect(
    page.getByRole("button", { name: "Submit decision" }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Save baseline" }).click();
  await page.getByRole("slider", { name: "Group B share" }).fill("0.5");
  await page.getByRole("button", { name: "Run comparison" }).click();
  await expect(page.getByRole("row", { name: /^B / })).toContainText("60");
  await decide(page, [
    "Change representation while keeping noise and test data fixed",
  ]);
  await decide(page, [
    "Keep referrals human-reviewed and gather appropriate validation and appeal evidence",
  ]);
  await page
    .getByLabel("Your independent reasoning")
    .fill(
      "A was 72 of 80 and B was 10 of 20, so B missed half its eligible students.",
    );
  await decide(
    page,
    ["90% recall for A and 50% for B, with ten missed eligible students in B"],
    true,
  );
  await expect(
    page.getByText("100% · 4 of 4 decisions supported"),
  ).toBeVisible();
});

test("reference worksheets, social image and index files exist in the static output", async ({
  request,
}) => {
  for (const path of [
    "/robots.txt",
    "/sitemap.xml",
    "/method-social.png",
    "/favicon.svg",
    "/documents/student-copyright-checklist.pdf",
    "/documents/resources-ai-reflection.pdf",
    "/documents/ai-usage-log.txt",
    "/documents/third-party-notices.txt",
  ]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test("learner can use keyboard navigation and operate the live demo with reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const range = page.getByRole("slider", { name: /Temperature/ });
  await range.focus();
  await page.keyboard.press("ArrowRight");
  await expect(range).toHaveValue("1.05");
  expect(
    await page
      .locator(".signal-line")
      .evaluate((element) =>
        parseFloat(getComputedStyle(element).animationDuration),
      ),
  ).toBeLessThan(0.0001);
  const menu = page.getByRole("button", { name: "Open navigation" });
  await menu.focus();
  await page.keyboard.press("Enter");
  const labs = page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Labs" });
  await labs.focus();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(labs).toBeHidden();
});

test("homepage context and Pip hints respond independently", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Kitchen", exact: true }).click();
  await expect(page.locator(".instrument-prompt")).toContainText(
    "She sliced a fresh",
  );
  await expect(
    page.locator(".prob-row").filter({ hasText: "apple" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Sample token" }).click();
  await expect(
    page.getByText(/^SAMPLED (APPLE|LEMON|PEACH|TOMATO)$/),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Show Pip’s experiment hint" })
    .click();
  await expect(
    page.getByText("Try raising the temperature.", { exact: false }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Next hint" }).click();
  await expect(
    page.getByText("Sample twice at the same temperature.", { exact: false }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Hide Pip’s experiment hint" })
    .click();
  await expect(page.locator("#pip-home-hint")).toBeHidden();
});

test("tokenization presets expose whitespace and allow token inspection", async ({
  page,
}) => {
  await page.goto("/labs/tokenization/");
  await page.getByRole("button", { name: "wait !", exact: true }).click();
  const space = page.getByRole("button", { name: "␣", exact: true });
  await space.click();
  await expect(space).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByText("Token 2 of 3 · 1 Unicode code points"),
  ).toBeVisible();
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(page.getByLabel("Text to tokenize")).toHaveValue(
    "The student opened their notebook!",
  );
});

test("the Method wordmark opens above the experiment and Pip can glide", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Method", exact: true }),
  ).toBeVisible();
  expect(
    await page
      .locator("#prediction")
      .evaluate((el) => el.getBoundingClientRect().top),
  ).toBeGreaterThanOrEqual(899);
  const pip = page.getByRole("button", { name: "Make Pip glide" });
  await pip.click();
  await expect(pip.locator(".pip-glide")).toBeVisible();
  await page.getByRole("link", { name: "Try the demo" }).click();
  await expect(page).toHaveURL(/#prediction$/);
});

test("a missed answer returns at the end and remains available in the review", async ({
  page,
}) => {
  await page.goto("/learn/foundations/what-is-ai/");
  await page.getByRole("button", { name: "Start lesson" }).click();
  await page.getByText("Sensor reading", { exact: true }).click();
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.getByText("Review and try again later")).toBeVisible();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await answer(page, ".course-screen", ["A timer sounds after 60 seconds"]);
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await answer(page, ".course-screen", [
    "Its parameters were fit using examples",
    "It predicts for unseen examples using those learned parameters",
  ]);
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await answer(page, ".course-screen", [
    "The second kiosk uses labeled examples to learn how to handle new descriptions",
  ]);
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Try that again" }),
  ).toBeVisible();
  await answer(page, ".course-screen", ["Generative system"]);
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(page.getByText("75%", { exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Review mistakes" }).click();
  await expect(page.getByText("1 exercise remaining")).toBeVisible();
  await answer(page, ".course-screen", ["Generative system"]);
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "You’re all caught up" }),
  ).toBeVisible();
});
