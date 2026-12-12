import { test, expect } from "@playwright/test";

test("design page renders without overflow and saves screenshot", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));

  await page.goto("/design", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { name: "Bhullar / Coach" })).toBeVisible();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);

  await page.screenshot({
    path: `tests/screenshots/phase0-design-${testInfo.project.name}.png`,
    fullPage: true,
  });
});
