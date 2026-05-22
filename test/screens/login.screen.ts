import { hideKeyboardIfVisible, tapByAccessibilityId } from '../helpers/mobile-actions.js';
import { BaseScreen } from './base.screen.js';
import type { ChainablePromiseElement } from 'webdriverio';

class LoginScreen extends BaseScreen {
  get tab(): ChainablePromiseElement {
    return this.byAccessibilityId('Login');
  }

  get emailInput(): ChainablePromiseElement {
    return this.byAccessibilityId('input-email');
  }

  get passwordInput(): ChainablePromiseElement {
    return this.byAccessibilityId('input-password');
  }

  get loginButton(): ChainablePromiseElement {
    return this.byAccessibilityId('button-LOGIN');
  }

  get signUpToggle(): ChainablePromiseElement {
    return this.byAccessibilityId('button-sign-up-container');
  }

  async open(): Promise<void> {
    await tapByAccessibilityId('Login');
    await this.waitForDisplayed(this.emailInput);
  }

  async enterEmail(email: string): Promise<void> {
    await this.emailInput.setValue(email);
    await hideKeyboardIfVisible();
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.setValue(password);
    await hideKeyboardIfVisible();
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.setValue(email);
    await this.passwordInput.setValue(password);
    await hideKeyboardIfVisible();
    await this.loginButton.click();
  }
}

export const loginScreen = new LoginScreen();
