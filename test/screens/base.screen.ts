import type { ChainablePromiseElement } from 'webdriverio';

export abstract class BaseScreen {
  protected byAccessibilityId(id: string): ChainablePromiseElement {
    return $(`~${id}`);
  }

  protected byText(text: string): ChainablePromiseElement {
    return $(`android=new UiSelector().text("${text}")`);
  }

  async waitForDisplayed(element: ChainablePromiseElement, timeout = 10000): Promise<void> {
    await element.waitForDisplayed({ timeout });
  }
}
