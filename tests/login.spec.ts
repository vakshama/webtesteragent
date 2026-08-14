import { test, expect } from '@playwright/test';

test('Verify successful login flow on Practice Test Automation site', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // Fill in valid credentials
  await page.getByRole('textbox', { name: 'Username' }).fill('student');
  await page.getByRole('textbox', { name: 'Password' }).fill('Password123');

  // Capture pre-submit state
  await page.screenshot({ path: 'screenshots/login-page.png' });

  // Submit the login form
  await page.getByRole('button', { name: 'Submit' }).click();

  // Verify successful redirect to the logged-in page
  await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');

  // Verify the success confirmation message is displayed
  await expect(page.getByText('Congratulations student. You successfully logged in!')).toBeVisible();

  // Verify the Log out button is present on the success page
  await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();

  // Capture proof-of-success screenshot
  await page.screenshot({ path: 'screenshots/success-page.png' });
});
