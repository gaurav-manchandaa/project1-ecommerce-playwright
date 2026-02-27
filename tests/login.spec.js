// tests/login.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Login Module', () => {

  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('TC001 - Valid credentials redirect to Products page', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    expect(await loginPage.isOnProductsPage()).toBeTruthy();
    expect(page.url()).toContain('inventory.html');
  });

  test('TC002 - Wrong password shows error message', async () => {
    await loginPage.login('standard_user', 'wrong_password');
    expect(await loginPage.isErrorVisible()).toBeTruthy();
    expect(await loginPage.getErrorMessage()).toContain('Username and password do not match');
  });

  test('TC003 - Empty username shows validation error', async () => {
    await loginPage.login('', 'secret_sauce');
    expect(await loginPage.getErrorMessage()).toContain('Username is required');
  });

  test('TC004 - Empty password shows validation error', async () => {
    await loginPage.login('standard_user', '');
    expect(await loginPage.getErrorMessage()).toContain('Password is required');
  });

  test('TC005 - Locked out user is blocked with error', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    expect(await loginPage.getErrorMessage()).toContain('locked out');
  });

  test('TC006 - Both fields empty shows username required error', async () => {
    await loginPage.login('', '');
    expect(await loginPage.getErrorMessage()).toContain('Username is required');
  });

  test('TC007 - Performance glitch user can eventually login', async () => {
    await loginPage.login('performance_glitch_user', 'secret_sauce');
    expect(await loginPage.isOnProductsPage()).toBeTruthy();
  });

});
