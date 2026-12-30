import { expect, test } from "@playwright/test";

test("advance notice keeps the August policy in force", async ({ page }) => {
  await page.goto("/privacy");
  const current = page.locator("article");
  const notice = page.getByRole("complementary", { name: "Upcoming privacy changes" });
  await expect(notice).toContainText("January 13, 2027");
  await expect(notice).toContainText("remains in effect");
  await expect(notice.getByRole("link", { name: "AI Providers" })).toHaveAttribute("href", "/ai-providers");
  await expect(current).toContainText("currently OpenAI");
  const august = await current.innerText();

  await notice.getByRole("link", { name: "Review upcoming policy" }).click();
  await expect(page).toHaveURL(/\/privacy\/upcoming$/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.getByText("Proposed effective date: January 13, 2027")).toBeVisible();
  await expect(current.locator("h2")).toHaveCount(11);
  await expect(current).toContainText("Photos sent for AI extraction are never used to train AI models.");
  await expect(current).toContainText("Each marketing email also has an unsubscribe link.");
  await expect(current).not.toContainText(/monthly recap|currently OpenAI|\[effective date\]/i);
  await expect(current.locator('a[href="/ai-providers"]')).toHaveCount(2);

  await page.getByRole("link", { name: "August 1, 2026 policy" }).click();
  await expect(page).toHaveURL(/\/privacy\/2026-08-01$/);
  await expect(notice).toHaveCount(0);
  expect(await current.innerText()).toBe(august);
});

test("provider status and both policy versions are accessible", async ({ page }) => {
  await page.goto("/ai-providers");
  const sections = page.locator("section");
  const current = sections.filter({ hasText: "OpenAI" });
  const planned = sections.filter({ hasText: "Anthropic" });
  await expect(current).toContainText("Current provider");
  await expect(planned).toContainText("Planned provider");
  await expect(current.locator('a[href^="https://"]')).toHaveCount(2);
  await expect(planned.locator('a[href^="https://privacy.claude.com/"]')).toHaveCount(3);
  await expect(page.locator('a[href="/privacy"]')).toBeVisible();
  await expect(page.locator('a[href="/privacy/upcoming"]')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
