import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("key layouts expose accessible controls in light and dark themes", async ({
  page,
}, info) => {
  const scenarios = [
    {
      name: "home-light",
      route: "/",
      width: 1440,
      height: 940,
      colorScheme: "light",
    },
    {
      name: "home-mobile-dark",
      route: "/",
      width: 390,
      height: 844,
      colorScheme: "dark",
    },
    {
      name: "lesson-mobile",
      route: "/learn/foundations/language-models/",
      width: 390,
      height: 844,
      colorScheme: "light",
    },
    {
      name: "lab-desktop",
      route: "/labs/bias/",
      width: 1440,
      height: 940,
      colorScheme: "dark",
    },
    {
      name: "mission-mobile",
      route: "/missions/unreliable-research-assistant/",
      width: 390,
      height: 844,
      colorScheme: "light",
    },
    {
      name: "progress-desktop",
      route: "/progress/",
      width: 1440,
      height: 940,
      colorScheme: "light",
    },
  ] as const;
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const scenario of scenarios) {
    await page.setViewportSize({
      width: scenario.width,
      height: scenario.height,
    });
    await page.emulateMedia({
      colorScheme: scenario.colorScheme,
      reducedMotion: "reduce",
    });
    await page.goto(scenario.route);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: info.outputPath(scenario.name + ".png"),
      fullPage: true,
      animations: "disabled",
    });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      scenario.name + " horizontal overflow",
    ).toBe(true);
    const scan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect
      .soft(
        scan.violations.map((item) => ({
          id: item.id,
          targets: item.nodes.map((node) => node.target),
        })),
        scenario.name,
      )
      .toEqual([]);
  }
  expect(errors).toEqual([]);
});
