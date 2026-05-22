import { expect } from '@wdio/globals';
import { users } from '../config/test-data.js';
import { loginScreen } from '../screens/login.screen.js';

describe('Login', () => {
  it('shows password and login controls @smoke', async () => {
    await loginScreen.open();

    await expect(loginScreen.emailInput).toBeDisplayed();
    await expect(loginScreen.passwordInput).toBeDisplayed();
    await expect(loginScreen.loginButton).toBeDisplayed();
  });

  it('accepts email input', async () => {
    await loginScreen.open();
    await loginScreen.enterEmail(users.valid.email);

    await expect(loginScreen.emailInput).toHaveText(users.valid.email);
  });

  it('keeps the user on login form for invalid credentials', async () => {
    await loginScreen.open();
    await loginScreen.login(users.invalid.email, users.invalid.password);

    await expect(loginScreen.emailInput).toBeDisplayed();
    await expect(loginScreen.loginButton).toBeDisplayed();
  });
});
