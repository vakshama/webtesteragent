import { test, expect } from '@playwright/test';

/**
 * Test Suite: Practice Test Automation - Login Page
 * Target: https://practicetestautomation.com/practice-test-login/
 *
 * Scenario: Positive Login Test
 * 1. Open the login page
 * 2. Enter valid username "student"
 * 3. Enter valid password "Password123"
 * 4. Click the Submit button
 * 5. Verify redirection to the "logged-in-successfully" page
 * 6. Verify the success confirmation message is displayed
 * 7. Verify the "Log out" button is visible
 */

test.describe('Practice Test Automation - Login Flow', () => {
  test('Verify successful login with valid credentials', async ({ page }) => {
    // Step 1: Navigate to the login page
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await expect(page).toHaveTitle(/Test Login/);

    // Take a screenshot of the initial login page
    await page.screenshot({ path: 'screenshots/login-page.png' });

    // Step 2: Fill in the username field
    const usernameField = page.getByRole('textbox', { name: 'Username' });
    await expect(usernameField).toBeVisible();
    await usernameField.fill('student');

    // Step 3: Fill in the password field
    const passwordField = page.getByRole('textbox', { name: 'Password' });
    await expect(passwordField).toBeVisible();
    await passwordField.fill('Password123');

    // Step 4: Click the Submit button
    const submitButton = page.getByRole('button', { name: 'Submit' });
    await submitButton.click();

    // Step 5: Verify the new page URL contains the success path
    await expect(page).toHaveURL(/practicetestautomation\.com\/logged-in-successfully\//);
    await expect(page).toHaveTitle(/Logged In Successfully/);

    // Step 6: Verify the success confirmation message is displayed
    await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toBeVisible();
    await expect(
      page.getByText('Congratulations student. You successfully logged in!')
    ).toBeVisible();

    // Step 7: Verify the "Log out" button is displayed on the new page
    const logoutButton = page.getByRole('link', { name: 'Log out' });
    await expect(logoutButton).toBeVisible();

    // Take a screenshot of the successful login state
    await page.screenshot({ path: 'screenshots/success-page.png' });
  });
});
