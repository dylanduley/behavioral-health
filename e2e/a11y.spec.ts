import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Animations are switched off so axe never samples an element mid-fade.
test.use({ reducedMotion: "reduce" });

const routes = [
  "/", "/welcome", "/today", "/exercises", "/exercises/thought-record", "/exercises/thought-record/history", "/exercises/breathing",
  "/journal", "/progress", "/profile", "/assessments", "/assessments/phq9", "/safety-plan", "/messages", "/sessions", "/tasks/a-custom-1",
  "/dashboard", "/clients/c1", "/clients/c1/prep", "/clients/c1/sessions", "/clients/c1/summary", "/assignments", "/library", "/settings", "/case-study",
  "/exercises/worry", "/exercises/exposure", "/exercises/sleep", "/goals", "/learn", "/learn/what-is-cbt", "/privacy", "/design-system",
];

for (const route of routes) {
  test(`no detectable WCAG A/AA violations on ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.waitForLoadState("networkidle");
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(results.violations, results.violations.map((v) => `${v.id}: ${v.help}`).join("\n")).toEqual([]);
  });
}
