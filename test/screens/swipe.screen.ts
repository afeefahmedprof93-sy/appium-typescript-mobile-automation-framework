import { swipeHorizontal, tapByAccessibilityId } from '../helpers/mobile-actions.js';
import { BaseScreen } from './base.screen.js';
import type { ChainablePromiseElement } from 'webdriverio';

class SwipeScreen extends BaseScreen {
  get title(): ChainablePromiseElement {
    return this.byText('Swipe horizontal');
  }

  get firstCardTitle(): ChainablePromiseElement {
    return this.byText('FULLY OPEN SOURCE');
  }

  async open(): Promise<void> {
    await tapByAccessibilityId('Swipe');
    await this.waitForDisplayed(this.title);
  }

  async swipeToNextCard(): Promise<void> {
    await swipeHorizontal('left');
  }

  async swipeToPreviousCard(): Promise<void> {
    await swipeHorizontal('right');
  }
}

export const swipeScreen = new SwipeScreen();
