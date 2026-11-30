import { test, expect } from '../../fixtures/pages.fixture';
import { users } from '../../test-data/users';

// Login tests start logged out, so they don't reuse the saved session.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in', { tag: '@smoke' }, async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('locked-out user sees an error', async ({ page, loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);

    await expect(loginPage.errorMessage).toContainText('locked out');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  // Data-driven negative cases: one test per row.
  const invalidLogins = [
    { case: 'wrong password', username: users.standard.username, password: 'wrong_password', error: 'do not match' },
    { case: 'empty username', username: '', password: 'any_password', error: 'Username is required' },
    { case: 'empty password', username: users.standard.username, password: '', error: 'Password is required' },
  ];

  for (const { case: name, username, password, error } of invalidLogins) {
    test(`shows an error for ${name}`, async ({ loginPage }) => {
      await loginPage.login(username, password);
      await expect(loginPage.errorMessage).toContainText(error);
    });
  }
});
