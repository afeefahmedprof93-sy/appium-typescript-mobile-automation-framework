import { expect } from '@wdio/globals';
import { swipeScreen } from '../screens/swipe.screen.js';

describe('Swipe', () => {
  it('opens the swipe tab and shows the horizontal swipe view @smoke', async () => {
    await swipeScreen.open();

    await expect(swipeScreen.title).toBeDisplayed();
    await expect(swipeScreen.firstCardTitle).toBeDisplayed();
  });

  it('keeps the swipe view visible after a left swipe', async () => {
    await swipeScreen.open();
    await swipeScreen.swipeToNextCard();

    await expect(swipeScreen.title).toBeDisplayed();
  });

  it('keeps the swipe view visible after swiping back right', async () => {
    await swipeScreen.open();
    await swipeScreen.swipeToNextCard();
    await swipeScreen.swipeToPreviousCard();

    await expect(swipeScreen.title).toBeDisplayed();
  });
});
