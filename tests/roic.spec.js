const { test, expect } = require("@playwright/test");

test("calculates ROIC, NOPAT and spread from defaults", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/");
  await expect(page.locator("#roic-value")).toHaveText("11.25%");
  await expect(page.locator("#nopat-value")).toHaveText("$112.5m");
  await expect(page.locator("#spread-value")).toHaveText("+2.25 pts");
});

test("rejects zero invested capital instead of showing a false zero ROIC", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/");
  await page.locator("#ic").fill("0");
  await expect(page.locator("#roic-value")).toHaveText("—");
  await expect(page.locator("#insight")).toContainText("invested capital greater than zero");
});

test("rejects tax rates outside the 0–100% range", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/");
  await page.locator("#tx").fill("101");
  await expect(page.locator("#roic-value")).toHaveText("—");
  await expect(page.locator("#insight")).toContainText("tax rate from 0% to 100%");
});

test("reset restores valid defaults after invalid input", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/");
  await page.locator("#ic").fill("0");
  await page.locator("#reset-btn").click();
  await expect(page.locator("#roic-value")).toHaveText("11.25%");
});
