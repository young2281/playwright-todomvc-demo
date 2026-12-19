import { test, expect } from "@playwright/test";

test("할 일을 추가하면 목록에 보인다", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc");

  const input = page.getByPlaceholder("What needs to be done?");
  await input.fill("영상 대본 쓰기");
  await input.press("Enter");

  await expect(page.getByTestId("todo-title")).toHaveText(["영상 대본 쓰기"]);
});
