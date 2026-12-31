import { expect, test } from "@playwright/test";

test("the current policy matches the complete August version, including the retention terms", async ({ page }) => {
  await page.goto("/privacy/2026-08-01");
  const article = page.locator("article");
  const august = await article.innerText();
  await page.goto("/privacy/upcoming");
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page.getByText("Current version · August 1, 2026")).toBeVisible();
  await expect(article.locator("h2")).toHaveCount(11);
  expect(await article.innerText()).toEqual(august);
  await expect(article).toContainText("currently OpenAI");
  await expect(article).toContainText("up to 30 days for abuse monitoring");
  await expect(article).toContainText("≤30 days for quality assurance");
  await expect(page.locator("main")).not.toContainText(/What’s changed|shared AI control|new email and push options/);
  await expect(page.locator('a[href="/privacy/2025-09-17"]')).toBeVisible();
});

test("the December policy is unlisted but still available by direct link", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page.locator('a[href="/privacy/2026-12-30"]')).toHaveCount(0);
  await expect(page.locator("main")).not.toContainText("December 30, 2026");
  await page.goto("/privacy/2026-12-30");
  await expect(page.getByText("Archived policy · Published December 30, 2026")).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.getByRole("link", { name: "Current policy" })).toHaveAttribute("href", "/privacy");
  const current = page.locator("article");
  const notice = page.getByRole("complementary", { name: "What’s changed" });
  await expect(notice).toContainText("you can opt in separately");
  await expect(notice).toContainText("retention periods can vary");
  await expect(notice.getByRole("link", { name: "AI Providers" })).toHaveAttribute("href", "/ai-providers");
  await expect(current.locator("h2")).toHaveCount(11);
  await expect(current).toContainText("Photos sent for AI extraction are never used to train AI models.");
  await expect(current).toContainText("Third-party AI providers may retain information in accordance with their applicable policies and agreements.");
  await expect(current).toContainText("When the shared AI control becomes available");
  await expect(current).toContainText("Each marketing email also has an unsubscribe link.");
  await expect(current).toContainText("do not sign you up for new messages");
  await expect(page.locator("main")).not.toContainText(/monthly recap|Anthropic|OpenAI|we ask for permission before sharing|January 13|upcoming privacy|not yet in effect/i);
  await expect(current.locator('a[href="/ai-providers"]')).toHaveCount(2);
  await page.getByRole("link", { name: "August 1, 2026 policy" }).click();
  await expect(page).toHaveURL(/\/privacy\/2026-08-01$/);
});

test("provider status and the policy are accessible", async ({ page }) => {
  await page.goto("/ai-providers");
  const sections = page.locator("section");
  const current = sections.filter({ hasText: "OpenAI" });
  const planned = sections.filter({ hasText: "Anthropic" });
  await expect(current).toContainText("Current provider");
  await expect(planned).toContainText("Planned provider");
  await expect(current.locator('a[href^="https://"]')).toHaveCount(2);
  await expect(planned.locator('a[href^="https://privacy.claude.com/"]')).toHaveCount(3);
  await expect(page.locator('a[href="/privacy"]').first()).toBeVisible();
  await expect(page.locator('a[href="/privacy/upcoming"]')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
