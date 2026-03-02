import { test, expect } from '@playwright/test';

test('Team Library Section renders correctly', async ({ page }) => {
  // Navigate to the home page
  await page.goto('http://localhost:3000');

  // Check if the heading is visible
  await expect(page.getByText('Build your own team library')).toBeVisible();

  // Check if the paragraph is visible
  await expect(
    page.getByText(/Don't reinvent the wheel with every design/),
  ).toBeVisible();

  // Check if the image is visible
  await expect(page.getByAltText('Team library illustration')).toBeVisible();
});
