import { expect, test } from "@playwright/test";

test("landing page offers both roles", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Steady.*Practice what you learn in therapy/, level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: /Enter as client/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /Enter as therapist/i })).toBeVisible();
});

test("client can log a check-in", async ({ page }) => {
  await page.goto("/today");
  await expect(page.getByRole("heading", { name: /How are you feeling right now/ })).toBeVisible();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("button", { name: "Save check-in" }).click();
  await expect(page.getByText("Checked in today")).toBeVisible();
});

test("a shared thought record shows up for the therapist", async ({ page }) => {
  await page.goto("/exercises/thought-record");
  await page.getByLabel(/What happened/).fill("Team meeting");
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByLabel(/What went through your mind/).fill("I sounded unprepared");
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("button", { name: /Mind reading/ }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByLabel(/What facts support/).fill("I paused twice");
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByLabel(/What facts do not fit/).fill("My manager nodded and asked a follow-up");
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByLabel(/more balanced way/).fill("I was a little nervous but clear");
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("heading", { name: "Thought record saved" })).toBeVisible();

  await page.goto("/clients/c1");
  await expect(page.getByText("New", { exact: true }).first()).toBeVisible();
  await expect(page.getByText(/I was a little nervous but clear/)).toBeVisible();
});

test("turning off mood sharing hides the clinician's mood chart", async ({ page }) => {
  await page.goto("/profile");
  await page.getByRole("switch", { name: "Share mood check-ins" }).click();
  await page.goto("/clients/c1");
  await expect(page.getByText(/has paused sharing mood check-ins/)).toBeVisible();
});

test("endorsing PHQ-9 item 9 gives a caring response and alerts the therapist", async ({ page }) => {
  await page.goto("/assessments/phq9");
  for (let i = 0; i < 9; i++) {
    await page.getByLabel(i === 8 ? "Several days" : "Not at all", { exact: true }).check();
    await page.getByRole("button", { name: i === 8 ? "See my result" : "Next" }).click();
  }
  await expect(page.getByRole("alert")).toContainText("Thank you for answering honestly");
  await expect(page.getByRole("link", { name: "Open my safety plan" })).toBeVisible();

  await page.goto("/dashboard");
  await expect(page.getByRole("alert")).toContainText("item 9");
});

test("therapist can assign work that appears for the client", async ({ page }) => {
  await page.goto("/assignments");
  await page.getByLabel("Exercise").selectOption("grounding");
  await page.getByRole("button", { name: "Assign" }).click();
  await page.goto("/today");
  await expect(page.getByText("5-4-3-2-1 grounding").first()).toBeVisible();
});

test("thought record history shows traps and the record can be reviewed", async ({ page }) => {
  await page.goto("/exercises/thought-record/history");
  await expect(page.getByRole("heading", { name: "Past thought records" })).toBeVisible();
  await expect(page.getByText("Running late to a friend's dinner")).toBeVisible();
  await expect(page.getByText("Mind reading").first()).toBeVisible();
});

test("an agenda item flows to session prep, and covering it shows on the client", async ({ page }) => {
  await page.goto("/today");
  await page.getByLabel("Add something to discuss").fill("Talk about my sleep routine");
  await page.getByRole("button", { name: "Add" }).click();

  await page.goto("/clients/c1/prep");
  const item = page.getByRole("listitem").filter({ hasText: "Talk about my sleep routine" });
  await expect(item).toBeVisible();
  await item.getByRole("checkbox").check();

  await page.goto("/today");
  await expect(page.getByRole("listitem").filter({ hasText: "Talk about my sleep routine" }).getByText("Discussed")).toBeVisible();
});

test("a client can log a past day from the mood calendar", async ({ page }) => {
  await page.goto("/progress");
  const label = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  await page.getByRole("button", { name: `${label}: no check-in` }).click();
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.getByRole("button", { name: `${label}: Neutral` })).toBeVisible();
});

test("the caseload can be searched and filtered", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page.getByRole("link", { name: /Sam Patel/ })).toBeVisible();

  await page.getByRole("button", { name: /^Worsening/ }).click();
  await expect(page.getByRole("link", { name: /Sam Patel/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Alex Rivera/ })).toHaveCount(0);

  await page.getByRole("button", { name: /^All/ }).click();
  await page.getByLabel("Search clients by name").fill("Casey");
  await expect(page.getByRole("link", { name: /Casey Morgan/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Sam Patel/ })).toHaveCount(0);
});

