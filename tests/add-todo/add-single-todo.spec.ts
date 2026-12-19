// spec: specs/todo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('할 일 추가', () => {
  test('add-single-todo', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/#/');

    // 1. Type 'Buy milk' into the input
    await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Buy milk');
    await expect(page.getByRole('textbox', { name: 'What needs to be done?' })).toHaveValue('Buy milk');

    // 2. Press Enter
    await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
    await expect(page.getByRole('listitem').filter({ hasText: 'Buy milk' })).toHaveCount(1);
    await expect(page.getByRole('checkbox', { name: 'Toggle Todo' })).not.toBeChecked();
    await expect(page.getByRole('textbox', { name: 'What needs to be done?' })).toBeEmpty();
    await expect(page.getByText('1 item left')).toBeVisible();
    await expect(page.getByText('Mark all as complete')).toBeVisible();
    await expect(page.getByRole('link', { name: 'All' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Active' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Completed' })).toBeVisible();
  });
});
