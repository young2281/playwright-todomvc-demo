// spec: specs/todo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from "@playwright/test";

test.describe("할 일 추가", () => {
  test("add-multiple-todos", async ({ page }) => {
    await page.goto("https://demo.playwright.dev/todomvc/#/");

    // 1. Add 'Buy milk'
    await page
      .getByRole("textbox", { name: "What needs to be done?" })
      .fill("Buy milk");
    await page
      .getByRole("textbox", { name: "What needs to be done?" })
      .press("Enter");
    await expect(page.getByText("1 item left")).toBeVisible();

    // 2. Add 'Walk the dog'
    await page
      .getByRole("textbox", { name: "What needs to be done?" })
      .fill("Walk the dog");
    await page
      .getByRole("textbox", { name: "What needs to be done?" })
      .press("Enter");
    await expect(page.getByText("2 items left")).toBeVisible();

    // 3. Add 'Read a book'
    await page
      .getByRole("textbox", { name: "What needs to be done?" })
      .fill("Read a book");
    await page
      .getByRole("textbox", { name: "What needs to be done?" })
      .press("Enter");
    await expect(page.getByText("3 items left")).toBeVisible();
    await expect(
      page
        .getByRole("listitem")
        .filter({ has: page.getByRole("checkbox", { name: "Toggle Todo" }) }),
    ).toHaveText(["Buy milk", "Walk the dog", "Read a book"]);
    await expect(
      page.getByRole("textbox", { name: "What needs to be done?" }),
    ).toBeEmpty();
  });
});
