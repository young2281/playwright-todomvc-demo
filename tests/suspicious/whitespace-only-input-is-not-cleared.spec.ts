// spec: specs/todo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from "@playwright/test";

test.describe("의심 동작", () => {
  test("whitespace-only-input-is-not-cleared", async ({ page }) => {
    test.fail();
    await page.goto("https://demo.playwright.dev/todomvc/#/");

    // 1. Type three spaces into the input
    await page
      .getByRole("textbox", { name: "What needs to be done?" })
      .fill("   ");
    await expect(
      page.getByRole("textbox", { name: "What needs to be done?" }),
    ).toHaveValue("   ");

    // 2. Press Enter
    await page
      .getByRole("textbox", { name: "What needs to be done?" })
      .press("Enter");
    await expect(
      page.getByRole("checkbox", { name: "Toggle Todo" }),
    ).toHaveCount(0);
    // Known bug: the input keeps the whitespace. Expected behavior is an empty input.
    await expect(
      page.getByRole("textbox", { name: "What needs to be done?" }),
    ).toBeEmpty();
  });
});
