// spec: specs/todo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('할 일 추가', () => {
  test('reject-empty-todo', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/#/');

    // 1. Click the input and press Enter without typing
    await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
    await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
    await expect(page.getByTestId('todo-item')).toHaveCount(0);
    await expect(page.getByText(/items? left/)).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'All' })).toHaveCount(0);
    await expect(page.getByRole('textbox', { name: 'What needs to be done?' })).toBeEmpty();
  });
});
