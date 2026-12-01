const { test, expect } = require('@playwright/test');

test('TC-002 - Verify successful login', async ({ page }) => {
  // 1. Navigate to the application and verify the login page.
  await page.goto('https://www.saucedemo.com/');
  await expect(page.locator('#login-button')).toBeVisible();
  await expect(page.locator('#user-name')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();

  // 2. Enter valid credentials and log in.
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // 3. Verify that login opens the inventory page with its Products title.
  await expect(page).toHaveURL(/inventory\.html$/);
  await expect(page.locator('.title')).toHaveText('Products');
});

test('TC-005 - Login with Empty Username', async ({ page }) => {
  // 1. Navigate to the application and verify the login page is displayed.
  await page.goto('https://www.saucedemo.com/');
  await expect(page.locator('#login-button')).toBeVisible();
  await expect(page.locator('#user-name')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();

  // 2. Leave the username empty, enter the password, and submit.
  await page.locator('#user-name').fill('');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // 3. Verify login is rejected with the required message.
  await expect(page).not.toHaveURL(/inventory\.html$/);
  await expect(page.locator('[data-test="error"]')).toHaveText(
    'Epic sadface: Username is required',
  );
});

test('TC-006 - Login with Empty Password', async ({ page }) => {
  // 1. Navigate to the application and verify the login page is displayed.
  await page.goto('https://www.saucedemo.com/');
  await expect(page.locator('#login-button')).toBeVisible();
  await expect(page.locator('#user-name')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();

  // 2. Enter the username, leave the password empty, and submit.
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('');
  await page.locator('#login-button').click();

  // 3. Verify login is rejected with the required message.
  await expect(page).not.toHaveURL(/inventory\.html$/);
  await expect(page.locator('[data-test="error"]')).toHaveText(
    'Epic sadface: Password is required',
  );
});

test('TC-007 - Verify an authenticated user can log out successfully', async ({ page }) => {
  // 1. Open SauceDemo and verify the login page appears.
  await page.goto('https://www.saucedemo.com/');
  await expect(page.locator('#login-button')).toBeVisible();
  await expect(page.locator('#user-name')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();

  // 2. Log in with valid credentials and verify the inventory page.
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();
  await expect(page).toHaveURL(/inventory\.html$/);
  await expect(page.locator('.title')).toHaveText('Products');

  // 3. Open the navigation menu and log out.
  await page.locator('#react-burger-menu-btn').click();
  await expect(page.locator('#logout_sidebar_link')).toBeVisible();
  await page.locator('#logout_sidebar_link').click();

  // 4. Verify the user has returned to the login page.
  await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  await expect(page.locator('#login-button')).toBeVisible();
});
