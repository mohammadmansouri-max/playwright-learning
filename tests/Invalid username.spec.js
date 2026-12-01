const { test, expect } = require('@playwright/test');

test('TC-004 - Verify login is rejected for an invalid username', async ({ page }) => {
  // 1. Navigate to the application and verify the login page is displayed.
  await page.goto('https://www.saucedemo.com/');
  await expect(page.locator('#login-button')).toBeVisible();
  await expect(page.locator('#user-name')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();

  // 2. Submit an invalid username with the valid password.
  await page.locator('#user-name').fill('invalid_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // 3. Verify login is rejected and the invalid-credentials message is shown.
  await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  await expect(page.locator('[data-test="error"]')).toHaveText(
    'Epic sadface: Username and password do not match any user in this service',
  );
  await expect(page.locator('#login-button')).toBeVisible();
});