test("sleep diary saves a night", async ({ page }) => {
  await page.goto("/exercises/sleep");
  await page.getByRole("button", { name: "Save last night" }).click();
  await expect(page.getByText(/Saved\./)).toBeVisible();
});

test("a goal added by the therapist appears for the client", async ({ page }) => {
  await page.goto("/clients/c1");
  await page.getByLabel(/Add a goal for/).fill("Walk three times a week");
  await page.getByRole("button", { name: "Add goal" }).click();
  await page.goto("/goals");
  await expect(page.getByText("Walk three times a week")).toBeVisible();
  await expect(page.getByText(/Added by your therapist/).first()).toBeVisible();
});

test("session notes save and show on the timeline", async ({ page }) => {
  await page.goto("/clients/c1/sessions");
  await page.getByLabel("What happened").fill("Practiced a fear ladder together.");
  await page.getByRole("button", { name: "Save note" }).click();
  await expect(page.getByText("Practiced a fear ladder together.")).toBeVisible();
});

test("changing sharing is logged and data can be erased with confirmation", async ({ page }) => {
  await page.goto("/profile");
  await page.getByRole("switch", { name: /Share mood check-ins/i }).click();
  await page.goto("/privacy");
  await expect(page.getByText(/Stopped sharing mood check-ins/)).toBeVisible();
  await page.getByRole("button", { name: "Erase everything" }).click();
  await page.getByRole("button", { name: "Yes, erase it" }).click();
  await expect(page.getByText(/erased from this browser/)).toBeVisible();
});

test("journal search filters entries", async ({ page }) => {
  await page.goto("/journal");
  await page.getByLabel("Search journal").fill("porch");
  await expect(page.getByText(/Coffee on the porch/)).toBeVisible();
  await page.getByLabel("Search journal").fill("zzzz");
  await expect(page.getByText(/No entries match/)).toBeVisible();
});

test("learn articles open", async ({ page }) => {
  await page.goto("/learn");
  await page.getByRole("link", { name: /What CBT is/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: /What CBT is/ })).toBeVisible();
});

test("assignments and goals for another client persist across pages", async ({ page }) => {
  await page.goto("/assignments");
  await page.getByLabel("Client", { exact: true }).first().selectOption("c2");
  await page.getByLabel("Exercise").selectOption("sleep");
  await page.getByRole("button", { name: "Assign", exact: true }).click();
  await expect(page.getByText(/Assigned “Sleep diary” to Jordan Lee/)).toBeVisible();
  await page.goto("/clients/c2");
  await page.getByLabel(/Add a goal for/).fill("Wind down at 10 pm");
  await page.getByRole("button", { name: "Add goal" }).click();
  await expect(page.getByText("Wind down at 10 pm")).toBeVisible();
  await page.reload();
  await expect(page.getByText("Wind down at 10 pm")).toBeVisible();
  await expect(page.getByText(/Quiet for 6 days/)).toBeVisible();
});

test("therapist can message a simulated client", async ({ page }) => {
  await page.goto("/clients/c3");
  await page.getByLabel(/Write a note to Sam/).fill("Thinking of you this week.");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText("Thinking of you this week.")).toBeVisible();
});

test("home sharing demo updates what the therapist sees", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Journal · Not shared")).toBeVisible();
  await page.getByRole("switch", { name: /Share journal entries \(demo\)/ }).click();
  await expect(page.getByText("Journal · Shared")).toBeVisible();
});

test("home mood slider changes the label", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("How are you feeling right now?").fill("1");
  await expect(page.getByText("Very unpleasant").first()).toBeVisible();
});

test("a therapist can write a custom assignment and see the client's shared answer", async ({ page }) => {
  await page.goto("/assignments");
  await page.getByRole("radio", { name: "Write your own" }).click();
  await page.getByLabel("Title").fill("Three good things");
  await page.getByLabel("Instructions or prompt").fill("Write down three small things that went okay today.");
  await page.getByRole("button", { name: "Assign", exact: true }).click();
  await page.goto("/today");
  await page.getByRole("link", { name: /Three good things/ }).click();
  await page.getByLabel("Your answer").fill("Lunch outside, a call with my sister, finishing the report.");
  await page.getByRole("button", { name: "Mark as done" }).click();
  await page.goto("/clients/c1");
  await expect(page.getByText("Lunch outside, a call with my sister, finishing the report.")).toBeVisible();
});
