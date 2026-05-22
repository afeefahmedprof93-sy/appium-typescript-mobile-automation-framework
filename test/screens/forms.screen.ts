import { hideKeyboardIfVisible, tapByAccessibilityId } from '../helpers/mobile-actions.js';
import { BaseScreen } from './base.screen.js';
import type { ChainablePromiseElement } from 'webdriverio';

class FormsScreen extends BaseScreen {
  get textInput(): ChainablePromiseElement {
    return this.byAccessibilityId('text-input');
  }

  get inputResult(): ChainablePromiseElement {
    return this.byAccessibilityId('input-text-result');
  }

  get switch(): ChainablePromiseElement {
    return this.byAccessibilityId('switch');
  }

  get switchText(): ChainablePromiseElement {
    return this.byAccessibilityId('switch-text');
  }

  async open(): Promise<void> {
    await tapByAccessibilityId('Forms');
    await this.waitForDisplayed(this.textInput);
  }

  async enterText(value: string): Promise<void> {
    await this.textInput.setValue(value);
    await hideKeyboardIfVisible();
  }

  async clearAndEnterText(value: string): Promise<void> {
    await this.textInput.clearValue();
    await this.enterText(value);
  }
}

export const formsScreen = new FormsScreen();
